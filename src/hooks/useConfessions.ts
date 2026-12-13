import {useEffect,useState} from 'react'
import {collection,limit,onSnapshot,orderBy,query,where} from 'firebase/firestore'
import {db} from '../lib/firebase'
import type {Confession} from '../types/platform'
export function useConfessions(){
 const [items,setItems]=useState<Confession[]>([])
 const [loading,setLoading]=useState(true)
 useEffect(()=>{const q=query(collection(db,'confessions'),where('visibility','==','public'),where('moderationStatus','==','approved'),orderBy('createdAt','desc'),limit(60));return onSnapshot(q,s=>{setItems(s.docs.map(d=>({id:d.id,...d.data()} as Confession)));setLoading(false)},e=>{console.error(e);setLoading(false)})},[])
 return {items,loading}
}
