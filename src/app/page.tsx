import { categories, getLiveChannels, getPopularChannels } from "@/data/channels"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import ChannelCard from "@/components/ChannelCard"
import AdBanner from "@/components/AdBanner"
import Newsletter from "@/components/Newsletter"
import AffiliateBanner from "@/components/AffiliateBanner"
import SidebarAd from "@/components/SidebarAd"
import Link from "next/link"

export default function HomePage() {
  const liveChannels = getLiveChannels()
  const popularChannels = getPopularChannels(8)

  return (
    <>
      <Header />

      {/* ── HERO + TOP AD ── */}
      <section className="bg-gradient-to-b from-brand-900/20 to-dark-950 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Watch <span className="text-brand-500">Live Sports</span> Online — Free Streaming Links
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
            Your #1 destination for free sports live streaming links. NFL, NBA, Premier League, UFC, F1, Esports and more. Updated daily.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            <a href="#live-now" className="btn-primary">🔴 Live Now</a>
            <a href="#sports" className="btn-outline">Browse All Sports</a>
          </div>
          {/* Ad Slot: Header Banner */}
          <AdBanner slot="header-banner-728x90" format="horizontal" className="max-w-[728px] mx-auto" />
        </div>
      </section>

      {/* ── AFFILIATE TOP BANNER ── */}
      <div className="max-w-7xl mx-auto px-4 -mt-4 mb-8">
        <AffiliateBanner variant="top" />
      </div>

      <main className="max-w-7xl mx-auto px-4">
        {/* ── LIVE NOW SECTION ── */}
        <section id="live-now" className="mb-16 scroll-mt-20">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
            <h2 className="text-2xl font-bold text-white">Live Right Now</h2>
            <span className="text-sm text-gray-400">({liveChannels.length} channels)</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {liveChannels.map((ch) => (
              <ChannelCard key={ch.id} channel={ch} />
            ))}
          </div>
        </section>

        {/* ── AD: After Live Section ── */}
        <AdBanner slot="after-live-728x90" format="horizontal" className="mb-12" />

        {/* ── SPORTS CATEGORIES ── */}
        <section id="sports" className="mb-16 scroll-mt-20">
          <h2 className="text-2xl font-bold text-white mb-6">Browse by Sport</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="bg-dark-800/50 border border-gray-700/40 rounded-xl p-5 card-hover text-center group"
              >
                <span className="text-4xl block mb-3">{cat.icon}</span>
                <h3 className="text-white font-semibold group-hover:text-brand-400 transition-colors mb-1">
                  {cat.name}
                </h3>
                <p className="text-gray-500 text-xs">{cat.channelCount} channels</p>
              </Link>
            ))}
          </div>
        </section>

        {/* ── POPULAR + SIDEBAR LAYOUT ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-white mb-6">🔥 Most Popular</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {popularChannels.map((ch) => (
                <ChannelCard key={ch.id} channel={ch} />
              ))}
            </div>

            {/* Ad: In-content */}
            <AdBanner slot="in-content-728x90" format="horizontal" className="mt-8" />

            {/* Affiliate Inline */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-white mb-4">📺 Recommended Streaming Services</h3>
              <AffiliateBanner variant="inline" />
            </div>
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block">
            <SidebarAd />
          </aside>
        </div>

        {/* ── NEWSLETTER ── */}
        <div className="mb-16">
          <Newsletter />
        </div>

        {/* ── AD: Footer Banner ── */}
        <AdBanner slot="footer-banner-728x90" format="horizontal" className="mb-8" />

        {/* ── SEO CONTENT SECTION ── */}
        <section className="bg-dark-800/30 border border-gray-700/30 rounded-2xl p-8 mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">Watch Live Sports Online — Free Streaming Guide</h2>
          <div className="text-gray-400 space-y-4 text-sm leading-relaxed">
            <p>
              <strong className="text-white">SportStream Nav</strong> is your ultimate guide to watching live sports online. We aggregate free streaming links from official sources across the web, covering all major sports including <strong>NFL, NBA, Premier League, La Liga, UFC, Formula 1, MLB, NHL, ATP/WTA Tennis, Esports</strong> and more.
            </p>
            <p>
              Whether you are looking for <strong>NFL Sunday Ticket alternatives</strong>, <strong>Premier League live streams</strong>, <strong>UFC PPV links</strong>, or <strong>F1 live race coverage</strong>, we have you covered. Our team updates links daily so you never miss a game.
            </p>
            <p>
              <strong>How it works:</strong> Browse by sport or league, click on any channel, and you will be redirected to the official streaming page. No sign-up required on our end. All streams are provided by official broadcasters and rights holders.
            </p>
            <p className="text-gray-500 text-xs">
              Disclaimer: SportStream Nav does not host any video content. All links are provided for informational purposes only. We are not affiliated with any broadcaster unless stated. Content belongs to respective owners. If you believe any link infringes on your copyright, please contact us for DMCA removal.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
