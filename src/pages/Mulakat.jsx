import { useState, useEffect, useRef } from "react";
import "./Mulakat.css";

const MAX_SORU = 5;

export default function Mulakat({ sektor, onBitis, onGeri }) {
  const [mesajlar, setMesajlar] = useState([]);
  const [girdi, setGirdi] = useState("");
  const [yukleniyor, setYukleniyor] = useState(false);
  const [soruSayisi, setSoruSayisi] = useState(0);
  const [bitti, setBitti] = useState(false);
  const altRef = useRef(null);

  useEffect(() => {
    // Mülakatı AI ile başlat
    aiMesajiGonder("Merhaba, mülakata başlamaya hazırım.", "baslangic");
  }, []);

  useEffect(() => {
    altRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [mesajlar]);

  const aiMesajiGonder = async (kullaniciMesaji, asama = "devam") => {
    setYukleniyor(true);
    const yeniMesajlar = kullaniciMesaji
      ? [...mesajlar, { rol: "kullanici", icerik: kullaniciMesaji }]
      : mesajlar;

    if (kullaniciMesaji && asama !== "baslangic") {
      setMesajlar(yeniMesajlar);
    }

    try {
      const res = await fetch("/.netlify/functions/mulakat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mesaj: kullaniciMesaji,
          gecmis: asama === "baslangic" ? [] : yeniMesajlar,
          sektor: sektor.ad,
          asama,
        }),
      });

      const data = await res.json();
      const aiMesaj = { rol: "ai", icerik: data.yanit };
      const guncellenenMesajlar =
        asama === "baslangic"
          ? [aiMesaj]
          : [...yeniMesajlar, aiMesaj];

      setMesajlar(guncellenenMesajlar);
      setSoruSayisi((prev) => prev + 1);
    } catch {
      setMesajlar((prev) => [
        ...prev,
        { rol: "ai", icerik: "Bağlantı hatası oluştu. Lütfen tekrar dene." },
      ]);
    } finally {
      setYukleniyor(false);
    }
  };

  const gonder = async () => {
    if (!girdi.trim() || yukleniyor || bitti) return;
    const mesaj = girdi.trim();
    setGirdi("");

    const yeniSoru = soruSayisi + 1;
    const asama = yeniSoru >= MAX_SORU ? "bitis" : "devam";

    await aiMesajiGonder(mesaj, asama);

    if (yeniSoru >= MAX_SORU) {
      setBitti(true);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      gonder();
    }
  };

  const analizeBas = () => {
    onBitis(mesajlar);
  };

  const ilerlemeYuzdesi = Math.min((soruSayisi / MAX_SORU) * 100, 100);

  return (
    <div className="mulakat-sayfa fade-in">
      <div className="mulakat-ust">
        <button className="btn btn-ghost btn-kucuk" onClick={onGeri}>
          ← Geri
        </button>
        <div className="mulakat-sektor-etiket">
          <span>{sektor.ikon}</span>
          <span>{sektor.ad} Mülakatı</span>
        </div>
        <div className="ilerleme-kapsayici">
          <div className="ilerleme-bar">
            <div className="ilerleme-dolu" style={{ width: `${ilerlemeYuzdesi}%` }} />
          </div>
          <span className="ilerleme-yazi">{soruSayisi}/{MAX_SORU}</span>
        </div>
      </div>

      <div className="chat-alan">
        {mesajlar.map((m, i) => (
          <div key={i} className={`mesaj-satir ${m.rol}`} style={{ animationDelay: `${i * 0.05}s` }}>
            {m.rol === "ai" && (
              <div className="ai-avatar">
                <span>⬡</span>
              </div>
            )}
            <div className={`mesaj-balonu ${m.rol}`}>
              <p>{m.icerik}</p>
            </div>
          </div>
        ))}

        {yukleniyor && (
          <div className="mesaj-satir ai">
            <div className="ai-avatar"><span>⬡</span></div>
            <div className="mesaj-balonu ai yukluyor">
              <span /><span /><span />
            </div>
          </div>
        )}

        <div ref={altRef} />
      </div>

      {bitti ? (
        <div className="bitis-kutusu fade-in">
          <div className="bitis-ikon">✅</div>
          <p>Mülakat tamamlandı! Yetkinlik analizini görmek için devam et.</p>
          <button className="btn btn-primary" onClick={analizeBas}>
            Raporumu Gör →
          </button>
        </div>
      ) : (
        <div className="girdi-alan">
          <textarea
            value={girdi}
            onChange={(e) => setGirdi(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Yanıtını yaz... (Enter ile gönder)"
            rows={2}
            disabled={yukleniyor || soruSayisi === 0}
          />
          <button
            className="btn btn-primary gonder-btn"
            onClick={gonder}
            disabled={!girdi.trim() || yukleniyor || soruSayisi === 0}
          >
            Gönder
          </button>
        </div>
      )}
    </div>
  );
}
