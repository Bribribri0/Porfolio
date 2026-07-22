"use client";

import Image from "next/image";
import React from "react";

const portraitSrc = "/brian.jpg";

export default function Footer() {
  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="site-footer">
      <div className="site-footer-inner mx-auto max-w-7xl px-5 sm:px-8">
        <div className="footer-brand">
          <Image
            src={portraitSrc}
            alt="Brian Hernandez portrait"
            width={56}
            height={56}
            className="brand-avatar"
          />
          <div className="brand-text">Brian Ronnie Hernandez</div>
          <div className="footer-tag">Designed and Developed by Brian Ronnie Hernandez.</div>
        </div>

        <div className="footer-actions">
          <nav className="social-list" aria-label="Social links">
            <a href="https://github.com/Bribribri0" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
              <svg viewBox="0 0 24 24" fill="currentColor" className="social-icon" aria-hidden>
                <path d="M12 .5C5.648.5.5 5.648.5 12c0 5.088 3.292 9.402 7.865 10.928.576.106.785-.25.785-.556 0-.274-.01-1-.015-1.958-3.2.695-3.877-1.543-3.877-1.543-.523-1.33-1.277-1.684-1.277-1.684-1.044-.713.08-.699.08-.699 1.155.081 1.763 1.187 1.763 1.187 1.026 1.757 2.694 1.25 3.35.957.104-.744.402-1.25.732-1.538-2.554-.29-5.241-1.277-5.241-5.683 0-1.255.448-2.281 1.183-3.086-.119-.29-.513-1.456.112-3.036 0 0 .964-.309 3.16 1.18A10.98 10.98 0 0112 6.844c.976.004 1.96.132 2.878.388 2.195-1.489 3.157-1.18 3.157-1.18.627 1.58.233 2.746.114 3.036.737.805 1.182 1.831 1.182 3.086 0 4.421-2.693 5.389-5.255 5.673.413.355.781 1.054.781 2.124 0 1.533-.014 2.771-.014 3.148 0 .31.205.67.792.556C20.71 21.402 24 17.088 24 12 24 5.648 18.352.5 12 .5z"/>
              </svg>
            </a>

            <a href="https://www.linkedin.com/in/brian-hernandez-968970392/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor" className="social-icon" aria-hidden>
                <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.11 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zM8.5 8h3.84v2.18h.06c.54-1.02 1.86-2.18 3.83-2.18 4.1 0 4.86 2.7 4.86 6.21V24h-4V15.6c0-2.01-.04-4.6-2.8-4.6-2.8 0-3.22 2.18-3.22 4.44V24h-4V8z"/>
              </svg>
            </a>

            <a href="https://www.facebook.com/briiiiii19/" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor" className="social-icon" aria-hidden>
                <path d="M22 12a10 10 0 10-11.5 9.9v-7h-2.2v-2.9h2.2V9.2c0-2.2 1.3-3.4 3.2-3.4.9 0 1.8.16 1.8.16v2h-1c-1 0-1.3.62-1.3 1.3v1.5h2.3l-.37 2.9h-1.94v7A10 10 0 0022 12z"/>
              </svg>
            </a>

            <a href="mailto:brianhernandez2019@gmail.com" className="social-link" aria-label="Email">
              <svg viewBox="0 0 24 24" fill="currentColor" className="social-icon" aria-hidden>
                <path d="M12 13.065L.5 6.75V18a2 2 0 002 2h19a2 2 0 002-2V6.75L12 13.065zM12 11L23.5 4.75A2 2 0 0022 3H2a2 2 0 00-1.5 1.75L12 11z"/>
              </svg>
            </a>
          </nav>

          <div className="footer-meta">
            <div>© 2026 Brian Ronnie Hernandez. All rights reserved.</div>
          </div>
        </div>
      </div>

      <button className="back-to-top" onClick={scrollToTop} aria-label="Back to top">
        ↑
      </button>
    </footer>
  );
}
