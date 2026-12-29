import { useState } from "react";

const sorular = [
  { soru: "Türkiye'nin başkenti neresi?", siklar: ["İstanbul", "Ankara", "İzmir"], dogru: "Ankara" },
  { soru: "7 x 8 kaç eder?", siklar: ["54", "56", "64"], dogru: "56" },
  { soru: "Suyun formülü nedir?", siklar: ["H2O", "CO2", "O2"], dogru: "H2O" },
  { soru: "Güneş'e en yakın gezegen hangisi?", siklar: ["Venüs", "Mars", "Merkür"], dogru: "Merkür" },
  { soru: "Cumhuriyet hangi yıl ilan edildi?", siklar: ["1920", "1923", "1938"], dogru: "1923" },
];

export default function App() {
  const [sira, setSira] = useState(0);
  const [puan, setPuan] = useState(0);
  const [secilen, setSecilen] = useState("");
  const [onaylandi, setOnaylandi] = useState(false);

  function onayla() {
    if (secilen === sorular[sira].dogru) setPuan(puan + 1);
    setOnaylandi(true);
  }

  function sonraki() {
    setSira(sira + 1);
    setSecilen("");
    setOnaylandi(false);
  }

  function renk(sik) {
    if (onaylandi && sik === sorular[sira].dogru) return "#16a34a"; // yeşil
    if (onaylandi && sik === secilen) return "#dc2626"; // kırmızı
    if (sik === secilen) return "#1e3a8a"; // seçili: koyu mavi
    return "#64748b"; // gri
  }

  if (sira === sorular.length) {
    return (
      <div className="kutu">
        <h1>Bitti!</h1>
        <h2>Puanın: {puan} / {sorular.length}</h2>
        <button onClick={() => { setSira(0); setPuan(0); }}>Tekrar oyna</button>
      </div>
    );
  }

  return (
    <div className="kutu">
      <p>Soru {sira + 1} / {sorular.length}</p>
      <h3>{sorular[sira].soru}</h3>

      {sorular[sira].siklar.map((sik, i) => (
        <button
          key={sik}
          disabled={onaylandi}
          onClick={() => setSecilen(sik)}
          style={{ display: "block", width: "100%", background: renk(sik) }}
        >
          {["A", "B", "C"][i]}) {sik}
        </button>
      ))}

      {onaylandi ? (
        <button onClick={sonraki}>Sonraki</button>
      ) : (
        <button onClick={onayla} disabled={secilen === ""}>Cevapla</button>
      )}
    </div>
  );
}
