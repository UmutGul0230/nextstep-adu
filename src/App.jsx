import { useState } from "react";
import SektorSecim from "./pages/SektorSecim";
import Mulakat from "./pages/Mulakat";
import Rapor from "./pages/Rapor";
import "./App.css";

export default function App() {
  const [ekran, setEkran] = useState("sektor"); // sektor | mulakat | rapor
  const [seciliSektor, setSeciliSektor] = useState(null);
  const [mulakatVerisi, setMulakatVerisi] = useState(null);

  const sektorSec = (sektor) => {
    setSeciliSektor(sektor);
    setEkran("mulakat");
  };

  const mulakatBitti = (konusmalar) => {
    setMulakatVerisi(konusmalar);
    setEkran("rapor");
  };

  const yenidenBasla = () => {
    setEkran("sektor");
    setSeciliSektor(null);
    setMulakatVerisi(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">
          <span className="logo-icon">⬡</span>
          <span className="logo-text">NextStep</span>
          <span className="logo-badge">ADÜ</span>
        </div>
        <div className="adim-gostergesi">
          <div className={`adim ${ekran === "sektor" ? "aktif" : ekran !== "sektor" ? "tamamlandi" : ""}`}>
            <span>1</span> Sektör
          </div>
          <div className="adim-cizgi" />
          <div className={`adim ${ekran === "mulakat" ? "aktif" : ekran === "rapor" ? "tamamlandi" : ""}`}>
            <span>2</span> Mülakat
          </div>
          <div className="adim-cizgi" />
          <div className={`adim ${ekran === "rapor" ? "aktif" : ""}`}>
            <span>3</span> Rapor
          </div>
        </div>
      </header>

      <main className="app-main">
        {ekran === "sektor" && <SektorSecim onSec={sektorSec} />}
        {ekran === "mulakat" && (
          <Mulakat sektor={seciliSektor} onBitis={mulakatBitti} onGeri={() => setEkran("sektor")} />
        )}
        {ekran === "rapor" && (
          <Rapor
            sektor={seciliSektor}
            konusmalar={mulakatVerisi}
            onYenidenBasla={yenidenBasla}
          />
        )}
      </main>
    </div>
  );
}
