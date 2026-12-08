// One-Shot TypeScript Prompt Formula — writes the reusable prompt formula
// a developer hands to an AI coding agent to ship a clean, zero-bug
// TypeScript app in a single pass.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const FORMULA = `You are a senior TypeScript engineer. Build [APP] — a [TYPE] app. Stack: [STACK]. Features: [FEATURES].

NON-NEGOTIABLE RULES
1. Strict types: tsconfig strict on. Type everything. No any, no type casts, no @ts-ignore, no eslint-disable. If a type is unclear, define it.
2. Errors are values: every failure returns a typed Result or throws a named error with context. Never swallow an error; never log-and-continue.
3. Tests first: one test per behaviour — happy path, edge case, failure case. Nothing ships untested.
4. Small pure functions, one job each. No dead code, no TODOs, no stubs.

PROOF BEFORE SHIPPED
Run npm run build, npm run lint and npm test. All three must pass with zero errors and zero warnings. Paste the full passing output as your proof. Any failure: fix the cause, then re-run all three from scratch. Never ship on a red gate.

REUSE: change only [APP], [TYPE], [STACK] and [FEATURES]. For a throwaway prototype, keep rules 1-2 and replace rule 3 with one smoke test.`;

const out = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(resolve(out)), { recursive: true });
writeFileSync(out, FORMULA, "utf8");
