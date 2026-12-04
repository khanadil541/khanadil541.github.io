import { Blocks, Braces, Database, GitBranch, KeyRound, MessageSquare, Radio, ShoppingBag, Workflow } from 'lucide-react'

const projectArtwork = {
  'agentic-commerce-assistant': { icon: ShoppingBag, label: 'Conversation / Product results', style: 0 },
  'customer-profile-pipeline': { icon: Database, label: 'Event / Profile', style: 1 },
  'visual-marketing-automation-builder': { icon: GitBranch, label: 'Trigger / Action', style: 2 },
  'truecaller-campaign-engine': { icon: Workflow, label: 'Campaign / Delivery', style: 0 },
  'beam-notification-service': { icon: MessageSquare, label: 'Email / SMS / WhatsApp', style: 1 },
  'shopify-webhook-ingestion': { icon: Radio, label: 'Webhook / Pub/Sub', style: 2 },
  'embeddable-website-tracking-sdk': { icon: Braces, label: 'Browser / Command queue', style: 0 },
  'authentication-and-sso': { icon: KeyRound, label: 'Verify / Link account', style: 1 },
  'frontend-modernization': { icon: Blocks, label: 'AngularJS / React', style: 2 },
} as const

export function HeroGraphic() {
  return <div className="hero-graphic" aria-hidden="true">
    <div className="graphic-coordinate">SYSTEMS / APPLICATIONS</div>
    <div className="orbit orbit-outer"/><div className="orbit orbit-inner"/>
    <div className="system-layer layer-top"><span/><i/></div>
    <div className="system-layer layer-middle"><span/><i/></div>
    <div className="system-layer layer-bottom"><span/><i/></div>
    <div className="graphic-legend"><span><i/> Interfaces</span><span><i/> Services</span><span><i/> Data & events</span></div>
  </div>
}

export function ProjectArtwork({ slug }: { slug: string }) {
  const artwork = projectArtwork[slug as keyof typeof projectArtwork]
  const Icon = artwork?.icon ?? Blocks
  return <div className={'project-art art-' + (artwork?.style ?? 0)} aria-hidden="true">
    <div className="art-backing"/>
    <div className="art-object"><b/><b/><span><Icon size={26}/></span><b/><b/></div>
    {artwork && <div className="art-caption">{artwork.label}</div>}
  </div>
}
