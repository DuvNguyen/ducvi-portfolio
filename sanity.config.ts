import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { apiVersion, dataset, projectId } from './sanity/env'
import { schemaTypes } from './sanity/schemas'
import { syncDefaultsTool } from './sanity/tools/syncDefaultsTool'

export default defineConfig({
  basePath: '/studio',
  projectId,
  dataset,
  title: 'Vi Nguyen',
  schema: {
    types: schemaTypes,
  },
  plugins: [structureTool()],
  tools: (prev) => [...prev, syncDefaultsTool],
})
