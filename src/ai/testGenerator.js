const AIHelper = require('../utils/aiHelper');
const fs = require('fs');
const path = require('path');
const prompts = require('./promptTemplates');

class AITestGenerator {
    static async generate(requirement) {
        const content = await AIHelper.ask(prompts.featurePrompt(requirement));

        console.log("AI Yanıtı:\n", content);

        // Parse fenced blocks where the first non-empty line inside the block is:
        // FILE: <relative/path>
        const fencedBlockRegex = /```(\w+)\n([\s\S]*?)```/g;

        const blocks = [];
        let m;

        while ((m = fencedBlockRegex.exec(content)) !== null) {
            const rawBody = (m[2] || '').trim();
            const lines = rawBody.split(/\r?\n/);
            const firstNonEmptyIndex = lines.findIndex((l) => l.trim().length > 0);
            if (firstNonEmptyIndex === -1) continue;

            const headerLine = lines[firstNonEmptyIndex].trim();
            const headerMatch = headerLine.match(/^FILE:\s*(.+)$/);
            if (!headerMatch) continue;

            const filePath = headerMatch[1].trim();
            const body = lines.slice(firstNonEmptyIndex + 1).join('\n').trim();

            blocks.push({ filePath, body });
        }

        const EXPECTED_BLOCKS = 6;

        if (blocks.length !== EXPECTED_BLOCKS) {
            console.error(`❌ AI response format hatası. ${EXPECTED_BLOCKS} blok bekleniyordu, bulunan: ${blocks.length}`);
            console.error(`Beklenen format: ${EXPECTED_BLOCKS} adet fenced code block ve her birinin içinde "FILE: <path>" satırı`);
            return;
        }

        const written = [];

        for (const b of blocks) {
            const absPath = path.join(__dirname, '..', '..', b.filePath);

            fs.mkdirSync(path.dirname(absPath), { recursive: true });
            fs.writeFileSync(absPath, b.body);

            written.push(b.filePath);
        }

        console.log("✅ AI test files generated (overwritten if existed):");
        written.forEach((p) => console.log(p));
    }
}

module.exports = AITestGenerator;