import Link from "next/link"
import { categories } from "@/data/channels"

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-gray-800 mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">📡</span>
              <span className="text-xl font-bold text-white">
                Sport<span className="text-brand-500">Stream</span> Nav
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your #1 destination for free sports live streaming links. We aggregate links from official sources so you never miss a game.
            </p>
          </div>

          {/* Sports */}
          <div>
            <h3 className="text-white font-semibold mb-4">Sports</h3>
            <ul className="space-y-2">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/category/${cat.slug}`} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {cat.icon} {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Sports */}
          <div>
            <h3 className="text-white font-semibold mb-4">More</h3>
            <ul className="space-y-2">
              {categories.slice(6).map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/category/${cat.slug}`} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {cat.icon} {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-gray-400 hover:text-white text-sm transition-colors">About Us</Link></li>
              <li><Link href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">Terms of Service</Link></li>
              <li><Link href="/dmca" className="text-gray-400 hover:text-white text-sm transition-colors">DMCA / Copyright</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white text-sm transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} SportStream Nav. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs text-center">
            We do not host any streams. All links are provided for informational purposes only. Content belongs to respective owners.
          </p>
        </div>
      </div>
    </footer>
  )
}
