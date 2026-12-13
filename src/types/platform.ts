import type { Timestamp } from 'firebase/firestore'
export type Category = 'life'|'relationships'|'school'|'family'|'thoughts'|'other'
export type SymbolName = 'eclipse'|'prism'|'origami'|'orbit'|'lantern'|'cipher'
export interface UserProfile { uid:string; username:string; displayName:string; symbol:SymbolName; theme:string; createdAt:Timestamp }
export interface Confession { id:string; authorId:string; authorName:string; body:string; category:Category; visibility:'public'|'private'; moderationStatus:'pending'|'approved'|'rejected'; reactionCount:number; commentCount:number; createdAt:Timestamp }
export interface AnonymousMessage { id:string; recipientId:string; body:string; createdAt:Timestamp; status:'unread'|'read' }
