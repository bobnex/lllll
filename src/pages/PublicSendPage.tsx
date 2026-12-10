import {useParams} from 'react-router-dom'
import {useState} from 'react'
import {httpsCallable} from 'firebase/functions'
import {functions} from '../lib/firebase'
export default function PublicSendPage(){const {uid=''}=useParams();const [body,setBody]=useState('');const [notice,setNotice]=useState('');const [busy,setBusy]=useState(false)
 async function submit(){try{setBusy(true);const fn=httpsCallable(functions,'sendAnonymousMessage');await fn({recipientId:uid,body});setBody('');setNotice('Your message has been delivered anonymously.')}catch(e:any){setNotice(e.message||'Unable to send message.')}finally{setBusy(false)}}
 return <div className="min-h-screen grid place-items-center px-4"><div className="panel max-w-md w-full p-7 space-y-4"><div className="text-3xl">✧</div><h1 className="font-display text-2xl font-extrabold">Send an anonymous message</h1><p className="muted text-sm">Your name is not attached. Keep it respectful.</p><textarea className="field min-h-36" maxLength={500} value={body} onChange={e=>setBody(e.target.value)} placeholder="Write your message…"/><button className="btn w-full" disabled={busy||body.trim().length<2} onClick={submit}>{busy?'Sending…':'Send message'}</button>{notice&&<p className="text-sm text-violet-200">{notice}</p>}</div></div>
}
