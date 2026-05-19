"use client"

interface AdBannerProps {
  slot: string
  format?: "horizontal" | "vertical" | "square"
  className?: string
}

export default function AdBanner({ slot, format = "horizontal", className = "" }: AdBannerProps) {
  const sizeClasses = {
    horizontal: "w-full h-[90px] md:h-[100px]",
    vertical: "w-[300px] h-[600px]",
    square: "w-[300px] h-[250px]",
  }

  return (
    <div className={`ad-banner ${sizeClasses[format]} ${className}`}>
      {/* Replace this with your actual ad code (AdSense, Ezoic, etc.) */}
      {/* Example: <ins className="adsbygoogle" style={{display:"block"}} data-ad-client="ca-pub-XXX" data-ad-slot="{slot}" data-ad-format="auto" data-full-width-responsive="true" /> */}
      <div className="text-center">
        <span className="text-xs text-gray-600 uppercase tracking-wider">Advertisement</span>
        <p className="text-[10px] text-gray-700 mt-1">Ad Slot: {slot}</p>
      </div>
    </div>
  )
}
