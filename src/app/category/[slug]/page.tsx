import { categories, getChannelsByCategory } from "@/data/channels"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import ChannelCard from "@/components/ChannelCard"
import AdBanner from "@/components/AdBanner"
import AffiliateBanner from "@/components/AffiliateBanner"
import { notFound } from "next/navigation"
import Link from "next/link"

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }))
}

export function generateMetadata({ params }: Props) {
  const cat = categories.find((c) => c.slug === params.slug)
  if (!cat) return {}
  return {
    title: `${cat.name} Live Streaming — Watch ${cat.name} Online Free | SportStream Nav`,
    description: `Watch ${cat.name} live streaming online for free. ${cat.description}. Updated daily links to official streams.`,
  }
}

export default function CategoryPage({ params }: Props) {
  const cat = categories.find((c) => c.slug === params.slug)
  if (!cat) notFound()

  const channels = getChannelsByCategory(params.slug)
  const liveCount = channels.filter((c) => c.isLive).length

  return (
    <>
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-10">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-white">{cat.name}</span>
        </nav>

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <span className="text-5xl">{cat.icon}</span>
          <div>
            <h1 className="text-3xl font-bold text-white">{cat.name} Live Streaming</h1>
            <p className="text-gray-400 mt-1">{cat.description}</p>
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
              <span>{channels.length} channels</span>
              {liveCount > 0 && (
                <span className="flex items-center gap-1.5 text-red-400">
                  <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  {liveCount} live now
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Top Ad */}
        <AdBanner slot={`category-${params.slug}-top`} format="horizontal" className="mb-8" />

        {/* Affiliate */}
        <div className="mb-8">
          <AffiliateBanner variant="top" />
        </div>

        {/* Channels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {channels.map((ch) => (
            <ChannelCard key={ch.id} channel={ch} />
          ))}
        </div>

        {/* Mid-content Ad */}
        <AdBanner slot={`category-${params.slug}-mid`} format="horizontal" className="mb-8" />

        {/* Inline Affiliate */}
        <div className="mb-8">
          <AffiliateBanner variant="inline" />
        </div>

        {/* SEO Content */}
        <section className="bg-dark-800/30 border border-gray-700/30 rounded-2xl p-8 mb-8">
          <h2 className="text-xl font-bold text-white mb-4">Watch {cat.name} Live Online — Free Streaming Guide</h2>
          <div className="text-gray-400 space-y-3 text-sm leading-relaxed">
            <p>
              Looking for <strong className="text-white">{cat.name} live streaming</strong> links? SportStream Nav provides free, updated links to watch {cat.name} matches and events online. {cat.description}.
            </p>
            <p>
              Our curated list includes official broadcasters and authorized streaming platforms so you can watch {cat.name} in high quality without interruptions. Bookmark this page and check back for the latest links.
            </p>
            <p className="text-gray-500 text-xs">
              We do not host any streams. All links redirect to official sources. Content belongs to respective rights holders.
            </p>
          </div>
        </section>

        {/* Bottom Ad */}
        <AdBanner slot={`category-${params.slug}-bottom`} format="horizontal" className="mb-8" />

        {/* Related Categories */}
        <div>
          <h2 className="text-xl font-bold text-white mb-4">Other Sports</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {categories
              .filter((c) => c.slug !== params.slug)
              .slice(0, 8)
              .map((c) => (
                <Link
                  key={c.slug}
                  href={`/category/${c.slug}`}
                  className="bg-dark-800/50 border border-gray-700/40 rounded-lg p-3 text-center card-hover"
                >
                  <span className="text-2xl">{c.icon}</span>
                  <p className="text-gray-300 text-sm mt-1">{c.name}</p>
                </Link>
              ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
