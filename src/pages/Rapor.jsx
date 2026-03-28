import { useState, useEffect } from "react";
import { ADU_DERSLER, YETKINLIK_ETIKETLERI } from "../data/demoData";
import "./Rapor.css";

export default function Rapor({ sektor, konusmalar, onYenidenBasla }) {
  const [analiz, setAnaliz] = useState(null);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState(null);
  const [onerilen, setOnerilen] = useState([]);

  useEffect(() => {
    analizYap();
  }, []);

  const analizYap = async () => {
    try {
      const res = await fetch("/.netlify/functions/analiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          konusmalar,
          sektor: sektor.ad,
          beklenenYetkinlikler: sektor.beklenenYetkinlikler,
        }),
      });
      const data = await res.json();
      if (data.hata) throw new Error(data.hata);

      setAnaliz(data.analiz);
      dersleriEsle(data.analiz.eksikYetkinlikler);
    } catch (e) {
      setHata(e.message);
    } finally {
      setYukleniyor(false);
    }
  };

  const dersleriEsle = (eksikler) => {
    if (!eksikler?.length) return;
    const onerilenDersler = ADU_DERSLER.filter((d) =>
      d.yetkinlikler.some((y) => eksikler.includes(y))
    ).slice(0, 4);
    setOnerilen(onerilenDersler);
  };

  const puanRengi = (p) => {
    if (p >= 75) return "var(--success)";
    if (p >= 50) return "var(--warning)";
    return "var(--danger)";
  };

  const genelPuanRengi = (p) => {
    if (p >= 75) return "#10b981";
    if (p >= 50) return "#f59e0b";
    return "#ef4444";
  };

  if (yukleniyor) {
    return (
      <div className="rapor-yukluyor fade-in">
        <div className="yukluyor-ikon">⬡</div>
        <h2>Mülakat analiz ediliyor...</h2>
        <p>Yapay zeka yetkinliklerini değerlendiriyor ve ADÜ derslerini eşleştiriyor.</p>
        <div className="yukluyor-bar">
          <div className="yukluyor-dolu" />
        </div>
      </div>
    );
  }

  if (hata) {
    return (
      <div className="rapor-hata fade-in">
        <p>⚠️ {hata}</p>
        <button className="btn btn-primary" onClick={analizYap}>Tekrar Dene</button>
      </div>
    );
  }

  return (
    <div className="rapor-sayfa fade-in">
      {/* BAŞLIK */}
      <div className="rapor-baslik">
        <p className="rapor-etiket">Mülakat Raporu · {sektor.ad}</p>
        <h1 className="rapor-h1">Yetkinlik Analizin</h1>
      </div>

      {/* GENEL PUAN */}
      <div className="genel-puan-kart kart">
        <div className="genel-puan-sol">
          <div
            className="puan-daire"
            style={{ "--renk": genelPuanRengi(analiz.genelPuan) }}
          >
            <span>{analiz.genelPuan}</span>
            <small>/100</small>
          </div>
        </div>
        <div className="genel-puan-sag">
          <h2>Genel Skor</h2>
          <p>{analiz.ozet}</p>
          <div className="guc-zaaf-satirlar">
            {analiz.gucluYonler?.map((g, i) => (
              <div key={i} className="guc-item">✅ {g}</div>
            ))}
            {analiz.gelisimAlanlari?.map((g, i) => (
              <div key={i} className="zaaf-item">⚡ {g}</div>
            ))}
          </div>
        </div>
      </div>

      {/* YETKİNLİK ÇUBUKLARI */}
      <div className="yetkinlik-bolum kart">
        <h2 className="bolum-baslik">Yetkinlik Haritası</h2>
        <div className="yetkinlik-listesi">
          {sektor.beklenenYetkinlikler.map((y) => {
            const puan = analiz.yetkinlikPuanlari?.[y] ?? 50;
            return (
              <div key={y} className="yetkinlik-satir">
                <span className="yetkinlik-ad">{YETKINLIK_ETIKETLERI[y] || y}</span>
                <div className="yetkinlik-bar-kapsam">
                  <div
                    className="yetkinlik-bar-dolu"
                    style={{
                      width: `${puan}%`,
                      background: puanRengi(puan),
                    }}
                  />
                </div>
                <span className="yetkinlik-puan" style={{ color: puanRengi(puan) }}>
                  {puan}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* GAP ANALİZİ + DERS ÖNERİLERİ */}
      {onerilen.length > 0 && (
        <div className="dersler-bolum kart">
          <h2 className="bolum-baslik">
            📚 ADÜ Ders Önerileri
            <span className="bolum-alt-yazi">Eksik yetkinliklerini kapatmak için</span>
          </h2>
          <div className="dersler-grid">
            {onerilen.map((d) => (
              <div key={d.kod} className="ders-kart">
                <div className="ders-kod">{d.kod}</div>
                <div className="ders-bilgi">
                  <h4>{d.ad}</h4>
                  <p>{d.bolum} · {d.kredi} Kredi</p>
                  <div className="ders-etiketler">
                    {d.yetkinlikler.map((y) => (
                      <span key={y} className="ders-etiket">
                        {YETKINLIK_ETIKETLERI[y] || y}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AKSIYON */}
      <div className="rapor-aksiyon">
        <button className="btn btn-ghost" onClick={onYenidenBasla}>
          ← Yeni Mülakat
        </button>
        <button className="btn btn-primary" onClick={() => window.print()}>
          📄 Raporu İndir
        </button>
      </div>
    </div>
  );
}
