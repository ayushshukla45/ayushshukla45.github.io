import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  ACHIEVEMENTS,
  ADDITIONAL_PROJECTS,
  CODING_PROFILES,
  EXPERIENCES,
  FEATURED_PROJECTS,
  PROFILE,
  SKILL_CATEGORIES,
} from "../app/data/portfolio.js";

const PUBLIC_DIR = path.resolve("public");

function assertPublicAssetExists(assetPath, label) {
  assert.ok(assetPath && assetPath.startsWith("/"), `${label} must start with /`);
  const fullPath = path.join(PUBLIC_DIR, assetPath.slice(1));
  assert.ok(fs.existsSync(fullPath), `${label} missing in public/: ${fullPath}`);
}

function assertValidUrl(url, label) {
  assert.ok(
    typeof url === "string" &&
      (url.startsWith("https://") || url.startsWith("mailto:")),
    `${label} invalid URL: ${url}`
  );
}

function assertUniqueIds(items, groupName) {
  const seen = new Set();
  for (const item of items) {
    assert.ok(
      typeof item.id === "string" && item.id.trim().length > 0,
      `${groupName} item missing non-empty id`
    );
    assert.ok(!seen.has(item.id), `${groupName} duplicate id: ${item.id}`);
    seen.add(item.id);
  }
}

assert.equal(PROFILE.name, "Ayush Shukla");
assert.equal(PROFILE.cgpa, "8.79");
assert.equal(PROFILE.codechefCertUrl, undefined, "Stale codechefCertUrl should stay removed");
assertPublicAssetExists(PROFILE.portraitPath, "portraitPath");
assertPublicAssetExists(PROFILE.resumePath, "resumePath");
assert.equal(PROFILE.resumePath, "/Assets/Resume/Ayush_Shukla_Resume.pdf", "Unexpected resumePath");
{
  const resumeBytes = fs.readFileSync(path.join(PUBLIC_DIR, PROFILE.resumePath.slice(1)));
  assert.ok(resumeBytes.length > 10240, `Resume PDF unexpectedly small (${resumeBytes.length} bytes)`);
  assert.ok(resumeBytes.subarray(0, 5).toString("ascii").startsWith("%PDF-"), "Resume asset missing %PDF- header");
}

for (const social of PROFILE.socials) {
  assertValidUrl(social.url, `social:${social.name}`);
}

assert.equal(SKILL_CATEGORIES.length, 6, "Design freeze expects 6 skill categories");
assertUniqueIds(SKILL_CATEGORIES, "SKILL_CATEGORIES");
for (const cat of SKILL_CATEGORIES) {
  assert.ok(Array.isArray(cat.items) && cat.items.length > 0, `Empty skills in ${cat.id}`);
}

assert.equal(EXPERIENCES.length, 3, "Design freeze expects 3 experiences");
assertUniqueIds(EXPERIENCES, "EXPERIENCES");
for (const exp of EXPERIENCES) {
  assert.ok(Array.isArray(exp.highlights) && exp.highlights.length > 0, `Empty highlights in ${exp.id}`);
}

assert.equal(ACHIEVEMENTS.length, 9, "Design freeze expects 9 achievement cards (3x3 grid)");
assertUniqueIds(ACHIEVEMENTS, "ACHIEVEMENTS");
for (const achievement of ACHIEVEMENTS) {
  for (const field of ["title", "level", "year", "detail", "tagBg"]) {
    assert.ok(
      typeof achievement[field] === "string" && achievement[field].trim().length > 0,
      `ACHIEVEMENTS.${achievement.id} missing non-empty ${field}`
    );
  }
  assert.ok(!achievement.tagBg.includes("bg-white"), `ACHIEVEMENTS.${achievement.id} badge must not regress to bg-white`);
}
const achievementsById = Object.fromEntries(ACHIEVEMENTS.map((a) => [a.id, a]));
assert.equal(achievementsById["flipkart-grid"]?.level, "National Semi-Finalist");
assert.ok(achievementsById["ccc-merit"]?.credential?.includes("INT-05260726-367"));
assert.ok(achievementsById["iitg-product-matters"]?.credential?.includes("cc7894c7-d6e3-4ba1-bc7b-9c47a50201a0"));
assert.equal(achievementsById["hackx"]?.tagBg, "bg-[#A5F3FC] text-black");

function readImageDimensions(filePath) {
  const buf = fs.readFileSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  if (ext === ".png") {
    return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  }
  if (ext === ".jpg" || ext === ".jpeg") {
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) break;
      const marker = buf[i + 1];
      if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
        return { width: buf.readUInt16BE(i + 7), height: buf.readUInt16BE(i + 5) };
      }
      i += 2 + buf.readUInt16BE(i + 2);
    }
  }
  if (ext === ".svg") {
    const svgText = buf.toString("utf8");
    const vb = svgText.match(/viewBox=["']\s*[\d.]+\s+[\d.]+\s+([\d.]+)\s+([\d.]+)/);
    if (vb) return { width: Math.round(Number(vb[1])), height: Math.round(Number(vb[2])) };
  }
  throw new Error(`Unable to read image dimensions: ${filePath}`);
}

const allProjects = [...FEATURED_PROJECTS, ...ADDITIONAL_PROJECTS];
assert.equal(FEATURED_PROJECTS.length, 3, "Expected 3 featured projects");
assert.equal(ADDITIONAL_PROJECTS.length, 2, "Expected 2 additional projects");
assertUniqueIds(allProjects, "PROJECTS");
for (const project of allProjects) {
  assertPublicAssetExists(project.image, `project:${project.id}:image`);
  const imgFile = path.join(PUBLIC_DIR, project.image.slice(1));
  const dims = readImageDimensions(imgFile);
  assert.equal(project.imageWidth, dims.width, `project:${project.id}:imageWidth mismatch`);
  assert.equal(project.imageHeight, dims.height, `project:${project.id}:imageHeight mismatch`);

  assert.ok(typeof project.problem === "string" && project.problem.trim().length > 15, `project:${project.id}:problem empty`);
  assert.ok(typeof project.description === "string" && project.description.trim().length > 20, `project:${project.id}:description empty`);
  assert.ok(typeof project.imageAlt === "string" && project.imageAlt.trim().length > 10, `project:${project.id}:imageAlt empty`);
  assert.ok(Array.isArray(project.tech) && project.tech.length >= 4, `project:${project.id}:tech insufficient`);
  assert.equal(new Set(project.tech).size, project.tech.length, `project:${project.id}:duplicate tech tags`);

  assertValidUrl(project.github, `project:${project.id}:github`);
  if (project.demo !== null) {
    assertValidUrl(project.demo, `project:${project.id}:demo`);
  }
}

const byId = Object.fromEntries(allProjects.map((p) => [p.id, p]));
assert.equal(byId["student-predictor"].demo, null, "student-predictor demo should remain null");
assert.equal(byId["srm-mail"].demo, null, "srm-mail demo should remain null");
assert.ok(!byId.rentie.description.toLowerCase().includes("jwt"), "rentie should not claim unverified JWT");

for (const [key, profile] of Object.entries(CODING_PROFILES)) {
  assertValidUrl(profile.url, `CODING_PROFILES.${key}.url`);
  assert.ok(typeof profile.handle === "string" && profile.handle.trim().length > 0, `CODING_PROFILES.${key}.handle empty`);
}
assert.equal(CODING_PROFILES.github.handle, "ayushshukla45");
assert.equal(CODING_PROFILES.github.url, "https://github.com/ayushshukla45");
assert.equal(CODING_PROFILES.github.fallbackRepos, "13+");
assert.equal(CODING_PROFILES.leetcode.handle, "Ayushshukla67");
assert.equal(CODING_PROFILES.leetcode.url, "https://leetcode.com/u/Ayushshukla67/");
assert.equal(CODING_PROFILES.leetcode.solved, "200+");
assert.equal(CODING_PROFILES.leetcode.focus?.length, 3);
assert.equal(CODING_PROFILES.codechef.handle, "ayush_shukla9");
assert.equal(CODING_PROFILES.codechef.url, "https://www.codechef.com/users/ayush_shukla9");
assert.equal(CODING_PROFILES.codechef.solved, "200+");
assert.equal(CODING_PROFILES.codechef.badge, "Bronze Badge");

// Day 8: portrait & SEO public asset invariants
const portraitDims = readImageDimensions(path.join(PUBLIC_DIR, PROFILE.portraitPath.slice(1)));
assert.equal(portraitDims.width, 963, "portrait width mismatch");
assert.equal(portraitDims.height, 963, "portrait height mismatch");

const ogPath = path.join(PUBLIC_DIR, "og-image.png");
assert.ok(fs.existsSync(ogPath), "Missing public/og-image.png");
const ogDims = readImageDimensions(ogPath);
assert.equal(ogDims.width, 1200, "og-image.png width must match metadata (1200)");
assert.equal(ogDims.height, 630, "og-image.png height must match metadata (630)");

const faviconPath = path.join(PUBLIC_DIR, "favicon.svg");
assert.ok(fs.existsSync(faviconPath), "Missing public/favicon.svg");
assert.ok(fs.readFileSync(faviconPath, "utf8").includes("<svg"), "Invalid favicon.svg");

const robotsTxt = fs.readFileSync(path.join(PUBLIC_DIR, "robots.txt"), "utf8");
assert.ok(robotsTxt.includes("Allow: /"), "robots.txt must allow root");
assert.ok(robotsTxt.includes(`Sitemap: ${PROFILE.siteUrl}/sitemap.xml`), "robots.txt missing canonical sitemap URL");

const sitemapXml = fs.readFileSync(path.join(PUBLIC_DIR, "sitemap.xml"), "utf8");
assert.ok(sitemapXml.includes(`<loc>${PROFILE.siteUrl}/</loc>`), "sitemap.xml missing canonical loc");
assert.ok(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(sitemapXml), "sitemap.xml missing ISO lastmod");

console.log(
  `PORTFOLIO_DATA_OK: skills=${SKILL_CATEGORIES.length}, experiences=${EXPERIENCES.length}, achievements=${ACHIEVEMENTS.length}, projects=${allProjects.length}`
);
