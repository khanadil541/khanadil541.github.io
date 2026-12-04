export type FlowStep = { label: string; detail: string }
export type ShowcasePreview =
  | { kind: 'flow'; title: string; steps: FlowStep[]; branches?: FlowStep[] }
  | { kind: 'video'; title: string; src: string; captions: string; transcript: string }
  | { kind: 'chart' | 'workflow' | 'chat' | 'tracking'; title: string }

type Showcase = { accent: string; preview?: ShowcasePreview }

export const showcases: Partial<Record<string, Showcase>> = {
  'visual-marketing-automation-builder': { accent: '#a7f1ba', preview: { kind: 'workflow', title: 'Workflow editor' } },
  'beam-notification-service': { accent: '#9bd7ff', preview: { kind: 'flow', title: 'Multichannel request flow', steps: [
    { label: 'Product request', detail: 'A product feature requests an email, SMS or WhatsApp notification.' },
    { label: 'Beam REST service', detail: 'The notification service receives the request and applies the channel-specific integration.' },
    { label: 'Channel provider', detail: 'The selected integration sends the request to its provider.' },
  ], branches: [
    { label: 'Email', detail: 'The email integration hands the notification request to the email provider.' },
    { label: 'SMS', detail: 'The SMS integration hands the notification request to the SMS provider.' },
    { label: 'WhatsApp', detail: 'The WhatsApp integration hands the notification request to the WhatsApp provider.' },
  ] } },
  'truecaller-campaign-engine': { accent: '#9bbaff', preview: { kind: 'flow', title: 'Scheduling and deduplication', steps: [
    { label: 'Campaign request', detail: 'A bulk or event-triggered campaign starts the messaging workflow.' },
    { label: 'Truecaller request', detail: 'Truecaller receives a deduplicate_id for provider-side duplicate detection.' },
    { label: 'Successful provider response', detail: 'The application records a successful response using Redis SETNX and a 24-hour campaign, sender and recipient rule.' },
    { label: 'Scheduled SMS fallback', detail: 'The fallback is a separate scheduled path. APScheduler uses RedisJobStore to persist scheduled jobs.' },
  ] } },
  'customer-profile-pipeline': { accent: '#b4e895', preview: { kind: 'chart', title: 'Measured execution times' } },
  'shopify-webhook-ingestion': { accent: '#e6d58f', preview: { kind: 'flow', title: 'Shopify event flow', steps: [
    { label: 'Shopify webhook', detail: 'A checkout or commerce event reaches the ingestion endpoint.' },
    { label: 'Publisher', detail: 'The producer publishes the event to Google Cloud Pub/Sub.' },
    { label: 'Google Cloud Pub/Sub', detail: 'The topic provides an asynchronous boundary between publishing and processing.' },
    { label: 'Python consumer', detail: 'A downstream consumer processes the event separately from the original webhook request.' },
  ] } },
  'agentic-commerce-assistant': { accent: '#aeeacb', preview: { kind: 'chat', title: 'Streaming storefront assistant' } },
  'embeddable-website-tracking-sdk': { accent: '#edbda6', preview: { kind: 'tracking', title: 'Browser command queue' } },
  'authentication-and-sso': { accent: '#c9afff', preview: { kind: 'flow', title: 'Authentication sequence', steps: [
    { label: 'Storefront', detail: 'A customer requests access using their email address.' },
    { label: 'Email verification', detail: 'An OTP verifies access to the address.' },
    { label: 'Account linking', detail: 'The verified identity can be connected to the appropriate customer records.' },
    { label: 'Connected application', detail: 'The linked identity supports authentication across the participating applications.' },
  ] } },
  'frontend-modernization': { accent: '#a5d1ff', preview: { kind: 'flow', title: 'Incremental migration', steps: [
    { label: 'Existing AngularJS surface', detail: 'Keep existing workflows available while migration work progresses.' },
    { label: 'React and Redux surface', detail: 'Introduce reusable React components and migrate individual areas incrementally.' },
    { label: 'REST integrations', detail: 'Connect the newer surfaces to product capabilities through REST integrations.' },
  ] } },
}
