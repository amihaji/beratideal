// Pemeriksaan khusus editor. Tidak perlu deployment baru.
function periksaIntegrasi65() {
  if (Session.getActiveUser().getEmail() !== Session.getEffectiveUser().getEmail() || !Session.getActiveUser().getEmail()) throw Error('Khusus pemilik');
  pasangDashboard64_();
  console.log('R65 folder dan header OK');
  const users = rows64_('TabelUser');
  for (const row of users) {
    const role=norm_(row[5]);
    if(!['admin','member','peserta'].includes(role)||norm_(row[7])!=='y')continue;
    const u=account30_(norm_(row[0]));
    if(role==='peserta'&&norm_(row[8])!=='y'){
      if(u)throw Error('Akses peserta tidak sesuai');
      console.log('R65 peserta tanpa izin ditolak dengan benar');continue;
    }
    if(!u)throw Error('Periksa akun '+role);
    if(role==='peserta'){
      const z=execute_(u,{op:'load'});
      let denied=false;
      try{manage64_(u,{})}catch(e){denied=e.message==='Akses ditolak.'}
      if(!denied)throw Error('Periksa pembatasan dashboard');
      console.log('R65 peserta OK, akses dashboard ditolak, batas hari '+z.limit+', link tersedia '+!!product64_(u.id));continue;
    }
    const result=manage64_(u,{}),d=result.db;
    if(role==='member'&&['people','orders','crm','we'].some(k=>d[k].some(v=>v.owner!==result.uid)))throw Error('Periksa sponsor');
    console.log('R65 '+role+' OK. Peserta '+d.people.length+', pesanan '+d.orders.length+', WE '+d.we.length+', CRM '+d.crm.length);
  }
}