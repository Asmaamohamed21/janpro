import React, { useEffect, useRef, useState } from "react";
import styles from "./WhoWeServe.module.css";

import img1 from "../../assets/images/photo1.webp";
import img2 from "../../assets/images/photo2.webp";
import img3 from "../../assets/images/photo3.webp";
import img4 from "../../assets/images/photo4.webp";

export default function WhoWeServe() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [translateX, setTranslateX] = useState(0);

  const cards = [
    {
      id: 1,
      title: "Educational Institutions",
      desc: "Clean and healthy learning environments contribute to supporting learning and concentration.",
      image: img1,
    },
    {
      id: 2,
      title: "Health sector",
      desc: "Clean and safe medical facilities enhance the patient experience.",
      image: img2,
    },
    {
      id: 3,
      title: "Corporate Offices",
      desc: "Professional cleaning solutions for productive and organized workspaces.",
      image: img3,
    },
    {
      id: 4,
      title: "Hospitality",
      desc: "Maintain comfort, cleanliness, and guest satisfaction across hospitality spaces.",
      image: img4,
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const section = sectionRef.current;
      const track = trackRef.current;

      if (!section || !track) return;

      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;

      const scrollInsideSection = scrollY - sectionTop;
      const maxVerticalScroll = sectionHeight - viewportHeight;
      const maxHorizontalScroll = track.scrollWidth - window.innerWidth;

      if (scrollInsideSection <= 0) {
        setTranslateX(0);
        return;
      }

      if (scrollInsideSection >= maxVerticalScroll) {
        setTranslateX(maxHorizontalScroll);
        return;
      }

      const progress = scrollInsideSection / maxVerticalScroll;
      setTranslateX(progress * maxHorizontalScroll);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.stickyBox}>
        <div
          ref={trackRef}
          className={styles.track}
          style={{ transform: `translateX(-${translateX}px)` }}
        >
          <div className={styles.introPanel}>
            <div className={styles.badge}>✦ Who we serve</div>

            <h2 className={styles.title}>
              We serve a
              <br />
              variety of major
              <br />
              sectors
            </h2>

            <p className={styles.desc}>
              We offer specialized cleaning solutions that meet the needs of
              various sectors, ensuring clean, healthy and safe environments.
            </p>
          </div>

          {cards.map((card) => (
            <div key={card.id} className={styles.card}>
              <img
                src={card.image}
                alt={card.title}
                className={styles.cardImage}
              />

              <div className={styles.overlay}>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}