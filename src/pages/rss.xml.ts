import rss from '@astrojs/rss';
import {notes,path} from '../lib';
export async function GET({site}){return rss({title:'Shaik Amair Ahmed · Engineering Notes',description:'Backend engineering and software projects',site:new URL(path(),site),items:(await notes()).map(({id,data})=>({title:data.title,description:data.description,pubDate:data.date,link:new URL(path('blog/'+id+'/'),site).href}))})}
