import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const ScrollSlider = ({ children }) => {
  const containerRef = useRef(null);
  const sections = React.Children.toArray(children);
  const total = sections.length;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end 0.95"],
  });

  return (
    <div
      ref={containerRef}
      style={{
        height: `${(total - 1) * 80}vh`,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {sections.map((child, i) => {
        const start = i / (total - 1);
        const end = (i + 1) / (total - 1);

        const y = useTransform(scrollYProgress, [start, end], ["0%", "-100%"]);
        const opacity = useTransform(scrollYProgress, [start, end], [1, 0]);

        return (
          <motion.div
            key={i}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              y,
              opacity,
              zIndex: total - i,
              willChange: "transform, opacity",
            }}
          >
            {child}
          </motion.div>
        );
      })}
    </div>
  );
};

export default ScrollSlider;
