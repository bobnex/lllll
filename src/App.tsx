import {Navigate,Route,Routes} from 'react-router-dom'
import {useAuth} from './hooks/useAuth'
import AuthPage from './pages/AuthPage'
import LayoutShell from './components/LayoutShell'
import HomePage from './pages/HomePage'
import ExplorePage from './pages/ExplorePage'
import InboxPage from './pages/InboxPage'
import ProfilePage from './pages/ProfilePage'
import PublicSendPage from './pages/PublicSendPage'
import AdminPage from './pages/AdminPage'
import GuidelinesPage from './pages/GuidelinesPage'
function Private({children}:{children:React.ReactNode}){const {user,loading}=useAuth();if(loading)return <div className="min-h-screen grid place-items-center muted">Loading Vespera…</div>;return user?<>{children}</>:<Navigate to="/auth" replace/>}
export default function App(){return <Routes><Route path="/auth" element={<AuthPage/>}/><Route path="/send/:uid" element={<PublicSendPage/>}/><Route path="/guidelines" element={<GuidelinesPage/>}/><Route element={<Private><LayoutShell/></Private>}><Route path="/" element={<HomePage/>}/><Route path="/explore" element={<ExplorePage/>}/><Route path="/inbox" element={<InboxPage/>}/><Route path="/profile" element={<ProfilePage/>}/><Route path="/admin" element={<AdminPage/>}/></Route><Route path="*" element={<Navigate to="/" replace/>}/></Routes>}
