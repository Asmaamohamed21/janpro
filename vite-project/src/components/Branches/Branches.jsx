import React from "react";
import styles from "./Branches.module.css";

function Branches() {
  const branches = [
    {
      id: 1,
      name: "Jeddah Branch",
      address:
        "H45G+M5C, King Abdulaziz Branch Rd, Ash Shati, Jeddah 21581, Saudi Arabia",
    },
    {
      id: 2,
      name: "Riyadh Branch",
      address:
        "2000 Al-Nafi Road, Al-Aziziyah, Riyadh 14514, Saudi Arabia",
    },
  ];

  return (
    <section className={styles.branchesSection}>
      <div className="container">
        <div className={styles.wrapper}>
          <div className={styles.headingBox}>
            <h2 className={styles.title}>Our Branches</h2>
            <p className={styles.desc}>
              Contact us and get a free quote for cleaning services that suit
              your needs!
            </p>
          </div>

          <div className={styles.cardsBox}>
            {branches.map((branch) => (
              <div key={branch.id} className={styles.branchCard}>
                <div className={styles.leftSide}>
                  <div className={styles.branchIcon}></div>

                  <div>
                    <h3 className={styles.branchTitle}>{branch.name}</h3>
                    <p className={styles.branchAddress}>{branch.address}</p>
                  </div>
                </div>

                <div className={styles.actions}>
                  <button className={styles.actionBtn}></button>
                  <button className={styles.actionBtn}></button>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.bottomBtnBox}>
            <button className={styles.bottomBtn}>✦ Why are we?</button>
          </div>
        </div>
      </div>
    </section>
  );
}



export default Branches;

