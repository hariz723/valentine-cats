import React, { useState, useEffect, useRef } from 'react';
import surprisedCat from '../assets/surprised_cat.png';
import confetti from 'canvas-confetti';

export default function ValentineCats() {
  const [hearts, setHearts] = useState([]);
  const [accepted, setAccepted] = useState(false);
  const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const noBtnRef = useRef(null);

  // Load Tenor Script
  useEffect(() => {
    const script = document.createElement('script');
    script.src = "https://tenor.com/embed.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, [accepted]); // Re-run if state resets (though we don't reset here)

  // Floating hearts generator
  useEffect(() => {
    const generateHeart = () => {
      const id = Math.random();
      const left = Math.random() * 100;
      const duration = 6 + Math.random() * 5;
      const size = 1 + Math.random() * 2;

      setHearts(prev => [...prev.slice(-20), { id, left, duration, size }]);
    };

    const interval = setInterval(generateHeart, 800);
    return () => clearInterval(interval);
  }, []);

  const handleNoHover = () => {
    setIsHovered(true);
    const x = Math.random() * (window.innerWidth - 200) - (window.innerWidth / 2 - 100);
    const y = Math.random() * (window.innerHeight - 200) - (window.innerHeight / 2 - 100);
    setNoBtnPosition({ x, y });
  };

  const handleYesClick = () => {
    setAccepted(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff477e', '#ff8fb3', '#ffd6e8', '#ffffff']
    });

    // Fire more confetti after a short delay
    setTimeout(() => {
      confetti({
        particleCount: 100,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#ff477e', '#ff8fb3']
      });
      confetti({
        particleCount: 100,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#ff477e', '#ff8fb3']
      });
    }, 500);
  };

  return (
    <div className="valentine-container">
      {/* Dynamic Background Hearts */}
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="bg-heart"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}rem`,
            animationDuration: `${heart.duration}s`
          }}
        >
          {['❤️', '💖', '💝', '💕', '💗'][Math.floor(Math.random() * 5)]}
        </div>
      ))}

      <div className="glass-card">
        {!accepted ? (
          <>
            <h1>Will you be my Valentine? 🥺</h1>

            <div className="gif-container">
              <div
                className="tenor-gif-embed"
                data-postid="17183782913275442531"
                data-share-method="host"
                data-aspect-ratio="1.21739"
                data-width="100%"
              >
                <a href="https://tenor.com/view/4-gif-17183782913275442531">4 Sticker</a>
                from <a href="https://tenor.com/search/4-stickers">4 Stickers</a>
              </div>
            </div>

            <div className="buttons-container">
              <button className="btn btn-yes" onClick={handleYesClick}>
                Yes, absolutely! 💖
              </button>

              <div
                style={{
                  transform: `translate(${noBtnPosition.x}px, ${noBtnPosition.y}px)`,
                  transition: 'transform 0.2s ease'
                }}
                onMouseEnter={handleNoHover}
              >
                <button
                  className="btn btn-no"
                  ref={noBtnRef}
                  style={{
                    backgroundImage: isHovered ? `url(${surprisedCat})` : 'none',
                    backgroundSize: 'contain',
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'center',
                  }}
                >
                  {isHovered ? '😱' : 'No...'}
                </button>
              </div>
            </div>

            {isHovered && (
              <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#ff8fb3' }}>
                (Nice try, but you can't say no! 😜)
              </p>
            )}
          </>
        ) : (
          <div className="celebration-container">
            <h1>Yay!!! Best Valentine Ever! 😻🎉</h1>
            <h2 style={{ color: '#ff4785', fontSize: '2rem', margin: '1rem 0' }}>I love you Sri Devi! ❤️</h2>
            <div style={{ margin: '2rem 0', width: '100%' }}>
              <div
                className="tenor-gif-embed"
                data-postid="12274813988778769787"
                data-share-method="host"
                data-aspect-ratio="1.05778"
                data-width="100%"
              >
                <a href="https://tenor.com/view/kiss-gif-12274813988778769787">Kiss Sticker</a>
                from <a href="https://tenor.com/search/kiss-stickers">Kiss Stickers</a>
              </div>
            </div>
            <p style={{ fontSize: '1.5rem', color: '#594a4e' }}>
              We're going to have a purr-fect day! ❤️
            </p>
          </div>
        )}
      </div>
    </div>
  );
}