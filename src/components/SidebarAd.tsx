import AdBanner from "./AdBanner"

export default function SidebarAd() {
  return (
    <div className="sticky top-20 space-y-6">
      <AdBanner slot="sidebar-top" format="vertical" />
    </div>
  )
}
