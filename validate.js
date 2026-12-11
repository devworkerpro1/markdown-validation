const fs = require("fs");
const path = require("path");

const files = fs.readdirSync(__dirname).filter((f) => f.endsWith(".md"));
let hasErrors = false;

console.log("Running Markdown validation...");

files.forEach((file) => {
  const content = fs.readFileSync(path.join(__dirname, file), "utf8");
  const lines = content.split("\n");

  lines.forEach((line, index) => {
    if (/^#+[^#\s]/.test(line)) {
      console.error(
        `❌ Error in ${file} on line ${index + 1}: Missing space after '#' -> ${line.trim()}`,
      );
      hasErrors = true;
    }
  });
});

if (hasErrors) {
  process.exit(1);
} else {
  console.log(`✔ Success: All markdown headers are correctly formatted!`);
}
