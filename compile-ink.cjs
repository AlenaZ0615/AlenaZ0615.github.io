// 编译 .ink 故事文件为 .json
const { Compiler } = require("./node_modules/inkjs/dist/ink-full.js");
const fs = require("fs");
const path = require("path");

const srcDir = "public/ink-stories";
const files = fs.readdirSync(srcDir).filter(f => f.endsWith(".ink"));

for (const file of files) {
  const src = path.join(srcDir, file);
  const inkText = fs.readFileSync(src, "utf-8");
  const compiler = new Compiler(inkText);
  const json = compiler.Compile().ToJson();
  const out = path.join(srcDir, file.replace(".ink", ".json"));
  fs.writeFileSync(out, json, "utf-8");
  console.log(`  ✓ ${file} → ${path.basename(out)}`);
}

console.log(`\n编译完成，共 ${files.length} 个故事`);
