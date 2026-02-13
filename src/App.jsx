import { useRef, useState } from "react";
import "./App.css";

function App() {
  const invitation = {
    title: "Invitatie",
    opening: "Kiseanka mea",
    body: "Cu ocazia zilei de 14 Februarie as vrea sa te invit la o cina romantica de ",
    when: "pe data de 20 Februarie (un pic e ironic dar si normal ca nu era sa sarbatorim in sambata mortilor)",
    where: "Linguine Pasta Bar, pe Strada 31 August 1989 105, Chișinău",
    closing: "Vrei sa fii perechea mea in aceasta zi romantica?",
  };

  const [accepted, setAccepted] = useState(false);
  const [noText, setNoText] = useState("Idi nafig");
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const [noStamps, setNoStamps] = useState([]);
  const stampIdRef = useRef(0);

  const handleNo = () => {
    setNoText("Mai incearca");
    setNoOffset({
      x: Math.floor(Math.random() * 121) - 60,
      y: Math.floor(Math.random() * 41) - 20,
    });
    const width = window.innerWidth;
    const height = window.innerHeight;
    const newStamps = Array.from({ length: 7 }, () => ({
      id: stampIdRef.current++,
      x: Math.floor(Math.random() * Math.max(1, width - 130)),
      y: Math.floor(Math.random() * Math.max(1, height - 130)),
      rotate: Math.floor(Math.random() * 60) - 30,
      scale: 0.78 + Math.random() * 0.42,
    }));
    setNoStamps((prev) => [...newStamps, ...prev].slice(0, 60));
  };

  return (
    <main className="page">
      <p className="page-note">
        Daca vezi asta, imi esti datoare cu un kebab la doster
      </p>
      <div className="no-stamp-layer" aria-hidden="true">
        {noStamps.map((stamp) => (
          <img
            key={stamp.id}
            src="/slam.png"
            alt=""
            className="no-stamp"
            style={{
              left: `${stamp.x}px`,
              top: `${stamp.y}px`,
              transform: `rotate(${stamp.rotate}deg) scale(${stamp.scale})`,
            }}
          />
        ))}
      </div>
      <section className="panel">
        <p className="label">Draga mea Kiseanka</p>
        <h1>Ai vrea sa fii "Valentinul" meu de 14 feburarie?</h1>

        {!accepted ? (
          <>
            <div className="buttons">
              <button className="yes" onClick={() => setAccepted(true)}>
                Canesna
              </button>
              <button
                className="no"
                style={{
                  transform: `translate(${noOffset.x}px, ${noOffset.y}px)`,
                }}
                onClick={handleNo}
              >
                {noText}
              </button>
            </div>
          </>
        ) : (
          <>
            <article className="invite">
              <p className="invite-title">{invitation.title}</p>
              <p>{invitation.opening}</p>
              <p>{invitation.body}</p>
              <p>{invitation.when}</p>
              <p>
                <strong>Unde:</strong> {invitation.where}
              </p>
              <p>
                <br />
                {invitation.location}
              </p>
              <p>{invitation.closing}</p>
            </article>
            <div className="invite-actions">
              <button className="back" onClick={() => setAccepted(false)}>
                Inapoi
              </button>
            </div>
          </>
        )}
      </section>
    </main>
  );
}

export default App;
