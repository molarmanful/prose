<script lang='ts'>
  import type { Picture } from '@sveltejs/enhanced-img'
  import type { HTMLImgAttributes } from 'svelte/elements'

  let { src, ...rest }: Omit<HTMLImgAttributes, 'src'> & {
    src: string | Picture
  } = $props()
</script>

<enhanced:img
  decoding='async'
  loading='lazy'
  sizes='(min-width: 1280px) 811px, min(727px, 100vw - 2rem)'
  {...rest}
  {src}
></enhanced:img>
