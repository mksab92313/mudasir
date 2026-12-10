
import { cmd } from "../command.js";
import yts from "yt-search";
import axios from "axios";

cmd({
    pattern: "play",
    alias: ["song", "music"],
    desc: "Search and play songs",
    category: "download",
    filename: __filename
},
async (m, text, { conn }) => {
    try {
        if (!text) {
            return await conn.sendMessage(m.chat, {
                text: "🎵 Please enter song name!\n\nExample: .play Atif Aslam"
            }, { quoted: m });
        }

        await conn.sendMessage(m.chat, {
            text: "🔎 Searching your song..."
        }, { quoted: m });

        const search = await yts(text);
        const song = search.videos?.[0];

        if (!song) {
            return await conn.sendMessage(m.chat, {
                text: "❌ Song not found!"
            }, { quoted: m });
        }

        await conn.sendMessage(m.chat, {
            image: { url: song.thumbnail },
            caption:
                `🎵 *MUDASIR MD MUSIC PLAYER*\n\n` +
                `📌 Title: ${song.title}\n` +
                `👤 Artist/Channel: ${song.author.name}\n` +
                `⏱️ Duration: ${song.timestamp}\n` +
                `🔗 Link: ${song.url}\n\n` +
                `⏳ Preparing audio...`
        }, { quoted: m });

        return await conn.sendMessage(m.chat, {
            text: "Song found! Please connect a reliable, authorized audio-download provider to enable audio delivery."
        }, { quoted: m });

    } catch (error) {
        console.error("PLAY ERROR:", error);

        await conn.sendMessage(m.chat, {
            text: "❌ Play Error: " + error.message
        }, { quoted: m });
    }
});
        
