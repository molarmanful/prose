<script lang='ts'>
  import { resolve } from '$app/paths'

  import type { LayoutProps } from './$types'

  let { children }: LayoutProps = $props()
</script>

<nav
  class='
    sticky top-0 z-10 border-b border-slate-200 bg-white
    dark:border-slate-800 dark:bg-black
  '
>
  <ol class='container mx-auto p-4'>
    <li><a href={resolve('')}>PROSE</a></li>
  </ol>
</nav>

<article
  class='
    container mx-auto prose px-4 py-8
    xl:py-14
  '
>
  {@render children()}
</article>
