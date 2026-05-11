import React, { useEffect, useRef } from "react";
import "../styles/gallery.css";
import meImg from "../video/me.png";
import amarkalamSong from "../video/amarkalam.mp4";

function Gallery() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          // Pause the old kanna-veesi song
          const oldAudio = document.getElementById("anniversary-audio");
          if (oldAudio) {
            oldAudio.pause();
          }

          // Start the new amarkalam song from 20 seconds
          const newAudio = document.getElementById("gallery-audio");
          if (newAudio) {
            // Only set currentTime to 20 if it's currently at 0 (so it doesn't jump back if they scroll up and down)
            if (newAudio.currentTime === 0) {
              newAudio.currentTime = 20;
            }
            newAudio.play().catch(e => console.log("Auto-play blocked:", e));
          }
        } else {
          // Optional: pause amarkalam if they scroll back up
          const newAudio = document.getElementById("gallery-audio");
          if (newAudio) newAudio.pause();
          
          // Optional: resume old song if they scroll back up
          const oldAudio = document.getElementById("anniversary-audio");
          if (oldAudio) oldAudio.play().catch(e => console.log(e));
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div className="gallery-page" id="gallery-section" ref={sectionRef}>
      {/* Background Music for the last page */}
      <video 
        id="gallery-audio" 
        loop 
        playsInline 
        src={amarkalamSong} 
        style={{ position: 'absolute', width: 0, height: 0, opacity: 0, pointerEvents: 'none' }}
      />

      {/* Floating text hearts */}
      <div className="floating-text-heart heart1">thangapulla</div>
      <div className="floating-text-heart heart2">poona</div>
      <div className="floating-text-heart heart3">laddo paya</div>
      <div className="floating-text-heart heart4">gundu paya</div>
      <div className="floating-text-heart heart5">dubakoor</div>
      <div className="floating-text-heart heart6">dalda</div>
      <div className="floating-text-heart heart7">mokka</div>

      <div className="gallery-container glass-panel">
        <h1 className="gallery-title">My Everything ❤️</h1>
        <div className="image-frame">
          <img src={meImg} alt="My Love" className="gallery-image" />
        </div>
      </div>
    </div>
  );
}

export default Gallery;
