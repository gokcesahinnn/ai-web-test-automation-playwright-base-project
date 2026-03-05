const { chromium, firefox, webkit } = require('playwright')
const config = require('../../config/config')

class DriverFactory {

    static async init() {
        const browserType = {
            chromium,
            firefox,
            webkit
        }[config.browser]

        this.browser = await browserType.launch({
            headless: config.headless
        })

        this.context = await this.browser.newContext()
        this.page = await this.context.newPage()

        return this.page
    }

    static async close() {
        if (this.browser) await this.browser.close()
    }
}

module.exports = DriverFactory