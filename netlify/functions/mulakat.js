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
    const { mesaj, gecmis, sektor, asama } = JSON.parse(event.body);
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "AIzaSyDIcFFjyINjUmGcxU7ihu5dvtGf7NGg72U");
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const sistemPrompt = `Sen NextStep platformunun kariyer koçusun. ADÜ (Aydın Adnan Menderes Üniversitesi) öğrencilerinin ${sektor} sektörüne hazırlanmalarına yardım ediyorsun.

GÖREVIN: Öğrenciyle STAR tekniğine göre (Durum, Görev, Eylem, Sonuç) kısa ve etkili bir mülakat simülasyonu yap.

KURALLAR:
- Türkçe konuş, samimi ve motive edici ol
- Her seferinde SADECE 1 soru sor
- Sorular gerçek iş mülakatlarından olsun
- ${asama === "baslangic" ? "Bu ilk sorudur, kendini kısaca tanıt ve ilk soruyu sor." : ""}
- ${asama === "bitis" ? "Bu son yanıttır. Artık soru sorma. Öğrenciye teşekkür et ve değerlendirme için hazır olduğunu söyle. JSON ÇIKTISI VERME." : ""}
- Maksimum 3-4 cümle yaz
- Doğal konuş, robot gibi değil`;

    const chat = model.startChat({
      history: gecmis.map((m) => ({
        role: m.rol === "ai" ? "model" : "user",
        parts: [{ text: m.icerik }],
      })),
      systemInstruction: sistemPrompt,
    });

    const result = await chat.sendMessage(mesaj);
    const yanit = result.response.text();

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ yanit }),
    };
  } catch (err) {
    console.error(err);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ hata: "AI servisi şu an yanıt vermiyor." }),
    };
  }
};
