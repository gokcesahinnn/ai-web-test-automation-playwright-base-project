require('dotenv').config({ path: __dirname + '/.env' })

module.exports = {
    baseUrl: process.env.BASE_URL,
    headless: process.env.HEADLESS === 'true',
    browser: process.env.BROWSER || 'chromium',
    parallel: parseInt(process.env.PARALLEL) || 1,
    openaiKey: process.env.OPENAI_API_KEY
}