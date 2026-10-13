// Renames the abbreviated CSS class prefixes to full words, in every .jsx and
// .css file under src. Run from the project folder:
//   node unify-classes.mjs
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";

// Longest/most specific first. "ur" becomes utility-rail-bar, because the
// name utility-rail__scenario already exists for another style.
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
    // block__element, block--modifier, block-something (ids and classes)
    result = result.replace(
      new RegExp(`(?<![\\w-])${oldName}(?=__|--[a-z]|-[a-z])`, "g"),
      newName,
    );

    // CSS variables such as --cft-green
    result = result.replace(
      new RegExp(`(?<=--)${oldName}(?=-[a-z])`, "g"),
      newName,
    );

    if (extension === ".css") {
      // .block { ... }, .block:hover, .block, ...
      result = result.replace(
        new RegExp(`\\.${oldName}(?![\\w-])`, "g"),
        `.${newName}`,
      );
    } else {
      // className="block ...", className={`block ...`}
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

// Anything that still looks like an old bare class name is listed for a look.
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
