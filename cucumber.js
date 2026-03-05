const config = require('./config/config')

module.exports = {
    default: {
        require: [
            'src/steps/*.js',
            'src/hooks/*.js'
        ],
        format: [
            'progress',
            'json:reports/cucumber.json'
        ],
        parallel: config.parallel,
        paths: [
            'src/features/*.feature'
        ]
    }
}