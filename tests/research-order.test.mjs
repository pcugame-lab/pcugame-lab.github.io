import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { sortResearchByCommit } from "../src/lib/research-order.mjs";

test("연구를 최초 추가 커밋 최신순으로 정렬하고 수정·이름 변경·복원 시에도 등록 시점을 보존한다", (t) => {
  const root = mkdtempSync(path.join(tmpdir(), "research-order-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const git = (...args) => execFileSync("git", args, { cwd: root });
  const write = (file, text) => writeFileSync(path.join(root, file), text);
  function commit(day) {
    const date = `2026-01-${day}T12:00:00Z`;
    git("add", "-A");
    execFileSync("git", ["commit", "-qm", day], {
      cwd: root, env: { ...process.env, GIT_AUTHOR_DATE: date, GIT_COMMITTER_DATE: date },
    });
  }
  git("init", "-q");
  git("config", "user.name", "Test");
  git("config", "user.email", "test@example.org");
  write("old.md", "original study");
  commit("01");
  write("b.md", "second study");
  write("a.md", "another second study");
  commit("02");
  git("mv", "old.md", "renamed study.md");
  commit("03");
  write("renamed study.md", "revised study");
  git("rm", "a.md");
  commit("04");
  write("a.md", "another second study");
  commit("05");
  write("draft.md", "uncommitted");

  const entries = ["renamed study", "b", "a", "draft"].map((id) => ({
    id, filePath: path.join(root, `${id}.md`),
  }));
  assert.deepEqual(sortResearchByCommit(entries).map(({ id }) => id), ["draft", "a", "b", "renamed study"]);
});
