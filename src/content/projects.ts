import { showcases, type ShowcasePreview } from '@/features/showcase/config'
import type { Filter } from '@/features/project-filters'

type Diagram = { steps: { label: string; detail: string }[]; flows: string[] }
export type Project = {
  slug: string
  name: string
  category: string
  tags: Exclude<Filter, 'All'>[]
  summary: string
  contribution: string
  technologies: string[]
  sections: { title: string; body: string }[]
  impact?: string
  diagram?: Diagram
  unpublished?: { architecture?: string; results?: string; reliability?: string }
}

export const projects: Project[] = [
  {
    slug: 'visual-marketing-automation-builder', name: 'Visual Marketing Automation Builder', category: 'Frontend Architecture / Product Engineering', tags: ['Frontend'],
    summary: 'A graph-based interface for configuring triggers, actions and channels in marketing workflows.',
    contribution: 'Built configurable workflow nodes, reusable components, frontend state and backend API integrations.',
    technologies: ['React', 'RappidJS', 'Redux', 'REST APIs'],
    sections: [
      { title: 'Business problem', body: 'Campaign operators needed an editable representation of branching automation. A graph edit can change how a workflow behaves, so the editor has to carry both the visible topology and the configuration that gives each node meaning.' },
      { title: 'Technology selection', body: 'RappidJS provides the graph interaction layer. React covers the surrounding product interface and reusable controls, Redux manages shared application state and REST APIs connect the builder with backend capabilities.' },
      { title: 'Engineering trade-offs', body: 'Reusable node and configuration components make adding workflow capabilities more manageable. Channel-specific fields still need room to express their own rules and behavior.' },
    ], unpublished: { architecture: '', results: '' },
  },
  {
    slug: 'beam-notification-service', name: 'Beam — Multichannel Notification Service', category: 'Backend / Microservices', tags: ['Backend'],
    summary: 'A reusable notification service for email, SMS and WhatsApp.',
    contribution: 'Contributed to the Python service abstraction and provider integrations.',
    technologies: ['Python', 'Flask', 'REST APIs'],
    sections: [
      { title: 'Business problem', body: 'Product features needed to send notifications over multiple channels without handling each provider integration directly.' },
      { title: 'Engineering decisions', body: 'A Flask service exposes notification capabilities through a REST interface and encapsulates provider integrations. Channel-specific requirements shape the input each integration needs.' },
      { title: 'Trade-offs and possible improvements', body: 'A shared service centralizes provider integration work. Delivery tracking, queueing and retry design are candidates for further evaluation based on provider capabilities and product requirements.' },
    ], unpublished: { reliability: '', results: '' },
  },
  {
    slug: 'shopify-webhook-ingestion', name: 'Shopify Webhook Ingestion Pipeline', category: 'Distributed Systems / Event-Driven Architecture', tags: ['Backend', 'Distributed Systems'],
    summary: 'Asynchronous ingestion for Shopify checkout and commerce events.',
    contribution: 'Co-developed the producer-consumer pipeline with the engineering team.',
    technologies: ['Google Cloud Pub/Sub', 'Python', 'Shopify Webhooks'],
    sections: [
      { title: 'Business problem', body: 'Shopify checkout and commerce events needed a way to enter downstream processing without requiring the webhook receiver to perform consumer work inline.' },
      { title: 'Request and data flow', body: 'A producer receives Shopify webhook events and publishes them to Google Cloud Pub/Sub. Consumer processing can proceed asynchronously across that service boundary.' },
      { title: 'Engineering trade-offs', body: 'Decoupling ingestion from processing gives the two responsibilities separate lifecycles. It also means that webhook acceptance and downstream completion are distinct events.' },
    ],
    diagram: { steps:[{label:'Shopify webhook',detail:'Delivers checkout and commerce events.'},{label:'Pub/Sub',detail:'Provides the asynchronous producer-consumer boundary.'},{label:'Python consumer',detail:'Processes events downstream.'}], flows:['Publish event','Consume event'] },
    unpublished: { reliability: '', results: '' },
  },
  {
    slug: 'customer-profile-pipeline', name: 'Customer Profile Processing Pipeline', category: 'Backend / Performance Engineering', tags: ['Backend', 'Distributed Systems'],
    summary: 'A faster Redis-backed path for generating customer profiles from incoming events.',
    contribution: 'Optimized database access and introduced a fast path for events that already include the required data.',
    technologies: ['Python', 'Redis'],
    impact: '60–204 ms before, 5–93 ms after. Complete events use a 5–7 ms fast path with zero database queries.',
    sections: [
      { title: 'Business problem', body: 'Profile generation paid a database access cost even when incoming events already contained the information required by the processor.' },
      { title: 'Request and data flow', body: 'The processor checks whether the event supplies the required inputs. Complete events can generate the profile directly. Events with missing inputs still use the enrichment path.' },
      { title: 'Engineering trade-offs', body: 'A fast path saves I/O, while correctness depends on the definition of a complete event. Keeping the fallback makes the optimization available to eligible events and preserves support for partial events.' },
      { title: 'Lessons learned', body: 'Measure the fallback and fast path independently. The 5–7 ms figure describes complete events and the 5–93 ms range describes the optimized execution overall.' },
    ],
    unpublished: { architecture: '' },
  },
  {
    slug: 'agentic-commerce-assistant', name: 'Agentic Commerce Assistant', category: 'Full Stack / Applied AI', tags: ['Full Stack', 'Frontend', 'Applied AI'],
    summary: 'A streaming shopping assistant for product discovery and commerce interactions on Shopify.',
    contribution: 'Owned frontend architecture, streamed chat, interactive product cards, request lifecycle, and API and Shopify integrations.',
    technologies: ['React', 'Python', 'LangGraph', 'FastAPI', 'Qwen', 'Milvus', 'Shopify APIs', 'MCP'],
    impact: '1M+ products supported by the team’s retrieval catalog.',
    sections: [
      { title: 'Business problem', body: 'A conversation must surface actionable products while it is still in progress. The interface has to reconcile streamed text, structured product results and new user actions arriving in the same session.' },
      { title: 'Engineering decisions', body: 'The frontend renders streamed responses and uses dedicated product cards for commerce interactions. Request cancellation and response ownership help prevent an earlier request from overwriting the visible state after the shopper moves on.' },
      { title: 'Architecture and ownership', body: 'The React experience exchanges requests and streamed events with the assistant API. Retrieval, data synchronization and RAG were broader team contributions. The diagram shows the interaction boundary from the UI’s perspective.' },
      { title: 'Trade-offs', body: 'Streaming makes partial results available earlier. It also creates more states to manage, including an interrupted stream, an incomplete product response and an error after content is already visible.' },
    ],
    diagram: { steps: [{ label: 'Shopper', detail: 'Starts a product discovery conversation.' }, { label: 'React storefront', detail: 'Owns the request lifecycle and renders partial messages and product cards.' }, { label: 'Assistant API', detail: 'Streams assistant output back to the storefront.' }], flows: ['Input', 'Stream request'] },
    unpublished: { reliability: '' },
  },
  {
    slug: 'truecaller-campaign-engine', name: 'Truecaller Campaign Engine', category: 'Full Stack / Distributed Systems', tags: ['Full Stack', 'Backend', 'Distributed Systems'],
    summary: 'Bulk and event-triggered Truecaller campaigns with scheduled SMS fallback.',
    contribution: 'Implemented campaign management and asynchronous processing, including persistent scheduled jobs and deduplication.',
    technologies: ['Python', 'React', 'gRPC', 'Redis', 'APScheduler'],
    sections: [
      { title: 'Business problem', body: 'Campaigns needed to support bulk and event-triggered sends while retaining the ability to schedule an SMS fallback.' },
      { title: 'High-level architecture', body: 'APScheduler uses RedisJobStore for persistent scheduled jobs. The provider request carries Truecaller’s deduplicate_id, which allows Truecaller to detect duplicates on its side.' },
      { title: 'Reliability and failure considerations', body: 'After a successful provider response, the application uses Redis SETNX to record the campaign, sender and recipient combination under a 24-hour deduplication rule. This record handles repeats within the application. A gap remains between provider success and recording it in Redis. Concurrent sends and ambiguous provider responses require reasoning about both deduplication layers.' },
      { title: 'Engineering trade-offs', body: 'Writing the application marker after success avoids recording a known failure as delivered. Provider-side deduplication addresses a different boundary when a request is repeated before the application can record success.' },
    ],
    diagram: { steps: [{label:'Campaign',detail:'Bulk or event-triggered messaging.'},{label:'Truecaller',detail:'Processes requests carrying deduplicate_id.'},{label:'Application',detail:'Receives the successful provider response and records it in Redis.'},{label:'Redis marker',detail:'SETNX stores the application deduplication marker.'}], flows:['Send request','Success response','Set marker'] },
    unpublished: { results: '' },
  },
  {
    slug: 'embeddable-website-tracking-sdk', name: 'Embeddable Website Tracking SDK', category: 'JavaScript / Browser Engineering', tags: ['Frontend'],
    summary: 'An embeddable JavaScript SDK for visitor events and asynchronous commands.',
    contribution: 'Developed the script integration, asynchronous command processing and browser-facing event tracking.',
    technologies: ['JavaScript', 'Browser APIs'],
    sections: [
      { title: 'Business problem', body: 'An SDK running on third-party sites has to accommodate variation in host application code, initialization timing and browser environments.' },
      { title: 'Engineering decisions', body: 'An asynchronous command queue provides a boundary between an integrator’s calls and execution by the visitor tracking SDK.' },
      { title: 'Technical challenges', body: 'Compatibility work focuses on the browser-facing contract and predictable initialization in an environment controlled by the embedding website.' },
    ], unpublished: { architecture: '', results: '' },
  },
  {
    slug: 'authentication-and-sso', name: 'Authentication and SSO', category: 'Full Stack / Security', tags: ['Full Stack', 'Backend'],
    summary: 'Authentication and account-linking workflows across storefronts and internal applications.',
    contribution: 'Implemented email OTP verification, customer account linking and merging, and cross-application authentication.',
    technologies: ['JavaScript', 'Python', 'Flask', 'Shopify APIs'],
    sections: [
      { title: 'Business problem', body: 'Storefront and internal applications needed to connect authenticated access with customer records that may already exist in another application.' },
      { title: 'Engineering decisions', body: 'The workflow combines email OTP verification with customer account linking and merging. Flask services and Shopify API integrations connect the authentication experience with the commerce records it operates on.' },
      { title: 'Technical challenges', body: 'Verification, linking, and merging are separate state changes. Each can fail independently, and the interface needs to reflect the stage the customer has reached.' },
    ], unpublished: { reliability: '', architecture: '' },
  },
  {
    slug: 'frontend-modernization', name: 'Frontend Modernization', category: 'Frontend Architecture', tags: ['Frontend'],
    summary: 'Incremental modernization of AngularJS applications with React.',
    contribution: 'Contributed React features and reusable components while maintaining existing AngularJS product surfaces.',
    technologies: ['AngularJS', 'React', 'Redux', 'REST APIs'],
    sections: [
      { title: 'Business problem', body: 'Existing product workflows needed ongoing maintenance while the frontend moved toward a reusable React component architecture.' },
      { title: 'Engineering decisions', body: 'The work proceeded incrementally. React, Redux and REST integrations supported new or migrated surfaces alongside the legacy application.' },
      { title: 'Engineering trade-offs', body: 'Incremental migration makes progress possible while existing features remain in use. It also requires the team to support both frontend stacks during the transition.' },
    ], unpublished: { results: '' },
  },
]


export type ProjectPreview = Pick<Project, 'slug' | 'name' | 'category' | 'tags' | 'summary' | 'contribution' | 'technologies' | 'impact'> & {
  highlights: Project['sections']
  accent?: string
  preview?: ShowcasePreview
}

export const projectPreviews: ProjectPreview[] = projects.map(({ slug, name, category, tags, summary, contribution, technologies, impact, sections }) => ({
  slug, name, category, tags, summary, contribution, technologies, impact,
  highlights: sections.filter(section => ['Business problem', 'Engineering decisions', 'Technical challenges', 'High-level architecture', 'Architecture and ownership', 'Request and data flow', 'Technology selection', 'Engineering trade-offs', 'Trade-offs', 'Trade-offs and possible improvements', 'Reliability and failure considerations'].includes(section.title)),
  ...showcases[slug],
}))
