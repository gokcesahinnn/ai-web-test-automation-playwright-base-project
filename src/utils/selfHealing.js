const AIHelper = require('./aiHelper')

class SelfHealing {

    static async heal(brokenSelector, page) {

        const dom = await page.content()

        const suggestion = await AIHelper.ask(`
Broken selector: ${brokenSelector}
DOM:
${dom}

Return ONLY a valid Playwright selector.
`)

        return suggestion.trim()
    }
}

module.exports = SelfHealing