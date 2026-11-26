import { useEffect, useLayoutEffect, useState } from 'react';
import './invitation.css';
import cakeWorld from '../../assets/WhatsApp Image 2026-11-26 at 5.18.28 PM.jpeg';
import trivandrumZoo from '../../assets/WhatsApp Image 2026-11-26 at 5.18.30 PM.jpeg';
import kollam from '../../assets/WhatsApp Image 2026-11-26 at 5.18.31 PM.jpeg';
import bangalore from '../../assets/WhatsApp Image 2026-11-26 at 5.18.31 PM (1).jpeg';
import kozhikode from '../../assets/WhatsApp Image 2026-11-26 at 5.18.32 PM.jpeg';
import varkalaNewYear from '../../assets/WhatsApp Image 2026-11-26 at 5.18.32 PM (1).jpeg';
import angamaly from '../../assets/WhatsApp Image 2026-11-26 at 5.18.34 PM.jpeg';
import kozhikodeJuly from '../../assets/WhatsApp Image 2026-11-26 at 5.18.35 PM.jpeg';
import kochiMetro from '../../assets/WhatsApp Image 2026-11-26 at 5.18.36 PM.jpeg';
import trivandrum from '../../assets/WhatsApp Image 2026-11-26 at 5.18.37 PM.jpeg';

const GIFT_PHOTOS = [
  { src: cakeWorld, alt: 'A scrapbook memory at Cake World in Kollam' },
  { src: trivandrumZoo, alt: 'A scrapbook memory at Trivandrum Zoo' },
  { src: kollam, alt: 'A scrapbook memory in Kollam' },
  { src: bangalore, alt: 'A scrapbook memory in Bangalore' },
  { src: kozhikode, alt: 'A scrapbook memory in Kozhikode' },
  { src: varkalaNewYear, alt: 'A New Year scrapbook memory in Varkala' },
  { src: angamaly, alt: 'A scrapbook memory in Angamaly, Ernakulam' },
  { src: kozhikodeJuly, alt: 'A scrapbook memory in Kozhikode in July 2024' },
  { src: kochiMetro, alt: 'A scrapbook memory at Kochi Metro' },
  { src: trivandrum, alt: 'A scrapbook memory in Trivandrum' },
];

export default function GiftPage({ onBack, onProgress }) {
  const [journeyComplete, setJourneyComplete] = useState(false);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const updateJourneyProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll <= 0 ? 1 : Math.min(1, window.scrollY / maxScroll);
      const atEnd = maxScroll <= 0 || window.scrollY >= maxScroll - 24;
      onProgress?.(Math.round(90 + progress * 10));
      setJourneyComplete(atEnd);
    };

    updateJourneyProgress();
    window.addEventListener('scroll', updateJourneyProgress, { passive: true });
    window.addEventListener('resize', updateJourneyProgress);
    return () => {
      window.removeEventListener('scroll', updateJourneyProgress);
      window.removeEventListener('resize', updateJourneyProgress);
    };
  }, [onProgress]);

  return (
    <main className="gift-page">
      <button type="button" className="gift-back-btn" onClick={onBack}>
        Back to birthday letter
      </button>
      <section className="gift-content">
        <p className="letter-kicker">A little walk down memory lane</p>
        <h1>Our beautiful memories</h1>
        <div className="gift-photo-grid">
          {GIFT_PHOTOS.map((photo) => (
            <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
          ))}
        </div>
        <p className="gift-signature">With all my love, mubiyeyyy</p>
      </section>
      <div
        className={`gift-complete${journeyComplete ? ' is-visible' : ''}`}
        role="status"
        aria-hidden={!journeyComplete}
      >
        <p>Journey complete</p>
        <span>Thank you for every beautiful memory. The best ones are still ahead.</span>
      </div>
    </main>
  );
}
