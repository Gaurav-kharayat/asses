import React from "react";
import styles from "./MotivationSection.module.css";
import { FaRegHeart } from "react-icons/fa";
import { FaBars } from "react-icons/fa";
import Button from "../../button/Button";

const MotivationSection = () => {
    return (
        <div className={styles.wrapper}>
            <div className={styles.cardContainer}>
                {/* LEFT SECTION */}
                <div className={styles.leftSection}>
                    <h2 className="heading">
                        Stay motivated and reach your goals
                    </h2>
                    <p className="subtext">
                        Speak Tutor keeps you motivated and accountable to achieve your
                        goals. Learning a language is better with someone by your side.
                    </p>
                </div>

                {/* RIGHT SECTION */}
                <div className={styles.container}>
                    <div className={styles.cardsRow}>
                        <div className={`${styles.card} ${styles.redCard}`}>
                            <p><FaRegHeart className="heartIcon" /><br />You’re interested in traveling, and exploring new cultures.</p>
                        </div>

                        <div className={`${styles.card} ${styles.blueCard}`}>
                            <p>
                                <FaBars className="menuIcon" /><br />We’ve created unique lessons and conversations based on those goals.
                            </p>
                        </div>
                    </div>
                    <Button>Get Started</Button>
                </div>

            </div>

        </div>
    );
};

export default MotivationSection;
