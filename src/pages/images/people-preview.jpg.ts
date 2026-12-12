import type { APIRoute } from "astro";
import sharp from "sharp";
import { getMembers } from "../../lib/content";

export const GET: APIRoute = async () => {
  const photos = (await getMembers()).flatMap(({ data }) => data.photo ? [data.photo] : []);
  const width = 1200;
  const height = 630;
  const gap = 6;
  // Aim for portrait-shaped tiles and center the final row when it is incomplete.
  const rows = Math.max(1, Math.round(Math.sqrt(photos.length * height * 0.8 / width)));
  const columns = Math.max(3, Math.ceil(photos.length / rows));
  const tileWidth = Math.floor((width - gap * (columns + 1)) / columns);
  const tileHeight = Math.floor((height - gap * (rows + 1)) / rows);
  const tiles = await Promise.all(photos.map(async (photo, index) => {
    const row = Math.floor(index / columns);
    const rowSize = Math.min(columns, photos.length - row * columns);
    const rowWidth = rowSize * tileWidth + (rowSize - 1) * gap;
    const input = await sharp(`public${photo}`)
      .autoOrient()
      .resize(tileWidth, tileHeight, { fit: "cover", position: sharp.strategy.attention })
      .jpeg()
      .toBuffer();
    return {
      input,
      left: Math.floor((width - rowWidth) / 2) + (index % columns) * (tileWidth + gap),
      top: gap + row * (tileHeight + gap),
    };
  }));
  const image = await sharp({ create: { width, height, channels: 3, background: "#f7f6f2" } })
    .composite(tiles)
    .jpeg({ quality: 86 })
    .toBuffer();
  return new Response(new Uint8Array(image), { headers: { "Content-Type": "image/jpeg" } });
};
