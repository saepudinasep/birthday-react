import { useTypewriter } from "../hooks/useTypewriter";

export default function Card({ visible, name, message, signature, photoUrl, popCount, onPop }) {
  const { displayedText, isDone } = useTypewriter(message, visible);

  return (
    <div className={`card-scene ${visible ? "show" : ""}`}>
      <div className="orbit-wrap">
        <div className="orbit-ring">
          <div className="orbit-ring-inner" />
        </div>

        <div className="photo-frame">
          {photoUrl ? (
            <img src={photoUrl} alt={`Foto profil ${name}`} />
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="#7C5CFF" strokeWidth="1.5">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4.4 3.6-7 8-7s8 2.6 8 7" />
            </svg>
          )}
        </div>

        <div className="orbit-emoji" style={{ top: "-8px", left: "50%", marginLeft: "-12px" }}>
          <span>🎂</span>
        </div>
        <div
          className="orbit-emoji"
          style={{ bottom: "-8px", left: "50%", marginLeft: "-12px", animationDelay: "-2.66s" }}
        >
          <span style={{ animationDelay: "-2.66s" }}>⭐</span>
        </div>
        <div
          className="orbit-emoji"
          style={{ top: "50%", right: "-8px", marginTop: "-12px", animationDelay: "-5.33s" }}
        >
          <span style={{ animationDelay: "-5.33s" }}>🎈</span>
        </div>
      </div>

      <p className="eyebrow">Surprise untuk</p>
      <h1 className="headline">
        Selamat ulang tahun,
        <br />
        <span className="name">{name}</span>! 🎉
      </h1>
      <p className="subheadline">Hari ini harinya kamu ✨</p>

      <div className="message-box">
        <p className="message-text">
          {displayedText}
          {!isDone && <span className="cursor" />}
        </p>
        <p className={`signature ${isDone ? "show" : ""}`}>{signature}</p>
      </div>

      <button className="pop-button" onClick={onPop}>
        🎊 Lepas Confetti <span className="count">{popCount}</span>
      </button>

      <p className="footer-note">dibuat khusus, dengan banyak cinta 💜</p>
    </div>
  );
}
