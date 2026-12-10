import {useAuth} from '../hooks/useAuth'
import {useConfessions} from '../hooks/useConfessions'
import ConfessionComposer from '../components/ConfessionComposer'
import ConfessionCard from '../components/ConfessionCard'
import {addDoc,collection,doc,setDoc,serverTimestamp} from 'firebase/firestore'
import {db} from '../lib/firebase'
export default function HomePage(){const {user}=useAuth();const {items,loading}=useConfessions()
 async function react(id:string){if(!user)return;await setDoc(doc(db,'confessions',id,'reactions',user.uid),{uid:user.uid,createdAt:serverTimestamp()}).catch(()=>{})}
 async function report(id:string){if(!user)return;const reason=window.prompt('What is the concern?');if(reason)await addDoc(collection(db,'reports'),{confessionId:id,reporterId:user.uid,reason:reason.slice(0,300),createdAt:serverTimestamp(),status:'open'})}
 async function save(id:string){if(!user)return;await addDoc(collection(db,'users',user.uid,'savedConfessions'),{confessionId:id,createdAt:serverTimestamp()}).catch(()=>{})}
 return <div className="space-y-6 pt-5"><div><p className="text-sm text-violet-300">A space for honest thoughts</p><h1 className="font-display text-3xl font-extrabold mt-1">The community feed</h1></div>{user&&<ConfessionComposer user={user}/>}<div className="space-y-4">{loading?<p className="muted">Loading confessions…</p>:items.length?items.map(item=><ConfessionCard key={item.id} item={item} onReact={()=>react(item.id)} onSave={()=>save(item.id)} onReport={()=>report(item.id)}/>):<div className="panel p-8 text-center"><p className="text-2xl">✧</p><h3 className="font-bold mt-2">A little quiet here.</h3><p className="muted text-sm mt-1">Approved confessions will appear here.</p></div>}</div></div>
}
