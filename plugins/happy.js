const { command } = require('../lib');

command({
    pattern: "happy",
    desc: "Happy action",
    category: "fun",
    filename: __filename
},
async (m, text, { conn }) => {
    await conn.sendMessage(m.chat, {
        text: `😊 ${m.pushName} is feeling happy! 🎉`
    }, { quoted: m });
});
