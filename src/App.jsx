import { useState } from "react";
import GiftBox from "./components/GiftBox";
import Card from "./components/Card";
import BalloonLayer from "./components/BalloonLayer";
import { useConfetti } from "./hooks/useConfetti";
import { CONFIG } from "./config";

export default function App() {
  const [opened, setOpened] = useState(false);
  const [giftHidden, setGiftHidden] = useState(false);
  const [cardVisible, setCardVisible] = useState(false);
  const [popCount, setPopCount] = useState(0);
  const [balloonSignal, setBalloonSignal] = useState(0);
  const [balloonCount, setBalloonCount] = useState(0);

  const { canvasRef, burst } = useConfetti();

  function handleOpenGift() {
    if (opened) return;
    setOpened(true);
    burst(140);
    setBalloonCount(10);
    setBalloonSignal((s) => s + 1);

    // Tunggu animasi flap kado terbuka selesai (550ms) sebelum
    // memindahkan ke scene kartu — sama seperti versi HTML asli.
    setTimeout(() => {
      setGiftHidden(true);
      setCardVisible(true);
    }, 550);
  }

  function handlePop() {
    setPopCount((c) => c + 1);
    burst(90);
    setBalloonCount(4);
    setBalloonSignal((s) => s + 1);
  }

  return (
    <>
      <canvas ref={canvasRef} className="confetti-canvas" />
      <BalloonLayer spawnSignal={balloonSignal} count={balloonCount} />

      <div className="stage">
        <GiftBox opened={opened} onOpen={handleOpenGift} hidden={giftHidden} />
        <Card
          visible={cardVisible}
          name={CONFIG.name}
          message={CONFIG.message}
          signature={CONFIG.signature}
          photoUrl={CONFIG.photoUrl}
          popCount={popCount}
          onPop={handlePop}
        />
      </div>
    </>
  );
}
