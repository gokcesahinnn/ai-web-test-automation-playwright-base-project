const { Before, After } = require('@cucumber/cucumber');
const { chromium } = require('playwright');
const config = require('../../config/config');
const fs = require('fs');
const path = require('path');

Before(async function () {
    this.browser = await chromium.launch({ headless: config.headless });
    this.page = await this.browser.newPage();
});

After(async function (scenario) {
    // Screenshot klasörü
    const screenshotsDir = path.join(process.cwd(), 'screenshots');

    // Klasör yoksa oluştur
    if (!fs.existsSync(screenshotsDir)) {
        fs.mkdirSync(screenshotsDir, { recursive: true });
    }

    if (this.page) {
        if (scenario.result.status === 'FAILED') {
            const timestamp = Date.now();
            const fileName = `screenshot_${timestamp}.png`;
            const filePath = path.join(screenshotsDir, fileName);

            const screenshot = await this.page.screenshot({ path: filePath });
            this.attach(screenshot, 'image/png');

            console.log(`❌ Screenshot saved: ${filePath}`);
        }

        await this.browser.close();
    }
});