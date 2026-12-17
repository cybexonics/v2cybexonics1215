"use client"

import dynamic from "next/dynamic"
import { useEffect, useState, type ComponentProps } from "react"

const Modal = dynamic(() => import("./PricingModal"), { ssr: false })

export default function LazyPricingModal(props: ComponentProps<typeof Modal>) {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    if (props.isOpen) setLoaded(true)
  }, [props.isOpen])
  // Retain the component after first use so AnimatePresence can finish its exit.
  return loaded || props.isOpen ? <Modal {...props} /> : null
}
