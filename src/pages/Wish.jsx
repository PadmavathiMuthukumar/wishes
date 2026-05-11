import React, { useEffect, useRef } from "react";
import "../styles/Wish.css";

// Import the song so Vite knows how to serve it
import ourSong from "../video/kanna-veesi.mp4";

function Wish() {
  const sectionRef = useRef(null);

  useEffect(() => {
    let timeoutId;
    
    const observer = new IntersectionObserver(
      (entries) => {
        // When the user has swiped down and this section is in view
        if (entries[0].isIntersecting) {
          // Wait 12 seconds so they can read the text, then swipe down to frvr page
          timeoutId = setTimeout(() => {
            const frvrPage = document.getElementById("frvr-section");
            if (frvrPage) {
              frvrPage.scrollIntoView({ behavior: "smooth" });
            }
          }, 12000); 
          
          // Stop observing so it doesn't trigger again if they scroll up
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

  return (
    <div className="wish-page" id="wish-section" ref={sectionRef}>
      {/* Background Music - Using <video> because the file is an .mp4, which fails in <audio> tags on some browsers */}
      <video 
        id="anniversary-audio" 
        loop 
        playsInline 
        autoPlay
        src={ourSong} 
        style={{ position: 'absolute', width: 0, height: 0, opacity: 0, pointerEvents: 'none' }}
      />

      {/* Big Background Heart */}
      <div className="big-background-heart"></div>

      {/* Anniversary Message / Glassmorphism Panel */}
      <div className="anniversary-heart-container">
        <div className="glass-panel">
          <h1>Happy Love Anniversary 💖</h1>
          <p className="long-text">
            U are my thangapulla d, Always being my chlapulla eppome be happy. Ennaiku thane enkitta nee love sonna
            en Aasaa Kothamalli d nee Enkoda ella situation layum kodaye eruka Sowmiii pethaa laddooo boy da nee I am always be ur chella naye kutty✨🥂
          </p>
        </div>
      </div>
    </div>
  );
}

export default Wish;
