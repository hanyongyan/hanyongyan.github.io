import { getCollection } from 'astro:content'
import { ABOUT_TEXT, ROOT_LABEL } from '@/components/terminal/fs/content'
import type { DirNode } from '@/components/terminal/fs/types'

async function directory(name:'blog' | 'projects', description:string):Promise<DirNode> {
  const entries = await getCollection(name, ({data}) => !data.draft)
  return {
    type:'dir', name, description,
    children:entries.sort((a,b) => +b.data.publishDate - +a.data.publishDate).map(({id,data}) => {
      const href = '/' + name + '/' + id + '/'
      return {
        name: id.replaceAll('/', '~') + '.md', type:'file', description:data.title, href,
        endpoint:href, meta:{title:data.title, date:data.publishDate.toISOString().slice(0,10),slug:id}
      }
    })
  }
}

export async function GET(){
  const tree:DirNode = {
    type:'dir',name:ROOT_LABEL,children:[
      {type:'file', name:'about',description:'YongYan',content:ABOUT_TEXT,href:'/about/'},
      await directory('blog','Articles'),
      await directory('projects','Projects'),
      {type:'file',name:'search',description:'Search the site',href:'/search/',content:'search <query>'}
    ]
  }
  return Response.json({tree})
}
