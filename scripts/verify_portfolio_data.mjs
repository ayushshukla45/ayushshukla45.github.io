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
assert.ok(ACHIEVEMENTS.some((a) => a.id === "ccc-merit" && a.credential?.includes("INT-05260726-367")));
assert.ok(ACHIEVEMENTS.some((a) => a.id === "iitg-product-matters" && a.credential?.includes("cc7894c7-d6e3-4ba1-bc7b-9c47a50201a0")));

const allProjects = [...FEATURED_PROJECTS, ...ADDITIONAL_PROJECTS];
assert.equal(FEATURED_PROJECTS.length, 3, "Expected 3 featured projects");
assert.equal(ADDITIONAL_PROJECTS.length, 2, "Expected 2 additional projects");
assertUniqueIds(allProjects, "PROJECTS");
for (const project of allProjects) {
  assertPublicAssetExists(project.image, `project:${project.id}:image`);
  assertValidUrl(project.github, `project:${project.id}:github`);
  if (project.demo !== null) {
    assertValidUrl(project.demo, `project:${project.id}:demo`);
  }
}

for (const [key, profile] of Object.entries(CODING_PROFILES)) {
  assertValidUrl(profile.url, `CODING_PROFILES.${key}.url`);
}

console.log(
  `PORTFOLIO_DATA_OK: skills=${SKILL_CATEGORIES.length}, experiences=${EXPERIENCES.length}, achievements=${ACHIEVEMENTS.length}, projects=${allProjects.length}`
);
