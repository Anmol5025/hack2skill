import React from 'react';
import './ImageCollage.css';

const images = [
  {
    src: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=500",
    alt: "Person working on laptop",
    className: "collage-img-1"
  },
  {
    src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=500",
    alt: "Hand holding a glowing globe",
    className: "collage-img-2"
  },
  {
    src: "https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?auto=format&fit=crop&q=80&w=500",
    alt: "Person using VR headset",
    className: "collage-img-3"
  },
  {
    src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=500",
    alt: "Team presentation",
    className: "collage-img-4"
  },
  {
    src: "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&q=80&w=500",
    alt: "Audience at a conference",
    className: "collage-img-5"
  }
];

const ImageCollage = () => {
  return (
    <section className="image-collage-section">
      <div className="collage-grid">
        {images.map((img, idx) => (
          <div key={idx} className={`collage-item ${img.className}`}>
            <img src={img.src} alt={img.alt} loading="lazy" />
            <div className="crosshair top-left"></div>
            <div className="crosshair top-right"></div>
            <div className="crosshair bottom-left"></div>
            <div className="crosshair bottom-right"></div>
            <div className="hover-overlay"></div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ImageCollage;
