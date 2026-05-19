"use client"

interface AffiliateBannerProps {
  variant: "top" | "inline" | "sidebar"
}

const affiliateOffers = [
  {
    title: "Watch Every Game with ESPN+",
    description: "Stream live sports, exclusive originals and more. Start your free trial today.",
    cta: "Start Free Trial",
    url: "https://plus.espn.com/",
    badge: "Partner",
  },
  {
    title: "DAZN — Live Sports Streaming",
    description: "Boxing, MMA, soccer and more. Cancel anytime.",
    cta: "Try DAZN Free",
    url: "https://www.dazn.com/",
    badge: "Partner",
  },
  {
    title: "F1 TV — Every Race, Every Angle",
    description: "Live F1 races, onboard cameras, live timing and exclusive content.",
    cta: "Subscribe Now",
    url: "https://www.formula1.com/en/subscribe-to-f1-tv.html",
    badge: "Partner",
  },
]

export default function AffiliateBanner({ variant }: AffiliateBannerProps) {
  if (variant === "top") {
    return (
      <div className="bg-gradient-to-r from-amber-900/20 to-dark-800/40 border border-amber-500/20 rounded-xl p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🏆</span>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-white font-semibold">{affiliateOffers[0].title}</span>
              <span className="text-[10px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded-full">{affiliateOffers[0].badge}</span>
            </div>
            <p className="text-gray-400 text-sm">{affiliateOffers[0].description}</p>
          </div>
        </div>
        <a href={affiliateOffers[0].url} target="_blank" rel="noopener noreferrer sponsored" className="btn-primary shrink-0">
          {affiliateOffers[0].cta}
        </a>
      </div>
    )
  }

  if (variant === "inline") {
    return (
      <div className="space-y-3">
        {affiliateOffers.map((offer, i) => (
          <a
            key={i}
            href={offer.url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="block bg-dark-800/50 border border-amber-500/20 rounded-xl p-4 card-hover"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-white font-medium text-sm">{offer.title}</span>
                  <span className="text-[10px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded-full">{offer.badge}</span>
                </div>
                <p className="text-gray-400 text-xs">{offer.description}</p>
              </div>
              <span className="text-amber-400 text-sm font-medium shrink-0 ml-4">{offer.cta} →</span>
            </div>
          </a>
        ))}
      </div>
    )
  }

  // sidebar
  return (
    <div className="bg-dark-800/50 border border-amber-500/20 rounded-xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-amber-400 text-sm font-semibold">Sponsored</span>
      </div>
      {affiliateOffers.slice(0, 2).map((offer, i) => (
        <a
          key={i}
          href={offer.url}
          target="_blank"
          rel="noopener noreferrer sponsored"
          className="block py-3 border-b border-gray-700/40 last:border-0 last:pb-0 first:pt-0"
        >
          <p className="text-white text-sm font-medium mb-1">{offer.title}</p>
          <p className="text-gray-400 text-xs mb-2">{offer.description}</p>
          <span className="text-amber-400 text-xs font-medium">{offer.cta} →</span>
        </a>
      ))}
    </div>
  )
}
