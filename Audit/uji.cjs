const fs=require('fs'),vm=require('vm'),a=require('assert').strict
const headers=require('./kolom.json'),data=Object.fromEntries(Object.entries(headers).map(([k,v])=>[k,[v]]))
const user=(id,role)=>[id,id,'test@example.org','08123456789','',role,'0','Y','N',...Array(11).fill('Y')]
Object.assign(data,{TabelUser:[[],user('admin1','admin'),user('coach1','member'),user('coach2','member'),user('murid1','peserta')],PROGRAM:[[]],FEEDBACK:[[]],LogNotif:[[]]})
const sheet_=n=>{const d=data[n];a.ok(d,n);return {getLastRow:()=>d.length,getDataRange:()=>({getDisplayValues:()=>d.map(r=>r.map(String)),getValues:()=>d}),getRange(i,j,h=1,w=1){if(typeof i==='string')return {getValue:()=>d[0][i==='AA1'?26:24]};return {isBlank:()=>!d[i-1],setNumberFormat(){return this},setValue(x){this.setValues([[x]])},setValues([r]){a.equal(r.length,w);let row=d[i-1]??=[];r.forEach((v,k)=>row[j-1+k]=v)}}}}}
const props={},files={}
let seq=0
let c={sheet_,norm_:x=>String(x??'').trim().toLowerCase(),require_:(v,m)=>{if(!v)throw Error(m||'ditolak')},DB:{production:'db'},userDB26:'user',SpreadsheetApp:{flush(){}},PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k],setProperty:(k,v)=>props[k]=v})},LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},bank_:()=>[],MimeType:{PLAIN_TEXT:'txt'},DriveApp:{Access:{PRIVATE:1},getFolderById:()=>({getSharingAccess:()=>1,createFile:(name,v)=>{const id='f'+ ++seq;files[id]=v;return {getId:()=>id}}}),getFileById:id=>({getBlob:()=>({getDataAsString:()=>files[id]})})}}
vm.runInNewContext(fs.readFileSync('AppsScript/Dashboard.gs','utf8'),c)
const run=(id='admin1',q={})=>c.manage64_({userId:id,role:id==='admin1'?'admin':'member'},q)
const x={owner:'coach1',name:'Ayu',phone:'08123456789',date:'24/12/2026',goal:'Jaga Stamina',number:'P001',amount:'250000',status:'Menunggu',mail:'tes@example.org',note:'Catatan',bmi:'23',score:'80'}
const add=(kind,record=x,id)=>run(id,{change:'addRecord',value:{kind,record}})
for(let kind of ['orders','crm','we']){
 a.throws(()=>add(kind,x,'coach1'))
 a.throws(()=>add(kind,{...x,name:'=1'}))
 a.throws(()=>add(kind,{...x,owner:'murid1'}))
 add(kind);a.throws(()=>add(kind))
 a.equal(run().db[kind][0].phone,x.phone)
 a.equal(run('coach1').db[kind].length,1)
 a.equal(run('coach2').db[kind].length,0)
 console.log(kind,'OK')
}
a.equal(data.DataWE[1][40],x.note);a.equal(data.DAFTAR[1][20],x.status);a.equal(data.DATAKONSUMEN[1][12],'')
a.equal(run('coach1').db.people.length,0)
const profile={name:'Coach',alias:'contoh',herbalife:'https://accounts.myherbalife.com/Account/Create?SponsorId=demo'}
run('coach1',{change:'profiles',value:profile})
run('coach1',{change:'profiles',value:{...profile,name:'Coach A'}})
a.equal(data.REFERRAL.length,2)
a.throws(()=>run('coach2',{change:'profiles',value:profile}))
run('admin1',{change:'bind',value:{user:'murid1',owner:'coach1',number:'P001'}})
a.equal(run('coach1').db.people[0].product64,profile.herbalife)
a.equal(run('coach2').db.people.length,0)
a.equal(run('coach1',{fitOnly:true}).db.people.length,1)
console.log('referral, bind, fitOnly OK')
let u=run().db.users.find(r=>r.id==='coach2')
run('admin1',{change:'users',value:{...u,status:'Nonaktif'}})
a.throws(()=>run('coach2'))
console.log('izin OK')
for(let change of ['foods','units','products','recipes','plans','meals','quiz','media','follow']){
 const rev=run().rev
 for(const name of ['Data','Ubah','']){
 const value=name?[{id:'tes',name,a:'a',b:'b',c:'c',d:'d',answer:'A'}]:[]
 run('admin1',{change,value,rev:run().rev})
 a.equal(run().db[change][0]?.name||'',name)
 }
 a.throws(()=>run('admin1',{change,value:[],rev}))
}
console.log('9 master dan konflik revisi OK')
;(async()=>{
const e={},obj={value:'',addEventListener(){},scrollTo(){},classList:{toggle(){},remove(){}},close(){},showModal(){this.open=true},replaceChildren(){},setAttribute(){},querySelector(){return {innerHTML:''}},querySelectorAll(){return []},matchMedia(){return this},getElementById(id){return e[id]??={...obj}}};obj.body=obj
const ctx=vm.createContext({console,structuredClone,performance,window:obj,document:obj,URL,crypto:require('crypto'),setTimeout(){},clearTimeout,send:q=>run('admin1',JSON.parse(JSON.stringify(q)))})
let ui=s=>vm.runInContext(s,ctx)
ui(fs.readFileSync('js/jsDashboard.js','utf8').replace(/^reload64\(\);$/m,''))
ui('api64=async(q={})=>send(q)')
for(const [page,k] of [[5,'orders'],[12,'crm'],[7,'we']]){
 await ui('page='+page+';tab="";load64()')
 ui('edit()')
 for(let m of e.content.innerHTML.matchAll(/id="f_(\w+)"/g)){
 const f=m[1];obj.getElementById('f_'+f).value=({ ...x,number:'P002',name:'Budi',phone:'08123400000'})[f]||''
 }
 await e.editor.onsubmit({preventDefault(){}})
 a.equal(run().db[k].length,2,e.error?.textContent||e.content.innerHTML.slice(0,170))
 a.equal(ui('db.'+k+'[1].name'),'Budi')
 console.log('Form '+k+' OK')
}
})().catch(e=>{console.error(e.message,e.stack.split('\n').filter(l=>l.length<150).slice(0,5));process.exitCode=1})
