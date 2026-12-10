import React from "react";
import { motion, type HTMLMotionProps } from "motion/react";

interface ScrollSectionProps extends HTMLMotionProps<"section"> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  blur?: boolean;
  once?: boolean;
  amount?: number | "some" | "all";
}

/**
 * ScrollSection: Smooth scroll-triggered reveal wrapper for page sections.
 * Gently glides upward with subtle opacity and atmospheric blur dissipation.
 */
export function ScrollSection({
  children,
  className = "",
  delay = 0,
  duration = 0.75,
  yOffset = 24,
  blur = true,
  once = true,
  amount = 0.12,
  ...rest
}: ScrollSectionProps) {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: yOffset,
        filter: blur ? "blur(4px)" : "blur(0px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      viewport={{ once, amount, margin: "-40px 0px" }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1], // Apple-spec refined bezier
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.section>
  );
}

interface ScrollRevealBoxProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
  blur?: boolean;
  once?: boolean;
  amount?: number | "some" | "all";
}

/**
 * ScrollRevealBox: For individual cards, media wrappers, or inner section elements.
 */
export function ScrollRevealBox({
  children,
  className = "",
  delay = 0,
  duration = 0.7,
  yOffset = 20,
  blur = false,
  once = true,
  amount = 0.1,
  ...rest
}: ScrollRevealBoxProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: yOffset,
        filter: blur ? "blur(3px)" : "none",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      viewport={{ once, amount, margin: "-20px 0px" }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface ScrollTypographyProps {
  text?: string;
  children?: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "blockquote" | "span";
  staggerWords?: boolean;
  delay?: number;
  duration?: number;
  yOffset?: number;
  once?: boolean;
}

/**
 * ScrollTypography: Enhances immersive typography with subtle staggered word reveals
 * or graceful block-level line ascends with microscopic blur transitions.
 */
export function ScrollTypography({
  text,
  children,
  className = "",
  as = "h2",
  staggerWords = false,
  delay = 0,
  duration = 0.6,
  yOffset = 18,
  once = true,
}: ScrollTypographyProps) {
  const Component = motion[as] as any;

  if (staggerWords && text) {
    const words = text.split(" ");

    const containerVariants = {
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0.035,
          delayChildren: delay,
        },
      },
    };

    const wordVariants = {
      hidden: {
        opacity: 0,
        y: yOffset,
        filter: "blur(4px)",
      },
      visible: {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        transition: {
          duration: 0.55,
          ease: [0.16, 1, 0.3, 1],
        },
      },
    };

    return (
      <Component
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount: 0.2, margin: "-30px 0px" }}
        className={className}
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            variants={wordVariants}
            className="inline-block whitespace-pre mr-[0.24em] last:mr-0 will-change-transform"
          >
            {word}
          </motion.span>
        ))}
      </Component>
    );
  }

  return (
    <Component
      initial={{
        opacity: 0,
        y: yOffset,
        filter: "blur(3px)",
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
      }}
      viewport={{ once, amount: 0.15, margin: "-30px 0px" }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {text || children}
    </Component>
  );
}

interface ScrollStaggerGroupProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  delayStart?: number;
  once?: boolean;
}

/**
 * ScrollStaggerGroup: Staggers children sequentially when the group scrolls into view.
 */
export function ScrollStaggerGroup({
  children,
  className = "",
  staggerDelay = 0.08,
  delayStart = 0.05,
  once = true,
}: ScrollStaggerGroupProps) {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delayStart,
      },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 0.1, margin: "-30px 0px" }}
      className={className}
    >
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;
        return (
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18, filter: "blur(2px)" },
              visible: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                transition: {
                  duration: 0.6,
                  ease: [0.16, 1, 0.3, 1],
                },
              },
            }}
            className="h-full"
          >
            {child}
          </motion.div>
        );
      })}
    </motion.div>
  );
}

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  once?: boolean;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className = "",
  delay = 0,
  duration = 0.65,
  y = 22,
  once = true,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.12 }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;

