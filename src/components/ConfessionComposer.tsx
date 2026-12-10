import {useState} from 'react'
import {addDoc,collection,serverTimestamp} from 'firebase/firestore'
import {db} from '../lib/firebase'
import {validateText} from '../lib/moderation'
import type {User} from 'firebase/auth'
export default function ConfessionComposer({user}:{user:User}){
 const [body,setBody]=useState('');const [category,setCategory]=useState('thoughts');const [busy,setBusy]=useState(false);const [notice,setNotice]=useState('')
 async function submit(){try{setBusy(true);const clean=validateText(body);await addDoc(collection(db,'confessions'),{authorId:user.uid,authorName:'Anonymous',body:clean,category,visibility:'public',moderationStatus:'pending',reactionCount:0,commentCount:0,createdAt:serverTimestamp()});setBody('');setNotice('Submitted for review. It will appear after moderation.')}catch(e:any){setNotice(e.message||'Could not submit.')}finally{setBusy(false)}}
 return <section className="panel p-5 space-y-3"><div><h2 className="font-display font-bold text-lg">Let it out.</h2><p className="muted text-sm">Your identity is not shown with public confessions.</p></div><textarea className="field min-h-32 resize-y" maxLength={600} value={body} onChange={e=>setBody(e.target.value)} placeholder="What's on your mind?"/><div className="flex gap-3"><select className="field max-w-44" value={category} onChange={e=>setCategory(e.target.value)}>{['thoughts','life','relationships','school','family','other'].map(x=><option key={x}>{x}</option>)}</select><button className="btn flex-1" disabled={busy||body.trim().length<2} onClick={submit}>{busy?'Sending…':'Submit confession'}</button></div>{notice&&<p className="text-sm text-violet-200">{notice}</p>}</section>
}
