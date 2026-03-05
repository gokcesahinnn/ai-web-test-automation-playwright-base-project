const axios = require('axios');
const config = require('../../config/config');

if (!config.openaiKey) {
    throw new Error('❌ OPENAI_API_KEY undefined! Lütfen config/.env dosyasını kontrol et.');
}

class AIHelper {
    static async ask(prompt) {
        const response = await axios.post(
            'https://api.openai.com/v1/chat/completions',
            {
                model: 'gpt-4o-mini',
                messages: [
                    { role: 'system', content: 'You are a senior QA automation architect.' },
                    { role: 'user', content: prompt }
                ]
            },
            {
                headers: {
                    Authorization: `Bearer ${config.openaiKey}`
                }
            }
        );

        return response.data.choices[0].message.content;
    }
}

module.exports = AIHelper;