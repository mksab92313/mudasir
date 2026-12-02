command({
    pattern: "vv",
    desc: "VV command",
    category: "fun",
    filename: __filename
},
async (m, text, { conn }) => {
    await conn.sendMessage(m.chat, {
        text: "VV 😎"
    }, { quoted: m });
});
