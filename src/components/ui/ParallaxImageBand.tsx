import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxImageBandProps {
  imageSrc: string;
  imageAlt: string;
  className?: string;
  scrimClassName?: string;
  parallaxOffset?: number;
  children?: React.ReactNode;
}

export const ParallaxImageBand: React.FC<ParallaxImageBandProps> = ({
  imageSrc,
  imageAlt,
  className = '',
  scrimClassName = 'bg-gradient-to-t from-[#081525] via-[#081525]/80 to-[#081525]/65',
  parallaxOffset = 48,
  children,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [-parallaxOffset, parallaxOffset]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1.03, 1.08]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#081525] ${className}`}
    >
      <motion.div
        style={{ y, scale }}
        className="absolute inset-0 -top-12 -bottom-12 will-change-transform pointer-events-none"
        aria-hidden="true"
      >
        <img
          src={imageSrc}
          alt={imageAlt}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-55"
        />
      </motion.div>

      <div className={`absolute inset-0 pointer-events-none ${scrimClassName}`} aria-hidden="true" />

      <div className="relative z-10">{children}</div>
    </div>
  );
};
