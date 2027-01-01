// Adapted from joyehuang/blog for YongYan's static GitHub Pages site.
import { defineCollection, z, type SchemaContext } from 'astro:content'
import { glob } from 'astro/loaders'

function removeDupsAndLowerCase(array: string[]) {
  if (!array.length) return array
  const lowercaseItems = array.map((str) => str.toLowerCase())
  const distinctItems = new Set(lowercaseItems)
  return Array.from(distinctItems)
}

// Shared schemas so the Chinese collections and their English mirrors stay in sync.
const blogSchema = ({ image }: SchemaContext) =>
  z.object({
    // Required
    title: z.string(),
    description: z.string().default(''),
    publishDate: z.coerce.date().optional(),
    date: z.coerce.date().optional(),
    // Optional
    updatedDate: z.coerce.date().optional(),
    heroImage: z
      .object({
        src: image(),
        alt: z.string().optional(),
        inferSize: z.boolean().optional(),
        width: z.number().optional(),
        height: z.number().optional(),

        color: z.string().optional()
      })
      .optional(),
    tags: z.array(z.string()).default([]).transform(removeDupsAndLowerCase),
    language: z.string().optional(),
    ogImage: z.string().optional(),
    // For English mirrors: the Chinese entry's URL path after `/blog/`
    // (e.g. `20251216---normalization/post`). Drives en routing + hreflang.
    translationKey: z.string().optional(),
    tocDepth: z.number().int().min(2).max(6).optional(),
    tocLabels: z.record(z.string(), z.string()).optional(),
    draft: z.boolean().default(false),
    comment: z.boolean().default(false)
  }).transform((data,ctx)=>{
    const publishDate = data.publishDate ?? data.date
    if (!publishDate) {
      ctx.addIssue({code:'custom',message:'请在文件开头填写 publishDate 或 date'})
      return z.NEVER
    }
    return {...data,publishDate}
  })

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: ['**/*.{md,mdx}', '!**/*.en.{md,mdx}'] }),
  schema: blogSchema
})


const projects = defineCollection({
  loader: glob({base:'./src/content/projects', pattern:'**/*.md'}),
  schema: blogSchema
})
export const collections = { blog, projects }
