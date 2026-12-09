import { getCollection } from 'astro:content';

export const homeProjectLimit = 6;

export async function getProjects() {
  const projects = await getCollection('projects');

  return projects.sort((first, second) =>
    second.data.publishedAt.getTime() - first.data.publishedAt.getTime()
    || first.id.localeCompare(second.id)
  );
}
