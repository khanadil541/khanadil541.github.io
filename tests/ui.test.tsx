import assert from 'node:assert/strict'
import test from 'node:test'
import { renderToStaticMarkup } from 'react-dom/server'
import { CopyEmail, Metric } from '../src/components/interactive'
import { projectPreviews } from '../src/content/projects'
import { ProjectGrid } from '../src/features/project-grid'

test('metric renders a single accessible value, including prefix and unit', () => {
  const markup = renderToStaticMarkup(<Metric value={7} prefix="5–" suffix=" ms"/>)
  assert.match(markup, /class="sr-only">5–7 ms/)
  assert.match(markup, /aria-hidden="true"/)
})

test('copy control renders as a button with a live status region', () => {
  const markup = renderToStaticMarkup(<CopyEmail email="person@example.com"/>)
  assert.match(markup, /type="button"/)
  assert.match(markup, /role="status"/)
})

test('the initial work grid exposes its filter state and exposes a dialog trigger for each project', () => {
  const markup = renderToStaticMarkup(<ProjectGrid projects={projectPreviews}/>)
  assert.match(markup, /aria-pressed="true">All/)
  assert.equal((markup.match(/aria-haspopup="dialog"/g) ?? []).length, 9)
  assert.match(markup, /data-project-trigger="agentic-commerce-assistant"/)
  const artwork = [...markup.matchAll(/class="project-art scene-([\w-]+)"/g)].map(match => match[1])
  assert.equal(new Set(artwork).size, 9)
  assert.ok(markup.indexOf('Visual Marketing Automation Builder') < markup.indexOf('Agentic Commerce Assistant'))
  assert.ok(projectPreviews.every(project => !markup.includes(project.contribution)))
})

test('the showcase keeps the full case study link and omits unavailable preview actions', async () => {
  const { ProjectShowcaseModal } = await import('../src/features/showcase/modal')
  const project = projectPreviews.find(item => item.slug === 'frontend-modernization')
  assert.ok(project)
  const markup = renderToStaticMarkup(<ProjectShowcaseModal project={{ ...project, preview: undefined }} close={() => {}} opener={null}/>)
  assert.match(markup, /<dialog/)
  assert.match(markup, /href="\/work\/frontend-modernization"/)
  assert.match(markup, /Read Full Case Study/)
  assert.doesNotMatch(markup, /Watch Demo|View Source Code|Open Interactive Demo|Explore Architecture/)
})
