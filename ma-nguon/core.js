/* Lõi dựng văn bản Word theo Hướng dẫn số 05-HD/VPTW, ngày 27/5/2026 của Văn phòng Trung ương Đảng.
   Dùng được trong trình duyệt (biến toàn cục SVB) và trong Node (module.exports) để kiểm thử. */
(function (root) {
  'use strict';

  var MM = 56.6929; // twip trên 1 mm
  function mm(x) { return Math.round(x * MM); }

  /* ---------------- Cấu hình mặc định ---------------- */
  var CAU_HINH_MAC_DINH = {
    phienBan: 1,
    cqCapTren: 'TỈNH UỶ CAO BẰNG',
    cqBanHanh: 'BAN TUYÊN GIÁO',
    kyHieuCQ: 'BTGTU',
    tenCoQuan: 'Ban Tuyên giáo Tỉnh uỷ',
    diaDanh: 'Cao Bằng',
    coChu: 14,
    gianDong: 18,
    inDamChucVuKyTrucTiep: true,
    nguoiKy: [
      { id: 'tb', quyenHan: '', chucVu: 'TRƯỞNG BAN', hoTen: 'Nông Thanh Tùng' },
      { id: 'pttt', quyenHan: 'K/T TRƯỞNG BAN', chucVu: 'PHÓ TRƯỞNG BAN THƯỜNG TRỰC', hoTen: 'Hoàng Hồng Diệu' },
      { id: 'ptb', quyenHan: 'K/T TRƯỞNG BAN', chucVu: 'PHÓ TRƯỞNG BAN', hoTen: 'Nông Hải Lưu' }
    ],
    noiNhan: [
      'Như trên',
      'Ban Tuyên giáo Trung ương (b/c)',
      'Thường trực Tỉnh uỷ (b/c)',
      'Văn phòng Tỉnh uỷ',
      'Thường trực HĐND, UBND, UBMTTQ Việt Nam tỉnh',
      'Ban Tuyên giáo các tỉnh, thành uỷ',
      'Các sở, ban, ngành, đoàn thể trong tỉnh',
      'Các đảng uỷ trực thuộc Tỉnh uỷ',
      'Ban Xây dựng Đảng đảng uỷ xã, phường',
      'Ban Tuyên giáo và Dân vận, Tuyên huấn các đảng uỷ trực thuộc Tỉnh uỷ',
      'Lãnh đạo Ban',
      'Các phòng thuộc Ban',
      'Văn phòng Ban'
    ],
    dongLuu: 'Lưu Ban Tuyên giáo Tỉnh uỷ',
    kinhGui: ['Thường trực Tỉnh uỷ Cao Bằng', 'Văn phòng Tỉnh uỷ', 'Công an tỉnh', 'Các đảng uỷ trực thuộc Tỉnh uỷ'],
    nguoiSoan: []
  };

  /* ---------------- Thư viện mẫu ---------------- */
  var NAM = String(new Date().getFullYear());
  var MAU = [
    {
      ma: 'cv', ten: 'Công văn thường', kyHieu: 'CV', tenLoai: '', laCongVan: true, coSo: true,
      trichYeu: 'về việc ...', kinhGuiNhan: 'Kính gửi', kinhGui: ['...'],
      noiDung: 'Thực hiện Công văn số ..., ngày ... của ... về ..., Ban Tuyên giáo Tỉnh uỷ ...:\n...\nBan Tuyên giáo Tỉnh uỷ gửi ....',
      noiNhan: ['Như trên', 'Lãnh đạo Ban', 'Văn phòng Ban'], nguoiKy: 'pttt'
    },
    {
      ma: 'cvcu', ten: 'Công văn cử cán bộ tham gia BCĐ, BTC', kyHieu: 'CV', tenLoai: '', laCongVan: true, coSo: true,
      trichYeu: 'về việc cử cán bộ tham gia ...', kinhGuiNhan: 'Kính gửi', kinhGui: ['...'],
      noiDung: 'Căn cứ Công văn số ..., ngày ... của ... về việc ...; Ban Tuyên giáo Tỉnh uỷ thống nhất giới thiệu ... đồng chí tham gia ..., nhân sự cụ thể như sau:\n| TT | Họ và tên | Chức vụ | Số điện thoại |\n| 1 | ... | ... | ... |\nKính gửi ... tổng hợp.',
      noiNhan: ['Như trên', 'Lãnh đạo Ban', 'Các phòng thuộc Ban'], nguoiKy: 'tb'
    },
    {
      ma: 'bc', ten: 'Báo cáo kèm phụ lục', kyHieu: 'BC', tenLoai: 'BÁO CÁO', coSo: true,
      trichYeu: 'kết quả thực hiện ...', dongPhu: '(Tính từ tháng ... đến tháng ... năm ' + NAM + ')',
      noiDung: 'Thực hiện Công văn số ..., ngày ... của ... về ...; Ban Tuyên giáo Tỉnh uỷ báo cáo kết quả thực hiện ... như sau:\nI- ...\n...\nII- ...\n1. ...\n...\n2. ...\n...\nIII- ...\n...\n(Có Phụ lục kèm theo).',
      noiNhan: ['...', 'Lãnh đạo Ban', 'Các phòng thuộc Ban'], nguoiKy: 'pttt',
      kemTheo: [{ nhan: 'Phụ lục 01', tieuDe: 'BẢNG TỔNG HỢP ...', coTieuDeCoQuan: false, ngang: false,
        noiDung: '| TT | Nội dung | Đơn vị | Kết quả |\n| I | Công tác ... |  |  |\n| II | Công tác ... |  |  |' }]
    },
    {
      ma: 'bcmat', ten: 'Báo cáo mật', kyHieu: 'BC', tenLoai: 'BÁO CÁO', coSo: true, doMat: 'MẬT', laMat: true,
      trichYeu: '...',
      noiDung: 'Thực hiện ..., Ban Tuyên giáo Tỉnh uỷ báo cáo ... như sau:\nI- TÌNH HÌNH VÀ KẾT QUẢ THỰC HIỆN\n1. ...\n...\n2. ...\n...\nII- HẠN CHẾ, KHÓ KHĂN VÀ NGUYÊN NHÂN\n1. Hạn chế, khó khăn\n...\n2. Nguyên nhân\n...\nIII- NHIỆM VỤ, GIẢI PHÁP THỜI GIAN TỚI\n...\nIV- ĐỀ XUẤT, KIẾN NGHỊ\n...\nBan Tuyên giáo Tỉnh uỷ báo cáo ....',
      noiNhan: ['... (b/c)', '...'], dongLuu: 'Lưu Văn phòng Ban', nguoiKy: 'tb', kyHieuSoan: '...-...b'
    },
    {
      ma: 'hd', ten: 'Hướng dẫn kèm đề cương', kyHieu: 'HD', tenLoai: 'HƯỚNG DẪN', coSo: true,
      trichYeu: 'tuyên truyền ...',
      noiDung: 'Thực hiện Hướng dẫn số ..., ngày ... của Ban Tuyên giáo Trung ương về ..., Ban Tuyên giáo Tỉnh uỷ hướng dẫn ..., cụ thể như sau:\nI- MỤC ĐÍCH, YÊU CẦU\n1. ...\n2. ...\nII- NỘI DUNG TUYÊN TRUYỀN\n1. ...\n...\nIII- HÌNH THỨC TUYÊN TRUYỀN\n...\nIV- TỔ CHỨC THỰC HIỆN\n...\n(Có Đề cương tuyên truyền kèm theo).',
      noiNhan: ['Ban Tuyên giáo Trung ương (b/c)', 'Thường trực Tỉnh uỷ (b/c)', 'Như mục IV', 'Ban Xây dựng Đảng đảng uỷ xã, phường', 'Ban Tuyên giáo và Dân vận, Tuyên huấn các đảng uỷ trực thuộc Tỉnh uỷ', 'Lãnh đạo Ban', 'Các phòng thuộc Ban'],
      nguoiKy: 'pttt',
      kemTheo: [{ nhan: '', tieuDe: 'ĐỀ CƯƠNG TUYÊN TRUYỀN ...', coTieuDeCoQuan: false, ngang: false,
        noiDung: 'I- ...\n1. ...\n...\nII- ...\n...' }]
    },
    {
      ma: 'kh', ten: 'Kế hoạch kèm chương trình', kyHieu: 'KH', tenLoai: 'KẾ HOẠCH', coSo: true,
      trichYeu: 'tổ chức ...',
      noiDung: 'Thực hiện ..., Ban Tuyên giáo Tỉnh uỷ xây dựng Kế hoạch tổ chức ... như sau:\nI- MỤC ĐÍCH, YÊU CẦU\n- ...\n- ...\nII- NỘI DUNG\n...\nIII- THỜI GIAN, ĐỊA ĐIỂM, THÀNH PHẦN, CHƯƠNG TRÌNH\n1. Thời gian: ...\n2. Địa điểm: ...\n3. Thành phần: ...\n4. Chương trình: có Chương trình kèm theo.\nIV- KINH PHÍ TỔ CHỨC\n1. Kinh phí phục vụ Hội nghị được bố trí từ nguồn kinh phí thường xuyên của Ban Tuyên giáo Tỉnh uỷ.\n2. Kinh phí đi lại, ăn nghỉ của đại biểu tham dự Hội nghị thực hiện theo chế độ hiện hành.\nV- TỔ CHỨC THỰC HIỆN\n1. Ban Tuyên giáo Tỉnh uỷ\n...\n2. Đề nghị ...\n...',
      noiNhan: ['... (b/c)', 'Lãnh đạo Ban', 'Các phòng thuộc Ban'], nguoiKy: 'tb',
      kemTheo: [{ nhan: '', tieuDe: 'CHƯƠNG TRÌNH ...', coTieuDeCoQuan: true, ngang: false,
        noiDung: '~ Thời gian: ...\n~ Địa điểm: ...\nI- Chủ trì: Đồng chí ...\nII- Nội dung\n| Stt | Nội dung | Thực hiện |\n| 1 |  |  |\n| 2 |  |  |\n| 3 |  |  |' }]
    },
    {
      ma: 'qd', ten: 'Quyết định', kyHieu: 'QĐ', tenLoai: 'QUYẾT ĐỊNH', coSo: true,
      trichYeu: 'về việc ...',
      noiDung: 'Căn cứ ...;\nCăn cứ ...;\nXét đề nghị của ....\n## TRƯỞNG BAN TUYÊN GIÁO TỈNH UỶ\n## QUYẾT ĐỊNH\nĐiều 1. ...\nĐiều 2. ...\nĐiều 3. ... chịu trách nhiệm thi hành Quyết định này.',
      noiNhan: ['Như Điều 3', 'Lãnh đạo Ban', '...'], nguoiKy: 'tb'
    },
    {
      ma: 'bb', ten: 'Biên bản họp', kyHieu: 'BB', tenLoai: 'BIÊN BẢN', coSo: false, laBienBan: true,
      trichYeu: 'họp ...',
      noiDung: 'Vào hồi ... giờ ... phút, ngày ..., tại phòng họp Ban Tuyên giáo Tỉnh uỷ, ... họp về ... với những nội dung như sau:\nI- THÀNH PHẦN\n1. Thành phần dự họp: ...\n2. Chủ trì cuộc họp: ...\n3. Thư ký cuộc họp: ...\nII- NỘI DUNG VÀ TIẾN TRÌNH\n1. ...\n...\n2. ...\n...\nCuộc họp kết thúc hồi ... giờ ... phút cùng ngày. Biên bản đã được thông qua tại cuộc họp và được các thành viên dự họp nhất trí.',
      kyTrai: { chucDanh: 'THƯ KÝ CUỘC HỌP', hoTen: '...' }, kyPhai: { chucDanh: 'CHỦ TRÌ CUỘC HỌP', hoTen: '...' }
    },
    {
      ma: 'tb', ten: 'Thông báo', kyHieu: 'TB', tenLoai: 'THÔNG BÁO', coSo: true,
      trichYeu: '...',
      noiDung: 'Căn cứ ...;\nBan Tuyên giáo Tỉnh uỷ thông báo ....',
      noiNhan: ['Ban Tuyên giáo Trung ương', 'Thường trực Tỉnh uỷ', 'Thường trực HĐND, UBND, UBMTTQ Việt Nam tỉnh', 'Ban Tuyên giáo các tỉnh, thành uỷ', 'Các sở, ban, ngành, đoàn thể trong tỉnh', 'Các đảng uỷ trực thuộc Tỉnh uỷ', 'Ban Xây dựng Đảng đảng uỷ trực thuộc Tỉnh uỷ', 'Lãnh đạo Ban và các phòng thuộc Ban'],
      nguoiKy: 'tb'
    },
    {
      ma: 'ttr', ten: 'Tờ trình', kyHieu: 'TTr', tenLoai: 'TỜ TRÌNH', coSo: true,
      trichYeu: 'ban hành ...', kinhGuiNhan: 'Kính trình', kinhGui: ['Thường trực Tỉnh uỷ Cao Bằng'],
      noiDung: 'Thực hiện Công văn số ..., ngày ... của ...; Công văn số ..., ngày ... của ...; trên cơ sở tổng hợp thông tin từ các văn bản của các cơ quan, đơn vị, địa phương trên địa bàn tỉnh.\nBan Tuyên giáo Tỉnh uỷ đã xây dựng, hoàn thiện dự thảo ... (có dự thảo ... kèm theo).\nBan Tuyên giáo Tỉnh uỷ kính trình Thường trực Tỉnh uỷ xem xét, phê duyệt ban hành.',
      noiNhan: ['Như trên', 'Lãnh đạo Ban', 'Các phòng thuộc Ban'], nguoiKy: 'tb'
    },
    {
      ma: 'ctr', ten: 'Chương trình', kyHieu: 'CTr', tenLoai: 'CHƯƠNG TRÌNH', coSo: true,
      trichYeu: 'công tác ...',
      noiDung: 'Căn cứ ..., Ban Tuyên giáo Tỉnh uỷ xây dựng Chương trình ... như sau:\nI- ...\n1. ...\n...\nII- ...\n1. ...\n...\nIII- ...\n1. ...\n...',
      noiNhan: ['...', 'Thường trực Tỉnh uỷ', 'Lãnh đạo Ban', 'Các phòng thuộc Ban'], nguoiKy: 'tb'
    }
  ];

  var TEN_LOAI_THEO_KY_HIEU = {
    CV: 'Công văn', BC: 'Báo cáo', HD: 'Hướng dẫn', KH: 'Kế hoạch', QĐ: 'Quyết định', QD: 'Quyết định',
    TB: 'Thông báo', TTr: 'Tờ trình', TTR: 'Tờ trình', CTr: 'Chương trình', CTR: 'Chương trình', NQ: 'Nghị quyết',
    CT: 'Chỉ thị', KL: 'Kết luận', QC: 'Quy chế', QĐi: 'Quy định', QDi: 'Quy định', GM: 'Giấy mời',
    BB: 'Biên bản', ĐA: 'Đề án', DA: 'Đề án', TC: 'Tờ trình', CTHĐ: 'Chương trình hành động'
  };

  /* ---------------- Tiện ích ---------------- */
  function pad2(n) { n = parseInt(n, 10); return (n < 10 ? '0' : '') + n; }
  function soVanBan(so) {
    so = String(so || '').trim();
    if (!so) return '     ';
    if (/^\d+$/.test(so) && parseInt(so, 10) < 10) return pad2(so);
    return so;
  }
  function chuoiSoKyHieu(doc, cfg) {
    return 'Số ' + soVanBan(doc.so) + '-' + doc.kyHieu + '/' + cfg.kyHieuCQ;
  }
  // HD 05: ngày nhỏ hơn 10, tháng nhỏ hơn 3 ghi thêm số 0
  function ngayThangNam(iso, cfg) {
    if (!iso) return cfg.diaDanh + ', ngày     tháng     năm ' + NAM;
    var p = String(iso).split('-');
    var y = p[0], m = parseInt(p[1], 10), d = parseInt(p[2], 10);
    return cfg.diaDanh + ', ngày ' + pad2(d) + ' tháng ' + (m < 3 ? pad2(m) : m) + ' năm ' + y;
  }
  function ngaySo(iso) {
    if (!iso) return '   /   /' + NAM;
    var p = String(iso).split('-');
    return pad2(p[2]) + '/' + pad2(p[1]) + '/' + p[0];
  }
  // bỏ dấu phẩy, chấm phẩy, dấu chấm đơn ở cuối; giữ "..."
  function boCuoi(x) { return String(x || '').trim().replace(/\s*[,;]+$/, '').replace(/([^.])\.$/, '$1'); }
  function tenLoaiThuong(doc) {
    if (doc.laCongVan) return 'Công văn';
    var t = doc.tenLoai || '';
    return t.charAt(0) + t.slice(1).toLowerCase();
  }

  /* Câu viện dẫn đủ thành phần theo HD 05: tên loại, số ký hiệu, ngày tháng năm, cơ quan ban hành, trích yếu */
  function cauVienDan(vb) {
    var kh = String(vb.soKyHieu || '').trim();
    var tenLoai = String(vb.theLoai || '').trim();
    if (!tenLoai) {
      var m = kh.match(/-([A-Za-zĐđ]+)\//) || kh.match(/-([A-Za-zĐđ]+)$/);
      if (m && TEN_LOAI_THEO_KY_HIEU[m[1]]) tenLoai = TEN_LOAI_THEO_KY_HIEU[m[1]];
      else if (/^\d+\/[A-ZĐ]/.test(kh)) tenLoai = 'Công văn';
      else tenLoai = 'Văn bản';
    }
    var ty = String(vb.trichYeu || '').trim().replace(/\s+/g, ' ').replace(/[.;,]+$/, '');
    ty = ty.replace(/^V\/v\.?\s*/i, 'về việc ');
    var reLoai = new RegExp('^' + tenLoai.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s+', 'i');
    ty = ty.replace(reLoai, '');
    if (ty) ty = ty.charAt(0).toLowerCase() + ty.slice(1);
    var cq = String(vb.coQuan || '').trim().split(/\s+-\s+/)[0];
    var s = tenLoai + ' số ' + kh;
    if (vb.ngay) s += ', ngày ' + ngaySo(vb.ngay);
    if (cq) s += ' của ' + cq;
    if (ty) s += (/^(về|v\/v)(\s|$)/i.test(ty) ? ' ' : ' về ') + ty;
    return s;
  }

  /* Chuẩn hoá ngày từ Excel (số sê-ri, dd/mm/yyyy, yyyy-mm-dd) về yyyy-mm-dd */
  function chuanNgay(v) {
    if (v === null || v === undefined || v === '') return '';
    if (typeof v === 'number') {
      var dt = new Date(Math.round((v - 25569) * 86400000));
      return dt.getUTCFullYear() + '-' + pad2(dt.getUTCMonth() + 1) + '-' + pad2(dt.getUTCDate());
    }
    if (v instanceof Date) return v.getFullYear() + '-' + pad2(v.getMonth() + 1) + '-' + pad2(v.getDate());
    var s = String(v).trim(), m;
    if ((m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) return m[1] + '-' + pad2(m[2]) + '-' + pad2(m[3]);
    if ((m = s.match(/^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})/))) return m[3] + '-' + pad2(m[2]) + '-' + pad2(m[1]);
    return '';
  }

  /* Nhận cột trong bảng sổ văn bản (Excel từ hệ thống hoặc trang VB_DEN của CSDL văn bản) */
  var MAU_COT = {
    soKyHieu: [/^sokyhieu$/, /so.*ky.*hieu/, /^ky hieu$/, /so hieu/],
    ngay: [/^ngayvanban$/, /ngay.*(van ban|ban hanh|vb|ky)/, /^ngay$/],
    coQuan: [/^nguoigui$/, /co quan.*(ban hanh|gui)/, /noi gui/, /don vi gui/, /noi ban hanh/, /tac gia/],
    trichYeu: [/trich yeu/, /^trichyeu$/, /noi dung/],
    theLoai: [/^theloai$/, /the loai/, /loai van ban/, /^loai$/]
  };
  function boDau(s) {
    return String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase().replace(/[_,]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function nhanCot(hang) {
    var kq = {};
    Object.keys(MAU_COT).forEach(function (k) {
      for (var r = 0; r < MAU_COT[k].length && kq[k] === undefined; r++) {
        for (var i = 0; i < hang.length; i++) {
          if (Object.values(kq).indexOf(i) >= 0) continue;
          if (MAU_COT[k][r].test(boDau(hang[i]))) { kq[k] = i; break; }
        }
      }
    });
    return kq;
  }
  function docBangSo(rows) {
    // tìm dòng tiêu đề trong 15 dòng đầu
    for (var h = 0; h < Math.min(15, rows.length); h++) {
      var cot = nhanCot(rows[h] || []);
      if (cot.soKyHieu !== undefined && (cot.trichYeu !== undefined || cot.ngay !== undefined)) {
        var ds = [];
        for (var i = h + 1; i < rows.length; i++) {
          var r = rows[i] || [];
          var kh = r[cot.soKyHieu];
          if (!kh || !String(kh).trim()) continue;
          ds.push({
            soKyHieu: String(kh).trim(),
            ngay: cot.ngay !== undefined ? chuanNgay(r[cot.ngay]) : '',
            coQuan: cot.coQuan !== undefined ? String(r[cot.coQuan] || '').trim() : '',
            trichYeu: cot.trichYeu !== undefined ? String(r[cot.trichYeu] || '').trim() : '',
            theLoai: cot.theLoai !== undefined ? String(r[cot.theLoai] || '').trim() : ''
          });
        }
        return { dongTieuDe: h, cot: cot, ds: ds };
      }
    }
    return null;
  }

  /* ---------------- Phân tích nội dung soạn ---------------- */
  // Quy ước: "## " dòng giữa in đậm; "~ " đoạn thường; dòng bắt đầu "|" là hàng bảng
  function tachKhoi(text) {
    var dong = String(text || '').replace(/\r/g, '').split('\n');
    var khoi = [], bang = null;
    dong.forEach(function (d) {
      var t = d.trim();
      if (/^\|/.test(t)) {
        var o = t.replace(/^\|/, '').replace(/\|$/, '').split('|').map(function (x) { return x.trim(); });
        if (o.every(function (x) { return /^:?-{3,}:?$/.test(x) || x === ''; }) && bang) return; // dòng kẻ kiểu Markdown
        if (!bang) { bang = { loai: 'bang', hang: [] }; khoi.push(bang); }
        bang.hang.push(o);
        return;
      }
      bang = null;
      if (!t) return;
      khoi.push({ loai: 'doan', text: t });
    });
    return khoi;
  }

  // Trả về danh sách [{text, b, i}] cho một đoạn theo quy tắc đề mục
  function phanDoan(t) {
    var m;
    if (/^~\s/.test(t)) return { kieu: 'thuong', runs: [{ text: t.replace(/^~\s+/, '') }] };
    if (/^##\s/.test(t)) return { kieu: 'giua', runs: [{ text: t.replace(/^##\s+/, ''), b: true }] };
    if ((m = t.match(/^(Điều\s+\d+\.)\s*(.*)$/))) return { kieu: 'thuong', runs: [{ text: m[1] + ' ', b: true }, { text: m[2] }] };
    if (/^[IVXLC]+[-.]\s/.test(t)) return { kieu: 'thuong', runs: [{ text: t, b: true }] };
    var laSo = /^\d+(\.\d+)*\.\s/.test(t), laChu = /^[a-zđ]\)\s/.test(t);
    if (laSo || laChu) {
      var dinhDang = laSo ? { b: true } : { i: true };
      var c = t.indexOf(':');
      if (c > 0 && c < 80) {
        var r1 = Object.assign({ text: t.slice(0, c + 1) }, dinhDang);
        return { kieu: 'thuong', runs: [r1, { text: t.slice(c + 1) }] };
      }
      if (!/[.;:]$/.test(t) && t.length <= 150) return { kieu: 'thuong', runs: [Object.assign({ text: t }, dinhDang)] };
      var mm2 = t.match(/^(\S+)\s(.*)$/);
      return { kieu: 'thuong', runs: [Object.assign({ text: mm2[1] + ' ' }, dinhDang), { text: mm2[2] }] };
    }
    return { kieu: 'thuong', runs: [{ text: t }] };
  }

  /* ---------------- Kiểm tra trước khi xuất ---------------- */
  var RE_VIEN_DAN = /(Công văn|Kế hoạch|Hướng dẫn|Báo cáo|Thông báo|Quyết định|Nghị quyết|Chỉ thị|Kết luận|Quy định|Quy chế|Chương trình|Tờ trình|Đề án)\s+số\s+([0-9][^\s,;]*)/g;
  function kiemTra(doc, cfg) {
    var loi = [];
    function them(muc, nd, nang) { loi.push({ muc: muc, noiDung: nd, nang: !!nang }); }
    var tatCa = [doc.trichYeu, doc.dongPhu, doc.noiDung].concat((doc.kinhGui || [])).concat(doc.noiNhan || []).join('\n');
    (doc.kemTheo || []).forEach(function (k) { tatCa += '\n' + k.tieuDe + '\n' + k.noiDung; });
    if (/\.\.\.|…/.test(tatCa)) them('Chỗ trống', 'Văn bản còn chỗ trống mẫu ("..."). Điền hoặc xoá trước khi trình ký.', true);
    if (!String(doc.trichYeu || '').trim()) them('Trích yếu', 'Chưa có trích yếu nội dung.', true);
    if (doc.laCongVan && doc.trichYeu && !/^(về|v\/v)/i.test(doc.trichYeu.trim())) them('Trích yếu', 'Trích yếu công văn thường bắt đầu bằng "về việc".');
    if (doc.laCongVan || doc.kinhGuiNhan === 'Kính trình') {
      if (!(doc.kinhGui || []).filter(function (x) { return x.trim(); }).length) them('Kính gửi', 'Chưa có cơ quan nhận ở dòng ' + (doc.kinhGuiNhan || 'Kính gửi') + '.', true);
    }
    if (!String(doc.noiDung || '').trim()) them('Nội dung', 'Chưa có nội dung.', true);
    // viện dẫn
    var nd = String(doc.noiDung || ''), m, daDan = {};
    RE_VIEN_DAN.lastIndex = 0;
    while ((m = RE_VIEN_DAN.exec(nd))) {
      var so = m[2];
      if (so === '...' || daDan[so]) continue;
      daDan[so] = true;
      var sau = nd.slice(m.index, m.index + m[0].length + 140);
      if (!/ngày\s+\d/.test(sau)) them('Viện dẫn', m[0] + ': lần viện dẫn đầu tiên cần ghi đủ ngày tháng năm, cơ quan ban hành và trích yếu.');
      else if (!/\scủa\s/.test(sau)) them('Viện dẫn', m[0] + ': chưa thấy cơ quan ban hành ("của ...").');
    }
    // kết thúc nội dung
    var dongND = tachKhoi(nd).filter(function (k) { return k.loai === 'doan'; });
    if (dongND.length) {
      var cuoi = dongND[dongND.length - 1].text;
      if (/\.\/\.$/.test(cuoi)) them('Kết thúc', 'Đoạn cuối kết thúc bằng "./.". Theo HD 05, nội dung kết thúc bằng dấu chấm.');
      else if (!/[.)]$/.test(cuoi) && !doc.laBienBan) them('Kết thúc', 'Đoạn cuối nội dung chưa kết thúc bằng dấu chấm.');
    }
    // viết tắt
    var vt = {}, reVT = /\b([A-ZĐ]{2,}(?:[A-ZĐ0-9]*))\b/g;
    var chiND = nd.replace(/^\s*\|.*$/gm, '').replace(/^##.*$/gm, '').replace(/^[IVXLC]+[-.].*$/gm, '');
    while ((m = reVT.exec(chiND))) {
      var w = m[1];
      var tr = chiND.charAt(m.index - 1), sa = chiND.charAt(m.index + w.length);
      if (tr === '-' || tr === '/' || sa === '/' || sa === '-') continue;
      if (vt[w] || /^(UBND|HĐND|MTTQ|UBMTTQ|TW|BCH|BTV)$/.test(w)) continue;
      vt[w] = true;
      var truoc = chiND.slice(0, m.index);
      if (truoc.indexOf('(' + w + ')') < 0 && chiND.indexOf('(' + w + ')') !== m.index - 1) {
        them('Viết tắt', '"' + w + '": lần đầu viết tắt cần ghi đủ cụm từ, kèm chữ viết tắt trong ngoặc đơn.');
      }
    }
    // nơi nhận
    if (!doc.laBienBan) {
      var nn = (doc.noiNhan || []).filter(function (x) { return x.trim(); });
      if (!nn.length) them('Nơi nhận', 'Chưa có nơi nhận.', true);
      if (doc.laCongVan && nn.length && !/^như trên/i.test(nn[0])) them('Nơi nhận', 'Công văn có "Kính gửi": dòng đầu nơi nhận ghi "Như trên".');
      if (!doc.nguoiKy || !doc.nguoiKy.hoTen) them('Người ký', 'Chưa chọn người ký.', true);
    }
    if ((doc.kemTheo || []).length && !/phụ lục|kèm theo/i.test(nd)) them('Phụ lục', 'Văn bản có phần kèm theo nhưng nội dung chưa có chỉ dẫn (ví dụ "(Có Phụ lục kèm theo)").');
    if (doc.doMat && !String(doc.kyHieuSoan || '').trim()) them('Văn bản mật', 'Văn bản mật cần ghi ký hiệu người soạn thảo và số bản phát hành ở cuối nơi nhận.', true);
    if (doc.ngay) {
      var d = new Date(doc.ngay + 'T00:00:00');
      if (isNaN(d.getTime())) them('Ngày tháng', 'Ngày tháng không hợp lệ.', true);
    }
    return loi;
  }

  /* ---------------- Dựng tài liệu Word ---------------- */
  function dungVanBan(doc, cfg, D) {
    var co = (parseInt(cfg.coChu, 10) || 14) * 2;
    var gian = (parseFloat(cfg.gianDong) || 18) * 20;
    var KHONG_VIEN = { top: { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' }, bottom: { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' }, left: { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' }, right: { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' }, insideHorizontal: { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' }, insideVertical: { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' } };
    var VIEN_O = { top: { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' }, bottom: { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' }, left: { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' }, right: { style: D.BorderStyle.NONE, size: 0, color: 'FFFFFF' } };
    var RONG = mm(210 - 30 - 15);

    function run(text, o) {
      o = o || {};
      return new D.TextRun({ text: text, bold: !!o.b, italics: !!o.i, size: o.size || co, underline: o.u ? { type: D.UnderlineType.SINGLE } : undefined, color: o.color, font: 'Times New Roman' });
    }
    function para(runs, o) {
      o = o || {};
      return new D.Paragraph({
        children: runs,
        alignment: o.align || D.AlignmentType.CENTER,
        spacing: Object.assign({ before: 0, after: 0, line: 240, lineRule: D.LineRuleType.AUTO }, o.spacing || {}),
        indent: o.indent,
        border: o.border,
        keepNext: o.keepNext,
        pageBreakBefore: o.pageBreakBefore
      });
    }
    function doanNoiDung(runs, o) {
      o = o || {};
      return new D.Paragraph({
        children: runs,
        alignment: o.align || D.AlignmentType.JUSTIFIED,
        indent: o.align === D.AlignmentType.CENTER ? undefined : { firstLine: mm(10) },
        spacing: { before: 0, after: 120, line: gian, lineRule: D.LineRuleType.EXACT },
        keepNext: o.keepNext
      });
    }
    function o(children, w, extra) {
      return new D.TableCell(Object.assign({ children: children, width: { size: w, type: D.WidthType.DXA }, borders: VIEN_O, margins: { left: 40, right: 40 } }, extra || {}));
    }
    function bangKhongVien(cells, widths) {
      return new D.Table({ rows: [new D.TableRow({ children: cells, cantSplit: true })], width: { size: RONG, type: D.WidthType.DXA }, columnWidths: widths, borders: KHONG_VIEN, layout: D.TableLayoutType.FIXED });
    }
    function dauMat(text) {
      var vien = { style: D.BorderStyle.DOUBLE, size: 6, color: 'FF0000', space: 1 };
      return para([run(text, { b: true, size: 26, color: 'FF0000' })], { border: { top: vien, bottom: vien, left: vien, right: vien }, indent: { left: mm(text.length > 4 ? 18 : 25), right: mm(text.length > 4 ? 18 : 25) }, spacing: { before: 80, after: 40 } });
    }

    function tieuDe(laPhuLuc) {
      var trai = [
        para([run(cfg.cqCapTren.toUpperCase())]),
        para([run(cfg.cqBanHanh.toUpperCase(), { b: true })]),
        para([run('*')])
      ];
      if (!laPhuLuc) {
        if (doc.coSo !== false) trai.push(para([run(chuoiSoKyHieu(doc, cfg))]));
        if (doc.laCongVan && doc.trichYeu) trai.push(para([run(doc.trichYeu.trim(), { i: true, size: 24 })], { spacing: { before: 40, after: 0 } }));
        if (doc.doKhan) trai.push(para([run(doc.doKhan.toUpperCase(), { b: true })], { spacing: { before: 80, after: 0 } }));
        if (doc.doMat) trai.push(dauMat(doc.doMat.toUpperCase()));
        if (doc.duThao) trai.push(para([run('Dự thảo lần ' + doc.duThao, { i: true })], { spacing: { before: 60, after: 0 } }));
      }
      var phai = [para([run('ĐẢNG CỘNG SẢN VIỆT NAM', { b: true, size: 30, u: true })])];
      if (!laPhuLuc) phai.push(para([run(ngayThangNam(doc.ngay, cfg), { i: true })], { spacing: { before: 200, after: 0 } }));
      return bangKhongVien([o(trai, mm(70)), o(phai, RONG - mm(70))], [mm(70), RONG - mm(70)]);
    }

    function bangNoiDung(hang) {
      var soCot = Math.max.apply(null, hang.map(function (h) { return h.length; }));
      var vien = { style: D.BorderStyle.SINGLE, size: 4, color: '000000' };
      var rongCot = [];
      for (var c = 0; c < soCot; c++) {
        var dai = Math.max.apply(null, hang.map(function (h) { return String(h[c] || '').length; }));
        rongCot.push(Math.max(4, Math.min(60, dai)));
      }
      var tong = rongCot.reduce(function (a, b) { return a + b; }, 0);
      var w = rongCot.map(function (x) { return Math.round(RONG * x / tong); });
      return new D.Table({
        width: { size: RONG, type: D.WidthType.DXA }, columnWidths: w, layout: D.TableLayoutType.FIXED,
        borders: { top: vien, bottom: vien, left: vien, right: vien, insideHorizontal: vien, insideVertical: vien },
        rows: hang.map(function (h, ri) {
          var cells = [];
          for (var c = 0; c < soCot; c++) {
            var t = String(h[c] === undefined ? '' : h[c]);
            var ngan = t.length <= 6;
            cells.push(new D.TableCell({
              width: { size: w[c], type: D.WidthType.DXA }, verticalAlign: D.VerticalAlign.CENTER, margins: { left: 80, right: 80, top: 40, bottom: 40 },
              children: [new D.Paragraph({ children: [run(t, { b: ri === 0, size: 26 })], alignment: (ri === 0 || ngan) ? D.AlignmentType.CENTER : D.AlignmentType.LEFT, spacing: { before: 0, after: 0, line: 300, lineRule: D.LineRuleType.AUTO } })]
            }));
          }
          return new D.TableRow({ children: cells, tableHeader: ri === 0, cantSplit: true });
        })
      });
    }

    function noiDung(text) {
      var ra = [];
      tachKhoi(text).forEach(function (k) {
        if (k.loai === 'bang') { ra.push(bangNoiDung(k.hang)); ra.push(para([run('')], { spacing: { before: 0, after: 60 } })); return; }
        var p = phanDoan(k.text);
        var runs = p.runs.map(function (r) { return run(r.text, { b: r.b, i: r.i }); });
        if (p.kieu === 'giua') ra.push(doanNoiDung(runs, { align: D.AlignmentType.CENTER, keepNext: true }));
        else ra.push(doanNoiDung(runs));
      });
      return ra;
    }

    function phanTenLoai(tenLoai, trichYeu, dongPhu) {
      var ra = [];
      ra.push(para([run(tenLoai, { b: true, size: 30 })], { spacing: { before: 360, after: 0 }, keepNext: true }));
      if (trichYeu) ra.push(para([run(trichYeu, { b: true })], { keepNext: true }));
      if (dongPhu) ra.push(para([run(dongPhu, { i: true })], { keepNext: true }));
      ra.push(para([run('-----')], { spacing: { before: 0, after: 240 }, keepNext: true }));
      return ra;
    }

    function phanKinhGui() {
      var ds = (doc.kinhGui || []).map(function (x) { return x.trim(); }).filter(Boolean);
      if (!ds.length) return [];
      var nhan = (doc.kinhGuiNhan || 'Kính gửi') + ':';
      if (ds.length === 1) {
        var t = boCuoi(ds[0]) + ',';
        return [para([run(nhan + ' ', { i: true }), run(t)], { spacing: { before: 240, after: 240 } })];
      }
      var trai = [para([run(nhan, { i: true })], { align: D.AlignmentType.RIGHT })];
      var phai = ds.map(function (x, i) {
        return para([run('- ' + boCuoi(x) + (i === ds.length - 1 ? '.' : ';'))], { align: D.AlignmentType.LEFT });
      });
      return [para([run('')], { spacing: { before: 120, after: 0 } }), bangKhongVien([o(trai, mm(45)), o(phai, RONG - mm(45))], [mm(45), RONG - mm(45)]), para([run('')], { spacing: { before: 0, after: 120 } })];
    }

    function phanKy() {
      var nk = doc.nguoiKy || {};
      var phai = [];
      if (nk.quyenHan) {
        phai.push(para([run(nk.quyenHan.toUpperCase(), { b: true })]));
        phai.push(para([run((nk.chucVu || '').toUpperCase())]));
      } else {
        phai.push(para([run((nk.chucVu || '').toUpperCase(), { b: cfg.inDamChucVuKyTrucTiep !== false })]));
      }
      for (var i = 0; i < 4; i++) phai.push(para([run('')]));
      phai.push(para([run(nk.hoTen || '', { b: true })], { spacing: { before: 240, after: 0 } }));

      var trai = [para([run('Nơi nhận:', { u: true })], { align: D.AlignmentType.LEFT })];
      var ds = (doc.noiNhan || []).map(function (x) { return boCuoi(x.trim().replace(/^-\s*/, '')); }).filter(Boolean);
      var dongLuu = boCuoi((doc.dongLuu || cfg.dongLuu || '').trim().replace(/^-\s*/, ''));
      ds.forEach(function (x) { trai.push(para([run('- ' + x + ';', { size: 24 })], { align: D.AlignmentType.LEFT })); });
      if (dongLuu) trai.push(para([run('- ' + dongLuu + '.', { size: 24 })], { align: D.AlignmentType.LEFT }));
      if (doc.kyHieuSoan) trai.push(para([run(doc.kyHieuSoan, { size: 22 })], { align: D.AlignmentType.LEFT, spacing: { before: 60, after: 0 } }));
      return [para([run('')], { spacing: { before: 120, after: 0 } }), bangKhongVien([o(trai, mm(80)), o(phai, RONG - mm(80))], [mm(80), RONG - mm(80)])];
    }

    function phanKyBienBan() {
      function cot(k) {
        var c = [para([run((k.chucDanh || '').toUpperCase(), { b: true })])];
        for (var i = 0; i < 4; i++) c.push(para([run('')]));
        c.push(para([run(k.hoTen || '', { b: true })], { spacing: { before: 240, after: 0 } }));
        return c;
      }
      var w = Math.round(RONG / 2);
      return [para([run('')], { spacing: { before: 120, after: 0 } }), bangKhongVien([o(cot(doc.kyTrai || {}), w), o(cot(doc.kyPhai || {}), RONG - w)], [w, RONG - w])];
    }

    function soTrang() {
      return {
        default: new D.Header({ children: [new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [new D.TextRun({ children: [D.PageNumber.CURRENT], size: 28, font: 'Times New Roman' })] })] }),
        first: new D.Header({ children: [new D.Paragraph({ children: [] })] })
      };
    }
    function trang(ngang) {
      var p = { size: { width: mm(210), height: mm(297), orientation: ngang ? D.PageOrientation.LANDSCAPE : D.PageOrientation.PORTRAIT }, margin: { top: mm(20), bottom: mm(20), left: mm(30), right: mm(15), header: mm(10), footer: mm(10) } };
      return p;
    }

    var con = [];
    if (doc.phamVi) con.push(para([run(doc.phamVi.toUpperCase(), { b: true, size: 24 })], { align: D.AlignmentType.RIGHT, spacing: { before: 0, after: 120 } }));
    con.push(tieuDe(false));
    if (!doc.laCongVan) con = con.concat(phanTenLoai(doc.tenLoai, (doc.trichYeu || '').trim(), (doc.dongPhu || '').trim()));
    else con.push(para([run('')], { spacing: { before: 120, after: 0 } }));
    con = con.concat(phanKinhGui());
    var ndChinh = noiDung(doc.noiDung);
    if (ndChinh.length && ndChinh[ndChinh.length - 1] instanceof D.Paragraph) {
      var tx = tachKhoi(doc.noiDung).filter(function (k) { return k.loai === 'doan'; }).pop();
      if (tx) { var pd = phanDoan(tx.text); ndChinh[ndChinh.length - 1] = doanNoiDung(pd.runs.map(function (r) { return run(r.text, { b: r.b, i: r.i }); }), { keepNext: true, align: pd.kieu === 'giua' ? D.AlignmentType.CENTER : undefined }); }
    }
    con = con.concat(ndChinh);
    con = con.concat(doc.laBienBan ? phanKyBienBan() : phanKy());

    var sections = [{ properties: { page: trang(false), titlePage: true }, headers: soTrang(), children: con }];

    (doc.kemTheo || []).forEach(function (k) {
      var c = [];
      if (k.coTieuDeCoQuan) c.push(tieuDe(true));
      if (k.nhan) c.push(para([run(k.nhan, { b: true })], { spacing: { before: k.coTieuDeCoQuan ? 240 : 0, after: 60 } }));
      if (k.tieuDe) c.push(para([run(k.tieuDe, { b: true })], { spacing: { before: (!k.nhan && k.coTieuDeCoQuan) ? 240 : 0, after: 0 } }));
      if (k.dongPhu) c.push(para([run(k.dongPhu, { i: true })]));
      var tl = tenLoaiThuong(doc);
      var soKH = (doc.coSo === false) ? '' : ' số ' + soVanBan(doc.so).replace(/^\s+$/, '     ') + '-' + doc.kyHieu + '/' + cfg.kyHieuCQ;
      c.push(para([run('(Kèm theo ' + tl + soKH + ', ngày ' + ngaySo(doc.ngay), { i: true })]));
      c.push(para([run('của ' + cfg.tenCoQuan + ' ' + cfg.diaDanh + ')', { i: true })]));
      c.push(para([run('-----')], { spacing: { before: 0, after: 240 } }));
      c = c.concat(noiDung(k.noiDung));
      sections.push({ properties: { page: Object.assign(trang(!!k.ngang), { pageNumbers: { start: 1 } }), titlePage: true }, headers: soTrang(), children: c });
    });

    return new D.Document({
      creator: cfg.tenCoQuan,
      title: (doc.tenLoai || 'Công văn') + ' ' + (doc.trichYeu || ''),
      styles: { default: { document: { run: { font: 'Times New Roman', size: co } } } },
      sections: sections
    });
  }

  /* In hai mặt: lề mặt sau trái 15 mm, phải 30 mm (bật lề đối xứng trong settings.xml) */
  function lePhanDoi(zip) {
    return zip.file('word/settings.xml').async('string').then(function (x) {
      if (x.indexOf('w:mirrorMargins') < 0) x = x.replace(/(<w:settings[^>]*>)/, '$1<w:mirrorMargins/>');
      zip.file('word/settings.xml', x);
      return zip;
    });
  }

  var SVB = {
    CAU_HINH_MAC_DINH: CAU_HINH_MAC_DINH, MAU: MAU, cauVienDan: cauVienDan, chuanNgay: chuanNgay,
    docBangSo: docBangSo, nhanCot: nhanCot, tachKhoi: tachKhoi, phanDoan: phanDoan, kiemTra: kiemTra,
    dungVanBan: dungVanBan, boCuoi: boCuoi, lePhanDoi: lePhanDoi, ngayThangNam: ngayThangNam, chuoiSoKyHieu: chuoiSoKyHieu,
    ngaySo: ngaySo, tenLoaiThuong: tenLoaiThuong, soVanBan: soVanBan
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = SVB; else root.SVB = SVB;
})(typeof window !== 'undefined' ? window : this);
