const blockedPatterns = [
  /\b(?:kill yourself|go die|i will hurt you)\b/i,
  /\b\d{10,}\b/,
  /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i,
]
export function validateText(value:string, max=600):string {
  const body=value.trim()
  if(body.length<2) throw new Error('Write at least 2 characters.')
  if(body.length>max) throw new Error(`Keep this under ${max} characters.`)
  if(blockedPatterns.some(pattern=>pattern.test(body))) throw new Error('This message needs editing before it can be sent.')
  return body
}
