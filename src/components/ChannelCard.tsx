import Link from "next/link"
import { Channel } from "@/data/channels"

interface ChannelCardProps {
  channel: Channel
  showCategory?: boolean
}

export default function ChannelCard({ channel, showCategory = false }: ChannelCardProps) {
  return (
    <Link
      href={channel.url}
      target="_blank"
      rel="noopener noreferrer"
      className="block bg-dark-800/50 border border-gray-700/40 rounded-xl p-5 card-hover group"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center text-lg">
            {channel.isLive ? "🔴" : "📺"}
          </div>
          <div>
            <h3 className="text-white font-semibold group-hover:text-brand-400 transition-colors">
              {channel.name}
            </h3>
            {channel.league && (
              <span className="text-xs text-gray-400">{channel.league}</span>
            )}
          </div>
        </div>
        {channel.isLive && (
          <span className="flex items-center gap-1.5 bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-medium px-2.5 py-1 rounded-full">
            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
            LIVE
          </span>
        )}
      </div>

      <p className="text-gray-400 text-sm mb-3 line-clamp-2">{channel.description}</p>

      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-1.5">
          {channel.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[11px] bg-gray-700/50 text-gray-300 px-2 py-0.5 rounded-full">
              {tag}
            </span>
          ))}
        </div>
        <span className="text-brand-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
          Watch →
        </span>
      </div>
    </Link>
  )
}
