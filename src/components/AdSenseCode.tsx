"use client"

import { useEffect } from "react"

interface AdSenseCodeProps {
  clientId: string
  slotId: string
  format?: string
  responsive?: boolean
  className?: string
}

export default function AdSenseCode({
  clientId,
  slotId,
  format = "auto",
  responsive = true,
  className = "",
}: AdSenseCodeProps) {
  useEffect(() => {
    try {
      ;(window as any).adsbygoogle = (window as any).adsbygoogle || []
      ;(window as any).adsbygoogle.push({})
    } catch (e) {
      // Ad block or error
    }
  }, [])

  if (!clientId || clientId === "ca-pub-XXXXXXXXXXXXXXXX") {
    return (
      <div className={`ad-banner ${className}`}>
        <span className="text-xs text-gray-600">Ad Space — Replace ca-pub-XXXXXXXXXXXXXXXX with your AdSense ID</span>
      </div>
    )
  }

  return (
    <ins
      className={`adsbygoogle ${className}`}
      style={{ display: "block" }}
      data-ad-client={clientId}
      data-ad-slot={slotId}
      data-ad-format={format}
      data-full-width-responsive={responsive ? "true" : "false"}
    />
  )
}
