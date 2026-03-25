import React from "react";
import styles from "./Blog.module.css";

function Blog() {
  return (
    <section className={styles.contactOfferSection}>
      <div className="container">
        <div className={styles.contactWrapper}>
          
          {/* HEADER */}
          <div className={styles.headingBox}>
            <button className={styles.contactBadge}>
              ✦ Contact us
            </button>

            <h1 className={styles.offerTitle}>
              Request an offer
            </h1>

            <p className={styles.offerText}>
              Get in touch to receive a complimentary proposal for cleaning
              services designed to meet your requirements.
            </p>
          </div>

          {/* INFO CARDS */}
          <div className="row g-4 justify-content-center">
            <div className="col-md-4">
              <div className={styles.infoCard}>
                <div className={styles.iconCircle}></div>
                <p className={styles.infoText}>Riyadh | الرياض</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className={styles.infoCard}>
                <div className={styles.iconCircle}></div>
                <p className={styles.infoText}>info@janpro-ksa.com</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className={styles.infoCard}>
                <div className={styles.iconCircle}></div>
                <p className={styles.infoText}>8002440454</p>
              </div>
            </div>
          </div>

          {/* FORM */}
          <form className={styles.offerForm}>
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  placeholder="First Name"
                  className={`form-control ${styles.customInput}`}
                />
              </div>

              <div className="col-md-6">
                <input
                  type="text"
                  placeholder="The last name"
                  className={`form-control ${styles.customInput}`}
                />
              </div>
            </div>

            <div className="mt-3">
              <input
                type="text"
                placeholder="Mobile number"
                className={`form-control ${styles.customInput}`}
              />
            </div>

            <div className="mt-3">
              <input
                type="email"
                placeholder="e-mail"
                className={`form-control ${styles.customInput}`}
              />
            </div>

            <div className="mt-3">
              <textarea
                rows="5"
                placeholder="Write your message ..."
                className={`form-control ${styles.customInput} ${styles.customTextarea}`}
              ></textarea>
            </div>

            <button type="submit" className={styles.sendBtn}>
              Send
            </button>
          </form>

        </div>
      </div>
    </section>
  );
}

export default Blog;