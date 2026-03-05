const path = require('path');
const fs = require('fs');
const reporter = require('cucumber-html-reporter');

const jsonFile = path.join(process.cwd(), 'reports', 'cucumber.json');
const reportPath = path.join(process.cwd(), 'reports', 'cucumber-report.html');

if (!fs.existsSync(jsonFile)) {
    console.error(`❌ JSON report not found: ${jsonFile}`);
    console.error('Run "npm test" first to generate reports/cucumber.json');
    process.exit(1);
}

const options = {
    theme: 'bootstrap',
    jsonFile,
    output: reportPath,
    reportSuiteAsScenarios: true,
    scenarioTimestamp: true,
    launchReport: false
};

reporter.generate(options);
console.log(`✅ HTML report generated: ${reportPath}`);