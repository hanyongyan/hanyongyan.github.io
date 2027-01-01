// Adapted from joyehuang/blog for YongYan's static GitHub Pages site.
import { getSearchDocs } from '@/lib/search/docs'
export async function GET(){
  return Response.json(await getSearchDocs('zh'))
}
