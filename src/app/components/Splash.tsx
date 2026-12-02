
import { useEffect } from "react";
import { motion } from "motion/react";

interface SplashProps {
  onComplete: () => void;
}

export function Splash({ onComplete }: SplashProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center z-50 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.7,
          ease: "easeOut",
        }}
        className="w-full flex flex-col items-center px-6"
      >
        {/* DGTrack Logo */}
        <motion.div
          initial={{ y: 12 }}
          animate={{ y: 0 }}
          transition={{
            duration: 0.7,
            ease: "easeOut",
          }}
          className="w-full max-w-[560px] aspect-[3.65/1] overflow-hidden"
          style={{
            backgroundImage: "url('/dgtrack-logo.png')",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
            backgroundSize: "137% auto",
          }}
        />

        {/* Loading indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-10 flex flex-col items-center gap-3"
        >
          <div className="w-32 h-1 bg-slate-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{
                duration: 1.5,
                ease: "easeInOut",
              }}
              className="h-full bg-orange-500 rounded-full"
            />
          </div>

          <p className="text-xs text-slate-500 tracking-wide">
            Loading DGTrack POS...
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}