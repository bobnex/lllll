import {Sparkles} from 'lucide-react'
import type {SymbolName} from '../types/platform'
const symbols:Record<SymbolName,string>={eclipse:'◐',prism:'◇',origami:'✧',orbit:'◎',lantern:'♧',cipher:'⌘'}
export default function AbstractIdentityBadge({symbol='prism',size=44}:{symbol?:SymbolName,size?:number}){
 return <div style={{width:size,height:size}} className="rounded-2xl grid place-items-center bg-gradient-to-br from-violet-500/25 to-pink-500/20 border border-white/10 text-violet-200 text-2xl shadow-lg">{symbols[symbol]||<Sparkles/>}</div>
}
