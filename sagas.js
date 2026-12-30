'use strict'
function cape7(item){
 if(!item)return ''
 const fur=item.id==='north',wings=item.id==='wings'
 return '<g fill="'+item.color+'"><path d="'+(wings?'M168 127Q70 31 30 55Q43 88 78 106L42 102Q61 154 143 163M192 127Q290 31 330 55Q317 88 282 106L318 102Q299 154 217 163':'M113 101Q83 119 74 168L47 207Q91 220 159 197L201 197Q269 220 313 207L286 168Q277 119 247 101Z')+'"/><path d="M111 128L75 202M249 128L285 202" stroke="'+(fur?'#98acbf':'#ffce70')+'" stroke-width="6"/>'+(fur?'<path fill="#9baebb" d="M116 102Q66 110 75 153L86 146L89 157L106 145L118 151L140 123M244 102Q294 110 285 153L274 146L271 157L254 145L242 151L220 123"/>':'')+'</g>'
}
function relic7(item){
 if(!item)return ''
 const c=item.color
 const handle='<rect x="-7" y="-10" width="14" height="49" rx="5" fill="#42436e"/><path d="M-6 2h12M-6 13h12M-6 25h12" stroke="#fdd487"/>'
 const blade='<path d="M0-12V-120" stroke="'+c+'" stroke-width="22" opacity=".4"/><path d="M0-12V-120" stroke="'+c+'" stroke-width="14"/><path d="M0-12V-120" stroke="#fff" stroke-width="6"/>'
 const staff='<path d="M0 38V-90" stroke="#563d55" stroke-width="12"/><path d="M0 38V-90" stroke="#d79758" stroke-width="5"/>'
 const art={
 saber:blade+handle,plasma:blade+handle,
 katana:'<path d="M-5-8Q-12-88 8-127L13-115Q2-60 6-7Z" fill="#e0fbff"/><path d="M-18-10h36" stroke="#d68347" stroke-width="9"/>'+handle,
 starrod:staff+'<path d="M0-133L9-111L31-109L14-94L21-71L0-84L-21-71L-14-94L-31-109L-9-111Z"/><circle cy="-102" r="8" fill="#fff5c3"/>',
 trident:staff+'<path d="M-18-122V-88Q0-66 18-88V-122M0-130v52" stroke="'+c+'" stroke-width="9" fill="none"/>',
 quill:'<path d="M0 27Q-42-76 21-127Q33-85 20-66L9-58L22-56Q23-32 0 0Z"/><path d="M0 27L9-91" fill="none"/>',
 brush:staff+'<path d="M-12-86Q-28-109 8-135Q5-120 14-111Q22-98 8-86Z"/><path d="M-8-85H8" stroke="#ffd476" stroke-width="9"/>',
 wand:staff+'<path d="M0-137L22-105L0-77L-22-105Z"/><path d="M0-129L-7-105L0-89" stroke="white" fill="none"/>'
 }
 return '<g transform="translate(270 167) rotate(21)" fill="'+c+'">'+art[item.id]+'</g>'
}
function sagaFriend(p){
 if(!p)return ''
 const art={
 drake:'<path d="M-14 3Q-46-30-45-8L-40 13L-31 6L-19 20M14 3Q46-30 45-8L40 13L31 6L19 20" fill="#ef8a60"/><path d="M-19-9L-26-33L-7-21L3-33L9-22L24-31L19-9Q34 25 0 24Q-34 25-19-9Z"/><ellipse cy="12" rx="14" ry="8" fill="#ffe1a3"/><path d="M-5 10v1m10-1v1"/>',
 fox:'<path d="M-26-29L-5-16H5L26-29L24 8L0 27L-24 8Z"/><path d="M-23 4L0 14L23 4L0 26Z" fill="#fff3d3"/><circle cy="13" r="3"/>',
 bot:'<path d="M0-15v-16"/><circle cy="-32" r="5" fill="#ffb267"/><rect x="-28" y="-18" width="56" height="43" rx="14"/><rect x="-21" y="-11" width="42" height="22" rx="9" fill="#edfffa"/><path d="M-6 17h12"/>',
 slime:'<path d="M-29 7Q-32-3-7-22L0-35L10-21Q32-4 29 7Q28 23 0 23Q-28 23-29 7Z"/><path d="M-6 10q6 7 12 0" fill="none"/>',
 bat:'<path d="M-14 0L-44-22L-39 14L-28 9L-16 20L0 13L16 20L28 9L39 14L44-22L14 0"/><path d="M-17-1L-19-25L-5-14H5L19-25L17-1Q23 19 0 21Q-23 19-17-1Z"/>',
 sprout:'<path d="M0-14Q-39-17-24-36Q-5-36 0-14Q6-42 28-33Q30-13 0-14"/><ellipse cy="5" rx="24" ry="21" fill="#fff1cb"/><path d="M-5 11q5 5 10 0" fill="none"/>'
 }
 return art[p.id]?'<g transform="translate(53 117)" fill="'+p.color+'">'+art[p.id]+'<path d="M-8-4v5m16-5v5" stroke-width="5"/></g>':''
}
