
import { useEffect, useState } from "react";

const IntroScreen = ({ onComplete }) => {
  const [started, setStarted] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!started) return;

    if (countdown === 0) {
      setExiting(true);

      const timer = setTimeout(() => {
        onComplete();
      }, 1500);

      return () => clearTimeout(timer);
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [started, countdown, onComplete]);

  return (
    <>
      <style>{`
        .guruji-launch {
          position: fixed;
          inset: 0;
          z-index: 999999;
          display: flex;
          justify-content: center;
          align-items: center;
          background:
            radial-gradient(
              circle at center,
              #35200e 0%,
              #160c06 55%,
              #080503 100%
            );
          overflow: hidden;
          font-family: Arial, sans-serif;
        }

        .launch-glow {
          position: absolute;
          width: 350px;
          height: 350px;
          border-radius: 50%;
          background: rgba(212,180,119,0.09);
          filter: blur(80px);
          animation: glowPulse 4s infinite alternate;
        }

        @keyframes glowPulse {
          from { transform: scale(.7); opacity: .4; }
          to { transform: scale(1.4); opacity: 1; }
        }

        .launch-button {
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 45px;
  min-width: 230px;
  padding: 17px 20px 17px 32px;

  background: linear-gradient(
    120deg,
    rgba(160, 93, 34, 0.85),
    rgba(70, 38, 15, 0.95)
  );

  border: 1px solid rgba(212, 180, 119, 0.8);
  color: #fff4e5;

  cursor: pointer;
  overflow: hidden;

  font-family: Arial, sans-serif;
  letter-spacing: 5px;
  font-size: 12px;

  transition: all 0.45s ease;

  box-shadow:
    0 0 20px rgba(212, 180, 119, 0.12),
    inset 0 0 15px rgba(212, 180, 119, 0.08);

  animation: buttonAppear 1.5s ease both;
}

/* Moving golden light */

.launch-button::before {
  content: "";
  position: absolute;
  top: 0;
  left: -120%;
  width: 70%;
  height: 100%;

  background: linear-gradient(
    110deg,
    transparent,
    rgba(255,255,255,0.22),
    transparent
  );

  transform: skewX(-25deg);
  transition: left 0.8s ease;
}

.launch-button:hover::before {
  left: 150%;
}

.launch-button:hover {
  transform: translateY(-4px);
  border-color: #f1d49a;

  box-shadow:
    0 10px 35px rgba(212, 180, 119, 0.25),
    0 0 50px rgba(212, 180, 119, 0.12);

  background: linear-gradient(
    120deg,
    #b87935,
    #754319
  );
}

.launch-text {
  position: relative;
  z-index: 2;
}

/* Animated arrow circle */

.launch-arrow {
  position: relative;
  z-index: 2;

  width: 38px;
  height: 38px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: 1px solid rgba(212, 180, 119, 0.7);
  border-radius: 50%;

  color: #f5d79d;
  font-size: 22px;

  transition: all 0.4s ease;
}

.launch-arrow span {
  animation: arrowMove 1.5s ease-in-out infinite;
}

.launch-button:hover .launch-arrow {
  background: #f0d39a;
  color: #281608;
  transform: rotate(-45deg);
}

@keyframes arrowMove {
  0%, 100% {
    transform: translateX(-3px);
  }

  50% {
    transform: translateX(4px);
  }
}

        .launch-button:hover {
          background: #d4b477;
          color: #241207;
          transform: scale(1.08);
          box-shadow: 0 0 60px rgba(212,180,119,.4);
        }

        @keyframes buttonAppear {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes buttonGlow {
          from { box-shadow: 0 0 15px rgba(212,180,119,.1); }
          to { box-shadow: 0 0 35px rgba(212,180,119,.3); }
        }

        /* COUNTDOWN */

        .countdown-content {
          position: relative;
          z-index: 2;
          text-align: center;
          animation: countdownZoom .8s ease both;
        }

        .countdown-number {
          font-family: Georgia, serif;
          font-size: clamp(150px, 25vw, 280px);
          color: #d4b477;
          font-weight: 300;
          text-shadow:
            0 0 25px rgba(212,180,119,.6),
            0 0 80px rgba(212,180,119,.3);
          line-height: 1;
        }

        @keyframes countdownZoom {
          from {
            opacity: 0;
            transform: scale(2.5);
            filter: blur(15px);
          }
          to {
            opacity: 1;
            transform: scale(1);
            filter: blur(0);
          }
        }

        /* FINAL TRANSITION */

        .guruji-exit {
          animation: finalExit 1.5s ease forwards;
        }

        @keyframes finalExit {
          0% {
            opacity: 1;
            transform: scale(1);
            filter: brightness(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.1);
            filter: brightness(2);
          }
          100% {
            opacity: 0;
            transform: scale(1.3);
            filter: brightness(3) blur(15px);
          }
        }

        @media(max-width: 600px) {
          .launch-button {
            padding: 17px 35px;
            font-size: 11px;
            letter-spacing: 3px;
          }
        }

      `}</style>

      <div className={`guruji-launch ${exiting ? "guruji-exit" : ""}`}>

        <div className="launch-glow" />

        {!started ? (
          <button
  className="launch-button"
  onClick={() => setStarted(true)}
>
  <span className="launch-text">LAUNCH</span>

  <span className="launch-arrow">
    <span>→</span>
  </span>
</button>
        ) : (
          <div className="countdown-content" key={countdown}>
            <div className="countdown-number">
              {countdown === 0 ? "ॐ" : countdown}
            </div>
          </div>
        )}

      </div>
    </>
  );
};

export default IntroScreen;
