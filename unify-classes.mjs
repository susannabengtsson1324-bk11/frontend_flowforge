import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";

const RENAMES = [
  ["sb-cal", "sidebar-calendar"],
  ["sb", "sidebar"],
  ["cft", "cash-flow-timeline"],
  ["cf", "cash-flow"],
  ["lac", "loan-amortization-chart"],
  ["sg", "spreadsheet-grid"],
  ["lw", "loan-workbench"],
  ["lb", "loan-builder"],
  ["ls", "loan-spotlight"],
  ["cs", "capital-studio"],
  ["pc", "parameter-console"],
  ["vm", "valuation-matrix"],
  ["ur", "utility-rail-bar"],
  ["rb", "request-builder"],
  ["ss", "scenario-summary"],
  ["nf", "page-not-found"],
  ["ab", "app-branding"],
  ["eb", "error-boundary"],
  ["ia", "investment-allocation"],
];

function walk(folder) {
  return readdirSync(folder).flatMap((name) => {
    const path = join(folder, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

function rename(text, extension) {
  let result = text;

  for (const [oldName, newName] of RENAMES) {
    result = result.replace(
      new RegExp(`(?<![\\w-])${oldName}(?=__|--[a-z]|-[a-z])`, "g"),
      newName,
    );

    result = result.replace(
      new RegExp(`(?<=--)${oldName}(?=-[a-z])`, "g"),
      newName,
    );

    if (extension === ".css") {
      result = result.replace(
        new RegExp(`\\.${oldName}(?![\\w-])`, "g"),
        `.${newName}`,
      );
    } else {
      result = result.replace(
        new RegExp(
          `(className\\s*=\\s*\\{?\\s*["'\`])${oldName}(?![\\w-])`,
          "g",
        ),
        `$1${newName}`,
      );
    }
  }

  return result;
}

let changed = 0;
for (const path of walk("src")) {
  const extension = extname(path);
  if (extension !== ".jsx" && extension !== ".css") continue;

  const before = readFileSync(path, "utf8");
  const after = rename(before, extension);

  if (after !== before) {
    writeFileSync(path, after);
    changed += 1;
    console.log("updated", path);
  }
}
console.log(`Done. ${changed} files updated.`);

const OLD = RENAMES.map(([oldName]) => oldName).join("|");
const leftover = new RegExp(`(?<![\\w.-])(${OLD})(?![\\w-])`);
for (const path of walk("src")) {
  if (extname(path) !== ".jsx") continue;
  readFileSync(path, "utf8")
    .split("\n")
    .forEach((line, index) => {
      if (/class/i.test(line) && leftover.test(line)) {
        console.log(`check ${path}:${index + 1}: ${line.trim()}`);
      }
    });
}
