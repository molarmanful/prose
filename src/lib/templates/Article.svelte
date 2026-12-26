<script lang='ts' module>
  const thumbs = import.meta.glob<Picture>(
    '/src/routes/\\(posts\\)/*/thumb.png',
    { query: '?enhanced&imgSizes=1', import: 'default', eager: true },
  )

  export { default as img } from '#lib/components/Img.svelte'
</script>

<script lang='ts'>
  import type { Picture } from '@sveltejs/enhanced-img'
  import type { Snippet } from 'svelte'

  import { page } from '$app/state'

  import Img from '#lib/components/Img.svelte'

  let { title, thumb_alt = '', thumb_caption, children }: {
    title: string
    thumb_alt?: string
    thumb_caption?: string
    children?: Snippet
  } = $props()

  let thumb = $derived(
    page.route.id && thumbs[`/src/routes${page.route.id}/thumb.png`],
  )
</script>

<svelte:head>
  <title>{title}</title>
</svelte:head>

<h1>{title}</h1>

{#if thumb}
  <figure>
    <Img
      alt={thumb_alt}
      decoding='auto'
      fetchpriority='high'
      loading='eager'
      src={thumb}
    />
    {#if thumb_caption}
      <figcaption>{thumb_caption}</figcaption>
    {/if}
  </figure>
{/if}

{@render children?.()}
