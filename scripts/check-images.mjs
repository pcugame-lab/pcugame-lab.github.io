import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const git = (...args) => execFileSync('git', args);
const checked = new Set();
const maxBytes = 1024 * 1024;

async function inspect(diff) {
  const records = diff.toString().split('\0');
  for (let i = 0; i < records.length - 1; i += 2) {
    const [, mode, , blob] = records[i].split(' ');
    const file = records[i + 1];
    const member = file.startsWith('public/images/members/');
    const edge = member ? 1200 : 2048;
    const ext = file.split('.').pop().toLowerCase();
    if (!file.startsWith('public/images/') && !/\.(png|apng|jpe?g|webp|gif|avif|tiff?|bmp|heic|heif|jxl|ico|svg)$/i.test(file)) continue;
    try {
      if (!['jpg', 'jpeg', 'webp', 'gif', 'avif', 'svg'].includes(ext)) throw Error('JPEG, WebP, GIF 또는 AVIF로 변환하세요.');
      if (!mode.startsWith('100')) throw Error('일반 이미지 파일이 필요합니다.');
      const key = [blob, edge, ext].join('/');
      if (checked.has(key)) continue;
      if (Number(git('cat-file', '-s', blob)) > maxBytes) throw Error('1 MiB를 초과합니다.');
      const meta = await sharp(git('cat-file', 'blob', blob)).metadata();
      const format = { jpg: 'jpeg', avif: 'heif' }[ext] ?? ext;
      if (meta.format !== format) throw Error('확장자와 이미지 형식이 다릅니다.');
      if (ext !== 'svg' && Math.max(meta.width, meta.height) > edge) throw Error(`${meta.width}×${meta.height}, 긴 변 한도 ${edge}px를 초과합니다.`);
      checked.add(key);
    } catch (error) {
      throw Error(`${file}: ${error.message}`);
    }
  }
}

const [head, base] = process.argv.slice(2);
const options = ['--raw', '--no-abbrev', '--no-renames', '--diff-filter=AMT', '-z'];
if (!head) {
  await inspect(git('diff', '--cached', ...options));
} else {
  const exclude = base === '--all-history' ? [] : base && !/^0+$/.test(base) ? ['^' + base] : ['--not', '--remotes'];
  const commits = git('rev-list', head, ...exclude).toString().trim();
  for (const commit of commits.split('\n').filter(Boolean)) {
    // Compare merges to their first parent to include merge resolutions.
    const parents = git('rev-list', '--parents', '-1', commit).toString().trim().split(' ');
    const revisions = parents.length > 1 ? [parents[1], commit] : ['--root', commit];
    await inspect(git('diff-tree', '-r', '--no-commit-id', ...options, ...revisions));
  }
}
