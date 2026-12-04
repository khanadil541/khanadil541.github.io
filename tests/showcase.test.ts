import assert from 'node:assert/strict'
import test from 'node:test'
import { projectPreviews } from '../src/content/projects'
import { projectFromSearch, projectUrl } from '../src/features/showcase/url'

test('showcase links retain unrelated query parameters and the work anchor', () => {
  const share = projectUrl('https://example.test/?ref=home#work', 'shopify-webhook-ingestion')
  assert.equal(projectFromSearch(share.search), 'shopify-webhook-ingestion')
  assert.equal(share.href, 'https://example.test/?ref=home&project=shopify-webhook-ingestion#work')
  assert.equal(projectUrl(share.href).href, 'https://example.test/?ref=home#work')
})

test('all nine project previews use their documented preview data', () => {
  const published = projectPreviews.filter(project => project.preview)
  assert.equal(published.length, 9)
  assert.equal(published.find(project => project.slug === 'customer-profile-pipeline')?.preview?.kind, 'chart')
  for (const project of published) {
    assert.ok(project.highlights.some(section => section.title === 'Business problem'))
    if (project.preview?.kind === 'flow') assert.ok(project.preview.steps.length >= 3)
  }
})
