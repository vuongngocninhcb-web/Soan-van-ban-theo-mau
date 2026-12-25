const {JSDOM}=require('jsdom'); const fs=require('fs');
const html=fs.readFileSync('dist/Soan-van-ban-theo-mau.html','utf8');
const dom=new JSDOM(html,{runScripts:'dangerously',pretendToBeVisual:true,url:'https://example.local/',beforeParse(win){win.setImmediate=setImmediate;win.Buffer=Buffer;}});
const w=dom.window; const errs=[];
w.addEventListener('error',e=>errs.push(e.message));
w.HTMLDialogElement.prototype.showModal=function(){this.open=true}; w.HTMLDialogElement.prototype.close=function(){this.open=false};
let blobs=[]; w.URL.createObjectURL=b=>{blobs.push(b);return 'blob:x'}; w.URL.revokeObjectURL=()=>{};
w.HTMLAnchorElement.prototype.click=function(){blobs[blobs.length-1].ten=this.download};
w.Buffer=Buffer; w.confirm=()=>true; w.alert=m=>errs.push('ALERT '+m); w.prompt=(m,d)=>d;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 await sleep(500);
 const $=id=>w.document.getElementById(id);
 console.log('errors at load',errs);
 const P=w.docx.Packer; P.toBlob=d=>P.toBuffer(d).then(buf=>{const b=new w.Blob([buf]); b._buf=buf; return b;});
 const maus=[...w.document.querySelectorAll('.mau')].map(b=>b.getAttribute('data-ma'));
 console.log('mau',maus.join(','));
 for(const m of maus){
   w.document.querySelector('.mau[data-ma="'+m+'"]').click(); await sleep(50);
   $('trichYeu').value=$('trichYeu').value.replace('...','thử nghiệm ứng dụng'); 
   $('btnXuat').click(); await sleep(400);
 }
 console.log('blobs',blobs.length, errs);
 fs.mkdirSync('out/ui',{recursive:true});
 for(const b of blobs){ const buf=b._buf; fs.writeFileSync('out/ui/'+b.ten,buf); console.log(b.ten,buf.length); }
 // kiểm tra viện dẫn
 const SVB=w.SVB;
 console.log(SVB.cauVienDan({soKyHieu:'71-CV/ĐU',ngay:'2026-12-18',coQuan:'Đảng uỷ Xã Vinh Quý - Tỉnh ủy Cao Bằng',trichYeu:'Về việc đôn đốc tham gia Cuộc thi trực tuyến',theLoai:'Công văn'}));
 console.log(SVB.cauVienDan({soKyHieu:'254-BC',ngay:'2026-12-19',coQuan:'Đảng uỷ Xã Vinh Quý',trichYeu:'Báo cáo Kết quả thực hiện Nghị quyết số 25-NQ/TW',theLoai:'Báo cáo'}));
 console.log(SVB.cauVienDan({soKyHieu:'1913-CV/VPTU',ngay:'2026-12-18',coQuan:'Văn phòng Tỉnh uỷ',trichYeu:'V/v rà soát hiện trạng và nhu cầu trang bị máy tính'}));
 const JSZip=require('jszip'); const z=await JSZip.loadAsync(blobs[0]._buf); await w.SVB.lePhanDoi(z); console.log('mirror',(await z.file('word/settings.xml').async('string')).includes('mirrorMargins'));
 // nháp + mật
 $('doMat').value='MẬT'; $('doMat').dispatchEvent(new w.Event('change')); await sleep(300);
 console.log('btnLuu disabled khi mật', $('btnLuu').disabled, 'hientai', w.localStorage.getItem('svbtm_hientai'));
 console.log('errors',errs);
 process.exit(0);
})();
