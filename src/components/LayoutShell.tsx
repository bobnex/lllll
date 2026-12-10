import {NavLink,Outlet} from 'react-router-dom'
import {Home,Compass,Inbox,UserRound,ShieldCheck,LogOut,MessageCircle} from 'lucide-react'
import {signOut} from 'firebase/auth'
import {auth} from '../lib/firebase'
import {useAuth} from '../hooks/useAuth'
export default function LayoutShell(){
 const {user}=useAuth()
 const links=[['/', 'Home',Home],['/explore','Explore',Compass],['/inbox','Inbox',Inbox],['/profile','Profile',UserRound]]
 return <div className="min-h-screen text-white"><header className="max-w-5xl mx-auto px-5 py-5 flex items-center justify-between"><NavLink to="/" className="flex items-center gap-3"><div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-pink-500 grid place-items-center"><MessageCircle/></div><div><div className="font-display font-extrabold tracking-tight text-xl">vespera</div><div className="text-xs muted">Say it without a name.</div></div></NavLink><div className="flex items-center gap-3">{user&&<button onClick={()=>signOut(auth)} className="text-sm muted flex items-center gap-2"><LogOut size={16}/> Sign out</button>}</div></header><main className="max-w-3xl mx-auto px-4 pb-24"><Outlet/></main><nav className="fixed bottom-0 inset-x-0 glass border-t border-white/10"><div className="max-w-xl mx-auto flex justify-around py-3">{links.map(([to,label,Icon]:any)=><NavLink key={to} to={to} end={to==='/'} className={({isActive})=>`flex flex-col items-center gap-1 text-xs ${isActive?'text-violet-300':'muted'}`}><Icon size={19}/>{label}</NavLink>)}</div></nav></div>
}
