"use client";

import { motion } from "motion/react";
import { CorePrivacy, CoreShield } from "./Features-illustrations-extra";

/**
 * Second row under the original three feature cards. Same card shell,
 * entrance and type as FeatureSection's cards.
 */
export default function FeatureCardsExtra() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
      <motion.div
        initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.3, delay: 0.2 }}
        className="bg-[#0f0f11] rounded-2xl p-8 flex flex-col justify-end md:col-span-2"
      >
        <CoreShield className="w-full max-w-[460px] h-auto mb-9 mx-auto" />
        <h3 className="text-lg font-semibold text-white mb-3 text-center max-w-[290px] mx-auto">
          A shield across every device you work on
        </h3>
        <p className="text-sm text-zinc-400 leading-relaxed text-center max-w-sm mx-auto">
          When you&apos;re in flow, Core holds notifications on your phone and
          computer, then releases them in one quiet batch
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20, filter: "blur(4px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true }}
        transition={{ duration: 0.3, delay: 0.4 }}
        className="bg-[#0f0f11] rounded-2xl p-8 flex flex-col justify-end"
      >
        <CorePrivacy className="w-full max-w-[260px] h-auto mb-9 mx-auto" />
        <h3 className="text-lg font-semibold text-white mb-3 text-center">
          Your mind stays yours, processed on-device
        </h3>
        <p className="text-sm text-zinc-400 leading-relaxed text-center">
          Signals never leave your ring and phone, and your attention is
          never sold
        </p>
      </motion.div>
    </div>
  );
}
