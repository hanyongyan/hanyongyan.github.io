// Adapted from joyehuang/blog for YongYan's static GitHub Pages site.
import rss from '@astrojs/rss'
import type { APIRoute } from 'astro'
import { getBlogCollection, sortMDByDate } from 'astro-pure/server'
import config from '@/site-config'

export const GET: APIRoute = async ({site}) => rss({
  title: config.title, description: config.description || config.title, site:site!,
  items:sortMDByDate(await getBlogCollection()).map(({id,data})=>({
    title:data.title,description:data.description,pubDate:data.publishDate,link:'/blog/'+id+'/'
  }))
})
