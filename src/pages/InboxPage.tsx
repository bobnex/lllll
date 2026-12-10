import {useAuth} from '../hooks/useAuth'
import {httpsCallable} from 'firebase/functions'
import {functions} from '../lib/firebase'
import {useEffect,useState} from 'react'
import {collection,limit,onSnapshot,orderBy,query} from 'firebase/firestore'
import {db} from '../lib/firebase'
export default function InboxPage(){const {user}=useAuth();const [body,setBody]=useState('');const [to,setTo]=useState('');const [notice,setNotice]=useState('');const [messages,setMessages]=useState<any[]>([])
 const link=user?`${location.origin}/send/${user.uid}`:''
 useEffect(()=>{if(!user)return;const q=query(collection(db,'users',user.uid,'inbox'),orderBy('createdAt','desc'),limit(50));return onSnapshot(q,s=>setMessages(s.docs.map(d=>({id:d.id,...d.data()}))))},[user])
 async function send(){try{const fn=httpsCallable(functions,'sendAnonymousMessage');await fn({recipientId:to,body});setBody('');setNotice('Message sent anonymously.')}catch(e:any){setNotice(e.message||'Could not send message.')}}
 return <div className="pt-6 space-y-5"><h1 className="font-display text-3xl font-extrabold">Private inbox</h1><section className="panel p-5 space-y-3"><h2 className="font-bold">Your anonymous link</h2><p className="muted text-sm">Share this link so people can send you a private anonymous message.</p><input className="field" readOnly value={link}/><button className="btn" onClick={()=>navigator.clipboard.writeText(link)}>Copy link</button></section><section className="panel p-5 space-y-3"><h2 className="font-bold">Send an anonymous message</h2><input className="field" placeholder="Recipient user ID" value={to} onChange={e=>setTo(e.target.value)}/><textarea className="field min-h-24" placeholder="Write a kind message…" value={body} onChange={e=>setBody(e.target.value)}/><button className="btn" onClick={send} disabled={!to||body.trim().length<2}>Send anonymously</button>{notice&&<p className="text-sm text-violet-200">{notice}</p>}</section><section className="space-y-3"><h2 className="font-bold">Received messages</h2>{messages.map(m=><div className="panel p-4" key={m.id}>{m.body}</div>)}</section></div>
}
