"use client"

import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Instagram, LinkedinIcon } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export default function Footer() {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Pricing", href: "/pricing" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Blog", href: "/blog" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
    { name: "India Office", href: "/india" },
    { name: "UK Services", href: "/uk" },
  ]

  const services = [
    { name: "Website Development", href: "/services" },
    { name: "Mobile Apps", href: "/app-development" },
    { name: "SaaS Solutions", href: "/services" },
    { name: "UI/UX Design", href: "/services" },
  ]

  const baramatiLinks = [
    {
      name: "Website Development Company in Baramati",
      href: "/website-development-company-baramati",
    },
    {
      name: "App Development Company in Baramati",
      href: "/app-development-company-baramati",
    },
    {
      name: "SEO Services in Baramati",
      href: "/seo-services-baramati",
    },
    {
      name: "Website for Small Business in Baramati",
      href: "/website-for-small-business-baramati",
    },
  ]

  return (
    <footer className="bg-gray-900 text-white [&_a]:inline-flex [&_a]:min-h-11 [&_a]:min-w-11 [&_a]:items-center">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-start gap-3 mb-4">
              <div className="relative w-9 h-9 flex items-center justify-center shrink-0 mt-0.5">
                <Image
                  src="/images/logo_1080.webp"
                  alt="CYBEXONICS Logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold tracking-tight text-white leading-tight">
                  CYBEXONICS
                </h3>
                <p className="text-sm font-semibold tracking-wide text-red-500 mt-0.5">
                  IT CONSULTANTS{" "}
                  <span className="text-xs font-normal text-gray-400 tracking-normal">
                    Pvt. Ltd.
                  </span>
                </p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Transforming businesses through innovative technology solutions and strategic IT consulting.
            </p>
            <div className="flex space-x-4">
              <a
                aria-label="Cybexonics on Instagram"
                href="https://www.instagram.com/cybexonics.it_consultants"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-white rounded-full p-3 bg-transparent transition-colors duration-200 inline-flex items-center justify-center"
              >
                <Instagram aria-hidden="true" className="h-5 w-5" />
              </a>
              <a
                aria-label="Aayush Panchal on LinkedIn"
                href="https://www.linkedin.com/in/aayush-panchal-4111a7264"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-red-500 text-red-500 hover:bg-red-500 hover:text-white rounded-full p-3 bg-transparent transition-colors duration-200 inline-flex items-center justify-center"
              >
                <LinkedinIcon aria-hidden="true" className="h-5 w-5" />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-0">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} data-study={link.href === "/case-studies" ? "collection" : undefined} className="text-gray-300 hover:text-red-500 transition-colors duration-200">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-0">
              {services.map((service) => (
                <li key={service.name}>
                  <Link href={service.href} className="text-gray-300 hover:text-red-500 transition-colors duration-200">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Baramati */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4">Baramati</h4>
            <ul className="space-y-0 text-sm">
              {baramatiLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-300 hover:text-red-500 transition-colors duration-200 leading-snug inline-block"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <MapPin aria-hidden="true" className="h-5 w-5 text-red-500 mr-3 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300 text-sm">
                    Office No. 4, 1st Floor, The
                    <br />
                    Vidya Tower,
                    <br />
                    Pencil Chowk, Baramati
                  </p>
                </div>
              </div>
              <div className="flex items-center">
                <Phone aria-hidden="true" className="h-5 w-5 text-red-500 mr-3 flex-shrink-0" />
                <a
                  href="tel:+919604902393"
                  className="text-gray-300 text-sm hover:text-red-500 transition-colors duration-200"
                >
                  +91 9604902393
                </a>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center">
                  <Mail aria-hidden="true" className="h-5 w-5 text-red-500 mr-3 flex-shrink-0" />
                  <a
                    href="mailto:cybexonicsitconsultants@gmail.com"
                    className="text-gray-300 text-sm hover:text-red-500 transition-colors duration-200 break-all"
                  >
                    cybexonicsitconsultants@gmail.com
                  </a>
                </div>
                <div className="flex items-center">
                  <Mail aria-hidden="true" className="h-5 w-5 text-red-500 mr-3 flex-shrink-0" />
                  <a
                    href="mailto:aayush@cybexonics.com"
                    className="text-gray-300 text-sm hover:text-red-500 transition-colors duration-200 break-all"
                  >
                    aayush@cybexonics.com
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-gray-800 mt-12 pt-8 text-center"
        >
          <p className="text-gray-400 text-sm">© 2026 CYBEXONICS IT CONSULTANTS PVT.LTD . All rights reserved.</p>
        </motion.div>
      </div>
    </footer>
  )
}
