<script lang='ts'>
  import { resolve } from '$app/paths'

  import type { PageProps } from './$types'

  let { data }: PageProps = $props()
</script>

<svelte:head>
  <title>PROSE</title>
</svelte:head>

<section
  class='
    container mx-auto prose px-4 py-8
    xl:py-16
  '
>
  <h1>PROSE</h1>
  <p>
    Built and written by
    <a href='https://benpa.ng'>Ben Pang</a>.
  </p>
  <ul>
    {#each data.posts as { title, route } (route)}
      <li><a href={resolve(route)}>{title}</a></li>
    {/each}
  </ul>
</section>
