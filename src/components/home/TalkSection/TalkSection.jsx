import React from "react";
import { motion } from "framer-motion";
import styles from "./TalkSection.module.css";
import { FaUser, FaGift, FaImage } from "react-icons/fa";
import Button from "../../button/Button";


const TalkSection = () => {
    return (
        <section className={styles.section}>
            {/* LEFT SIDE */}
            <div className={styles.textContent}>
                <h2 className="heading">Talk about anything, anytime, anywhere</h2>
                <p className="subtext">
                    Speak Tutor is your on-the-go conversational partner. Practice
                    speaking on any topic, anytime, no matter how niche.
                </p>
            </div>

            {/* RIGHT SIDE CARD */}
            <div className={styles.cardContainer}>
                <div className={styles.card}>
                    <p className={styles.cardTitle}>Create your own</p>
                    <div className={styles.option}>
                        <FaUser className={styles.icon} />
                        <span>Tourist</span>
                    </div>
                    <div className={styles.option}>
                        <FaGift className={styles.icon} />
                        <span>New friend</span>
                    </div>

                    <div className={styles.optionHighlight}>
                        <FaImage className={styles.galleryicon} />
                        <span>Talking about the best places to grab dinner in San Francisco.</span>
                    </div>
                    <Button>
                        Start chatting
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default TalkSection;
