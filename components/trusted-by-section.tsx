'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { useState } from 'react'

const TrustedBySection = () => {
  const reduceMotion = useReducedMotion()
  const [isHovered, setIsHovered] = useState(false)

  const clients = [
    {
      id: 1,
      name: 'worldboxShipping Pvt Ltd',
      website: "https://www.worldboxshipping.com/",
      logo: '/logo/worldboxshipping.webp',
    },
    {
      id: 2,
      name: 'Lifelongwellness',
      website: "https://www.lifelongwellness.co.in/",
      logo: '/logo/lifelongwellness.webp',
    },
    {
      id: 3,
      name: 'Darshan-uniforms',
      website: "https://www.darshan-uniform.com/",
      logo: '/logo/Darshan-uniforms.webp',
    },
    {
      id: 4,
      name: 'Suzumi Wellness',
      website: "https://www.suzumiwellness.com/",
      logo: '/logo/suzumi-wellness.webp',
      
    },
    {
      id: 5,
      name: 'Skin world beauty',
      website: "https://skinworldbeauty.com/",
      logo: '/logo/skin-world-beauty.webp',
      
    },
    
  ]

  // Duplicate clients for seamless infinite scroll

    const duplicatedClients = [...clients, ...clients]

  return (
    <section className="py-20 px-4 bg-[var(--section-white)] transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-900 dark:text-white">
            Trusted By Leading{' '}
            <span className="bg-gradient-to-r from-red-500 to-red-600 bg-clip-text text-transparent">
              Companies
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-[#A1A1A6] max-w-3xl mx-auto">
            We partner with innovative companies of all sizes to deliver transformative IT solutions and drive business growth.
          </p>
        </motion.div>

        {/* Logo Slider */}
        <div
          className="relative overflow-hidden bg-neutral-900/[0.04] dark:bg-white/[0.04] rounded-2xl p-8 transition-colors duration-300"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="flex gap-12 items-center">
            <motion.div
              animate={{
                x: isHovered || reduceMotion ? 0 : -1040,
              }}
              transition={{
                duration: isHovered || reduceMotion ? 0 : 30,
                ease: isHovered ? 'easeInOut' : 'linear',
                repeat: isHovered || reduceMotion ? 0 : Infinity,
              }}
              className="flex gap-12 whitespace-nowrap"
            >
               {duplicatedClients.map((client, index) => (
            <motion.a
                key={`${client.id}-${index}`}
                href={client.website}
                tabIndex={index >= clients.length ? -1 : undefined}
                aria-hidden={index >= clients.length || undefined}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 h-20 w-40 flex items-center justify-center bg-[var(--section-white)] rounded-lg shadow-sm border border-black/5 dark:border-white/10 hover:shadow-md transition-shadow duration-300 group cursor-pointer overflow-hidden"
                whileHover={{ scale: 1.05 }}
  >
    <div className="w-32 h-16 relative">
      <picture>
        <source media="(max-resolution: 1.5dppx)" srcSet={client.logo.replace(".webp", "-96.webp")} />
        <Image
          src={client.logo}
          alt={client.name}
          sizes="128px"
          loading="lazy"
          fill
          className="object-contain  transition duration-300"
        />
      </picture>
    </div>
  </motion.a>
))}
  </motion.div>
    </div>

          {/* Gradient overlays for smooth edges */}
          <div
            className="absolute left-0 top-0 bottom-0 w-20 pointer-events-none z-10"
            style={{
              background: "linear-gradient(to right, var(--section-white), transparent)",
            }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 w-20 pointer-events-none z-10"
            style={{
              background: "linear-gradient(to left, var(--section-white), transparent)",
            }}
          />

          {/* Hover indicator */}
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-[#696e78] dark:text-gray-400 font-medium">
            {isHovered ? 'Scrolling paused' : 'Hover to pause'}
          </div>
        </div>

        {/* Stats underneath */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 grid grid-cols-3 gap-6 text-center"
        >
          <div>
            <div className="text-2xl md:text-3xl font-bold text-red-600">25+</div>
            <div className="text-gray-600 text-sm md:text-base">Happy Clients</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-bold text-red-600">50+</div>
            <div className="text-gray-600 text-sm md:text-base">Projects Delivered</div>
          </div>
          <div>
            <div className="text-2xl md:text-3xl font-bold text-red-600">10+</div>
            <div className="text-gray-600 text-sm md:text-base">Industries Served</div>
          </div>
        </motion.div>
      </div>
    </section>
    )
}

export default TrustedBySection
