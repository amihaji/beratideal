// Inisialisasi khusus pemilik. Tidak tersedia melalui google.script.run.
function aktifkanProduksi_(){
 const p=PropertiesService.getScriptProperties()
 require_(bank_().length===10)
 require_(sheet_('PROGRAM',legacyDb27)&&sheet_('DATAKONSUMEN',legacyDb27)&&sheet_('TabelUser',userDB26))
 require_(sheet_('FEEDBACK').getRange('A1').getValue()==='User ID'&&sheet_('HASIL_QUIZ').getRange('E1').getValue()==='Kode')
 siapkan_(false)
 const folder=DriveApp.getFolderById(p.getProperty('FILES32'))
 require_(!folder.isTrashed()&&folder.getSharingAccess()===DriveApp.Access.PRIVATE)
 require_(DriveApp.getFileById(DB.production).getSharingAccess()===DriveApp.Access.PRIVATE)
 for(const id of ['baru','selesai']){
 let rejected=false
 try{login30_({id,pass:'fit123'},null,'')}catch(e){rejected=e.message===deny30_}
 require_(rejected)
 }
 p.setProperty('READY32','yes')
 console.log('R32 OK | PROGRAM, FEEDBACK, HASIL_QUIZ, 10 soal, akses privat, demo ditolak')
}
// FIT Challenge R32 | Web app terpisah
function web36_(e){
 let out={ok:false,message:'Data tidak valid.'}
 try{
  const request=JSON.parse(e.postData.contents)
  if(request.client==='web36'){
   out=fitApi(request)
   if(out.ok&&request.op==='login')out.portal=siapkan_(true,null,true)
  }
 }catch(err){out={ok:false,message:'Aplikasi belum dapat dimuat. Silakan coba kembali.'}}
 return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON)
}
function doPost(e){
 if(e&&e.postData&&/^text\/plain/i.test(e.postData.type||'')&&!e.queryString)return web36_(e)

 const input=e&&e.parameter||{}
 const result=e&&e.postData&&!e.queryString&&e.postData.length<=5000
  ?fitApi({op:'login',id:input.uid,pass:input.password}):null
 if(!result||!result.ok||!/^([a-f0-9-]{72})$/i.test(result.token||'')){
  const msg=result&&String(result.message).startsWith('Terlalu banyak')?'Terlalu banyak percobaan. Coba lagi dalam 10 menit.':'Login belum berhasil. Periksa User ID, password, dan akses akun.'
  return HtmlService.createHtmlOutput('<main style="font:16px/1.6 system-ui;color:#12395e;max-width:380px;margin:12vh auto;padding:22px"><h2>Beratidealku</h2><p>'+msg+'</p><a href="https://www.beratidealku.com/loginBeratideal.html" target="_top">Kembali ke Login</a></main>').setTitle('Login | Beratidealku').addMetaTag('viewport','width=device-width, initial-scale=1')
 }
 return siapkan_(true,result.token).setTitle('Beratidealku').addMetaTag('viewport','width=device-width, initial-scale=1')
}
function doGet(e){
 if(e?.parameter?.page==='beranda'){
 const b=DriveApp.getFileById('12T6WEmolWx0d9dQ7jz03KEwdAVKQEt1a').getBlob()
 const sha=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,b.getBytes()).map(n=>('0'+(n&255).toString(16)).slice(-2)).join('')
 require_(sha==='08cc5b1802fddc241e1ebfee67efd4b25afdf821e5b1c9431c1705976589561c','Salinan halaman berubah.')
 return HtmlService.createHtmlOutput(b.getDataAsString('UTF-8').replaceAll('FITURL27',ScriptApp.getService().getUrl())).setTitle('Beratidealku | FIT Challenge R32').addMetaTag('viewport','width=device-width, initial-scale=1')
 }

 return siapkan_(true).setTitle('Beratidealku | Login').addMetaTag('viewport','width=device-width, initial-scale=1')
}
function siapkan_(web=false,entryToken=null,raw36=false){
 require_(sheet_('PROGRAM').getRange('BB1').getValue()==='R21 JSON'&&sheet_('FEEDBACK')&&sheet_('HASIL_QUIZ'),'Periksa struktur tabel peserta.')

 const file=DriveApp.getFileById('1LMvf9zC2LwDFSvZMlbcuLr5RKMAN8r9q').getBlob()
 const sha=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,file.getBytes()).map(n=>('0'+(n&255).toString(16)).slice(-2)).join('')
 require_(sha==='bec9ff9bf105606be781c3d3d927c891f5a5071888721b475128d1f486230e19','File tampilan berubah. Gunakan versi asli R32.')
 const p=PropertiesService.getScriptProperties()
 if(!p.getProperty('FILES32')){
 require_(!web,'Kelas sedang disiapkan.')
 const lock=LockService.getScriptLock();lock.waitLock(15000)
 try{if(!p.getProperty('FILES32'))p.setProperty('FILES32',DriveApp.createFolder('FIT Challenge - Foto Peserta R32').getId())}finally{lock.releaseLock()}
 }
 if(raw36)return file.getDataAsString('UTF-8')
 const url=ScriptApp.getService().getUrl()||''
 const html=file.getDataAsString('UTF-8').replaceAll('fitID31','fitID32').replace('Contoh hari yang sudah selesai. Foto dan keterangan lama tidak tersedia dalam simulasi.','Meal Plan sudah selesai di kelas sebelumnya.').replace('<script>const paths','<script>window.loginURL26='+JSON.stringify(url)+';const paths')
 if(entryToken){
  const marker='let session21=(()=>{'
  const end=',remote={},quizItems='
  const start=html.indexOf(marker),stop=html.indexOf(end,start)
  require_(start>0&&stop>start,'Periksa versi login.')
  const init="let session21=(()=>{const t="+JSON.stringify(entryToken)+";try{sessionStorage.setItem('fitID34',t)}catch{}return t})()"
  return HtmlService.createHtmlOutput((html.slice(0,start)+init+html.slice(stop)).replaceAll('fitID33','fitID34'))
 }
 return HtmlService.createHtmlOutput(html.replaceAll('fitID33','fitID34'))
}
const DB={"dbQuiz":"1xUWdAJVuJnoRQ07k_Ch4zapZruhM4Q3B7ZBCP-Bi2Mw","production":"187o75MXsgp0hBx2O-vZBMxQi3j1Ow7VhbbJ14s4UDaA"};
const COL=[6,17,26,28,31,49,50,51]
const LEVELS=['Sedikit/Tidak Olahraga','Olahraga ringan 1-3 hari/minggu','Olahraga moderat 3-5 hari/minggu','Olahraga berat 6-7 hari per minggu','Olahraga sangat aktif + Kegiatan fisik']
const norm_=v=>String(v||'').trim().toLowerCase()
function require_(ok,message='Data tidak valid. Periksa isian Anda.'){if(!ok){const e=Error(message);e.fit=true;throw e}}
function sheet_(name,db=DB.production){return SpreadsheetApp.openById(db).getSheetByName(name)}
const userDB26='1oNOSh0L9HkXDpEXGMAZOVRMw7crMGWbuOKUu7f4sSqY'
const deny30_='User ID atau password salah, atau akses belum aktif.'
function account30_(login,withPassword=false){
 const tab=sheet_('TabelUser',userDB26),n=tab.getLastRow()
 if(n<2)return null
 const ids=tab.getRange(2,1,n-1,1).getDisplayValues()
 const matches=ids.map((r,i)=>norm_(r[0])===login?i+2:0).filter(Boolean)
 if(matches.length!==1)return null
 const i=matches[0]
 const row=tab.getRange(i,1,1,20).getDisplayValues()[0]
 const role=norm_(row[5])
 const fields=['aksesLogin','aksesFitChallange','aksesFitTracker','aksesProgram','aksesAnalisa','aksesDataPeserta','aksesFollowWe','aksesFollowCrm','aksesReferral','aksesPendaftaran','aksesSetup','aksesLogNotif','aksesCoach']
 const access={}
 fields.forEach((field,j)=>access[field]=norm_(row[7+j])==='y'?'Y':'N')
 if(!['admin','member','peserta'].includes(role)||access.aksesLogin!=='Y')return null
 if(role==='peserta'?access.aksesFitChallange!=='Y':!fields.slice(2,12).some(k=>access[k]==='Y'))return null
 if(norm_(row[0])!==login)return null
 const user={id:'r32.'+login,name:row[1]||login,role,access,userId:row[0],userHP:row[3]}
 if(withPassword)user.verifier=row[4]
 return user
}
function verify30_(saved,pass){
 if(!saved||!pass)return false
 // Accept a standard bcrypt verifier in column E after the other clients migrate.
 if(/^\$2[aby]\$/.test(saved)){
 if(!/^\$2[aby]\$1[0-4]\$[./A-Za-z0-9]{53}$/.test(saved)||Utilities.newBlob(pass).getBytes().length>72)return false
 return bcrypt30_.compareSync(pass,saved)
 }
 // Existing clients still rely on the original column. Never write it or cache passwords.
 return saved===pass
}
function login30_(x,c,binding){
 const login=typeof x.id==='string'?norm_(x.id):''
 require_(!x.demo&&login&&!['baru','selesai'].includes(login)&&login.length<=80&&typeof x.pass==='string'&&x.pass.length>0&&x.pass!=='fit123'&&x.pass.length<=256,deny30_)
 const lock=LockService.getScriptLock();lock.waitLock(10000)
 try{
 const rc=CacheService.getScriptCache(),key='uid32.attempt.'+login,count=Number(rc.get(key)||0)
 require_(count<5,'Terlalu banyak percobaan. Coba lagi dalam 10 menit.')
 const user=account30_(login,true)
 if(!user||!verify30_(user.verifier,x.pass)){rc.put(key,String(count+1),600);require_(false,deny30_)}
 rc.remove(key)
 const token=Utilities.getUuid()+Utilities.getUuid()
 c.put('uid34.session.'+token,JSON.stringify({id:user.id,role:user.role,binding,until:Date.now()+3600000}),3600)
 return {ok:true,token}
 }finally{lock.releaseLock()}
}
function fitApi(x){
 try{
 require_(PropertiesService.getScriptProperties().getProperty('READY32')==='yes','Kelas belum aktif.')
 const c=CacheService.getScriptCache(),binding='web34'
 require_(['profile','dashboard','login','logout','video','photo','load','feedback','quiz','certificate','write'].includes(x.op));if(x.op==='login')return login30_(x,c,binding)
 require_(typeof x.token==='string'&&/^[a-f0-9-]{72}$/i.test(x.token),'Sesi berakhir.')
 const key='uid34.session.'+x.token,session=JSON.parse(c.get(key)||'null')
 require_(session&&session.until>Date.now()&&binding===session.binding,'Sesi berakhir. Masuk kembali.')
 if(x.op==='logout'){c.remove(key);return {ok:true}}
 const user=account30_(session.id.slice(4))
 require_(user&&session.role===user.role&&session.id===user.id,'Sesi berakhir. Masuk kembali.')
 if(x.op==='profile')return {ok:true,role:user.role,userId:user.userId,userHP:user.userHP,userName:user.name,access:user.access}
 if(user.role!=='peserta'){
  require_(x.op==='dashboard','Akses ditolak.')
  const dashboard=DriveApp.getFileById('18G43E2T1avcIcXpURIv1b3Fvx0fL5iM4').getBlob()
  const sha=Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,dashboard.getBytes()).map(n=>('0'+(n&255).toString(16)).slice(-2)).join('')
  require_(sha==='5c9cfb47b08a481af1c99e37ad465e74254132159041bcfd63b0162cb024d8ba','Periksa berkas dashboard.')
  return {ok:true,html:dashboard.getDataAsString('UTF-8').replaceAll('{{ROLE33}}',user.role==='admin'?'Admin':'Member')}
 }
 require_(x.op!=='dashboard','Akses ditolak.')
 if(x.op==='video'){
 require_(/^(panduan|intro[1-3]|hari([1-9]|10)|resep([1-9]|1[0-9]|2[0-6]))$/.test(x.media))
 const source=PropertiesService.getScriptProperties().getProperty('VIDEO_'+x.media)
 if(!source&&x.media.startsWith('resep'))return {ok:true,video:null}
 const file=DriveApp.getFileById(source||'1bqRwDogOPOvv-vyzMMGxaOETsLG_kPqC')
 require_(file.getSize()<12000000,'Berkas terlalu besar.')
 return {ok:true,sample:!source,video:Utilities.base64Encode(file.getBlob().getBytes())}
 }
 if(['photo','load'].includes(x.op))return {ok:true,...execute_(user,x)}
 const lock=LockService.getScriptLock()
 lock.waitLock(20000)
 try{return {ok:true,...execute_(user,x)}}finally{SpreadsheetApp.flush();lock.releaseLock()}
 }catch(e){return {ok:false,message:e.fit?e.message.slice(0,220):'Layanan belum tersedia. Silakan coba kembali.'}}
}
function bank_(){
 return sheet_('QUIZ',DB.dbQuiz).getDataRange().getDisplayValues().slice(1).map(r=>{
 const choices=r.slice(4,8).map(v=>v.replace(/^[A-D][.)]\s*/i,'').trim())
 const key=String(r[8]||'').trim()
 const answer=/^[a-d]$/i.test(key)?key.toUpperCase():'ABCD'[choices.findIndex(v=>norm_(v)===norm_(key))]
 return [r[1],choices,answer]
 }).filter(q=>q[0]&&q[1].length===4&&q[1].every(Boolean)&&q[2]).slice(0,10)
}
const legacyDb27='12PzCrNdv_0Xxa4a8RBBv4d005hXmYFY5DjqxGl3QbE8'
function read27_(table,col,login,width){
 const sh=sheet_(table,legacyDb27),n=sh.getLastRow()
 if(n<2)return []
 const ids=sh.getRange(2,col,n-1,1).getDisplayValues()
 const out=[]
 ids.forEach((r,i)=>{if(norm_(r[0])===login){
 const line=sh.getRange(i+2,1,1,width).getDisplayValues()[0]
 require_(norm_(line[col-1])===login,'Data kelas berubah. Muat ulang halaman.')
 out.push(line)
 }})
 return out
}
function legacy27_(login){
 const data={},num=v=>Number(String(v||'').replace(',','.')),ok=v=>norm_(v)==='ok'
 for(const r of read27_('PROGRAM',2,login,53)){
 const d=Number(r[2])
 require_(String(r[2]).trim()&&Number.isInteger(d)&&d>=0&&d<=10&&!data[d],'Periksa nomor hari atau baris ganda di PROGRAM.')
 const done=COL.map(c=>ok(r[c-1])),z=data[d]={done,files:[],rev:0,legacy:true}
 if(d===0){z.intro=done[0]?3:0;continue}
 if(done[7])done.forEach((_,i)=>{if(i!==5||[1,5,10].includes(d))done[i]=true})
 if(done[1])z[1]=Array.from({length:5},(_,i)=>ok(r[6+i*2])?'Tercatat di kelas sebelumnya':'')
 for(const [i,c] of [7,9,11,13,15,18].entries()){
 const m=String(r[c]||'').match(/^https:\/\/drive\.google\.com\/(?:file\/d\/|open\?id=)([\w-]{20,100})(?:[/?&]|$)/)
 if(m&&done[i===5?2:1])z.files[i]=m[1]
 }
 const time=v=>{const m=String(v).match(/^(\d{1,2})[:.](\d{2})/);return m&&+m[1]<24&&+m[2]<60?m[1].padStart(2,'0')+':'+m[2]:''}
 if(done[2])z[2]={type:['Lari','Sepeda','Renang','Aerobic','Zumba','Jalan Cepat'].find(x=>norm_(x)===norm_(r[17]))||'',start:time(r[19]),stop:time(r[20]),moves:[]}
 const water=['kurang dari 1 liter','1 liter','2 liter','lebih dari 2 liter'].indexOf(norm_(r[26]).replace(/\s+/g,' ').replace(/(\d)\s*ltr\.?$/, '$1 liter'))
 if(water>=0)z[3]=water
 const t=time(r[28]),idx=['kurang dari 6 jam','6 sampai 8 jam','lebih dari 8 jam'].indexOf(norm_(r[29]).replace(/\s*-\s*/,' sampai '))
 if(t&&idx>=0)z[4]={hour:t.slice(0,2),minute:t.slice(3),index:idx}
 if([1,5,10].includes(d)&&['Pria','Wanita'].includes(r[31])&&[32,34,33,35].every(j=>Number.isFinite(num(r[j]))&&num(r[j])>0)){
 const level=LEVELS.findIndex(x=>norm_(x)===norm_(r[36]))
 z[5]=[r[31],num(r[32]),num(r[34]),num(r[33]),num(r[35]),level<0?'':level]
 z.eval=r.slice(37,46).map(v=>v&&Number.isFinite(num(v))?num(v):null)
 }
 }
 if(Object.keys(data).some(k=>+k>0)&&!data[0]?.intro)data[0]={intro:3,done:[true,false,false,false,false,false,false,false],files:[],legacy:true,rev:0}
 return data
}
function legacyProfile27_(login){
 const rr=read27_('DATAKONSUMEN',13,login,18)
 const cert=rr.map(r=>r[17]).find(v=>/^https:\/\/drive\.google\.com\/(file\/d\/|open\?id=)[a-zA-Z0-9_-]+/.test(v))
 return {used:rr.some(r=>String(r[15]||'').trim()||String(r[16]||'').trim()),cert:cert||''}
}
function image27_(file,login,day,slot){
 const parents=file.getParents()
 let folder=false
 while(parents.hasNext())if(parents.next().getId()==='1luBfilKzCmyUBeOD14qcfqpDmPvnMcV_')folder=true
 const prefix=login+'_'+(slot===5?'ka':'mp')+day
 const name=norm_(file.getName())
 require_(folder&&name.startsWith(prefix)&&!/^\d/.test(name.slice(prefix.length))&&file.getMimeType()==='image/jpeg','Foto lama tidak tersedia.')
}

function execute_(user,x){
 const {id,name}=user
 const rows=n=>{
 const sh=sheet_(n),count=sh.getLastRow()-1,col=n==='PROGRAM'?2:1
 if(count<=0)return []
 const keys=sh.getRange(2,col,count,1).getDisplayValues(),found=[]
 keys.forEach((r,j)=>{if(norm_(r[0])===id){
 const i=j+2,row=sh.getRange(i,1,1,col===2?54:5).getValues()[0]
 require_(norm_(row[col-1])===id,'Data berubah. Muat ulang.')
 found.push({r:row,i})
 }})
 return found
}
 const own=n=>rows(n).filter(o=>norm_(o.r[0])===id)
 const data={},where={}
 for(const {r,i} of rows('PROGRAM')){
 if(norm_(r[1])!==id)continue
 const d=Number(r[2]);require_(!data[d]&&r[53],'Baris peserta ganda atau format lama.')
 data[d]=JSON.parse(r[53]);where[d]=i
 }
 require_(id.startsWith('r32.')&&id.length>4)
 const login=id.slice(4)
 const baseline=JSON.parse(JSON.stringify(data))
 const legacy=legacy27_(login)
 for(const [j,prev] of Object.entries(legacy)){
 const cur=data[j]
 if(!cur){data[j]=JSON.parse(JSON.stringify(prev));continue}
 cur.legacy=true
 for(let task=0;task<=7;task++)if(prev.done[task]&&!cur.done[task]){
 cur.done[task]=true
 if(prev[task]!=null)cur[task]=prev[task]
 if(task===5&&prev.eval)cur.eval=prev.eval
 if(task===1||task===2)prev.files.forEach((f,i)=>{if(f&&(task===1?i<5:i===5))cur.files[i]=f})
 }
 if(+j===0)cur.intro=Math.max(prev.intro||0,cur.intro||0)
 }
 let limit=data[0]?.intro===3?1:0
 while(limit&&limit<10&&data[limit]?.done[7])limit++
 const finished=limit===10&&data[10]?.done[7]
 const d=x.day,k=x.task,v=x.value
 const points=z=>[15,15,5,15].reduce((n,w,j)=>n+(z.done[j+1]?w:0),0)
 const safe=t=>typeof t==='string'&&/^\s*[=+@-]/.test(t)?"'"+t:t
 if(x.op==='load'){
 const profile=legacyProfile27_(login)
 const fb=own('FEEDBACK')[0]?.r,cert=own('HASIL_QUIZ').find(o=>o.r[3]==='OK')
 const questions=finished?bank_().map(q=>q.slice(0,2)):[]
 return {name,data,limit,hasOld:!!Object.keys(legacy).length,archive:profile.cert,feedback:fb?fb.slice(2).map(String):profile.used?['Testimoni sudah diterima di kelas sebelumnya.','','']:null,passed:!!cert,questions,coach:PropertiesService.getScriptProperties().getProperty('COACH')||''}
 }
 if(x.op==='photo'){
 const ref=data[d]?.files?.[x.slot]
 require_(Number.isInteger(d)&&d>=1&&d<=10&&ref&&Number.isInteger(x.slot)&&x.slot>=0&&x.slot<=5)
 const file=DriveApp.getFileById(ref)
 if(legacy[d]?.files?.[x.slot]===ref)image27_(file,login,d,x.slot)
 return {image:Utilities.base64Encode(file.getBlob().getBytes())}
 }
 if(['feedback','quiz','certificate'].includes(x.op)){
 require_(finished&&Object.keys(data).filter(j=>+j>0&&points(data[j])===50).length===10,'Selesaikan semua modul dan 500 poin.')
 if(x.op==='feedback'){
 require_(!legacyProfile27_(login).used,'Testimoni sudah diterima sebelumnya.')
 require_(typeof v.story==='string'&&typeof v.extra==='string'&&v.story.trim().length>=10&&v.story.length<=3000&&Array.isArray(v.options)&&v.options.length&&v.options.every(i=>['0','1','2','3'].includes(i))&&v.extra.length<=500&&(!v.options.includes('3')||v.extra.trim().length>=10))
 require_(!own('FEEDBACK').length,'Feedback sudah tersimpan. Muat ulang halaman.');sheet_('FEEDBACK').appendRow([id,new Date(),safe(v.story),v.options.join(','),safe(v.extra)])
 return {}
 }
 const result=own('HASIL_QUIZ').find(o=>o.r[3]==='OK')
 if(x.op==='certificate'){
 require_(result,'Lulus kuis terlebih dahulu.')
 const props=PropertiesService.getScriptProperties(),key='pdf32_'+result.r[4]
 const pdfResponse=f=>({url:f.getUrl(),pdf:Utilities.base64Encode(f.getBlob().getBytes())})
 if(props.getProperty(key)){try{const old=DriveApp.getFileById(props.getProperty(key));if(!old.isTrashed())return pdfResponse(old)}catch(e){}}
 const doc=DocumentApp.create('Sertifikat FIT '+id),body=doc.getBody()
 try{
 for(const [line,size] of [['FIT CHALLENGE',22],['Sertifikat Penyelesaian',28],[name,24],['Telah menyelesaikan Program 10 Hari dan lulus kuis dengan nilai 100/100.',14],['Kode sertifikat '+result.r[4],11]]){
 const el=body.appendParagraph(String(line)).setAlignment(DocumentApp.HorizontalAlignment.CENTER).setSpacingBefore(24)
 el.editAsText().setFontSize(size).setForegroundColor('#12395e')
 }
 doc.saveAndClose()
 const saved=DriveApp.createFile(DriveApp.getFileById(doc.getId()).getAs(MimeType.PDF).setName('Sertifikat-FIT-'+id+'.pdf'))
 props.setProperty(key,saved.getId());return pdfResponse(saved)
 }finally{DriveApp.getFileById(doc.getId()).setTrashed(true)}
 }
 const bank=bank_();require_(bank.length===10&&v.length===10&&Array.isArray(v)&&v.every(a=>/^[A-D]$/.test(a)))
 const wrong=bank.map((q,i)=>q[2]===v[i]?0:i+1).filter(Boolean)
 if(!result)sheet_('HASIL_QUIZ').appendRow([id,new Date(),100-10*wrong.length,wrong.length?'ULANG':'OK',Utilities.getUuid()])
 return {wrong}
 }
 require_(x.op==='write'&&Number.isInteger(d)&&d>=0&&d<=limit&&Number.isInteger(k)&&k>=0&&k<=7,'Modul terkunci.')
 const z=data[d]||{done:Array(8).fill(false),files:[],rev:0}
 require_(x.rev===z.rev,'Data sudah berubah. Muat ulang halaman.')
 require_(!z.done[k]&&!z.done[7],'Aktivitas sudah dikunci.')
 const track=[1,5,10].includes(d)
 if(!d){require_(k===0&&v===(z.intro||0)+1&&v<=3);z.intro=v;z.done[0]=v===3}
 else{
 if(k===7)require_(z.done.slice(0,7).every((a,i)=>a||i===5&&!track),'Aktivitas belum lengkap.')
 if(k===1)require_(Array.isArray(v)&&v.length===5&&v.every(n=>typeof n==='string'&&n.trim()&&n.length<=2000))
 if(k===2){
 require_(['','Lari','Sepeda','Renang','Aerobic','Zumba','Jalan Cepat'].includes(v.type)&&Array.isArray(v.moves)&&v.moves.length<=25&&(v.type||v.moves.length))
 require_([v.start,v.stop].every(t=>!t||/^([01]\d|2[0-3]):[0-5]\d$/.test(t)))
 require_(v.moves.every(m=>/^[A-Za-z ]{1,45}$/.test(m.name)&&Array.isArray(m.val)&&m.val.length===3&&m.val.every(n=>/^\d{0,5}$/.test(n))))
 }
 if(k===3)require_([0,1,2,3].includes(v))
 if(k===4)require_(/^([01]\d|2[0-3]):[0-5]\d$/.test(v.hour+':'+v.minute)&&[0,1,2].includes(v.index))
 if(k===5){
 require_(track&&Array.isArray(v)&&v.length===6&&['Pria','Wanita'].includes(v[0])&&[[18,80],[40,150],[100,190],[68,110],[0,4]].every(([a,b],i)=>/^\d+(\.\d+)?$/.test(v[i+1])&&+v[i+1]>=a&&+v[i+1]<=b)&&LEVELS[v[5]])
 z.eval=hitungParameter({mJenisKelamin:v[0],mUmur:+v[1],mBeratBadan:+v[2],mTinggiBadan:+v[3],mLingkarPerut:+v[4],mAktivitasFisik:LEVELS[v[5]]})
 }
 if(k===6)require_(typeof v==='string'&&v.trim()&&v.length<4000)
 if(k===1||k===2&&x.photo){
 const imgs=k===1?x.photos:[x.photo]
 require_(Array.isArray(imgs)&&imgs.length===(k===1?5:1)&&imgs.every(b=>typeof b==='string'&&b.startsWith('/9j/')&&b.length<900000))
 const folder=DriveApp.getFolderById(PropertiesService.getScriptProperties().getProperty('FILES32'))
 imgs.forEach((img,j)=>{const slot=k===1?j:5;while(z.files.length<slot)z.files.push(null);z.files[slot]=folder.createFile(Utilities.newBlob(Utilities.base64Decode(img),'image/jpeg',Utilities.getUuid()+'.jpg')).getId()})
 }
 if(k>0&&k<7)z[k]=v
 z.done[k]=[0,1,6,7].includes(k)||x.finish===true
 }
 z.rev++
 const snapshot=JSON.parse(JSON.stringify(z))
 const combinedPoints=points(z)
 if(legacy[d]){
 const delta=baseline[d]||{done:Array(8).fill(false),files:[]}
 delta.rev=z.rev;delta.done[k]=z.done[k]
 if(!d)delta.intro=z.intro
 if(k>0&&k<7)delta[k]=z[k]
 if(k===5)delta.eval=z.eval
 if(k===1||k===2)z.files.forEach((f,i)=>{if(f&&(k===1?i<5:i===5))delta.files[i]=f})
 Object.keys(z).forEach(key=>delete z[key]);Object.assign(z,delta)
 }
 const r=Array(54).fill('')
 r[0]=new Date();r[1]=id;r[2]=d;r[4]=safe(name)
 COL.forEach((col,i)=>{if(z.done[i])r[col-1]='OK'})
 z.files.forEach((f,j)=>{if(f){if(j<5)r[6+j*2]='OK';r[j===5?18:7+j*2]='https://drive.google.com/open?id='+f}})
 if(z[2]){
 const w=z[2];r[17]=safe(w.type);r[19]=w.start;r[20]=w.stop;r[21]=w.moves.map(m=>m.name).join(', ')
 for(let i=0;i<3;i++)r[22+i]=w.moves.reduce((sum,m)=>sum+Number(m.val[i]),0)
 }
 if(z[3]!=null)r[26]=['Kurang dari 1 liter','1 liter','2 liter','Lebih dari 2 liter'][z[3]]
 if(z[4]){r[28]=z[4].hour+':'+z[4].minute;r[29]=['Kurang dari 6 jam','6 sampai 8 jam','Lebih dari 8 jam'][z[4].index]}
 if(z[5]){const [sex,age,kg,cm,waist,l]=z[5];r.splice(31,15,sex,+age,+cm,+kg,+waist,LEVELS[l],...z.eval)}
 r[51]=combinedPoints;r[53]=JSON.stringify(z);require_(r[53].length<45000)
 const sh=sheet_('PROGRAM')
 sh.getRange(where[d]||sh.getLastRow()+1,1,1,54).setValues([r])
 return {row:snapshot}
}
function hitungParameter(data) {
  const bbIdeal    = calculateBBIdeal(data.mTinggiBadan, data.mUmur);
  const imt        = calculateIMT(data.mBeratBadan, data.mTinggiBadan);
  const lemakTubuh = calculateLemakTubuh(data.mBeratBadan, data.mTinggiBadan, data.mUmur, data.mJenisKelamin);
  const lemakPerut = calculateLemakPerut(data.mLingkarPerut);
  const massaOtot  = calculateMassaOtot(data.mJenisKelamin, data.mBeratBadan);
  const bmr        = calculateBMR(data.mBeratBadan, data.mTinggiBadan, data.mUmur, data.mJenisKelamin);
  const kalori     = calculateKalori(bmr, data.mAktivitasFisik);
  const protein    = calculateProtein(data.mBeratBadan, data.mJenisKelamin, data.mAktivitasFisik);
  const skor       = calculateSkor(imt, lemakTubuh, lemakPerut, data.mJenisKelamin);
  return [bbIdeal, imt, lemakTubuh, lemakPerut, massaOtot, bmr, kalori, protein, skor];
}

/*********************************************
/* Fungsi untuk menghitung berat badan ideal *
/*********************************************/
function calculateBBIdeal(tinggi, umur) {
  if (umur >= 40) {
    return Number((tinggi - 100).toFixed(1));
  } else {
    return Number(((tinggi - 100) * 0.9).toFixed(1));
  }
}

/*******************************
/* Fungsi untuk menghitung IMT *
/*******************************/
function calculateIMT(berat, tinggi) {
  const tinggiMeter = tinggi / 100;
  return (berat / (tinggiMeter * tinggiMeter)).toFixed(1);
}

/***************************************
/* Fungsi untuk menghitung Lemak Tubuh * 
/***************************************/
function calculateLemakTubuh(berat, tinggi, umur, jenkel) {
  const tinggiMeter = tinggi / 100;
  const imt = berat / (tinggiMeter * tinggiMeter);
  let lemakTubuh;
  jenkel = jenkel.trim().charAt(0).toUpperCase() + jenkel.trim().slice(1).toLowerCase();
  if (jenkel === "Pria") {
    lemakTubuh = (1.2 * imt + 0.23 * umur - 10.8 - 5.4).toFixed(0);
  } else { // Asumsi Wanita jika bukan Pria
    lemakTubuh = (1.2 * imt + 0.23 * umur - 5.4 - 2).toFixed(0);
  }
  return (lemakTubuh);
}

/******************************************************
/* Fungsi untuk menghitung Lemak Perut (Lingkar Perut) *
/******************************************************/
function calculateLemakPerut(lingkarPerut) {
  return parseFloat(lingkarPerut);
}

/****************************************************************
/* Fungsi Untuk Menghitung Massa Otot (Massa Tubuh Tanpa Lemak) *
/****************************************************************/
function calculateMassaOtot(jenkel, beratBadan) {
  beratBadan = Number(beratBadan);
  jenkel = jenkel.trim().charAt(0).toUpperCase() + jenkel.trim().slice(1).toLowerCase();
  if (jenkel === "Pria") {
    var massaOtot =  (0.8 * beratBadan).toFixed(0);
  } else { // Asumsi Wanita jika bukan Pria
    var massaOtot =  (0.7 * beratBadan).toFixed(0);
  }  
  return (massaOtot); 
}

/*******************************
/* Fungsi untuk menghitung BMR *
/*******************************/
function calculateBMR(berat, tinggi, umur, jenkel) {  
  if (jenkel === "Pria") {
    //return (88.362 + (13.397 * berat) + (4.799 * tinggi) - (5.677 * umur)).toFixed(0);
    var bmr = (88.362 + (13.397 * berat) + (4.799 * tinggi) - (5.677 * umur)).toFixed(0);
  } else {
    //return (447.593 + (9.247 * berat) + (3.098 * tinggi) - (4.330 * umur)).toFixed(0);
    var bmr = (447.593 + (9.247 * berat) + (3.098 * tinggi) - (4.330 * umur)).toFixed(0);
  }
  return (bmr);
}

/********************************************
/* Fungsi untuk menghitung kebutuhan Kalori *
/********************************************/
function calculateKalori(bmr, aktivitas) {
  const faktor = {
    "Sedikit/Tidak Olahraga": 1.2,
    "Olahraga ringan 1-3 hari/minggu": 1.375,
    "Olahraga moderat 3-5 hari/minggu": 1.550,
    "Olahraga berat 6-7 hari per minggu": 1.725,
    "Olahraga sangat aktif + Kegiatan fisik" : 1.9
  };
  var kalori = (bmr * (faktor[aktivitas] || 1.2)).toFixed(0);
  return (kalori);
}

/*********************************************
/* Fungsi untuk menghitung kebutuhan Protein *
/*********************************************/
function calculateProtein(berat, jenkel, aktifitas) {
  const faktorProtein = {
    "Sedikit/Tidak Olahraga": jenkel === "Pria" ? 1.0 : 0.8,
    "Olahraga ringan 1-3 hari/minggu": jenkel === "Pria" ? 1.2 : 1.0,
    "Olahraga moderat 3-5 hari/minggu": jenkel === "Pria" ? 1.4 : 1.2,
    "Olahraga berat 6-7 hari per minggu": jenkel === "Pria" ? 1.6 : 1.4,
    "Olahraga sangat aktif + Kegiatan fisik": jenkel === "Pria" ? 2.0 : 1.8
  };
  var protein = (berat * (faktorProtein[aktifitas] || 1.2)).toFixed(0);
  return (protein);
}

/**************************************
/* Fungsi untuk menghitung nilai skor *
/**************************************/
function calculateSkor(imt, lemakTubuh, lemakPerut, jenkel) {
  // Inisialisasi skor awal
  let skorIMT = 0;
  let skorLemakTubuh = 0;
  let skorLemakPerut = 0;
  
  // 1. Perhitungan skor IMT
  // Jika IMT = 18.5 sampai 24.9, maka skorIMT = 1, jika tidak skorIMT = 0
  if (imt >= 18.5 && imt <= 24.9) {
    skorIMT = 1;
  } else {
    skorIMT = 0;
  }
  
  // 2. Perhitungan skor lemak tubuh
  // Pastikan jenis kelamin dalam format yang konsisten
  jenkel = jenkel.trim().charAt(0).toUpperCase() + jenkel.trim().slice(1).toLowerCase();
  
  if (jenkel === "Pria") {
    // Jika jenkel="pria" dan lemakTubuh = 10 sampai 20, maka skorLemakTubuh = 1
    if (lemakTubuh >= 10 && lemakTubuh <= 20) {
      skorLemakTubuh = 1;
    } else {
      skorLemakTubuh = 0;
    }
  } else if (jenkel === "Wanita") {
    // Jika jenkel="wanita" dan lemakTubuh = 18 sampai 28, maka skorLemakTubuh = 1
    if (lemakTubuh >= 18 && lemakTubuh <= 28) {
      skorLemakTubuh = 1;
    } else {
      skorLemakTubuh = 0;
    }
  }
  
  // 3. Perhitungan skor lemak perut
  if (jenkel === "Pria") {
    // Jika jenkel="pria" dan lemakPerut < 90, maka skorLemakPerut = 1
    if (lemakPerut < 90) {
      skorLemakPerut = 1;
    } else {
      skorLemakPerut = 0;
    }
  } else if (jenkel === "Wanita") {
    // Jika jenkel="wanita" dan lemakPerut < 80, maka skorLemakPerut = 1
    if (lemakPerut < 80) {
      skorLemakPerut = 1;
    } else {
      skorLemakPerut = 0;
    }
  }
  
  // Rumus skor = skorIMT + skorLemakTubuh + skorLemakPerut
  const skor = skorIMT + skorLemakTubuh + skorLemakPerut;
  return (skor);
}

// bcryptjs, synchronous verification only. Adapted wrapper for Apps Script.
const bcrypt30_=(function(){const setTimeout=()=>{throw Error("sync only")};
/*
 bcrypt.js (c) 2013 Daniel Wirtz <dcode@dcode.io>
 Released under the Apache License, Version 2.0
 see: https://github.com/dcodeIO/bcrypt.js for details
*/
function u(e){if("undefined"!==typeof module&&module&&module.exports)try{return require("crypto").randomBytes(e)}catch(d){}try{var c;(self.crypto||self.msCrypto).getRandomValues(c=new Uint32Array(e));return Array.prototype.slice.call(c)}catch(b){}if(!w)throw Error("Neither WebCryptoAPI nor a crypto module is available. Use bcrypt.setRandomFallback to set an alternative");
return w(e)}function r(e,d){for(var c=0,b=0,a=0,f=e.length;a<f;++a)e.charCodeAt(a)===d.charCodeAt(a)?++c:++b;return 0>c?!1:0===b}function H(e){var d=[],c=0;I.encodeUTF16toUTF8(function(){return c>=e.length?null:e.charCodeAt(c++)},function(b){d.push(b)});return d}function x(e,d){var c=0,b=[],a,f;if(0>=d||d>e.length)throw Error("Illegal len: "+d);for(;c<d;){a=e[c++]&255;b.push(s[a>>2&63]);a=(a&3)<<4;if(c>=d){b.push(s[a&63]);break}f=e[c++]&255;a|=f>>4&15;b.push(s[a&63]);a=(f&15)<<2;if(c>=d){b.push(s[a&
63]);break}f=e[c++]&255;a|=f>>6&3;b.push(s[a&63]);b.push(s[f&63])}return b.join("")}function B(e,d){var c=0,b=e.length,a=0,f=[],g,m,h;if(0>=d)throw Error("Illegal len: "+d);for(;c<b-1&&a<d;){h=e.charCodeAt(c++);g=h<q.length?q[h]:-1;h=e.charCodeAt(c++);m=h<q.length?q[h]:-1;if(-1==g||-1==m)break;h=g<<2>>>0;h|=(m&48)>>4;f.push(z(h));if(++a>=d||c>=b)break;h=e.charCodeAt(c++);g=h<q.length?q[h]:-1;if(-1==g)break;h=(m&15)<<4>>>0;h|=(g&60)>>2;f.push(z(h));if(++a>=d||c>=b)break;h=e.charCodeAt(c++);m=h<q.length?
q[h]:-1;h=(g&3)<<6>>>0;h|=m;f.push(z(h));++a}b=[];for(c=0;c<a;c++)b.push(f[c].charCodeAt(0));return b}function v(e,d,c,b){var a,f=e[d],g=e[d+1],f=f^c[0];a=b[f>>>24];a+=b[256|f>>16&255];a^=b[512|f>>8&255];a+=b[768|f&255];g=g^a^c[1];a=b[g>>>24];a+=b[256|g>>16&255];a^=b[512|g>>8&255];a+=b[768|g&255];f=f^a^c[2];a=b[f>>>24];a+=b[256|f>>16&255];a^=b[512|f>>8&255];a+=b[768|f&255];g=g^a^c[3];a=b[g>>>24];a+=b[256|g>>16&255];a^=b[512|g>>8&255];a+=b[768|g&255];f=f^a^c[4];a=b[f>>>24];a+=b[256|f>>16&255];a^=b[512|
f>>8&255];a+=b[768|f&255];g=g^a^c[5];a=b[g>>>24];a+=b[256|g>>16&255];a^=b[512|g>>8&255];a+=b[768|g&255];f=f^a^c[6];a=b[f>>>24];a+=b[256|f>>16&255];a^=b[512|f>>8&255];a+=b[768|f&255];g=g^a^c[7];a=b[g>>>24];a+=b[256|g>>16&255];a^=b[512|g>>8&255];a+=b[768|g&255];f=f^a^c[8];a=b[f>>>24];a+=b[256|f>>16&255];a^=b[512|f>>8&255];a+=b[768|f&255];g=g^a^c[9];a=b[g>>>24];a+=b[256|g>>16&255];a^=b[512|g>>8&255];a+=b[768|g&255];f=f^a^c[10];a=b[f>>>24];a+=b[256|f>>16&255];a^=b[512|f>>8&255];a+=b[768|f&255];g=g^a^
c[11];a=b[g>>>24];a+=b[256|g>>16&255];a^=b[512|g>>8&255];a+=b[768|g&255];f=f^a^c[12];a=b[f>>>24];a+=b[256|f>>16&255];a^=b[512|f>>8&255];a+=b[768|f&255];g=g^a^c[13];a=b[g>>>24];a+=b[256|g>>16&255];a^=b[512|g>>8&255];a+=b[768|g&255];f=f^a^c[14];a=b[f>>>24];a+=b[256|f>>16&255];a^=b[512|f>>8&255];a+=b[768|f&255];g=g^a^c[15];a=b[g>>>24];a+=b[256|g>>16&255];a^=b[512|g>>8&255];a+=b[768|g&255];f=f^a^c[16];e[d]=g^c[17];e[d+1]=f;return e}function t(e,d){for(var c=0,b=0;4>c;++c)b=b<<8|e[d]&255,d=(d+1)%e.length;
return{key:b,offp:d}}function C(e,d,c){for(var b=0,a=[0,0],f=d.length,g=c.length,m,h=0;h<f;h++)m=t(e,b),b=m.offp,d[h]^=m.key;for(h=0;h<f;h+=2)a=v(a,0,d,c),d[h]=a[0],d[h+1]=a[1];for(h=0;h<g;h+=2)a=v(a,0,d,c),c[h]=a[0],c[h+1]=a[1]}function J(e,d,c,b){for(var a=0,f=[0,0],g=c.length,m=b.length,h,l=0;l<g;l++)h=t(d,a),a=h.offp,c[l]^=h.key;for(l=a=0;l<g;l+=2)h=t(e,a),a=h.offp,f[0]^=h.key,h=t(e,a),a=h.offp,f[1]^=h.key,f=v(f,0,c,b),c[l]=f[0],c[l+1]=f[1];for(l=0;l<m;l+=2)h=t(e,a),a=h.offp,f[0]^=h.key,h=t(e,
a),a=h.offp,f[1]^=h.key,f=v(f,0,c,b),b[l]=f[0],b[l+1]=f[1]}function D(e,d,c,b,a){function f(){a&&a(n/c);if(n<c)for(var h=Date.now();n<c&&!(n+=1,C(e,l,k),C(d,l,k),100<Date.now()-h););else{for(n=0;64>n;n++)for(y=0;y<m>>1;y++)v(g,y<<1,l,k);h=[];for(n=0;n<m;n++)h.push((g[n]>>24&255)>>>0),h.push((g[n]>>16&255)>>>0),h.push((g[n]>>8&255)>>>0),h.push((g[n]&255)>>>0);if(b){b(null,h);return}return h}b&&p(f)}var g=E.slice(),m=g.length,h;if(4>c||31<c){h=Error("Illegal number of rounds (4-31): "+c);if(b){p(b.bind(this,
h));return}throw h;}if(16!==d.length){h=Error("Illegal salt length: "+d.length+" != 16");if(b){p(b.bind(this,h));return}throw h;}c=1<<c>>>0;var l,k,n=0,y;Int32Array?(l=new Int32Array(F),k=new Int32Array(G)):(l=F.slice(),k=G.slice());J(d,e,l,k);if("undefined"!==typeof b)f();else for(;;)if("undefined"!==typeof(h=f()))return h||[]}function A(e,d,c,b){function a(a){var b=[];b.push("$2");"a"<=f&&b.push(f);b.push("$");10>l&&b.push("0");b.push(l.toString());b.push("$");b.push(x(k,k.length));b.push(x(a,4*
E.length-1));return b.join("")}if("string"!==typeof e||"string"!==typeof d){b=Error("Invalid string / salt: Not a string");if(c){p(c.bind(this,b));return}throw b;}var f,g;if("$"!==d.charAt(0)||"2"!==d.charAt(1)){b=Error("Invalid salt version: "+d.substring(0,2));if(c){p(c.bind(this,b));return}throw b;}if("$"===d.charAt(2))f=String.fromCharCode(0),g=3;else{f=d.charAt(2);if("a"!==f&&"b"!==f&&"y"!==f||"$"!==d.charAt(3)){b=Error("Invalid salt revision: "+d.substring(2,4));if(c){p(c.bind(this,b));return}throw b;
}g=4}if("$"<d.charAt(g+2)){b=Error("Missing salt rounds");if(c){p(c.bind(this,b));return}throw b;}var m=10*parseInt(d.substring(g,g+1),10),h=parseInt(d.substring(g+1,g+2),10),l=m+h;d=d.substring(g+3,g+25);e=H(e+("a"<=f?"\x00":""));var k=B(d,16);if("undefined"==typeof c)return a(D(e,k,l));D(e,k,l,function(b,d){b?c(b,null):c(null,a(d))},b)}var k={},w=null;try{u(1)}catch(K){}w=null;k.setRandomFallback=function(e){w=e};k.genSaltSync=function(e,d){e=e||10;if("number"!==typeof e)throw Error("Illegal arguments: "+
typeof e+", "+typeof d);4>e?e=4:31<e&&(e=31);var c=[];c.push("$2a$");10>e&&c.push("0");c.push(e.toString());c.push("$");c.push(x(u(16),16));return c.join("")};k.genSalt=function(e,d,c){function b(a){p(function(){try{a(null,k.genSaltSync(e))}catch(b){a(b)}})}"function"===typeof d&&(c=d,d=void 0);"function"===typeof e&&(c=e,e=void 0);if("undefined"===typeof e)e=10;else if("number"!==typeof e)throw Error("illegal arguments: "+typeof e);if(c){if("function"!==typeof c)throw Error("Illegal callback: "+
typeof c);b(c)}else return new Promise(function(a,c){b(function(b,d){b?c(b):a(d)})})};k.hashSync=function(e,d){"undefined"===typeof d&&(d=10);"number"===typeof d&&(d=k.genSaltSync(d));if("string"!==typeof e||"string"!==typeof d)throw Error("Illegal arguments: "+typeof e+", "+typeof d);return A(e,d)};k.hash=function(e,d,c,b){function a(a){"string"===typeof e&&"number"===typeof d?k.genSalt(d,function(c,d){A(e,d,a,b)}):"string"===typeof e&&"string"===typeof d?A(e,d,a,b):p(a.bind(this,Error("Illegal arguments: "+
typeof e+", "+typeof d)))}if(c){if("function"!==typeof c)throw Error("Illegal callback: "+typeof c);a(c)}else return new Promise(function(b,c){a(function(a,d){a?c(a):b(d)})})};k.compareSync=function(e,d){if("string"!==typeof e||"string"!==typeof d)throw Error("Illegal arguments: "+typeof e+", "+typeof d);return 60!==d.length?!1:r(k.hashSync(e,d.substr(0,d.length-31)),d)};k.compare=function(e,d,c,b){function a(a){"string"!==typeof e||"string"!==typeof d?p(a.bind(this,Error("Illegal arguments: "+typeof e+
", "+typeof d))):60!==d.length?p(a.bind(this,null,!1)):k.hash(e,d.substr(0,29),function(b,c){b?a(b):a(null,r(c,d))},b)}if(c){if("function"!==typeof c)throw Error("Illegal callback: "+typeof c);a(c)}else return new Promise(function(b,c){a(function(a,d){a?c(a):b(d)})})};k.getRounds=function(e){if("string"!==typeof e)throw Error("Illegal arguments: "+typeof e);return parseInt(e.split("$")[2],10)};k.getSalt=function(e){if("string"!==typeof e)throw Error("Illegal arguments: "+typeof e);if(60!==e.length)throw Error("Illegal hash length: "+
e.length+" != 60");return e.substring(0,29)};var p="undefined"!==typeof process&&process&&"function"===typeof process.nextTick?"function"===typeof setImmediate?setImmediate:process.nextTick:setTimeout,s="./ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),q=[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,54,55,56,57,58,59,60,61,62,63,-1,-1,-1,-1,-1,-1,-1,2,3,4,5,6,7,8,9,10,11,12,
13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,-1,-1,-1,-1,-1,-1,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,-1,-1,-1,-1,-1],z=String.fromCharCode,I=function(){var e={MAX_CODEPOINT:1114111,encodeUTF8:function(d,c){var b=null;"number"===typeof d&&(b=d,d=function(){return null});for(;null!==b||null!==(b=d());)128>b?c(b&127):(2048>b?c(b>>6&31|192):(65536>b?c(b>>12&15|224):(c(b>>18&7|240),c(b>>12&63|128)),c(b>>6&63|128)),c(b&63|128)),b=null},decodeUTF8:function(d,c){for(var b,
a,f,e,k=function(a){a=a.slice(0,a.indexOf(null));var b=Error(a.toString());b.name="TruncatedError";b.bytes=a;throw b;};null!==(b=d());)if(0===(b&128))c(b);else if(192===(b&224))null===(a=d())&&k([b,a]),c((b&31)<<6|a&63);else if(224===(b&240))null!==(a=d())&&null!==(f=d())||k([b,a,f]),c((b&15)<<12|(a&63)<<6|f&63);else if(240===(b&248))null!==(a=d())&&null!==(f=d())&&null!==(e=d())||k([b,a,f,e]),c((b&7)<<18|(a&63)<<12|(f&63)<<6|e&63);else throw RangeError("Illegal starting byte: "+b);},UTF16toUTF8:function(d,
c){for(var b,a=null;null!==(b=null!==a?a:d());)55296<=b&&57343>=b&&null!==(a=d())&&56320<=a&&57343>=a?(c(1024*(b-55296)+a-56320+65536),a=null):c(b);null!==a&&c(a)},UTF8toUTF16:function(d,c){var b=null;"number"===typeof d&&(b=d,d=function(){return null});for(;null!==b||null!==(b=d());)65535>=b?c(b):(b-=65536,c((b>>10)+55296),c(b%1024+56320)),b=null},encodeUTF16toUTF8:function(d,c){e.UTF16toUTF8(d,function(b){e.encodeUTF8(b,c)})},decodeUTF8toUTF16:function(d,c){e.decodeUTF8(d,function(b){e.UTF8toUTF16(b,
c)})},calculateCodePoint:function(d){return 128>d?1:2048>d?2:65536>d?3:4},calculateUTF8:function(d){for(var c,b=0;null!==(c=d());)b+=e.calculateCodePoint(c);return b},calculateUTF16asUTF8:function(d){var c=0,b=0;e.UTF16toUTF8(d,function(a){++c;b+=e.calculateCodePoint(a)});return[c,b]}};return e}();Date.now=Date.now||function(){return+new Date};var F=[608135816,2242054355,320440878,57701188,2752067618,698298832,137296536,3964562569,1160258022,953160567,3193202383,887688300,3232508343,3380367581,1065670069,
3041331479,2450970073,2306472731],G=[3509652390,2564797868,805139163,3491422135,3101798381,1780907670,3128725573,4046225305,614570311,3012652279,134345442,2240740374,1667834072,1901547113,2757295779,4103290238,227898511,1921955416,1904987480,2182433518,2069144605,3260701109,2620446009,720527379,3318853667,677414384,3393288472,3101374703,2390351024,1614419982,1822297739,2954791486,3608508353,3174124327,2024746970,1432378464,3864339955,2857741204,1464375394,1676153920,1439316330,715854006,3033291828,
289532110,2706671279,2087905683,3018724369,1668267050,732546397,1947742710,3462151702,2609353502,2950085171,1814351708,2050118529,680887927,999245976,1800124847,3300911131,1713906067,1641548236,4213287313,1216130144,1575780402,4018429277,3917837745,3693486850,3949271944,596196993,3549867205,258830323,2213823033,772490370,2760122372,1774776394,2652871518,566650946,4142492826,1728879713,2882767088,1783734482,3629395816,2517608232,2874225571,1861159788,326777828,3124490320,2130389656,2716951837,967770486,
1724537150,2185432712,2364442137,1164943284,2105845187,998989502,3765401048,2244026483,1075463327,1455516326,1322494562,910128902,469688178,1117454909,936433444,3490320968,3675253459,1240580251,122909385,2157517691,634681816,4142456567,3825094682,3061402683,2540495037,79693498,3249098678,1084186820,1583128258,426386531,1761308591,1047286709,322548459,995290223,1845252383,2603652396,3431023940,2942221577,3202600964,3727903485,1712269319,422464435,3234572375,1170764815,3523960633,3117677531,1434042557,
442511882,3600875718,1076654713,1738483198,4213154764,2393238008,3677496056,1014306527,4251020053,793779912,2902807211,842905082,4246964064,1395751752,1040244610,2656851899,3396308128,445077038,3742853595,3577915638,679411651,2892444358,2354009459,1767581616,3150600392,3791627101,3102740896,284835224,4246832056,1258075500,768725851,2589189241,3069724005,3532540348,1274779536,3789419226,2764799539,1660621633,3471099624,4011903706,913787905,3497959166,737222580,2514213453,2928710040,3937242737,1804850592,
3499020752,2949064160,2386320175,2390070455,2415321851,4061277028,2290661394,2416832540,1336762016,1754252060,3520065937,3014181293,791618072,3188594551,3933548030,2332172193,3852520463,3043980520,413987798,3465142937,3030929376,4245938359,2093235073,3534596313,375366246,2157278981,2479649556,555357303,3870105701,2008414854,3344188149,4221384143,3956125452,2067696032,3594591187,2921233993,2428461,544322398,577241275,1471733935,610547355,4027169054,1432588573,1507829418,2025931657,3646575487,545086370,
48609733,2200306550,1653985193,298326376,1316178497,3007786442,2064951626,458293330,2589141269,3591329599,3164325604,727753846,2179363840,146436021,1461446943,4069977195,705550613,3059967265,3887724982,4281599278,3313849956,1404054877,2845806497,146425753,1854211946,1266315497,3048417604,3681880366,3289982499,290971E4,1235738493,2632868024,2414719590,3970600049,1771706367,1449415276,3266420449,422970021,1963543593,2690192192,3826793022,1062508698,1531092325,1804592342,2583117782,2714934279,4024971509,
1294809318,4028980673,1289560198,2221992742,1669523910,35572830,157838143,1052438473,1016535060,1802137761,1753167236,1386275462,3080475397,2857371447,1040679964,2145300060,2390574316,1461121720,2956646967,4031777805,4028374788,33600511,2920084762,1018524850,629373528,3691585981,3515945977,2091462646,2486323059,586499841,988145025,935516892,3367335476,2599673255,2839830854,265290510,3972581182,2759138881,3795373465,1005194799,847297441,406762289,1314163512,1332590856,1866599683,4127851711,750260880,
613907577,1450815602,3165620655,3734664991,3650291728,3012275730,3704569646,1427272223,778793252,1343938022,2676280711,2052605720,1946737175,3164576444,3914038668,3967478842,3682934266,1661551462,3294938066,4011595847,840292616,3712170807,616741398,312560963,711312465,1351876610,322626781,1910503582,271666773,2175563734,1594956187,70604529,3617834859,1007753275,1495573769,4069517037,2549218298,2663038764,504708206,2263041392,3941167025,2249088522,1514023603,1998579484,1312622330,694541497,2582060303,
2151582166,1382467621,776784248,2618340202,3323268794,2497899128,2784771155,503983604,4076293799,907881277,423175695,432175456,1378068232,4145222326,3954048622,3938656102,3820766613,2793130115,2977904593,26017576,3274890735,3194772133,1700274565,1756076034,4006520079,3677328699,720338349,1533947780,354530856,688349552,3973924725,1637815568,332179504,3949051286,53804574,2852348879,3044236432,1282449977,3583942155,3416972820,4006381244,1617046695,2628476075,3002303598,1686838959,431878346,2686675385,
1700445008,1080580658,1009431731,832498133,3223435511,2605976345,2271191193,2516031870,1648197032,4164389018,2548247927,300782431,375919233,238389289,3353747414,2531188641,2019080857,1475708069,455242339,2609103871,448939670,3451063019,1395535956,2413381860,1841049896,1491858159,885456874,4264095073,4001119347,1565136089,3898914787,1108368660,540939232,1173283510,2745871338,3681308437,4207628240,3343053890,4016749493,1699691293,1103962373,3625875870,2256883143,3830138730,1031889488,3479347698,1535977030,
4236805024,3251091107,2132092099,1774941330,1199868427,1452454533,157007616,2904115357,342012276,595725824,1480756522,206960106,497939518,591360097,863170706,2375253569,3596610801,1814182875,2094937945,3421402208,1082520231,3463918190,2785509508,435703966,3908032597,1641649973,2842273706,3305899714,1510255612,2148256476,2655287854,3276092548,4258621189,236887753,3681803219,274041037,1734335097,3815195456,3317970021,1899903192,1026095262,4050517792,356393447,2410691914,3873677099,3682840055,3913112168,
2491498743,4132185628,2489919796,1091903735,1979897079,3170134830,3567386728,3557303409,857797738,1136121015,1342202287,507115054,2535736646,337727348,3213592640,1301675037,2528481711,1895095763,1721773893,3216771564,62756741,2142006736,835421444,2531993523,1442658625,3659876326,2882144922,676362277,1392781812,170690266,3921047035,1759253602,3611846912,1745797284,664899054,1329594018,3901205900,3045908486,2062866102,2865634940,3543621612,3464012697,1080764994,553557557,3656615353,3996768171,991055499,
499776247,1265440854,648242737,3940784050,980351604,3713745714,1749149687,3396870395,4211799374,3640570775,1161844396,3125318951,1431517754,545492359,4268468663,3499529547,1437099964,2702547544,3433638243,2581715763,2787789398,1060185593,1593081372,2418618748,4260947970,69676912,2159744348,86519011,2512459080,3838209314,1220612927,3339683548,133810670,1090789135,1078426020,1569222167,845107691,3583754449,4072456591,1091646820,628848692,1613405280,3757631651,526609435,236106946,48312990,2942717905,
3402727701,1797494240,859738849,992217954,4005476642,2243076622,3870952857,3732016268,765654824,3490871365,2511836413,1685915746,3888969200,1414112111,2273134842,3281911079,4080962846,172450625,2569994100,980381355,4109958455,2819808352,2716589560,2568741196,3681446669,3329971472,1835478071,660984891,3704678404,4045999559,3422617507,3040415634,1762651403,1719377915,3470491036,2693910283,3642056355,3138596744,1364962596,2073328063,1983633131,926494387,3423689081,2150032023,4096667949,1749200295,3328846651,
309677260,2016342300,1779581495,3079819751,111262694,1274766160,443224088,298511866,1025883608,3806446537,1145181785,168956806,3641502830,3584813610,1689216846,3666258015,3200248200,1692713982,2646376535,4042768518,1618508792,1610833997,3523052358,4130873264,2001055236,3610705100,2202168115,4028541809,2961195399,1006657119,2006996926,3186142756,1430667929,3210227297,1314452623,4074634658,4101304120,2273951170,1399257539,3367210612,3027628629,1190975929,2062231137,2333990788,2221543033,2438960610,
1181637006,548689776,2362791313,3372408396,3104550113,3145860560,296247880,1970579870,3078560182,3769228297,1714227617,3291629107,3898220290,166772364,1251581989,493813264,448347421,195405023,2709975567,677966185,3703036547,1463355134,2715995803,1338867538,1343315457,2802222074,2684532164,233230375,2599980071,2000651841,3277868038,1638401717,4028070440,3237316320,6314154,819756386,300326615,590932579,1405279636,3267499572,3150704214,2428286686,3959192993,3461946742,1862657033,1266418056,963775037,
2089974820,2263052895,1917689273,448879540,3550394620,3981727096,150775221,3627908307,1303187396,508620638,2975983352,2726630617,1817252668,1876281319,1457606340,908771278,3720792119,3617206836,2455994898,1729034894,1080033504,976866871,3556439503,2881648439,1522871579,1555064734,1336096578,3548522304,2579274686,3574697629,3205460757,3593280638,3338716283,3079412587,564236357,2993598910,1781952180,1464380207,3163844217,3332601554,1699332808,1393555694,1183702653,3581086237,1288719814,691649499,2847557200,
2895455976,3193889540,2717570544,1781354906,1676643554,2592534050,3230253752,1126444790,2770207658,2633158820,2210423226,2615765581,2414155088,3127139286,673620729,2805611233,1269405062,4015350505,3341807571,4149409754,1057255273,2012875353,2162469141,2276492801,2601117357,993977747,3918593370,2654263191,753973209,36408145,2530585658,25011837,3520020182,2088578344,530523599,2918365339,1524020338,1518925132,3760827505,3759777254,1202760957,3985898139,3906192525,674977740,4174734889,2031300136,2019492241,
3983892565,4153806404,3822280332,352677332,2297720250,60907813,90501309,3286998549,1016092578,2535922412,2839152426,457141659,509813237,4120667899,652014361,1966332200,2975202805,55981186,2327461051,676427537,3255491064,2882294119,3433927263,1307055953,942726286,933058658,2468411793,3933900994,4215176142,1361170020,2001714738,2830558078,3274259782,1222529897,1679025792,2729314320,3714953764,1770335741,151462246,3013232138,1682292957,1483529935,471910574,1539241949,458788160,3436315007,1807016891,
3718408830,978976581,1043663428,3165965781,1927990952,4200891579,2372276910,3208408903,3533431907,1412390302,2931980059,4132332400,1947078029,3881505623,4168226417,2941484381,1077988104,1320477388,886195818,18198404,3786409E3,2509781533,112762804,3463356488,1866414978,891333506,18488651,661792760,1628790961,3885187036,3141171499,876946877,2693282273,1372485963,791857591,2686433993,3759982718,3167212022,3472953795,2716379847,445679433,3561995674,3504004811,3574258232,54117162,3331405415,2381918588,
3769707343,4154350007,1140177722,4074052095,668550556,3214352940,367459370,261225585,2610173221,4209349473,3468074219,3265815641,314222801,3066103646,3808782860,282218597,3406013506,3773591054,379116347,1285071038,846784868,2669647154,3771962079,3550491691,2305946142,453669953,1268987020,3317592352,3279303384,3744833421,2610507566,3859509063,266596637,3847019092,517658769,3462560207,3443424879,370717030,4247526661,2224018117,4143653529,4112773975,2788324899,2477274417,1456262402,2901442914,1517677493,
1846949527,2295493580,3734397586,2176403920,1280348187,1908823572,3871786941,846861322,1172426758,3287448474,3383383037,1655181056,3139813346,901632758,1897031941,2986607138,3066810236,3447102507,1393639104,373351379,950779232,625454576,3124240540,4148612726,2007998917,544563296,2244738638,2330496472,2058025392,1291430526,424198748,50039436,29584100,3605783033,2429876329,2791104160,1057563949,3255363231,3075367218,3463963227,1469046755,985887462],E=[1332899944,1700884034,1701343084,1684370003,1668446532,
1869963892];k.encodeBase64=x;k.decodeBase64=B;return k})()
// END FIT30