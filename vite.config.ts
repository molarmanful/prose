import { anchors } from '@mdsvex/plugin-anchors'
import { callouts } from '@mdsvex/plugin-callouts'
import { citations } from '@mdsvex/plugin-citations'
import { code_blocks } from '@mdsvex/plugin-code-blocks'
import { external_links } from '@mdsvex/plugin-external-links'
import { figures } from '@mdsvex/plugin-figures'
import { page_data } from '@mdsvex/plugin-page-data'
import { toc } from '@mdsvex/plugin-toc'
import adapter from '@sveltejs/adapter-static'
import { enhancedImages } from '@sveltejs/enhanced-img'
import { sveltekit } from '@sveltejs/kit/vite'
import tailwindcss from '@tailwindcss/vite'
import { mdsvex } from 'mdsvex'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    mdsvex({
      extensions: ['.svx', '.md'],
      templates: {
        default: '#lib/templates/Article.svelte',
      },
      heading_ids: true,
      import_images: { enhanced: true },
      unwrap_images: true,
      component_mode: 'all',
      smart_punctuation: true,
      plugins: [
        callouts(),
        code_blocks(),
        figures(),
        anchors(),
        toc(),
        external_links(),
        citations(),
        page_data(),
      ],
    }),
    enhancedImages(),
    tailwindcss(),
    sveltekit({
      adapter: adapter(),
    }),
  ],
})
