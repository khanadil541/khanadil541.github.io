export const filters = ['All', 'Full Stack', 'Frontend', 'Backend', 'Distributed Systems', 'Applied AI'] as const
export type Filter = typeof filters[number]

export function filterProjects<T extends { tags: readonly Exclude<Filter, 'All'>[] }>(projects: readonly T[], filter: Filter) {
  return filter === 'All' ? projects : projects.filter(project => project.tags.includes(filter))
}
