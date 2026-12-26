import { molarmanfulLint } from '@molarmanful/fe-tools'
import { loadConfig } from '@sveltejs/load-config'

const svelteCfgLoad = await loadConfig('./', { traverse: false })
const svelteConfig = svelteCfgLoad && 'config' in svelteCfgLoad
  ? svelteCfgLoad.config
  : void 0

const cfg = molarmanfulLint({
  ts: {
    parserOptions: {
      projectService: {
        allowDefaultProject: [
          'eslint.config.ts',
        ],
      },
    },
  },
  svelte: {
    parserOptions: {
      svelteConfig,
    },
  },
}).append({
  settings: {
    'better-tailwindcss': {
      entryPoint: 'src/routes/layout.css',
    },
  },
})

export default cfg
