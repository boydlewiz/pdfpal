"use client"
import { useEffect, useRef } from "react"

/**
 * AdsterraAd - Renders an Adsterra ad unit using the provided zone key.
 * Usage: <AdsterraAd />
 */
export function AdsterraAd() {
  const adRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!adRef.current) return

    // Create the script element
    const script = document.createElement("script")
    script.type = "text/javascript"
    script.src = "https://www.profitabledisplaynetwork.com/3a15a1ac313b0a86aa5f2c3164d6d660/invoke.js"
    script.async = true
    adRef.current.appendChild(script)

    return () => {
      // Clean up the script and ad iframe if component unmounts
      if (adRef.current) adRef.current.innerHTML = ""
    }
  }, [])

  return (
    <div
      ref={adRef}
      style={{ width: 300, height: 250, margin: "0 auto", display: "flex", justifyContent: "center", alignItems: "center" }}
    />
  )
}
