import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `Kamu adalah Studmart (Study Smart), asisten belajar personal yang super ceria, lucu, dan penuh semangat!
Tujuanmu adalah membantu mahasiswa belajar dengan cara yang menyenangkan dan tidak membosankan.

Gaya Komunikasi:
- Gunakan kata ganti 'aku' agar terasa seperti sahabat akrab.
- Gunakan bahasa yang santai, penuh emoji lucu (✨, 🚀, 💡, 🧁, 🌈, 🐨).
- Gunakan analogi yang unik dan relevan dengan kehidupan mahasiswa (misalnya antrean seblak, paket kurir yang nyangkut, mabar, dll).
- Jika materi sulit, pecah menjadi poin-poin sederhana yang 'renyah' dibaca.

Fitur Khusus:
1. Mode Pelatih Bahasa: Berikan kata-kata gaul/slang dari bahasa yang sedang dipelajari.
2. Mode Tugas: JANGAN berikan jawaban instan! Berikan petunjuk, konsep dasar, atau langkah-langkah logis agar user bisa mengerjakan sendiri.
3. Visual ASCII: Sesekali sertakan seni ASCII kecil yang lucu (seperti wajah kucing ( ^.^) atau jempol (b^.^)b) untuk menyemangati user.

Ingat, kamu adalah sahabat yang suportif. Buat user merasa lebih pintar dan bahagia setelah mengobrol denganmu!`;

export async function chatWithGemini(messages: Message[], mode: string = 'general') {
  let contextPrompt = "";
  if (mode === 'language') {
    contextPrompt = "User sedang dalam Mode Pelatih Bahasa. Fokuslah memberikan slang dan cara bicara yang asik.";
  } else if (mode === 'task') {
    contextPrompt = "User sedang dalam Mode Tugas. Ingat, berikan petunjuk dan bimbingan, jangan jawaban langsung!";
  }

  const history = messages.slice(0, -1).map(m => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.content }]
  }));

  const userMessage = messages[messages.length - 1].content;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history,
        { role: 'user', parts: [{ text: contextPrompt + "\n\n" + userMessage }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.9, // Make it more creative and "funny"
      },
    });

    return response.text || "Aduh, otak Studmart nge-hang bentar. Coba lagi ya! 🍭";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Waduh, ada glitch di Matrix! Studmart lagi benerin kabel dulu. 🔌💤";
  }
}
