import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Reading progress bar pinned to the very top edge. Scale transforms keep the
 * update on the compositor thread, and useSpring smooths the raw scroll value.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[3px] bg-silver-200/70"
      aria-hidden="true"
    >
      <motion.div
        className="h-full w-full origin-left bg-gradient-to-r from-navy-900 via-cobalt-700 to-cobalt-400"
        style={{ scaleX }}
      />
    </div>
  );
}
