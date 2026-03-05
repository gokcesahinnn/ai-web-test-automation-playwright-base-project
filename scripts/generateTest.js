const AITestGenerator = require('../src/ai/testGenerator')

const requirement = process.argv.slice(2).join(" ")

if (!requirement) {
    console.log("Requirement giriniz.")
    process.exit(1)
}

AITestGenerator.generate(requirement)