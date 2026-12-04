import assert from 'node:assert/strict'
import test from 'node:test'
import { projects, projectPreviews } from '../src/content/projects.ts'
import { filters, filterProjects } from '../src/features/project-filters.ts'
import { publishedArticles } from '../src/content/articles.ts'

test('case study slugs are unique and suitable for URLs', () => {
  assert.equal(projects.length, 9)
  assert.equal(new Set(projects.map(project => project.slug)).size, projects.length)
  for (const project of projects) {
    assert.match(project.slug, /^[a-z]+(?:-[a-z]+)*$/)
    assert.ok(project.technologies.length && project.contribution && project.sections.length)
    if (project.diagram) assert.equal(project.diagram.flows.length, project.diagram.steps.length - 1)
  }
})

test('filters return complete matching subsets and reset to all projects', () => {
  assert.deepEqual(filterProjects(projects, 'All'), projects)
  for (const filter of filters) {
    if (filter === 'All') continue
    const expected = projects.filter(project => project.tags.includes(filter))
    assert.ok(expected.length > 0)
    assert.deepEqual(filterProjects(projects, filter), expected)
  }
})

test('unreviewed articles stay unpublished', () => {
  assert.ok(publishedArticles.every(article => article.reviewed && article.mdx.trim()))
})

test('published articles enable their navigation link', async () => {
  const { navigationLinks } = await import('../src/config/navigation.ts')
  assert.equal(navigationLinks(false).some(([path]) => path === '/articles'), false)
  assert.equal(navigationLinks(true).some(([path]) => path === '/articles'), true)
})

test('navigation highlights in-page sections, nested routes and case studies', async () => {
  const { currentLink } = await import('../src/config/navigation.ts')
  assert.equal(currentLink('/', 'about', '/', '#about'), 'location')
  assert.equal(currentLink('/', 'about', '/', '#contact'), undefined)
  assert.equal(currentLink('/work/example', '', '/', '#work'), 'page')
  assert.equal(currentLink('/articles/example', '', '/articles', ''), 'page')
  assert.equal(currentLink('/laboratory', '', '/lab', ''), undefined)
})


test('client project previews omit case study drafts', () => {
  assert.equal(projectPreviews.length, projects.length)
  assert.ok(projectPreviews.every(project => !('unpublished' in project) && !('sections' in project)))
})
