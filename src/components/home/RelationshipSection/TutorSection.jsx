import React from "react";
import styles from "./TutorSection.module.css";

const TutorSection = () => {
  return (
    <section className={styles.section}>
      <div className={styles.content}>
        <h2 className={styles.title}>Build a relationship with your tutor</h2>
        <p className={styles.text}>
          Speak Tutor designs a personalized curriculum as unique as you are by
          getting to know you on a surprisingly deep level.
        </p>
      </div>

     
            <div>
              <h4 className={styles.appName}>Speak</h4>
              <p className={styles.message}>
                Hey Audrey, your trip to Mexico is in 6 days!
                Let’s practice some vocabulary for your trip!
              </p>
            </div>

    </section>
  );
};

export default TutorSection;
