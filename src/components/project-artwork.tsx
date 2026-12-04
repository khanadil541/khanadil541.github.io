import { Braces, Check, Clock3, CodeXml, Database, GitBranch, KeyRound, Mail, MessageSquare, Package, Radio, Smartphone, Terminal } from 'lucide-react'
import type { ReactNode } from 'react'
import { latencyRanges } from '@/content/profile-latency'

function DiagramNode({ children }: { children: ReactNode }) {
  return <span className="art-node">{children}</span>
}

function Wire() { return <span className="art-wire"/> }

const scenes = {
  'visual-marketing-automation-builder': {
    kind: 'workflow', label: 'Workflow graph',
    visual: <div className="art-branch"><DiagramNode><Radio/> Trigger</DiagramNode><Wire/><DiagramNode><GitBranch/> Rule</DiagramNode><div className="art-fork"/><div className="art-node-stack"><DiagramNode>Email</DiagramNode><DiagramNode>Wait</DiagramNode></div></div>,
  },
  'beam-notification-service': {
    kind: 'dispatch', label: 'Channel routing',
    visual: <div className="art-dispatch"><div className="art-router">Beam<br/><small>REST</small></div><div className="art-fork"/><div className="art-node-stack"><DiagramNode><Mail/> Email</DiagramNode><DiagramNode><Smartphone/> SMS</DiagramNode><DiagramNode><MessageSquare/> WhatsApp</DiagramNode></div></div>,
  },
  'shopify-webhook-ingestion': {
    kind: 'ingestion', label: 'Publisher → subscriber',
    visual: <div className="art-ingestion"><DiagramNode><Radio/> Webhook</DiagramNode><Wire/><div className="art-packets"><span><i/><i/><i/></span>Pub/Sub</div><Wire/><DiagramNode>Consumer</DiagramNode></div>,
  },
  'customer-profile-pipeline': {
    kind: 'latency', label: 'Execution-time ranges',
    visual: <div className="art-ranges">{latencyRanges.map(({ shortLabel, min, max }) => <div key={shortLabel}>
      <span>{shortLabel}</span><div className="art-range"><i style={{ left: min / 210 * 100 + '%', width: (max - min) / 210 * 100 + '%' }}/></div><strong>{min}–{max} ms</strong>
    </div>)}</div>,
  },
  'agentic-commerce-assistant': {
    kind: 'assistant', label: 'Streaming commerce UI',
    visual: <div className="art-conversation"><div className="art-prompt"><MessageSquare/> Product discovery</div><div className="art-response"><span className="art-stream"><i/><i/><i/></span><div className="art-product"><Package/><span>Product<br/><small>Result</small></span></div></div></div>,
  },
  'truecaller-campaign-engine': {
    kind: 'schedule', label: 'Delivery and deduplication',
    visual: <div className="art-schedule"><div><Clock3/><span>Scheduled<br/>fallback</span></div><div className="art-schedule-track"><i/><i/><i/></div><div><Check/><span>Provider<br/>response</span></div><div><Database/><span>Redis<br/>marker</span></div></div>,
  },
  'embeddable-website-tracking-sdk': {
    kind: 'browser', label: 'Asynchronous command queue',
    visual: <div className="art-browser"><div><i/><i/><i/><Terminal/> Host website</div><div className="art-browser-queue"><span>Page view</span><span>Product view</span><b>SDK</b></div></div>,
  },
  'authentication-and-sso': {
    kind: 'identity', label: 'Verification and account linking',
    visual: <div className="art-identity"><div><KeyRound size={24}/><strong>Email OTP</strong><span className="art-code"><i/><i/><i/><i/></span></div><Wire/><div><Check size={24}/><strong>Linked</strong><span>Customer account</span></div></div>,
  },
  'frontend-modernization': {
    kind: 'migration', label: 'Incremental UI migration',
    visual: <div className="art-migration"><div><Braces/> AngularJS<span><i/><i/><i/></span></div><div><CodeXml/> React<span><i/><i/><i/></span></div></div>,
  },
} satisfies Record<string, { kind: string; label: string; visual: ReactNode }>

export function ProjectArtwork({ slug }: { slug: string }) {
  if (!(slug in scenes)) return null
  const scene = scenes[slug as keyof typeof scenes]
  return <div className={'project-art scene-' + scene.kind} aria-hidden="true">
    <span className="art-caption">{scene.label}</span>
    <div className="art-diagram">{scene.visual}</div>
  </div>
}
