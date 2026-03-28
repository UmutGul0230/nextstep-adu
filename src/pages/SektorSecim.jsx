import { useState } from "react";
import { SEKTORLER } from "../data/demoData";
import "./SektorSecim.css";

export default function SektorSecim({ onSec }) {
  const [hover, setHover] = useState(null);

  return (
    <div className="sektor-sayfa fade-in">
      <div className="sektor-baslik">
        <p className="sektor-etiket">ADÜ Kariyer Asistanı</p>
        <h1 className="sektor-h1">
          Hangi sektörde<br />
          <span className="vurgulu">kariyer hedefliyorsun?</span>
        </h1>
        <p className="sektor-aciklama">
          Yapay zeka destekli simülasyon mülakatına başlamadan önce hedef sektörünü seç.
          Mülakat sonunda sana özel yetkinlik raporu ve ADÜ ders önerileri sunulacak.
        </p>
      </div>

      <div className="sektor-grid">
        {SEKTORLER.map((s, i) => (
          <button
            key={s.id}
            className={`sektor-kart ${hover === s.id ? "hover" : ""}`}
            onClick={() => onSec(s)}
            onMouseEnter={() => setHover(s.id)}
            onMouseLeave={() => setHover(null)}
            style={{ animationDelay: `${i * 0.07}s` }}
          >
            <div className="sektor-ikon">{s.ikon}</div>
            <div className="sektor-bilgi">
              <h3>{s.ad}</h3>
              <p>{s.aciklama}</p>
            </div>
            <div className="sektor-ok">→</div>
          </button>
        ))}
      </div>

      <div className="sektor-alt-not">
        <span>🎓</span>
        <span>Mülakat yaklaşık 5-8 dakika sürer · Tamamen ücretsiz · Veriler güvende</span>
      </div>
    </div>
  );
}
