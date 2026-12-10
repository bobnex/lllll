import {useAuth} from '../hooks/useAuth'
import {useState} from 'react'
import {doc,getDoc,updateDoc} from 'firebase/firestore'
import {db} from '../lib/firebase'
import AbstractIdentityBadge from '../components/AbstractIdentityBadge'
export default function ProfilePage(){const {user}=useAuth();const [username,setUsername]=useState(user?.displayName||'');const [notice,setNotice]=useState('')
 async function save(){if(!user)return;await updateDoc(doc(db,'users',user.uid),{displayName:username.slice(0,30)});setNotice('Profile updated.')}
 return <div className="pt-6 space-y-5"><h1 className="font-display text-3xl font-extrabold">Your identity</h1><div className="panel p-6 flex items-center gap-4"><AbstractIdentityBadge/><div><h2 className="font-bold">{username||'Anonymous explorer'}</h2><p className="muted text-sm">Your abstract identity</p></div></div><section className="panel p-5 space-y-3"><label className="text-sm muted">Display name</label><input className="field" value={username} onChange={e=>setUsername(e.target.value)}/><button className="btn" onClick={save}>Save profile</button>{notice&&<p className="text-sm text-violet-200">{notice}</p>}</section></div>
}
