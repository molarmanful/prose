import { match } from '$app/paths'

import type { PageServerLoad } from './$types'

const imports = await Promise.all(
  Object.entries(import.meta.glob<{ title: string }>(
    './\\(posts\\)/*/+page.{svx,md}',
    {
      query: '?metadata',
      import: 'metadata',
      eager: true,
    },
  )).map(async ([path, metadata]) => {
    const id = path.split('/').at(-2)
    if (!id) return
    const route = await match(id)
    return route && { route: route.id, ...metadata }
  }),
)

const posts = imports.filter(x => !!x)

export const load: PageServerLoad = () => ({ posts })
