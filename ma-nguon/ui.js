(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var KHOA_CH = 'svbtm_cauhinh', KHOA_NHAP = 'svbtm_nhap', KHOA_HT = 'svbtm_hientai', KHOA_SO = 'svbtm_soden';
  var cfg, doc, kemTheo = [], dsVB = [], maNhapHienTai = null;

  function sao(x) { return JSON.parse(JSON.stringify(x)); }
  function docLS(k, md) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : md; } catch (e) { return md; } }
  function ghiLS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { bao('Không lưu được trên trình duyệt: ' + e.message); return false; } }
  function bao(t) { var e = $('trangThai'); e.textContent = t; e.style.display = 'block'; clearTimeout(bao._t); bao._t = setTimeout(function () { e.style.display = 'none'; }, 3200); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function dong(t) { return String(t || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean); }
  function khongDau(s) { return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D'); }

  /* ---------- Cấu hình ---------- */
  function napCauHinh() {
    var md = sao(SVB.CAU_HINH_MAC_DINH);
    var l = docLS(KHOA_CH, null);
    cfg = l ? Object.assign(md, l) : md;
  }
  function laMat() { return !!($('doMat').value || (doc && doc.laMat)); }

  /* ---------- Thư viện mẫu ---------- */
  function veDsMau() {
    $('dsMau').innerHTML = SVB.MAU.map(function (m) {
      return '<button class="mau" data-ma="' + m.ma + '">' + esc(m.ten) + '<small>' + esc((m.tenLoai || 'Công văn') + ' · ' + m.kyHieu + '/' + cfg.kyHieuCQ) + '</small></button>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('.mau'), function (b) {
      b.onclick = function () {
        if (dangCoNoiDung() && !confirm('Mở mẫu mới sẽ thay nội dung đang soạn. Anh đã lưu nháp chưa? Bấm OK để mở mẫu mới.')) return;
        chonMau(b.getAttribute('data-ma'));
      };
    });
  }
  function dangCoNoiDung() {
    if (!doc) return false;
    var m = SVB.MAU.filter(function (x) { return x.ma === doc.ma; })[0];
    return m && $('noiDung').value.trim() !== m.noiDung.trim();
  }
  function chonMau(ma) {
    var m = sao(SVB.MAU.filter(function (x) { return x.ma === ma; })[0]);
    var nk = cfg.nguoiKy.filter(function (x) { return x.id === m.nguoiKy; })[0] || cfg.nguoiKy[0] || {};
    doc = Object.assign({}, m, { so: '', ngay: '', nguoiKy: sao(nk), dongLuu: m.dongLuu || cfg.dongLuu });
    kemTheo = sao(m.kemTheo || []);
    maNhapHienTai = null;
    hienDoc();
  }
  function hienDoc() {
    Array.prototype.forEach.call(document.querySelectorAll('.mau'), function (b) { b.classList.toggle('chon', b.getAttribute('data-ma') === doc.ma); });
    $('tieuDeSoan').textContent = 'Soạn: ' + doc.ten;
    $('kyHieu').value = doc.kyHieu || '';
    $('so').value = doc.so || '';
    $('ngay').value = doc.ngay || '';
    $('tenLoai').value = doc.tenLoai || '';
    $('trichYeu').value = doc.trichYeu || '';
    $('dongPhu').value = doc.dongPhu || '';
    $('kinhGui').value = (doc.kinhGui || []).join('\n');
    $('doKhan').value = doc.doKhan || '';
    $('doMat').value = doc.doMat || '';
    $('duThao').value = doc.duThao || '';
    $('phamVi').value = doc.phamVi || '';
    $('kyHieuSoan').value = doc.kyHieuSoan || '';
    $('noiDung').value = doc.noiDung || '';
    $('noiNhan').value = (doc.noiNhan || []).join('\n');
    $('dongLuu').value = doc.dongLuu || cfg.dongLuu;
    var nk = doc.nguoiKy || {};
    $('kyQuyenHan').value = nk.quyenHan || ''; $('kyChucVu').value = nk.chucVu || ''; $('kyHoTen').value = nk.hoTen || '';
    veChonNguoiKy(nk);
    if (doc.laBienBan) {
      $('bbTraiCD').value = (doc.kyTrai || {}).chucDanh || ''; $('bbTraiHT').value = (doc.kyTrai || {}).hoTen || '';
      $('bbPhaiCD').value = (doc.kyPhai || {}).chucDanh || ''; $('bbPhaiHT').value = (doc.kyPhai || {}).hoTen || '';
    }
    capNhatHienThi();
    veKemTheo();
    $('ketQuaKiemTra').innerHTML = '';
    capNhat();
  }
  function capNhatHienThi() {
    var cv = !!doc.laCongVan, bb = !!doc.laBienBan;
    $('oTenLoai').classList.toggle('an', cv);
    $('oDongPhu').classList.toggle('an', cv);
    $('nhanTrichYeu').textContent = cv ? 'Trích yếu (in dưới số ký hiệu, ví dụ: về việc ...)' : 'Trích yếu (dưới tên loại)';
    var coKG = cv || doc.kinhGuiNhan === 'Kính trình' || (doc.kinhGui && doc.kinhGui.length);
    $('oKinhGui').classList.toggle('an', !coKG);
    $('nhanKinhGui').textContent = doc.kinhGuiNhan || 'Kính gửi';
    $('nhomKy').classList.toggle('an', bb);
    $('nhomNoiNhan').classList.toggle('an', bb);
    $('nhomKyBienBan').classList.toggle('an', !bb);
    $('goiYKinhGui').innerHTML = cfg.kinhGui.map(function (x, i) { return '<button class="nho" data-kg="' + i + '">+ ' + esc(x) + '</button>'; }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-kg]'), function (b) {
      b.onclick = function () { themDong('kinhGui', cfg.kinhGui[+b.getAttribute('data-kg')]); };
    });
    $('goiYNoiNhan').innerHTML = cfg.noiNhan.map(function (x, i) { return '<button class="nho" data-nn="' + i + '">+ ' + esc(x) + '</button>'; }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-nn]'), function (b) {
      b.onclick = function () { themDong('noiNhan', cfg.noiNhan[+b.getAttribute('data-nn')]); };
    });
    $('dlNguoiSoan').innerHTML = (cfg.nguoiSoan || []).map(function (x) { return '<option value="' + esc(x) + '">'; }).join('');
    $('canhBaoMat').style.display = laMat() ? 'block' : 'none';
    $('btnLuu').disabled = laMat();
  }
  function themDong(id, t) {
    var ds = dong($(id).value).filter(function (x) { return x !== '...'; });
    if (ds.indexOf(t) < 0) ds.push(t);
    $(id).value = ds.join('\n');
    capNhat();
  }
  function veChonNguoiKy(nk) {
    var html = cfg.nguoiKy.map(function (n, i) {
      return '<option value="' + i + '">' + esc((n.quyenHan ? n.quyenHan + ' / ' : '') + n.chucVu + ' - ' + n.hoTen) + '</option>';
    }).join('') + '<option value="-1">Người ký khác (nhập tay)</option>';
    $('chonNguoiKy').innerHTML = html;
    var idx = -1;
    cfg.nguoiKy.forEach(function (n, i) { if (nk && n.hoTen === nk.hoTen && n.chucVu === nk.chucVu && (n.quyenHan || '') === (nk.quyenHan || '')) idx = i; });
    $('chonNguoiKy').value = String(idx);
  }

  /* ---------- Kèm theo ---------- */
  function veKemTheo() {
    $('dsKemTheo').innerHTML = kemTheo.map(function (k, i) {
      return '<div class="kemTheo" data-i="' + i + '"><div class="luoi">' +
        '<div><label>Nhãn (ví dụ: Phụ lục 01)</label><input type="text" data-k="nhan" value="' + esc(k.nhan) + '"></div>' +
        '<div class="rong2"><label>Tiêu đề (in hoa)</label><input type="text" data-k="tieuDe" value="' + esc(k.tieuDe) + '"></div>' +
        '<div class="full"><label>Dòng dưới tiêu đề (nếu có)</label><input type="text" data-k="dongPhu" value="' + esc(k.dongPhu || '') + '"></div>' +
        '</div><div class="dongChon"><label><input type="checkbox" data-k="coTieuDeCoQuan"' + (k.coTieuDeCoQuan ? ' checked' : '') + '> Có tên cơ quan, tiêu đề Đảng ở đầu trang</label>' +
        '<label><input type="checkbox" data-k="ngang"' + (k.ngang ? ' checked' : '') + '> Trang ngang</label></div>' +
        '<textarea data-k="noiDung" rows="6" style="font-family:Times New Roman,serif;font-size:15px">' + esc(k.noiDung) + '</textarea>' +
        '<div class="thanhCongCu"><button class="nho" data-xoa="' + i + '">Xoá phần kèm theo này</button></div></div>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('.kemTheo'), function (box) {
      var i = +box.getAttribute('data-i');
      Array.prototype.forEach.call(box.querySelectorAll('[data-k]'), function (el) {
        var f = function () { kemTheo[i][el.getAttribute('data-k')] = el.type === 'checkbox' ? el.checked : el.value; capNhat(); };
        el.oninput = f; el.onchange = f;
        if (el.tagName === 'TEXTAREA') el.addEventListener('paste', danBang);
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-xoa]'), function (b) {
      b.onclick = function () { if (confirm('Xoá phần kèm theo này?')) { kemTheo.splice(+b.getAttribute('data-xoa'), 1); veKemTheo(); capNhat(); } };
    });
  }

  /* ---------- Thu thập dữ liệu ---------- */
  function thuThap() {
    var d = Object.assign({}, doc);
    d.kyHieu = $('kyHieu').value.trim();
    d.so = $('so').value.trim();
    d.ngay = $('ngay').value;
    d.tenLoai = $('tenLoai').value.trim().toUpperCase();
    d.trichYeu = $('trichYeu').value.trim();
    d.dongPhu = $('dongPhu').value.trim();
    d.kinhGui = $('oKinhGui').classList.contains('an') ? [] : dong($('kinhGui').value);
    d.doKhan = $('doKhan').value; d.doMat = $('doMat').value;
    d.duThao = $('duThao').value.trim(); d.phamVi = $('phamVi').value.trim(); d.kyHieuSoan = $('kyHieuSoan').value.trim();
    d.noiDung = $('noiDung').value;
    d.noiNhan = dong($('noiNhan').value);
    d.dongLuu = $('dongLuu').value.trim();
    d.nguoiKy = { quyenHan: $('kyQuyenHan').value.trim(), chucVu: $('kyChucVu').value.trim(), hoTen: $('kyHoTen').value.trim() };
    d.kyTrai = { chucDanh: $('bbTraiCD').value.trim(), hoTen: $('bbTraiHT').value.trim() };
    d.kyPhai = { chucDanh: $('bbPhaiCD').value.trim(), hoTen: $('bbPhaiHT').value.trim() };
    d.kemTheo = sao(kemTheo);
    return d;
  }

  var hen;
  function capNhat() {
    clearTimeout(hen);
    hen = setTimeout(function () {
      var d = thuThap();
      $('canhBaoMat').style.display = laMat() ? 'block' : 'none';
      $('btnLuu').disabled = laMat();
      veXemTruoc(d);
      if (!laMat()) ghiLS(KHOA_HT, { doc: d, maNhap: maNhapHienTai });
      else { try { localStorage.removeItem(KHOA_HT); } catch (e) {} }
    }, 250);
  }

  /* ---------- Xem trước (gần đúng) ---------- */
  function veNoiDungHTML(text) {
    return SVB.tachKhoi(text).map(function (k) {
      if (k.loai === 'bang') {
        return '<table class="bang">' + k.hang.map(function (h, ri) {
          return '<tr>' + h.map(function (c) { return '<td style="' + (ri === 0 ? 'font-weight:bold;text-align:center' : (c.length <= 6 ? 'text-align:center' : '')) + '">' + esc(c) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</table>';
      }
      var p = SVB.phanDoan(k.text);
      var h = p.runs.map(function (r) { var t = esc(r.text); if (r.b) t = '<b>' + t + '</b>'; if (r.i) t = '<i>' + t + '</i>'; return t; }).join('');
      return '<p class="p' + (p.kieu === 'giua' ? ' g' : '') + '">' + h + '</p>';
    }).join('');
  }
  function tieuDeHTML(d, laPhuLuc) {
    var trai = '<div style="width:265px">' + esc(cfg.cqCapTren.toUpperCase()) + '<br><b>' + esc(cfg.cqBanHanh.toUpperCase()) + '</b><br>*';
    if (!laPhuLuc) {
      if (d.coSo !== false) trai += '<br>' + esc(SVB.chuoiSoKyHieu(d, cfg)).replace(/ {2,}/g, function (m) { return m.replace(/ /g, '&nbsp;'); });
      if (d.laCongVan && d.trichYeu) trai += '<br><i style="font-size:16px">' + esc(d.trichYeu) + '</i>';
      if (d.doKhan) trai += '<br><b>' + esc(d.doKhan) + '</b>';
      if (d.doMat) trai += '<br><span style="display:inline-block;border:3px double red;color:red;font-weight:bold;font-size:17px;padding:0 10px">' + esc(d.doMat) + '</span>';
      if (d.duThao) trai += '<br><i>Dự thảo lần ' + esc(d.duThao) + '</i>';
    }
    trai += '</div>';
    var phai = '<div style="flex:1"><b style="font-size:20px;text-decoration:underline">ĐẢNG CỘNG SẢN VIỆT NAM</b>' + (laPhuLuc ? '' : '<br><br><i>' + esc(SVB.ngayThangNam(d.ngay, cfg)) + '</i>') + '</div>';
    return '<div class="td">' + trai + phai + '</div>';
  }
  function veXemTruoc(d) {
    var h = '<div class="trang">';
    if (d.phamVi) h += '<div style="text-align:right;font-weight:bold;font-size:16px">' + esc(d.phamVi.toUpperCase()) + '</div>';
    h += tieuDeHTML(d, false);
    if (!d.laCongVan) {
      h += '<div style="text-align:center;margin-top:22px"><b style="font-size:20px">' + esc(d.tenLoai) + '</b>' + (d.trichYeu ? '<br><b>' + esc(d.trichYeu) + '</b>' : '') + (d.dongPhu ? '<br><i>' + esc(d.dongPhu) + '</i>' : '') + '<br>-----</div><br>';
    } else h += '<br>';
    var kg = d.kinhGui || [];
    if (kg.length === 1) h += '<p style="text-align:center"><i>' + esc(d.kinhGuiNhan || 'Kính gửi') + ':</i> ' + esc(SVB.boCuoi(kg[0])) + ',</p>';
    else if (kg.length > 1) h += '<div style="display:flex;margin:10px 0"><div style="width:170px;text-align:right;padding-right:8px"><i>' + esc(d.kinhGuiNhan || 'Kính gửi') + ':</i></div><div>' + kg.map(function (x, i) { return '- ' + esc(SVB.boCuoi(x)) + (i === kg.length - 1 ? '.' : ';'); }).join('<br>') + '</div></div>';
    h += veNoiDungHTML(d.noiDung);
    if (d.laBienBan) {
      h += '<div class="ky"><div style="flex:1;text-align:center"><b>' + esc((d.kyTrai.chucDanh || '').toUpperCase()) + '</b><br><br><br><br><b>' + esc(d.kyTrai.hoTen) + '</b></div><div style="flex:1;text-align:center"><b>' + esc((d.kyPhai.chucDanh || '').toUpperCase()) + '</b><br><br><br><br><b>' + esc(d.kyPhai.hoTen) + '</b></div></div>';
    } else {
      var nn = d.noiNhan.map(function (x) { return '- ' + esc(SVB.boCuoi(x.replace(/^-\s*/, ''))) + ';'; });
      if (d.dongLuu) nn.push('- ' + esc(SVB.boCuoi(d.dongLuu.replace(/^-\s*/, ''))) + '.');
      var nk = d.nguoiKy;
      h += '<div class="ky"><div style="width:300px"><u>Nơi nhận:</u><div class="nn">' + nn.join('<br>') + (d.kyHieuSoan ? '<br><span style="font-size:14px">' + esc(d.kyHieuSoan) + '</span>' : '') + '</div></div>' +
        '<div style="flex:1;text-align:center">' + (nk.quyenHan ? '<b>' + esc(nk.quyenHan.toUpperCase()) + '</b><br>' + esc(nk.chucVu.toUpperCase()) : (cfg.inDamChucVuKyTrucTiep !== false ? '<b>' + esc(nk.chucVu.toUpperCase()) + '</b>' : esc(nk.chucVu.toUpperCase()))) + '<br><br><br><br><br><b>' + esc(nk.hoTen) + '</b></div></div>';
    }
    h += '</div>';
    (d.kemTheo || []).forEach(function (k) {
      h += '<div class="trang">' + (k.coTieuDeCoQuan ? tieuDeHTML(d, true) + '<br>' : '') + '<div style="text-align:center">' + (k.nhan ? '<b>' + esc(k.nhan) + '</b><br>' : '') + '<b>' + esc(k.tieuDe) + '</b>' + (k.dongPhu ? '<br><i>' + esc(k.dongPhu) + '</i>' : '') +
        '<br><i>(Kèm theo ' + esc(SVB.tenLoaiThuong(d)) + (d.coSo === false ? '' : ' số ' + esc(SVB.soVanBan(d.so)).replace(/ /g, '&nbsp;') + '-' + esc(d.kyHieu) + '/' + esc(cfg.kyHieuCQ)) + ', ngày ' + esc(SVB.ngaySo(d.ngay)) + '<br>của ' + esc(cfg.tenCoQuan + ' ' + cfg.diaDanh) + ')</i><br>-----</div><br>' + veNoiDungHTML(k.noiDung) + '</div>';
    });
    $('xemTruoc').innerHTML = h;
    var w = $('bocNgoai').clientWidth || 380;
    var tl = Math.min(1, (w - 4) / 794);
    $('xemTruoc').style.transform = 'scale(' + tl + ')';
    $('bocNgoai').style.height = ($('xemTruoc').scrollHeight * tl) + 'px';
  }

  /* ---------- Kiểm tra, xuất ---------- */
  function hienKiemTra() {
    var d = thuThap();
    var loi = SVB.kiemTra(d, cfg);
    $('ketQuaKiemTra').innerHTML = loi.length ? loi.map(function (l) { return '<div class="loi' + (l.nang ? ' nang' : '') + '"><b>' + esc(l.muc) + '</b>' + esc(l.noiDung) + '</div>'; }).join('') : '<div class="ok">Không thấy lỗi thể thức theo các tiêu chí ứng dụng kiểm tra. Anh vẫn đọc lại nội dung trước khi trình ký.</div>';
    return loi;
  }
  function tenTep(d) {
    var ty = khongDau(d.trichYeu || d.ten).replace(/[^A-Za-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim().split(' ').slice(0, 10).join(' ');
    var n = d.ngay ? d.ngay.split('-').reverse().join('.') : (function () { var t = new Date(); return ('0' + t.getDate()).slice(-2) + '.' + ('0' + (t.getMonth() + 1)).slice(-2) + '.' + t.getFullYear(); })();
    return khongDau(d.tenLoai ? d.tenLoai.charAt(0) + d.tenLoai.slice(1).toLowerCase() : 'Cong van') + (d.so ? ' ' + d.so : '') + ' - ' + ty + ' (' + n + ').docx';
  }
  function taiVe(blob, ten) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = ten;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }
  function xuat() {
    var loi = hienKiemTra();
    var nang = loi.filter(function (l) { return l.nang; });
    if (nang.length && !confirm('Còn ' + nang.length + ' điểm cần xử lý (xem khung Kiểm tra). Vẫn xuất bản Word để sửa tiếp?')) return;
    var d = thuThap();
    var D = window.docx;
    D.Packer.toBlob(SVB.dungVanBan(d, cfg, D)).then(function (blob) {
      if (!$('haiMat').checked) return blob;
      return JSZip.loadAsync(blob).then(SVB.lePhanDoi).then(function (z) { return z.generateAsync({ type: 'blob', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' }); });
    }).then(function (blob) { taiVe(blob, tenTep(d)); bao('Đã xuất ' + tenTep(d)); })
      .catch(function (e) { alert('Không xuất được văn bản: ' + e.message); });
  }

  /* ---------- Soạn nội dung: chèn, dán bảng ---------- */
  var oDangSoan = null;
  function chenTaiConTro(text, el) {
    el = el || oDangSoan || $('noiDung');
    var s = el.selectionStart, e = el.selectionEnd, v = el.value;
    el.value = v.slice(0, s) + text + v.slice(e);
    el.selectionStart = el.selectionEnd = s + text.length;
    el.focus();
    el.dispatchEvent(new Event('input'));
  }
  function danBang(ev) {
    var t = (ev.clipboardData || window.clipboardData).getData('text');
    if (!t || t.indexOf('\t') < 0) return;
    ev.preventDefault();
    var ra = t.replace(/\r/g, '').split('\n').filter(function (x) { return x.length; }).map(function (x) {
      return x.indexOf('\t') >= 0 ? '| ' + x.split('\t').map(function (c) { return c.trim(); }).join(' | ') + ' |' : x;
    }).join('\n');
    chenTaiConTro(ra + '\n', ev.target);
  }

  /* ---------- Viện dẫn ---------- */
  function veDsVB() {
    var q = khongDau($('timVB').value).toLowerCase().trim();
    var ds = dsVB.filter(function (v) { return !q || khongDau(v.soKyHieu + ' ' + v.coQuan + ' ' + v.trichYeu).toLowerCase().indexOf(q) >= 0; }).slice(0, 200);
    $('bangVB').innerHTML = '<tr><th>Số ký hiệu</th><th>Ngày</th><th>Cơ quan</th><th>Trích yếu</th><th></th></tr>' + ds.map(function (v, i) {
      return '<tr><td>' + esc(v.soKyHieu) + '</td><td>' + esc(v.ngay ? SVB.ngaySo(v.ngay) : '') + '</td><td>' + esc(v.coQuan) + '</td><td>' + esc(v.trichYeu) + '</td><td><button class="nho" data-vb="' + dsVB.indexOf(v) + '">Chọn</button></td></tr>';
    }).join('') + (dsVB.length ? '' : '<tr><td colspan="5" class="goiY">Chưa nạp sổ văn bản. Anh nạp tệp Excel sổ văn bản đến xuất từ hệ thống, hoặc trang VB_DEN của Cơ sở dữ liệu văn bản (Tệp, Tải xuống, .xlsx).</td></tr>');
    Array.prototype.forEach.call(document.querySelectorAll('[data-vb]'), function (b) {
      b.onclick = function () { $('cauVD').value = SVB.cauVienDan(dsVB[+b.getAttribute('data-vb')]); };
    });
  }
  function napSoDen(file) {
    var r = new FileReader();
    r.onload = function () {
      try {
        var wb = XLSX.read(new Uint8Array(r.result), { type: 'array', cellDates: false });
        var tong = [], ghiChu = [];
        wb.SheetNames.forEach(function (sn) {
          var rows = XLSX.utils.sheet_to_json(wb.Sheets[sn], { header: 1, raw: true, defval: '' });
          var kq = SVB.docBangSo(rows);
          if (kq && kq.ds.length) { tong = tong.concat(kq.ds); ghiChu.push(sn + ': ' + kq.ds.length); }
        });
        if (!tong.length) { alert('Không tìm thấy cột "Số ký hiệu" cùng cột "Trích yếu" hoặc "Ngày" trong tệp. Anh kiểm tra lại tệp.'); return; }
        dsVB = tong;
        ghiLS(KHOA_SO, { ten: file.name, luc: new Date().toISOString(), ds: dsVB.slice(0, 6000) });
        $('ttSoDen').textContent = 'Đã nạp ' + dsVB.length + ' văn bản từ ' + file.name + ' (' + ghiChu.join('; ') + ').';
        veDsVB();
      } catch (e) { alert('Không đọc được tệp: ' + e.message); }
    };
    r.readAsArrayBuffer(file);
  }

  /* ---------- Nháp ---------- */
  function luuNhap() {
    if (laMat()) { bao('Văn bản mật: không lưu nháp.'); return; }
    var d = thuThap();
    var ds = docLS(KHOA_NHAP, {});
    var ten = prompt('Tên bản nháp:', (d.tenLoai || 'Công văn') + ' ' + (d.trichYeu || ''));
    if (ten === null) return;
    var id = maNhapHienTai || ('n' + Date.now());
    ds[id] = { ten: ten || id, luc: new Date().toISOString(), doc: d };
    if (ghiLS(KHOA_NHAP, ds)) { maNhapHienTai = id; bao('Đã lưu bản nháp.'); }
  }
  function moNhap(d, id) {
    doc = d; kemTheo = sao(d.kemTheo || []); maNhapHienTai = id || null;
    hienDoc();
  }
  function veDsNhap() {
    var ds = docLS(KHOA_NHAP, {});
    var keys = Object.keys(ds).sort(function (a, b) { return ds[b].luc < ds[a].luc ? -1 : 1; });
    $('bangNhap').innerHTML = '<tr><th>Tên</th><th>Mẫu</th><th>Lưu lúc</th><th></th></tr>' + keys.map(function (k) {
      var n = ds[k];
      return '<tr><td>' + esc(n.ten) + '</td><td>' + esc(n.doc.ten) + '</td><td>' + esc(new Date(n.luc).toLocaleString('vi-VN')) + '</td><td><button class="nho" data-mo="' + k + '">Mở</button> <button class="nho" data-xn="' + k + '">Xoá</button></td></tr>';
    }).join('') + (keys.length ? '' : '<tr><td colspan="4" class="goiY">Chưa có bản nháp nào.</td></tr>');
    Array.prototype.forEach.call(document.querySelectorAll('[data-mo]'), function (b) {
      b.onclick = function () { var k = b.getAttribute('data-mo'); moNhap(sao(docLS(KHOA_NHAP, {})[k].doc), k); $('dlgNhap').close(); };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-xn]'), function (b) {
      b.onclick = function () { if (!confirm('Xoá bản nháp này khỏi máy?')) return; var d = docLS(KHOA_NHAP, {}); delete d[b.getAttribute('data-xn')]; ghiLS(KHOA_NHAP, d); veDsNhap(); };
    });
  }

  /* ---------- Cấu hình: giao diện ---------- */
  var nkTam = [];
  function veCauHinh() {
    $('chCapTren').value = cfg.cqCapTren; $('chBanHanh').value = cfg.cqBanHanh; $('chKyHieu').value = cfg.kyHieuCQ;
    $('chTen').value = cfg.tenCoQuan; $('chDiaDanh').value = cfg.diaDanh; $('chCoChu').value = String(cfg.coChu); $('chGianDong').value = String(cfg.gianDong);
    $('chDamChucVu').checked = cfg.inDamChucVuKyTrucTiep !== false;
    $('chNoiNhan').value = cfg.noiNhan.join('\n'); $('chDongLuu').value = cfg.dongLuu;
    $('chKinhGui').value = cfg.kinhGui.join('\n'); $('chNguoiSoan').value = (cfg.nguoiSoan || []).join('\n');
    nkTam = sao(cfg.nguoiKy); veBangNguoiKy();
  }
  function veBangNguoiKy() {
    $('bangNguoiKy').innerHTML = '<tr><th>Quyền hạn</th><th>Chức vụ</th><th>Họ và tên</th><th></th></tr>' + nkTam.map(function (n, i) {
      return '<tr><td><input type="text" data-nk="' + i + '" data-f="quyenHan" value="' + esc(n.quyenHan) + '" placeholder="để trống nếu ký trực tiếp"></td><td><input type="text" data-nk="' + i + '" data-f="chucVu" value="' + esc(n.chucVu) + '"></td><td><input type="text" data-nk="' + i + '" data-f="hoTen" value="' + esc(n.hoTen) + '"></td><td><button class="nho" data-xnk="' + i + '">Xoá</button></td></tr>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-nk]'), function (el) {
      el.oninput = function () { nkTam[+el.getAttribute('data-nk')][el.getAttribute('data-f')] = el.value; };
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-xnk]'), function (b) {
      b.onclick = function () { nkTam.splice(+b.getAttribute('data-xnk'), 1); veBangNguoiKy(); };
    });
  }
  function docCauHinhTuForm() {
    return Object.assign({}, cfg, {
      cqCapTren: $('chCapTren').value.trim(), cqBanHanh: $('chBanHanh').value.trim(), kyHieuCQ: $('chKyHieu').value.trim(),
      tenCoQuan: $('chTen').value.trim(), diaDanh: $('chDiaDanh').value.trim(), coChu: +$('chCoChu').value, gianDong: +$('chGianDong').value,
      inDamChucVuKyTrucTiep: $('chDamChucVu').checked,
      nguoiKy: nkTam.filter(function (n) { return n.hoTen && n.chucVu; }).map(function (n, i) { return Object.assign({ id: n.id || ('nk' + i) }, n); }),
      noiNhan: dong($('chNoiNhan').value), dongLuu: $('chDongLuu').value.trim(), kinhGui: dong($('chKinhGui').value), nguoiSoan: dong($('chNguoiSoan').value)
    });
  }
  function apDungCauHinh(c) {
    cfg = c; ghiLS(KHOA_CH, cfg);
    veDsMau();
    if (doc) { var d = thuThap(); doc = d; kemTheo = sao(d.kemTheo || []); hienDoc(); }
  }

  /* ---------- Gắn sự kiện ---------- */
  function ganSuKien() {
    ['kyHieu', 'so', 'ngay', 'tenLoai', 'trichYeu', 'dongPhu', 'kinhGui', 'doKhan', 'doMat', 'duThao', 'phamVi', 'kyHieuSoan', 'noiDung', 'noiNhan', 'dongLuu', 'kyQuyenHan', 'kyChucVu', 'kyHoTen', 'bbTraiCD', 'bbTraiHT', 'bbPhaiCD', 'bbPhaiHT'].forEach(function (id) {
      $(id).addEventListener('input', capNhat); $(id).addEventListener('change', capNhat);
    });
    $('so').addEventListener('blur', function () { var v = $('so').value.trim(); if (/^\d$/.test(v)) { $('so').value = '0' + v; capNhat(); } });
    $('noiDung').addEventListener('paste', danBang);
    document.addEventListener('focusin', function (e) { if (e.target.tagName === 'TEXTAREA' && (e.target.id === 'noiDung' || e.target.getAttribute('data-k') === 'noiDung')) oDangSoan = e.target; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-chen]'), function (b) {
      b.onclick = function () {
        var el = oDangSoan || $('noiDung'); var v = el.value, s = el.selectionStart;
        var dau = (s > 0 && v.charAt(s - 1) !== '\n') ? '\n' : '';
        chenTaiConTro(dau + b.getAttribute('data-chen'), el);
      };
    });
    $('btnBang').onclick = function () {
      var c = parseInt(prompt('Số cột của bảng:', '4'), 10); if (!c || c < 1) return;
      var r = parseInt(prompt('Số dòng (không kể dòng tiêu đề):', '3'), 10); if (!r || r < 1) return;
      var dau = []; for (var i = 0; i < c; i++) dau.push(i === 0 ? 'TT' : 'Cột ' + (i + 1));
      var ra = ['| ' + dau.join(' | ') + ' |'];
      for (var j = 1; j <= r; j++) { var h = [String(j)]; for (i = 1; i < c; i++) h.push(''); ra.push('| ' + h.join(' | ') + ' |'); }
      var el = oDangSoan || $('noiDung'); var v = el.value, s = el.selectionStart;
      chenTaiConTro(((s > 0 && v.charAt(s - 1) !== '\n') ? '\n' : '') + ra.join('\n') + '\n', el);
    };
    $('btnThemKemTheo').onclick = function () {
      kemTheo.push({ nhan: 'Phụ lục ' + ('0' + (kemTheo.length + 1)).slice(-2), tieuDe: '...', coTieuDeCoQuan: false, ngang: false, noiDung: '' });
      veKemTheo(); capNhat();
    };
    $('chonNguoiKy').onchange = function () {
      var i = +$('chonNguoiKy').value; if (i < 0) return;
      var n = cfg.nguoiKy[i]; $('kyQuyenHan').value = n.quyenHan || ''; $('kyChucVu').value = n.chucVu; $('kyHoTen').value = n.hoTen; capNhat();
    };
    $('doMat').addEventListener('change', function () { capNhatHienThi(); });
    $('btnKiemTra').onclick = hienKiemTra;
    $('btnXuat').onclick = xuat;
    $('btnLamMoi').onclick = function () { if (confirm('Bỏ nội dung đang soạn, mở lại mẫu trống?')) chonMau(doc.ma); };
    $('btnLuu').onclick = luuNhap;
    $('btnNhap').onclick = function () { veDsNhap(); $('dlgNhap').showModal(); };
    $('btnXuatNhap').onclick = function () {
      if (laMat()) { bao('Văn bản mật: không xuất tệp nháp.'); return; }
      var d = thuThap();
      taiVe(new Blob([JSON.stringify({ loai: 'svbtm-nhap', phienBan: 1, doc: d }, null, 1)], { type: 'application/json' }), tenTep(d).replace(/\.docx$/, '.nhap.json'));
    };
    $('tepNhap').onchange = function (e) {
      var f = e.target.files[0]; if (!f) return;
      f.text().then(function (t) { var o = JSON.parse(t); if (o.loai !== 'svbtm-nhap') throw new Error('Không phải tệp nháp của ứng dụng này.'); moNhap(o.doc, null); $('dlgNhap').close(); bao('Đã nạp tệp nháp.'); })
        .catch(function (er) { alert(er.message); });
      e.target.value = '';
    };
    $('btnCauHinh').onclick = function () { veCauHinh(); $('dlgCauHinh').showModal(); };
    $('btnThemNguoiKy').onclick = function () { nkTam.push({ quyenHan: 'K/T TRƯỞNG BAN', chucVu: 'PHÓ TRƯỞNG BAN', hoTen: '' }); veBangNguoiKy(); };
    $('btnLuuCH').onclick = function () { apDungCauHinh(docCauHinhTuForm()); $('dlgCauHinh').close(); bao('Đã lưu cấu hình.'); };
    $('btnMacDinhCH').onclick = function () { if (confirm('Khôi phục cấu hình mặc định?')) { cfg = sao(SVB.CAU_HINH_MAC_DINH); veCauHinh(); } };
    $('btnXuatCH').onclick = function () {
      taiVe(new Blob([JSON.stringify({ loai: 'svbtm-cauhinh', cauHinh: docCauHinhTuForm() }, null, 1)], { type: 'application/json' }), 'Cau hinh soan van ban theo mau.json');
    };
    $('tepCH').onchange = function (e) {
      var f = e.target.files[0]; if (!f) return;
      f.text().then(function (t) { var o = JSON.parse(t); if (o.loai !== 'svbtm-cauhinh') throw new Error('Không phải tệp cấu hình của ứng dụng này.'); cfg = Object.assign(sao(SVB.CAU_HINH_MAC_DINH), o.cauHinh); veCauHinh(); bao('Đã nạp, bấm "Lưu cấu hình" để áp dụng.'); })
        .catch(function (er) { alert(er.message); });
      e.target.value = '';
    };
    $('btnHuongDan').onclick = function () { $('dlgHuongDan').showModal(); };
    $('btnVienDan').onclick = function () {
      var luu = docLS(KHOA_SO, null);
      if (!dsVB.length && luu) { dsVB = luu.ds || []; $('ttSoDen').textContent = 'Đang dùng ' + dsVB.length + ' văn bản từ ' + luu.ten + ' (nạp lúc ' + new Date(luu.luc).toLocaleString('vi-VN') + ').'; }
      veDsVB(); $('cauVD').value = ''; $('dlgVienDan').showModal();
    };
    $('tepSoDen').onchange = function (e) { if (e.target.files[0]) napSoDen(e.target.files[0]); e.target.value = ''; };
    $('timVB').oninput = veDsVB;
    $('btnTaoVD').onclick = function () {
      $('cauVD').value = SVB.cauVienDan({ theLoai: $('vdLoai').value, soKyHieu: $('vdSo').value, ngay: $('vdNgay').value, coQuan: $('vdCQ').value, trichYeu: $('vdTY').value });
    };
    $('btnChenVD').onclick = function () { var t = $('cauVD').value.trim(); if (!t) return; $('dlgVienDan').close(); chenTaiConTro(t); };
    Array.prototype.forEach.call(document.querySelectorAll('[data-dong]'), function (b) { b.onclick = function () { b.closest('dialog').close(); }; });
    window.addEventListener('resize', capNhat);
  }

  /* ---------- Khởi động ---------- */
  function khoiDong() {
    if (!window.docx || !window.SVB) { document.body.innerHTML = '<p style="padding:20px">Không nạp được thư viện tạo văn bản Word.</p>'; return; }
    napCauHinh();
    veDsMau();
    ganSuKien();
    var ht = docLS(KHOA_HT, null);
    if (ht && ht.doc && ht.doc.ma) { moNhap(ht.doc, ht.maNhap); bao('Đã mở lại văn bản đang soạn dở.'); }
    else chonMau('cv');
  }
  khoiDong();
})();
