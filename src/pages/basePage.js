const selfHealing = require('../utils/selfHealing')

class BasePage {
    constructor(page) {
        this.page = page
    }

    async click(selector) {
        try {
            await this.page.click(selector)
        } catch (err) {
            const healed = await selfHealing.heal(selector, this.page)
            await this.page.click(healed)
        }
    }

    async fill(selector, value) {
        try {
            await this.page.fill(selector, value)
        } catch (err) {
            const healed = await selfHealing.heal(selector, this.page)
            await this.page.fill(healed, value)
        }
    }
}

module.exports = BasePage