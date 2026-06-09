import React from 'react'
import { motion } from 'framer-motion'

const MotionImg = motion.img

export default function HeroDecor() {
  return (
    <>
      {/* Sphere only */}
      <MotionImg
        src="/images/sphere.png"
        alt=""
        className="pointer-events-none absolute left-[-6%] top-[22%] w-[520px] h-[520px] object-contain opacity-[0.95] z-[1] rotate-slow"
        initial={{ rotate: -2, scale: 1 }}
        animate={{ rotate: 2, scale: 1.02 }}
        transition={{
          duration: 16,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
      />
    </>
  )
}
