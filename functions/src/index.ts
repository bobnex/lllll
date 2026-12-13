import {onCall, HttpsError} from 'firebase-functions/v2/https'
import {onDocumentCreated} from 'firebase-functions/v2/firestore'
import {initializeApp} from 'firebase-admin/app'
import {FieldValue, getFirestore} from 'firebase-admin/firestore'
import {getAuth} from 'firebase-admin/auth'
initializeApp()
const db=getFirestore()
const blocked=[/\b(?:kill yourself|go die|i will hurt you)\b/i,/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i,/https?:\/\//i]
function cleanText(value:unknown,max=500){if(typeof value!=='string')throw new HttpsError('invalid-argument','Message is required.');const text=value.trim();if(text.length<2||text.length>max||blocked.some(r=>r.test(text)))throw new HttpsError('invalid-argument','Please edit this message before sending.');return text}
export const sendAnonymousMessage=onCall({enforceAppCheck:true},async request=>{
 const recipientId=String(request.data?.recipientId||'')
 const body=cleanText(request.data?.body)
 if(!request.auth)throw new HttpsError('unauthenticated','Sign in before sending a message.')
 if(!recipientId||recipientId===request.auth.uid)throw new HttpsError('invalid-argument','Choose a valid recipient.')
 const recipient=await db.doc(`users/${recipientId}`).get()
 if(!recipient.exists)throw new HttpsError('not-found','Recipient was not found.')
 const bucket=db.doc(`rateLimits/${request.auth.uid}`)
 await db.runTransaction(async tx=>{
  const snap=await tx.get(bucket);const now=Date.now();const previous=(snap.data()?.sentAt||[]) as number[]
  const recent=previous.filter(t=>now-t<60*60*1000)
  if(recent.length>=8)throw new HttpsError('resource-exhausted','Message limit reached. Try again later.')
  tx.set(bucket,{sentAt:[...recent,now]})
  const msg=db.collection(`users/${recipientId}/inbox`).doc()
  tx.set(msg,{body,createdAt:FieldValue.serverTimestamp(),status:'unread',senderLabel:'Anonymous'})
 })
 return {ok:true}
})
export const onAnonymousMessageCreated=onDocumentCreated('users/{uid}/inbox/{messageId}',async event=>{
 const data=event.data?.data();if(!data)return
 await db.collection('users').doc(event.params.uid).collection('notifications').add({type:'anonymous_message',createdAt:FieldValue.serverTimestamp(),messageId:event.params.messageId,read:false})
})
export const onCommentCreated=onDocumentCreated('confessions/{confessionId}/comments/{commentId}',async event=>{
 const data=event.data?.data();if(!data)return
 await db.collection('confessions').doc(event.params.confessionId).update({commentCount:FieldValue.increment(1)})
})
export const setAdminClaim=onCall(async request=>{
 if(!request.auth)throw new HttpsError('unauthenticated','Sign in required.')
 const caller=await getAuth().getUser(request.auth.uid)
 if(caller.customClaims?.['superAdmin']!==true)throw new HttpsError('permission-denied','Super admin only.')
 const uid=String(request.data?.uid||'');if(!uid)throw new HttpsError('invalid-argument','UID required.')
 await getAuth().setCustomUserClaims(uid,{admin:true})
 return {ok:true}
})
