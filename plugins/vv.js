command({
    pattern: "vv",
    desc: "View Once ko dobara bhejna",
    category: "fun",
    filename: __filename
},
async (m, text, { conn }) => {
    try {
        if (!m.quoted) {
            return await conn.sendMessage(m.chat, { 
                text: "View Once wali photo / video par reply kar ke *.vv* likho!" 
            }, { quoted: m });
        }

        let q = m.quoted;
        let msg = q.message?.viewOnceMessageV2?.message 
               || q.message?.viewOnceMessage?.message;

        if (!msg) {
            return await conn.sendMessage(m.chat, { 
                text: "Ye View Once message nahi hai! Pehle View Once wali photo par reply karo." 
            }, { quoted: m });
        }

        let type = Object.keys(msg)[0];
        let media = await conn.downloadAndSaveMediaMessage({
            key: q.key,
            message: { [type]: msg[type] }
        });

        let caption = msg[type]?.caption || "";

        if (type.includes("image")) {
            await conn.sendMessage(m.chat, { image: { url: media }, caption: caption || "MAFIA X MD 👑" }, { quoted: m });
        } else if (type.includes("video")) {
            await conn.sendMessage(m.chat, { video: { url: media }, caption: caption || "MAFIA X MD 👑" }, { quoted: m });
        } else if (type.includes("audio")) {
            await conn.sendMessage(m.chat, { audio: { url: media }, mimetype: "audio/mp4" }, { quoted: m });
        }

    } catch (e) {
        console.log(e);
        await conn.sendMessage(m.chat, { text: "Error aa gaya: " + e.message }, { quoted: m });
    }
});
