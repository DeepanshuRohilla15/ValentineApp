import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const noBtnRef = useRef(null);
  const [accepted, setAccepted] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!noBtnRef.current || accepted) return;

      const btn = noBtnRef.current.getBoundingClientRect();
      const mouseX = e.clientX;
      const mouseY = e.clientY;

      const btnCenterX = btn.left + btn.width / 2;
      const btnCenterY = btn.top + btn.height / 2;

      const distance = Math.hypot(mouseX - btnCenterX, mouseY - btnCenterY);

      if (distance < 120) {
        const angle = Math.atan2(btnCenterY - mouseY, btnCenterX - mouseX);
        const moveStep = 18;

        setPos((prev) => ({
          x: prev.x + Math.cos(angle) * moveStep,
          y: prev.y + Math.sin(angle) * moveStep
        }));
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [accepted]);

  return (
    <div className="container">
      {!accepted ? (
        <>
          <h1 className="question">Will you be my Valentine? 💘</h1>

          <div className="buttons-layer">
            <button className="yes" onClick={() => setAccepted(true)}>
              Yes ❤️
            </button>

            <button
              ref={noBtnRef}
              className="no"
              style={{
                transform: `translate(${pos.x}px, ${pos.y}px)`
              }}
            >
              No 💔
            </button>
          </div>
        </>
      ) : (
        <div className="result">
          <img
            src="https://media.giphy.com/media/3oriO0OEd9QIDdllqo/giphy.gif"
            alt="yayyy"
            className="gif"
          />
          <h1>💕🥰 Happy Valentine’s Day!</h1>
        </div>
      )}
    </div>
  );
}

export default App;
