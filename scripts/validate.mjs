#!/usr/bin/env node
// Checks every skill against the Agent Skills spec (https://agentskills.io/specification),
// and keeps the skills table in README.md and VERSIONS.md in step with the folders.
//   node scripts/validate.mjs           check only; fails if anything is wrong or out of date
//   node scripts/validate.mjs --write   rewrite the README table and VERSIONS.md
// No dependencies. Needs Node 18+ and git.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const skillsDir = path.join(root, "skills");
const write = process.argv.includes("--write");
const errors = [];

function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([A-Za-z_-]+):\s*(.*)$/);
    if (kv) out[kv[1]] = kv[2].replace(/^"(.*)"$/, "$1").replace(/\\"/g, '"');
  }
  return out;
}

// skill-dates.json is written by the site repo's sync and holds the date each skill last changed
// there. Git history here is the fallback.
const datesFile = path.join(root, "skill-dates.json");
const syncedDates = fs.existsSync(datesFile) ? JSON.parse(fs.readFileSync(datesFile, "utf8")) : {};

function lastUpdated(slug) {
  if (syncedDates[slug]) return syncedDates[slug];
  try {
    return execFileSync("git", ["log", "-1", "--format=%cs", "--", `skills/${slug}`], { cwd: root, encoding: "utf8" }).trim();
  } catch {
    return "";
  }
}

const skills = [];
for (const slug of fs.readdirSync(skillsDir).sort()) {
  const dir = path.join(skillsDir, slug);
  if (!fs.statSync(dir).isDirectory()) continue;
  const file = path.join(dir, "SKILL.md");
  const err = (m) => errors.push(`skills/${slug}: ${m}`);
  if (!fs.existsSync(file)) { err("no SKILL.md"); continue; }
  const fm = frontmatter(fs.readFileSync(file, "utf8"));
  if (!fm) { err("SKILL.md has no front matter"); continue; }
  if (fm.name !== slug) err(`name is "${fm.name}", should match the folder`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug) || slug.length > 64) err("name must be 1 to 64 lowercase letters, numbers and single hyphens");
  if (!fm.description) err("no description");
  else if (fm.description.length > 1024) err(`description is ${fm.description.length} characters, the limit is 1024`);
  skills.push({ slug, description: fm.description ?? "", updated: lastUpdated(slug) });
}

// Two skills carry the same sizing script. The copies must not drift apart.
const sizing = skills.map((s) => path.join(skillsDir, s.slug, "sizing.mjs")).filter((f) => fs.existsSync(f));
if (new Set(sizing.map((f) => fs.readFileSync(f, "utf8"))).size > 1) errors.push("the copies of sizing.mjs differ");

const firstSentence = (d) => (d.match(/^.*?[.?!](?=\s|$)/)?.[0] ?? d).replace(/\|/g, "\\|");
const table = [
  "| Skill | What it does |",
  "|---|---|",
  ...skills.map((s) => `| [${s.slug}](skills/${s.slug}) | ${firstSentence(s.description)} |`),
].join("\n");
const versions = [
  "# Skills and when each last changed",
  "",
  "Written by `node scripts/validate.mjs --write` from `skill-dates.json`. Compare the date with your local copy to see if a skill has changed.",
  "",
  "| Skill | Last updated |",
  "|---|---|",
  ...skills.map((s) => `| ${s.slug} | ${s.updated} |`),
  "",
].join("\n");

const readmePath = path.join(root, "README.md");
const readme = fs.readFileSync(readmePath, "utf8");
const marked = /(<!-- SKILLS:START -->\n)[\s\S]*?(\n<!-- SKILLS:END -->)/;
if (!marked.test(readme)) errors.push("README.md has no SKILLS:START / SKILLS:END markers");
const nextReadme = readme.replace(marked, `$1${table}$2`);
const versionsPath = path.join(root, "VERSIONS.md");
const currentVersions = fs.existsSync(versionsPath) ? fs.readFileSync(versionsPath, "utf8") : "";

if (write) {
  fs.writeFileSync(readmePath, nextReadme);
  fs.writeFileSync(versionsPath, versions);
} else {
  if (nextReadme !== readme) errors.push("the skills table in README.md is out of date; run node scripts/validate.mjs --write");
  if (currentVersions !== versions) errors.push("VERSIONS.md is out of date; run node scripts/validate.mjs --write");
}

if (errors.length) {
  console.error(errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}
console.log(`${skills.length} skills ${write ? "written" : "valid"}.`);
