<script lang='ts'>
  import '@fontsource-variable/atkinson-hyperlegible-next'

  import './layout.css'

  import { afterNavigate, onNavigate } from '$app/navigation'
  import { onMount } from 'svelte'

  import type { LayoutProps } from './$types'

  let { children }: LayoutProps = $props()

  let isLoaded = $state(false)

  onNavigate(async ({ shallow, type }) => {
    if (shallow && type === 'goto') return
    isLoaded = false
    await new Promise(res => setTimeout(res, 150))
  })

  const load = () => requestAnimationFrame(() => isLoaded = true)
  onMount(load)
  afterNavigate(load)
</script>

<div
  class={[
    'transition-opacity',
    !isLoaded && 'not-noscript:opacity-[0.01%]',
  ]}
>
  {@render children()}
</div>
