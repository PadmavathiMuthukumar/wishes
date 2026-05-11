import React, { useState, useEffect, useRef } from "react";
import "../styles/frvr.css";

function Frvr() {
  const fullText = "உன் கண்கள் பேசும் மொழியில்,\nஎன் இதயம் தொலைந்து போகிறது.\nஎன் ஒவ்வொரு விடியலும்,\nஉன் நினைவுகளுடனே மலர்கிறது...";
  
  const [displayedText, setDisplayedText] = useState("");
  const [isIntersecting, setIsIntersecting] = useState(false);
  const sectionRef = useRef(null);

  // Wait until the user scrolls down to this section before starting the typing effect
  useEffect(() => {
    let timeoutId;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsIntersecting(true);

          // Auto swipe down to the gallery after 12 seconds
          timeoutId = setTimeout(() => {
            const galleryPage = document.getElementById("gallery-section");
            if (galleryPage) {
              galleryPage.scrollIntoView({ behavior: "smooth" });
            }
          }, 12000);

          // Stop observing once triggered
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => {
      observer.disconnect();
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  // Typing effect logic
  useEffect(() => {
    if (!isIntersecting) return;

    let index = 0;
    const interval = setInterval(() => {
      setDisplayedText(fullText.slice(0, index + 1));
      index++;
      if (index >= fullText.length) {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isIntersecting, fullText]);

  return (
    <div className="frvr-page" id="frvr-section" ref={sectionRef}>
      {/* Floating Hearts matched to Wish.css */}
      <div className="floating-heart heart1">❤️</div>
      <div className="floating-heart heart2">💖</div>
      <div className="floating-heart heart3">💕</div>
      <div className="floating-heart heart4">💗</div>
      <div className="floating-heart heart5">💞</div>

      <div className="kavithai-container glass-panel">
        <h1 className="tamil-title">கவிதை</h1>
        <p className="typing-kavithai">
          {displayedText}
          <span className="cursor">|</span>
        </p>
      </div>
    </div>
  );
}

export default Frvr;
