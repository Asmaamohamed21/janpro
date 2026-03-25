
import React from "react";
import styles from "./WhoWeAre.module.css";
import whoImg from "../../assets/images/section2.webp";

export default function WhoWeAre() {
  return (
    <section id="who-we-are" className={styles.whoSection}>
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-12 col-lg-6">
            <div className={styles.badge}>
              <span>✦</span>
              <span>Who we are</span>
            </div>

            <h2 className={styles.title}>
              Your strategic partner in
              <br />
              facilities management
            </h2>

            <p className={styles.desc}>
              We offer a wide range of services designed to ensure hygiene,
              safety, and comfort in various sectors.
            </p>

            <div className="row g-4 mt-2">
              <div className="col-12 col-md-6">
                <div className={styles.featureItem}>
                  <div className={styles.icon}>🛡️</div>
                  <h3 className={styles.featureTitle}>Focus on health</h3>
                  <p className={styles.featureText}>
                    We prioritize your health by using environmentally friendly
                    products and accurate cleaning practices.
                  </p>
                </div>
              </div>

              <div className="col-12 col-md-6">
                <div className={styles.featureItem}>
                  <div className={styles.icon}>💳</div>
                  <h3 className={styles.featureTitle}>Cost effectiveness</h3>
                  <p className={styles.featureText}>
                    Our services are designed to suit your budget with
                    exceptional quality.
                  </p>
                </div>
              </div>
            </div>

            <button className={styles.ctaBtn}>Who are we?</button>
          </div>

          <div className="col-12 col-lg-6">
            <div className={styles.imageWrapper}>
              <img
                src={whoImg}
                alt="Who we are"
                className={styles.image}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}