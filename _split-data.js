const fs = require('fs');
const path = require('path');

const content = fs.readFileSync('public/js/interactive-story-data.js', 'utf-8');

// 找到所有话题 key
const topicRegex = /"([\w-]+)":\s*\{/g;
let match;
const topics = [];

while ((match = topicRegex.exec(content)) !== null) {
    const key = match[1];
    const startBrace = match.index + match[0].length - 1;

    // 括号匹配，找对应的 }
    let depth = 1;
    let pos = startBrace + 1;
    let inString = false;
    let stringChar = '';
    let escape = false;
    let inBacktick = false;

    while (pos < content.length && depth > 0) {
        const ch = content[pos];

        if (escape) {
            escape = false;
        } else if (ch === '\\') {
            escape = true;
        } else if (inBacktick) {
            if (ch === '`' && !escape) inBacktick = false;
        } else if (inString) {
            if (ch === stringChar) inString = false;
        } else if (ch === '"' || ch === "'") {
            inString = true;
            stringChar = ch;
        } else if (ch === '`') {
            inBacktick = true;
        } else if (ch === '{') {
            depth++;
        } else if (ch === '}') {
            depth--;
        }

        pos++;
    }

    const topicContent = content.substring(startBrace, pos);
    const titleMatch = topicContent.match(/title:\s*"([^"]+)"/);
    const title = titleMatch ? titleMatch[1] : key;

    const output = `// 互动故事数据：${title}
export default ${topicContent};
`;

    const dir = 'public/js/interactive-story';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    const filePath = path.join(dir, key + '.js');
    fs.writeFileSync(filePath, output, 'utf-8');
    console.log(`Written: ${key}.js (${Buffer.byteLength(output, 'utf-8')} bytes)`);
}

console.log(`\nDone! ${topics.length} topic files created.`);
