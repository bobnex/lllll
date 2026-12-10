import {useConfessions} from '../hooks/useConfessions'
import ConfessionCard from '../components/ConfessionCard'
export default function ExplorePage(){const {items,loading}=useConfessions();return <div className="pt-6 space-y-5"><h1 className="font-display text-3xl font-extrabold">Explore</h1><p className="muted">Discover thoughts shared by the community.</p>{loading?'Loading…':items.map(item=><ConfessionCard key={item.id} item={item} onReact={()=>{}} onSave={()=>{}} onReport={()=>{}}/>)}</div>}
