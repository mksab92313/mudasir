
command({
    pattern: "vv",
    desc: "Resend normal image or video",
    category: "fun",
    filename: __filename
},
async (m, text, { conn }) => {
    try {
        if (!m.quoted) {
            return await conn.sendMessage(m.chat, {
                text: "Please reply to a normal image or video with .vv"
            }, { quoted: m });
        }

        const q = m.quoted;
        const msg = q.message || {};
        
        const media =
            msg.imageMessage ||
            msg.videoMessage;

        if (!media) {
            return await conn.sendMessage(m.chat, {
                text: "Normal image or video not found."
            }, { quoted: m });
        }

        const type = msg.imageMessage
            ? "image"
            : "video";

        const buffer = await q.download();

        if (!buffer) {
            throw new Error("Media download failed");
        }

        await conn.sendMessage(m.chat, {
            [type]: buffer,
            caption: media.caption || "MUDASIR MD"
        }, { quoted: m });

    } catch (error) {
        console.error("VV ERROR:", error);

        await conn.sendMessage(m.chat, {
            text: "Media Error: " + error.message
        }, { quoted: m });
    }
});
        
