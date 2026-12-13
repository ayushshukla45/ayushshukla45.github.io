import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const resumeRel = "Assets/Resume/Ayush_Shukla_Resume.pdf";
const publicPdf = path.join(root, "public", resumeRel);
const outPdf = path.join(root, "out", resumeRel);
const outHtml = path.join(root, "out", "index.html");

function assertPdfValid(filePath, label) {
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing ${label}: ${filePath}`);
  }
  const buf = fs.readFileSync(filePath);
  if (buf.length < 10240) {
    throw new Error(`${label} is unexpectedly small (${buf.length} bytes)`);
  }
  const header = buf.subarray(0, 5).toString("ascii");
  if (!header.startsWith("%PDF-")) {
    throw new Error(`${label} missing %PDF- header (got "${header}")`);
  }
  return buf.length;
}

const pubBytes = assertPdfValid(publicPdf, "public resume PDF");
const outBytes = assertPdfValid(outPdf, "exported resume PDF");

if (!fs.existsSync(outHtml)) {
  throw new Error(`Missing static export HTML: ${outHtml}`);
}
const html = fs.readFileSync(outHtml, "utf8");
if (!html.includes("/Assets/Resume/Ayush_Shukla_Resume.pdf")) {
  throw new Error("out/index.html does not reference /Assets/Resume/Ayush_Shukla_Resume.pdf");
}

console.log(
  `RESUME_CHECK_OK: public=${pubBytes}B, out=${outBytes}B, referenced=true`
);
