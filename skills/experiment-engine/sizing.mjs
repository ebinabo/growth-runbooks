#!/usr/bin/env node
// Sample size for a two-arm test. No dependencies.
//
//   node sizing.mjs --baseline 0.10 --lift 0.02 --traffic 1500
//   node sizing.mjs --mean 42 --sd 18 --lift 3 --traffic 1500
//
// --baseline  current conversion rate, as a fraction (0.10 = 10%)
// --mean/--sd for a number that isn't a rate (revenue per user, say)
// --lift      the smallest change worth detecting, in the same units as the
//             baseline (0.02 = 2 percentage points). Absolute, not relative.
// --traffic   users per week who would enter the test, all arms together (optional)
// --alpha     false-positive rate, default 0.05 (two-sided)
// --power     chance of catching a real change of that size, default 0.80
// --arms      number of arms, default 2

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const v = Number(process.argv[i + 1]);
  if (!Number.isFinite(v)) fail(`--${name} needs a number`);
  return v;
}
function fail(msg) {
  console.error(`sizing: ${msg}`);
  process.exit(1);
}

// Inverse of the standard normal CDF (Acklam's approximation, error under 1.2e-9).
function zOf(p) {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const lo = 0.02425;
  if (p < lo) {
    const q = Math.sqrt(-2 * Math.log(p));
    return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }
  if (p > 1 - lo) return -zOf(1 - p);
  const q = p - 0.5, r = q * q;
  return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
}

const alpha = arg("alpha", 0.05);
const power = arg("power", 0.8);
const lift = arg("lift");
const arms = arg("arms", 2);
const traffic = arg("traffic");
const baseline = arg("baseline");
const mean = arg("mean");
const sd = arg("sd");

if (lift === undefined || lift <= 0) fail("--lift is required and must be above 0");
if (alpha <= 0 || alpha >= 1 || power <= 0 || power >= 1) fail("--alpha and --power must be between 0 and 1");
if (arms < 2) fail("--arms must be at least 2");

const zA = zOf(1 - alpha / 2);
const zB = zOf(power);
let perArm;
let kind;

if (baseline !== undefined) {
  const p1 = baseline, p2 = baseline + lift;
  if (p1 <= 0 || p2 >= 1) fail("--baseline and --baseline + --lift must be between 0 and 1");
  const pbar = (p1 + p2) / 2;
  const top = zA * Math.sqrt(2 * pbar * (1 - pbar)) + zB * Math.sqrt(p1 * (1 - p1) + p2 * (1 - p2));
  perArm = (top * top) / (lift * lift);
  kind = `rate ${(p1 * 100).toFixed(2)}% to ${(p2 * 100).toFixed(2)}%`;
} else if (mean !== undefined && sd !== undefined) {
  if (sd <= 0) fail("--sd must be above 0");
  perArm = (2 * (zA + zB) ** 2 * sd * sd) / (lift * lift);
  kind = `mean ${mean} to ${mean + lift} (sd ${sd})`;
} else {
  fail("give --baseline for a rate, or --mean and --sd for anything else");
}

perArm = Math.ceil(perArm);
const total = perArm * arms;
console.log(`Metric:       ${kind}`);
console.log(`Settings:     alpha ${alpha} two-sided, power ${power}, ${arms} arms`);
console.log(`Per arm:      ${perArm.toLocaleString("en-US")} users`);
console.log(`In total:     ${total.toLocaleString("en-US")} users`);
if (traffic !== undefined && traffic > 0) {
  const weeks = total / traffic;
  console.log(`Time to run:  about ${weeks.toFixed(1)} weeks at ${traffic.toLocaleString("en-US")} users a week`);
}
console.log("Note:         several arms or several metrics need a stricter alpha (split it between them).");
