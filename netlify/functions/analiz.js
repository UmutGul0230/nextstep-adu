const { GoogleGenerativeAI } = require("@google/generative-ai");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Content-Type": "application/json",
  };

  try {
    const { konusmalar, sektor, beklenenYetkinlikler } = JSON.parse(event.body);
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "AIzaSyDIcFFjyINjUmGcxU7ihu5dvtGf7NGg72U");
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const transkript = konusmalar
      .map((m) => `${m.rol === "ai" ? "Mülakat Uzmanı" : "Öğrenci"}: ${m.icerik}`)
      .join("\n");

    const prompt = `Aşağıdaki mülakat transkriptini analiz et. Öğrenci ${sektor} sektörüne başvurdu.

TRANSKRIPT:
${transkript}

Beklenen yetkinlikler: ${beklenenYetkinlikler.join(", ")}

SADECE aşağıdaki JSON formatında yanıt ver, başka hiçbir şey yazma:
{
  "genelPuan": <0-100 arası sayı>,
  "ozet": "<2-3 cümle genel değerlendirme>",
  "gucluYonler": ["<güçlü yön 1>", "<güçlü yön 2>"],
  "gelisimAlanlari": ["<gelişim alanı 1>", "<gelişim alanı 2>"],
  "yetkinlikPuanlari": {
    "problem-çözme": <0-100>,
    "algoritmik-düşünme": <0-100>,
    "takım-çalışması": <0-100>,
    "öğrenme-hızı": <0-100>,
    "iletişim": <0-100>,
    "analitik-düşünme": <0-100>,
    "dikkat-ayrıntı": <0-100>,
    "yaratıcılık": <0-100>,
    "zaman-yönetimi": <0-100>,
    "uyum-yeteneği": <0-100>,
    "empati": <0-100>,
    "dürüstlük": <0-100>
  },
  "eksikYetkinlikler": ["<sektör için eksik yetkinlik 1>", "<eksik yetkinlik 2>"]
}`;

    const result = await model.generateContent(prompt);
    let yanit = result.response.text().trim();

    // JSON temizle
    yanit = yanit.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
    const analiz = JSON.parse(yanit);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ analiz }),
    };
  } catch (err) {
    console.error(err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ hata: "Analiz yapılamadı." }),
    };
  }
};
