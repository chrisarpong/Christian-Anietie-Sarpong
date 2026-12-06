import { readFile } from "node:fs/promises";
import { join } from "node:path";

export async function GET() {
  const file = await readFile(join(process.cwd(), "public", "cv.pdf"));

  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition":
        'attachment; filename="Christian-Anietie-Sarpong-CV.pdf"',
      "Content-Length": String(file.byteLength),
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
