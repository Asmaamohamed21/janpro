import React from "react";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <section id="home" className={styles.homeSection}>
      <div className={styles.homeOverlay}></div>

      <div className={`container ${styles.homeContent}`}>
        <div className="row align-items-center min-vh-100">
          <div className="col-12 col-lg-8 col-xl-7">
            <div className={`${styles.subsidiaryBadge} mb-4`}>
              <span className="me-2">Subsidiary of :</span>
              <strong>Sawaed Al-Halool</strong>
            </div>

            <h1 className={styles.homeTitle}>
              Professional cleaning services
              <br />
              with international standards
              <br />
              in Saudi Arabia
            </h1>

            <p className={`${styles.homeDesc} mt-4`}>
              We offer advanced cleaning and sterilization solutions to companies,
              offices, hospitals, and schools throughout the Kingdom of Saudi Arabia.
            </p>

            <div className="d-flex flex-column flex-sm-row gap-3 mt-4">
              <button className={`btn ${styles.quoteBtn}`}>
                Request for free quotation
              </button>

              <button className={`btn ${styles.phoneBtn}`}>
                8002440454
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}