export default function GiftBox({ opened, onOpen, hidden }) {
  return (
    <div className={`gift-scene ${hidden ? "hide" : ""}`}>
      <p className="gift-prompt">
        Ada <span className="accent">kado kecil</span>
        <br />
        buat kamu hari ini 🎁
      </p>
      <p className="gift-sub">Ketuk kadonya untuk membuka</p>

      <div
        className={`gift-box ${opened ? "opened" : ""}`}
        role="button"
        tabIndex={0}
        aria-label="Buka kado kejutan"
        onClick={onOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen();
          }
        }}
      >
        <div className="box-base" />
        <div className="box-ribbon-v" />
        <div className="box-lid">
          <div className="box-ribbon-h" />
        </div>
        <div className="box-bow">
          <svg viewBox="0 0 64 38" fill="none">
            <ellipse cx="16" cy="20" rx="15" ry="11" fill="#FFC940" />
            <ellipse cx="48" cy="20" rx="15" ry="11" fill="#FFD968" />
            <circle cx="32" cy="20" r="9" fill="#FFB020" />
          </svg>
        </div>
      </div>

      <p className="gift-hint">tap kotaknya ✨</p>
    </div>
  );
}
