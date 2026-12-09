/* Unpam Smart - penyimpanan data berbasis LocalStorage */
const KEY='unpamsmart_db_v2';
const Store={
 seed(){
  /* isi awal diambil dari assets/js/seed-data.js (buatan admin); jika tidak ada, pakai data demo di bawah */
  if(typeof SEED_DATA!=='undefined')return JSON.parse(JSON.stringify(SEED_DATA));
  const day=n=>{const x=new Date();x.setDate(x.getDate()-n);return x.toISOString().slice(0,10)};
  const trx=(n,i)=>'TRX-'+day(n).replace(/-/g,'')+'-00'+i;
  return{
   users:[
    {id:'u1',username:'admin',password:'admin123',role:'admin',name:'Administrator Unpam Smart'},
    {id:'u2',username:'guru',password:'guru123',role:'guru',name:'Budi Santoso, M.Pd',teacherId:'t1'},
    {id:'u3',username:'siswa',password:'siswa123',role:'siswa',name:'Andi Pratama',email:'andi@gmail.com',phone:'081234567890'},
    {id:'u4',username:'sinta',password:'sinta123',role:'siswa',name:'Sinta Maharani',email:'sinta@gmail.com',phone:'081200001111'},
    {id:'u5',username:'dimas',password:'dimas123',role:'siswa',name:'Dimas Aditya',email:'dimas@gmail.com',phone:'081200002222'},
    {id:'u6',username:'sarah',password:'guru123',role:'guru',name:'Sarah Wijaya, S.Pd',teacherId:'t2'},
    {id:'u7',username:'rizky',password:'guru123',role:'guru',name:'Rizky Maulana, S.Kom',teacherId:'t3'},
    {id:'u8',username:'dewi',password:'guru123',role:'guru',name:'Dewi Lestari, S.Sn',teacherId:'t4'},
    {id:'u9',username:'aji',password:'aji123',role:'guru',name:'Aji Nugraho S.Kom., M.Kom.',teacherId:'t5'},
    {id:'u10',username:'bayu',password:'bayu123',role:'guru',name:'Bayu Kurniawan S.Kom., M.Kom.',teacherId:'t6'},
    {id:'u11',username:'rahmat',password:'rahmat123',role:'guru',name:'Rahmat Sentosa S.Kom., M.Kom.',teacherId:'t7'},
    {id:'u12',username:'linda',password:'linda123',role:'guru',name:'Linda Ayu S.Pd., M.Pd.',teacherId:'t8'},
    {id:'u13',username:'aditia',password:'aditia123',role:'siswa',name:'Aditia Rahman Arianto',email:'aditia99@gmail.com',phone:'0839163754111'},
    {id:'u14',username:'ijatri',password:'ijatri123',role:'siswa',name:'Muhammad Ijatri',email:'ijat77@gmail.com',phone:'083671597315'}],
   teachers:[
    {id:'t1',name:'Budi Santoso, M.Pd',subject:'Matematika & Persiapan Ujian',email:'budi@unpamsmart.id',phone:'081310001001',bio:'Guru matematika berpengalaman 10 tahun.'},
    {id:'t2',name:'Sarah Wijaya, S.Pd',subject:'Bahasa Inggris',email:'sarah@unpamsmart.id',phone:'081310001002',bio:'Lulusan Sastra Inggris, bersertifikat TOEFL 620.'},
    {id:'t3',name:'Rizky Maulana, S.Kom',subject:'Pemrograman & Komputer',email:'rizky@unpamsmart.id',phone:'081310001003',bio:'Web developer profesional dan instruktur IT.'},
    {id:'t4',name:'Dewi Lestari, S.Sn',subject:'Desain & Digital Marketing',email:'dewi@unpamsmart.id',phone:'081310001004',bio:'Desainer grafis dan praktisi digital marketing.'},
    {id:'t5',name:'Aji Nugraho S.Kom., M.Kom.',subject:'Komputer Grafik',email:'aji@unpamsmart.id',phone:'0937194698262',bio:'Berpengalaman di bidang Komputer Grafis dan Desain Komunikasi Visual dengan keahlian khusus pada 3D modeling, motion graphics, dan UI/UX design.'},
    {id:'t6',name:'Bayu Kurniawan S.Kom., M.Kom.',subject:'Cloud Computing',email:'bayu@unpamsmart.id',phone:'08417459174',bio:'Berpengalaman di bidang Cloud Computing dan infrastruktur TI dengan keahlian khusus pada arsitektur cloud (AWS/Azure/GCP), DevOps, dan keamanan cloud.'},
    {id:'t7',name:'Rahmat Sentosa S.Kom., M.Kom.',subject:'Statistika & Probablitas',email:'rahmat@unpamsmart.id',phone:'093719764892',bio:'Berpengalaman mengajar dan riset, memiliki keahlian khusus pada statistika terapan, uji hipotesis, dan analisis data menggunakan R/Python/SPSS.'},
    {id:'t8',name:'Linda Ayu S.Pd., M.Pd.',subject:'Bahasa Inggris, TOEFL & IELTS Academic',email:'linda@unpamsmart.id',phone:'084242057284',bio:'Berpengalaman di bidang Persiapan TOEFL dan IELTS dengan keahlian khusus pada test-taking strategies, academic writing, serta latihan speaking dan listening.'}],
   courses:[
    {id:'c1',name:'Matematika SMA',icon:'calculator',type:'Les Privat',teacherId:'t1',duration:'2 bulan (16 pertemuan)',schedule:'Senin & Rabu 16:00, Selasa & Kamis 19:00',price:450000,desc:'Pendalaman aljabar, trigonometri, dan kalkulus dasar.',status:'Aktif'},
    {id:'c2',name:'Bahasa Inggris Conversation',icon:'chat',type:'Kursus Online',teacherId:'t2',duration:'3 bulan (24 pertemuan)',schedule:'Selasa & Kamis 18:00, Sabtu 10:00',price:600000,desc:'Speaking, listening, dan grammar untuk percakapan sehari-hari.',status:'Aktif'},
    {id:'c3',name:'Pemrograman Web',icon:'code',type:'Kursus Online',teacherId:'t3',duration:'3 bulan (24 pertemuan)',schedule:'Senin & Kamis 19:30, Sabtu 13:00',price:850000,desc:'HTML, CSS, JavaScript hingga membuat website lengkap.',status:'Aktif'},
    {id:'c4',name:'Desain Grafis',icon:'palette',type:'Kursus Online',teacherId:'t4',duration:'2 bulan (16 pertemuan)',schedule:'Rabu & Jumat 19:00, Minggu 10:00',price:650000,desc:'Belajar Photoshop, Illustrator, dan Canva dari dasar.',status:'Aktif'},
    {id:'c5',name:'Microsoft Office',icon:'sheet',type:'Les Privat',teacherId:'t3',duration:'1 bulan (8 pertemuan)',schedule:'Senin & Rabu 15:00, Jumat 16:00',price:300000,desc:'Word, Excel, dan PowerPoint untuk kuliah dan kerja.',status:'Aktif'},
    {id:'c6',name:'Komputer Dasar',icon:'monitor',type:'Kursus Online',teacherId:'t3',duration:'1 bulan (8 pertemuan)',schedule:'Selasa & Jumat 16:00, Sabtu 09:00',price:250000,desc:'Mengenal komputer, internet, dan keamanan digital.',status:'Aktif'},
    {id:'c7',name:'Digital Marketing',icon:'megaphone',type:'Kursus Online',teacherId:'t4',duration:'2 bulan (16 pertemuan)',schedule:'Selasa & Kamis 20:00, Minggu 14:00',price:700000,desc:'SEO, iklan sosial media, dan strategi konten.',status:'Aktif'},
    {id:'c8',name:'Persiapan Ujian Sekolah',icon:'clipboard',type:'Les Privat',teacherId:'t1',duration:'1 bulan (8 pertemuan)',schedule:'Senin & Kamis 17:00, Sabtu 15:00',price:400000,desc:'Latihan soal dan strategi menghadapi ujian sekolah.',status:'Aktif'}],
   enrollments:[
    {id:'e1',studentId:'u3',courseId:'c1',schedule:'Senin & Rabu 16:00',status:'Aktif',progress:'Sedang Berjalan',date:day(12)},
    {id:'e2',studentId:'u4',courseId:'c3',schedule:'Senin & Kamis 19:30',status:'Aktif',progress:'Belum Mulai',date:day(8)},
    {id:'e3',studentId:'u5',courseId:'c2',schedule:'Selasa & Kamis 18:00',status:'Aktif',progress:'Selesai',date:day(20)},
    {id:'e4',studentId:'u4',courseId:'c4',schedule:'Rabu & Jumat 19:00',status:'Menunggu Pembayaran',progress:'Belum Mulai',date:day(1)},
    {id:'e5',studentId:'u5',courseId:'c5',schedule:'Senin & Rabu 15:00',status:'Dibatalkan',progress:'Belum Mulai',date:day(5)}],
   payments:[
    {id:trx(12,1),enrollmentId:'e1',studentId:'u3',courseId:'c1',method:'Virtual Account BCA',amount:450000,date:day(12),status:'Berhasil'},
    {id:trx(8,1),enrollmentId:'e2',studentId:'u4',courseId:'c3',method:'DANA',amount:850000,date:day(8),status:'Berhasil'},
    {id:trx(20,1),enrollmentId:'e3',studentId:'u5',courseId:'c2',method:'QRIS',amount:600000,date:day(20),status:'Berhasil'},
    {id:trx(1,1),enrollmentId:'e4',studentId:'u4',courseId:'c4',method:'GoPay',amount:650000,date:day(1),status:'Menunggu Konfirmasi'},
    {id:trx(5,1),enrollmentId:'e5',studentId:'u5',courseId:'c5',method:'Tunai',amount:300000,date:day(5),status:'Dibatalkan',cancelledAt:day(4),cancelReason:'Siswa tidak jadi mengikuti kursus dan meminta pembatalan.'}],
   materials:[
    {id:'m1',courseId:'c1',title:'Persamaan Kuadrat',content:'Rumus ABC, faktorisasi, dan melengkapkan kuadrat sempurna.',date:day(10)},
    {id:'m2',courseId:'c1',title:'Trigonometri Dasar',content:'Sin, cos, tan dan identitas dasar.',date:day(5)},
    {id:'m3',courseId:'c3',title:'Pengenalan HTML',content:'Struktur dokumen, tag heading, paragraf, list, dan link.',date:day(7)},
    {id:'m4',courseId:'c3',title:'CSS Flexbox',content:'Layout responsif dengan flexbox dan grid.',date:day(3)},
    {id:'m5',courseId:'c2',title:'Daily Conversation',content:'Ungkapan percakapan sehari-hari dan latihan dialog.',date:day(15)}],
   logs:[{id:'l1',teacherId:'t1',text:'Menambahkan materi "Persamaan Kuadrat"',date:day(10)},{id:'l2',teacherId:'t1',text:'Mengajar Matematika SMA - Andi Pratama',date:day(4)}]
  }},
 EMO:{'\u{1F4D0}':'calculator','\u{1F5E3}':'chat','\u{1F4BB}':'code','\u{1F3A8}':'palette','\u{1F4CA}':'sheet','\u{1F5A5}':'monitor','\u{1F4E3}':'megaphone','\u{1F4DD}':'clipboard'},
 migrate(d){
  let ch=false;
  d.courses.forEach(c=>{if(!/^[a-z]+$/.test(c.icon||'')){c.icon=this.EMO[String(c.icon||'').replace(/\uFE0F/g,'')]||'book';ch=true}});
  d.payments.forEach(p=>{if(p.method==='Transfer Bank'){p.method='Virtual Account BCA';ch=true}});
  return ch},
 load(){let d=localStorage.getItem(KEY);if(!d){this.save(this.seed());d=localStorage.getItem(KEY)}
  d=JSON.parse(d);if(this.migrate(d))this.save(d);return d},
 onSave:null,/* dikaitkan oleh catalog.js untuk memperbarui seed-data.js otomatis */
 save(d){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){return false}try{if(this.onSave)this.onSave(d)}catch(e){}return true},
 reset(){localStorage.removeItem(KEY);localStorage.removeItem('unpamsmart_session');this.load()},
 uid(p){return p+Date.now().toString(36)+Math.random().toString(36).slice(2,5)},
 today(){return new Date().toISOString().slice(0,10)},
 rp(n){return 'Rp'+Number(n).toLocaleString('id-ID')},
 name(d,id){const u=d.users.find(x=>x.id===id);return u?u.name:'-'},
 trxNo(d){const day=this.today().replace(/-/g,'');let n=d.payments.filter(p=>p.id.includes(day)).length+1,id;do{id='TRX-'+day+'-'+String(n++).padStart(3,'0')}while(d.payments.some(p=>p.id===id));return id},
 log(d,teacherId,text){d.logs.unshift({id:this.uid('l'),teacherId,text,date:this.today()})}
};
Store.load();