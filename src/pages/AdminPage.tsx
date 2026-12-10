import {useEffect,useState} from 'react'
import {collection,doc,onSnapshot,orderBy,query,updateDoc} from 'firebase/firestore'
import {db} from '../lib/firebase'
import {useAuth} from '../hooks/useAuth'
import {useNavigate} from 'react-router-dom'
export default function AdminPage(){const {user}=useAuth();const nav=useNavigate();const [rows,setRows]=useState<any[]>([])
 useEffect(()=>{if(!user)return;user.getIdTokenResult().then(t=>{if(!t.claims.admin)nav('/')});const q=query(collection(db,'confessions'),orderBy('createdAt','desc'));return onSnapshot(q,s=>setRows(s.docs.map(d=>({id:d.id,...d.data()}))))},[user])
 async function moderate(id:string,status:'approved'|'rejected'){await updateDoc(doc(db,'confessions',id),{moderationStatus:status})}
 return <div className="pt-6 space-y-4"><h1 className="font-display text-3xl font-extrabold">Moderation desk</h1>{rows.filter(r=>r.moderationStatus==='pending').map(r=><article className="panel p-5 space-y-3" key={r.id}><p>{r.body}</p><div className="flex gap-2"><button className="btn" onClick={()=>moderate(r.id,'approved')}>Approve</button><button className="btn" onClick={()=>moderate(r.id,'rejected')}>Reject</button></div></article>)}</div>
}
