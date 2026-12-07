// Phased budget (THB, excl. land). Target from the owner: phase 1 must fit within 1.3 million baht.
// Building rate = lean steel frame, metal-sheet roof with insulation, lightweight walls, standard aluminium glazing
// (NOT the RC "commercial building" rate of 7,400-8,900/m2 used before). Retail prices as listed on Thai shop pages,
// looked up Nov 2026 - promotions change, re-check before buying.
// p = phase: 1 open the cafe (ground floor only), 2 add the office floor, 3 extras.
// s = key into SRC (published price). Lines without s are my own allowance and are marked "ประมาณการ".
window.COST = {
  target: 1300000,
  groups: {
    1: { t: 'เฟส 1 · เปิดคาเฟ่ชั้นล่าง', d: 'อาคารชั้นเดียวโครงเหล็ก 182 ตร.ม. ฐานรากและเสาออกแบบรับชั้น 2 ไว้ เป้างบไม่เกิน 1.3 ล้านบาท' },
    2: { t: 'เฟส 2 · ต่อชั้นออฟฟิศ', d: 'ทำเมื่อคาเฟ่มีรายได้ ต่อชั้น 2 บนโครงเดิม บันไดขึ้นดาดฟ้า ห้องนอน มินิครัว' },
    3: { t: 'เฟส 3 · เสริม', d: 'ทำเมื่อไรก็ได้ ไม่กระทบการเปิดร้าน' }
  },
  SRC: {
    gemset: { t: 'FM Coffee Shop ชุดเครื่องชง Gemilai CRM3601 1 หัวกรุ๊ป + เครื่องบด 600N 12,900 บาท', url: 'http://www.fmcoffeeshop.com/product/116/%E0%B9%80%E0%B8%84%E0%B8%A3%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B8%8A%E0%B8%87%E0%B8%81%E0%B8%B2%E0%B9%81%E0%B8%9F-gemilai-crm-3601-%E0%B9%80%E0%B8%84%E0%B8%A3%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B8%9A%E0%B8%94-600n' },
    cake3: { t: 'JSP Nakhon ตู้โชว์เค้กตั้งโต๊ะ 90 ซม. 2 ชั้น รุ่น WTF160L 15,500 บาท', url: 'https://www.jspnakhon.com/category/35/%E0%B8%95%E0%B8%B9%E0%B9%89%E0%B9%81%E0%B8%8A%E0%B9%88%E0%B9%80%E0%B8%A2%E0%B9%87%E0%B8%99/%E0%B8%95%E0%B8%B9%E0%B9%89%E0%B9%82%E0%B8%8A%E0%B8%A7%E0%B9%8C%E0%B9%80%E0%B8%84%E0%B9%89%E0%B8%81/%E0%B8%95%E0%B8%B9%E0%B9%89%E0%B9%82%E0%B8%8A%E0%B8%A7%E0%B9%8C%E0%B9%80%E0%B8%84%E0%B9%89%E0%B8%81-2' },
    mkchair: { t: 'Makro เก้าอี้พนักพิงพลาสติก เกรด A รุ่น 7002 179 บาท / เก้าอี้ ROUND STEEL CHAIR 199 บาท', url: 'https://www.makro.pro/th/p/207388-7196428140739' },
    mkbar: { t: 'Makro เก้าอี้บาร์เหล็กมีเบาะ 265 บาท / เก้าอี้บาร์เหล็ก 299 บาท', url: 'https://www.makro.pro/th/p/932340-850452173440679' },
    hpdesk: { t: 'HomePro โต๊ะทำงาน ELIFE 120 ซม. 749 บาท / FURDINI MAC 120 ซม. ~1,348 บาท', url: 'https://www.homepro.co.th/search?q=%E0%B9%82%E0%B8%95%E0%B9%8A%E0%B8%B0%E0%B8%97%E0%B8%B3%E0%B8%87%E0%B8%B2%E0%B8%99+120cm' },
    lzsofa: { t: 'Lazada โซฟาผ้าตัว L 190 ซม. 4,590 บาท (ผ่าน Priceza)', url: 'https://www.priceza.com/s/%E0%B8%A3%E0%B8%B2%E0%B8%84%E0%B8%B2/%E0%B9%82%E0%B8%8B%E0%B8%9F%E0%B8%B2%E0%B8%95%E0%B8%B1%E0%B8%A7%E0%B9%81%E0%B8%AD%E0%B8%A5' },
    hpmatt: { t: 'HomePro ที่นอน 5 ฟุต LOTUS PRECISE I ~4,910 บาท', url: 'https://www.homepro.co.th/c/BED0302?bd_size=5FT' },
    hpward: { t: 'HomePro ตู้เสื้อผ้า 2 บาน FURDINI GOOD 120 ซม. ~2,706 บาท', url: 'https://www.homepro.co.th/c/FUR0104' },
    tv: { t: 'my-best ทีวี 55 นิ้ว Haier 55H6G ~9,099 บาท', url: 'https://th.my-best.com/48678' },
    steel: { t: 'Plan to Prompt: อาคารโครงสร้างเหล็ก ปี 2569 งานพื้นฐานเริ่ม ~2,500 บาท/ตร.ม. ตลาดทั่วไป 4,000–6,500 บาท/ตร.ม. (เป็นราคาโกดัง ใช้เทียบช่วงราคาเท่านั้น)', url: 'https://plantoprompt.com/blog/warehouse-steel-structure-price-2026-thailand/' },
    ac: { t: 'ไทวัสดุ แอร์ติดผนัง Inverter 18,000 BTU Hisense 14,390 บาท + ค่าติดตั้ง 2,600 บาท', url: 'https://www.thaiwatsadu.com/th/product/%E0%B9%81%E0%B8%AD%E0%B8%A3%E0%B9%8C%E0%B8%95%E0%B8%B4%E0%B8%94%E0%B8%9C%E0%B8%99%E0%B8%B1%E0%B8%87-Inverter-18,000-BTU-HISENSE-%E0%B8%A3%E0%B8%B8%E0%B9%88%E0%B8%99-AS18TRKE2T-60406831' },
    adde: { t: 'IKEA เก้าอี้ ADDE 299 บาท', url: 'https://www.ikea.com/th/th/p/adde-chair-white-90219179/' },
    gunde: { t: 'IKEA ชุดโต๊ะ GUNDE + เก้าอี้ ADDE 2 ตัว 2,188 บาท', url: 'https://www.ikea.com/th/th/p/gunde-adde-table-and-2-chairs-folding-black-black-s89564802/' },
    mell: { t: 'IKEA โต๊ะ MELLTORP 75×75 ซม. 1,190–1,590 บาท (ราคาจากเว็บเทียบราคา Priceza)', url: 'https://www.priceza.com/s/%E0%B8%A3%E0%B8%B2%E0%B8%84%E0%B8%B2/ikea-%E0%B9%80%E0%B8%A1%E0%B8%A5%E0%B8%97%E0%B8%AD%E0%B8%A3%E0%B9%8C%E0%B8%9B' },
    lagk: { t: 'IKEA โต๊ะทำงาน LAGKAPTEN/ADILS 140×60 ซม. 1,590 บาท', url: 'https://www.ikea.com/th/th/p/lagkapten-adils-desk-white-s39417154/' },
    lagk2: { t: 'IKEA ท็อปโต๊ะ LAGKAPTEN 200×60 ซม. 1,390 บาท', url: 'https://www.ikea.com/th/th/p/lagkapten-table-top-white-20460835/' },
    esp: { t: 'Worldwide Coffee Group เครื่องชง 1 หัวกรุ๊ป Cosmo Cube 29,900 บาท', url: 'https://www.worldwide-coffeegroup.com/product/26671-30962/cosmo-cube' },
    lelit: { t: 'Coffeliz เครื่องชง 1 หัวกรุ๊ป Lelit PL41 17,900 บาท', url: 'http://www.coffeliz.com/%E0%B9%80%E0%B8%84%E0%B8%A3%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B8%8A%E0%B8%87%E0%B8%81%E0%B8%B2%E0%B9%81%E0%B8%9F1%E0%B8%AB%E0%B8%B1%E0%B8%A7%E0%B8%8A%E0%B8%87' },
    grind: { t: 'เครื่องบด Primavera GR100 25,000 บาท (Lazada ผ่าน Priceza)', url: 'https://www.priceza.com/s/%E0%B8%A3%E0%B8%B2%E0%B8%84%E0%B8%B2/%E0%B9%80%E0%B8%84%E0%B8%A3%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B8%8A%E0%B8%87%E0%B8%81%E0%B8%B2%E0%B9%80%E0%B9%80%E0%B8%9F' },
    cake: { t: 'The Maple Cake ตู้โชว์เค้ก 90 ซม. Sanden SKR-0090G 22,500 บาท', url: 'https://www.themaplecake.com/product/SKR-0090G' },
    cake2: { t: 'Samurai Kitchenware ตู้โชว์เค้กตั้งเคาน์เตอร์ 90 ซม. 26,500 บาท', url: 'https://www.samuraikitchenware.com/product/1204/%E0%B8%95%E0%B8%B9%E0%B9%89%E0%B9%80%E0%B8%84%E0%B9%89%E0%B8%81-%E0%B8%95%E0%B8%B9%E0%B9%89%E0%B9%81%E0%B8%8A%E0%B9%88%E0%B9%80%E0%B8%84%E0%B9%89%E0%B8%81-%E0%B8%95%E0%B8%B9%E0%B9%89%E0%B9%82%E0%B8%8A%E0%B8%A7%E0%B9%8C%E0%B9%80%E0%B8%84%E0%B9%89%E0%B8%81-%E0%B8%81%E0%B8%A3%E0%B8%B0%E0%B8%88%E0%B8%81%E0%B9%82%E0%B8%84%E0%B9%89%E0%B8%87-%E0%B8%95%E0%B8%B1%E0%B9%89%E0%B8%87%E0%B8%9A%E0%B8%99%E0%B9%80%E0%B8%84%E0%B8%B2%E0%B8%99%E0%B9%8C%E0%B9%80%E0%B8%95%E0%B8%AD%E0%B8%A3%E0%B9%8C-90-cm' },
    oven: { t: 'ไทวัสดุ เตาอบ 60 ลิตร OTTO TO-772 3,350 บาท', url: 'https://www.thaiwatsadu.com/th/category/%E0%B9%84%E0%B8%A1%E0%B9%82%E0%B8%84%E0%B8%A3%E0%B9%80%E0%B8%A7%E0%B8%9F-|-%E0%B9%80%E0%B8%95%E0%B8%B2%E0%B8%AD%E0%B8%9A-630101' },
    fridge: { t: 'ไทวัสดุ ตู้เย็น 1 ประตู: TCL 3.2 คิว 3,890 บาท, Mitsubishi 6.1 คิว 6,390 บาท', url: 'https://www.thaiwatsadu.com/th/category/%E0%B8%95%E0%B8%B9%E0%B9%89%E0%B9%80%E0%B8%A2%E0%B9%87%E0%B8%99-630301' },
    toilet: { t: 'ไทวัสดุ สุขภัณฑ์ชิ้นเดียว KASSA KS-2074 2,780 บาท', url: 'https://www.thaiwatsadu.com/th/product/%E0%B8%AA%E0%B8%B8%E0%B8%82%E0%B8%A0%E0%B8%B1%E0%B8%93%E0%B8%91%E0%B9%8C%E0%B8%8A%E0%B8%B4%E0%B9%89%E0%B8%99%E0%B9%80%E0%B8%94%E0%B8%B5%E0%B8%A2%E0%B8%A7-KASSA-%E0%B8%A3%E0%B8%B8%E0%B9%88%E0%B8%99-KS-2074(SOFT)-%E0%B8%82%E0%B8%99%E0%B8%B2%E0%B8%94-3%7C6-%E0%B8%A5%E0%B8%B4%E0%B8%95%E0%B8%A3-%E0%B8%AA%E0%B8%B5%E0%B8%82%E0%B8%B2%E0%B8%A7-60302484' },
    basin: { t: 'Global House อ่างล้างหน้าแขวน Iris IR-3316 1,239 บาท (ผ่าน BigGo)', url: 'https://biggo.co.th/s/global+house' },
    sofa: { t: 'Index Living Mall โซฟาตัว L Furinbox ลูอิส 5,990 บาท', url: 'https://www.indexlivingmall.com/category/furniture/sofa/l-shape-and-corner' },
    bed: { t: 'Index Living Mall เตียง 5 ฟุต รุ่นเมลตัน 5,790 บาท', url: 'https://www.indexlivingmall.com/category/furniture/beds/beds-5-ft' },
    matt: { t: 'Index Living Mall ที่นอน 5 ฟุต Furinbox คูลลิซึ่ม 5,990 บาท', url: 'https://www.indexlivingmall.com/category/furniture/mattress/mattress-5-ft' },
    ward: { t: 'Index Living Mall ตู้เสื้อผ้า 2 บาน รุ่นมาโน่ 6,990 บาท', url: 'https://www.indexlivingmall.com/corporate-campaign/index-living-sofa-sale-bedroom' }
  },
  items: [
    // ---- phase 1: open the cafe ----
    { p: 1, n: 'ตัวอาคารชั้นเดียวโครงเหล็ก รวมพื้น ผนัง กระจก ไฟฟ้า ประปา', qty: 182, u: 'ตร.ม.', lo: 3800, hi: 4300, s: 'steel' },
    { p: 1, n: 'ส่วนเพิ่มฐานรากและเสารับชั้น 2 ในอนาคต', qty: 1, u: 'ชุด', lo: 60000, hi: 90000 },
    { p: 1, n: 'แอร์ 18,000 BTU ในร้าน 3 เครื่อง รวมติดตั้ง', qty: 3, u: 'เครื่อง', lo: 16990, hi: 16990, s: 'ac' },
    { p: 1, n: 'ชุดเครื่องชง 1 หัวกรุ๊ป + เครื่องบด (Gemilai CRM3601 + 600N)', qty: 1, u: 'ชุด', lo: 12900, hi: 12900, s: 'gemset' },
    { p: 1, n: 'ตู้โชว์เค้กแช่เย็นตั้งโต๊ะ 90 ซม. 2 ชั้น', qty: 1, u: 'ตู้', lo: 15500, hi: 15500, s: 'cake3' },
    { p: 1, n: 'เตาอบขนม 60 ลิตร', qty: 2, u: 'เครื่อง', lo: 3350, hi: 3350, s: 'oven' },
    { p: 1, n: 'ตู้เย็นครัว 3.2 คิว', qty: 2, u: 'ตู้', lo: 3890, hi: 3890, s: 'fridge' },
    { p: 1, n: 'โต๊ะสเตนเลส ซิงก์ อุปกรณ์ทำขนม แท็บเล็ตคิดเงิน', qty: 1, u: 'ชุด', lo: 15000, hi: 22000 },
    { p: 1, n: 'เก้าอี้ร้าน', qty: 28, u: 'ตัว', lo: 179, hi: 199, s: 'mkchair' },
    { p: 1, n: 'โต๊ะคาเฟ่ 75×75 ซม.', qty: 10, u: 'ตัว', lo: 1190, hi: 1190, s: 'mell' },
    { p: 1, n: 'สตูลสูงเคาน์เตอร์ตัว L (เหล็ก มีเบาะ)', qty: 9, u: 'ตัว', lo: 265, hi: 299, s: 'mkbar' },
    { p: 1, n: 'เคาน์เตอร์บาร์ + เคาน์เตอร์สูงตัว L (ไม้อัดปิดลามิเนต)', qty: 1, u: 'ชุด', lo: 22000, hi: 32000 },
    { p: 1, n: 'สุขภัณฑ์ห้องน้ำร้าน', qty: 2, u: 'ชุด', lo: 2780, hi: 2780, s: 'toilet' },
    { p: 1, n: 'อ่างล้างมือ', qty: 2, u: 'ใบ', lo: 1239, hi: 1239, s: 'basin' },
    { p: 1, n: 'ถังน้ำ ปั๊ม ถังดักไขมัน ถังบำบัด', qty: 1, u: 'ชุด', lo: 45000, hi: 60000 },
    { p: 1, n: 'ลานจอดหินคลุกบดอัด (แทนคอนกรีต)', qty: 290, u: 'ตร.ม.', lo: 120, hi: 180 },
    { p: 1, n: 'ปรับระดับดิน (ถ้าดินเดิมไม่ต่ำ อาจไม่ต้อง)', qty: 1, u: 'ชุด', lo: 20000, hi: 40000 },
    { p: 1, n: 'ป้ายร้าน ทางลาด ถังดับเพลิง ไฟฉุกเฉิน', qty: 1, u: 'ชุด', lo: 25000, hi: 35000 },
    { p: 1, n: 'โคมไฟ ของตกแต่งร้าน', qty: 1, u: 'ชุด', lo: 8000, hi: 15000 },
    // ---- phase 2: office floor on the same frame ----
    { p: 2, n: 'ต่อชั้น 2 โครงเหล็ก + พื้นสำเร็จ + หลังคาดาดฟ้า', qty: 182, u: 'ตร.ม.', lo: 4500, hi: 5500, s: 'steel' },
    { p: 2, n: 'บันไดเหล็กขึ้นชั้น 2 และดาดฟ้า ห้องคลุมบันได ราวกันตก', qty: 1, u: 'ชุด', lo: 90000, hi: 150000 },
    { p: 2, n: 'แอร์ชั้น 2 (โซนทำงาน 2 ห้องประชุม 1 ห้องนอน 1) + ห้องประชุมย่อยชั้นล่าง 1 รวมติดตั้ง', qty: 5, u: 'เครื่อง', lo: 16990, hi: 16990, s: 'ac' },
    { p: 2, n: 'โต๊ะทำงานริมกระจก + โต๊ะยาว + โต๊ะประชุม (120 ซม.)', qty: 12, u: 'ตัว', lo: 749, hi: 1348, s: 'hpdesk' },
    { p: 2, n: 'เก้าอี้ออฟฟิศและห้องประชุม', qty: 30, u: 'ตัว', lo: 179, hi: 199, s: 'mkchair' },
    { p: 2, n: 'โซฟาผ้าตัว L', qty: 1, u: 'ตัว', lo: 4590, hi: 4590, s: 'lzsofa' },
    { p: 2, n: 'เตียง 5 ฟุต', qty: 1, u: 'ตัว', lo: 5790, hi: 5790, s: 'bed' },
    { p: 2, n: 'ที่นอน 5 ฟุต', qty: 1, u: 'ตัว', lo: 4910, hi: 4910, s: 'hpmatt' },
    { p: 2, n: 'ตู้เสื้อผ้า 2 บาน 120 ซม.', qty: 1, u: 'ตัว', lo: 2706, hi: 2706, s: 'hpward' },
    { p: 2, n: 'มินิครัว: ตู้เย็น + เคาน์เตอร์ ซิงก์ ไมโครเวฟ', qty: 1, u: 'ชุด', lo: 12000, hi: 18000 },
    { p: 2, n: 'ทีวี 55 นิ้ว', qty: 1, u: 'เครื่อง', lo: 9099, hi: 9099, s: 'tv' },
    { p: 2, n: 'ไวท์บอร์ดล้อเลื่อน ชั้นวางรองเท้า ล็อกเกอร์', qty: 1, u: 'ชุด', lo: 6000, hi: 12000 },
    { p: 2, n: 'ห้องน้ำชั้น 2 + ห้องน้ำในห้องนอน', qty: 3, u: 'ชุด', lo: 4019, hi: 4019, s: 'toilet' },
    // ---- phase 3: extras ----
    { p: 3, n: 'ลานไม้กลางแจ้ง + จัดสวน', qty: 1, u: 'ชุด', lo: 60000, hi: 100000 },
    { p: 3, n: 'ชุดโต๊ะเก้าอี้ลานกลางแจ้ง 12 ที่นั่ง', qty: 6, u: 'ชุด', lo: 2188, hi: 2188, s: 'gunde' },
    { p: 3, n: 'ระแนงบังแดดทิศตะวันตก', qty: 70, u: 'ตร.ม.', lo: 1500, hi: 2200 },
    { p: 3, n: 'รั้วรอบแปลง 3 ด้าน', qty: 66, u: 'ม.', lo: 1500, hi: 2200 },
    { p: 3, n: 'ไฟราว ไฟนีออน ชั้นขวด สำหรับโหมดบาร์กลางคืน', qty: 1, u: 'ชุด', lo: 6000, hi: 12000 },
    { p: 3, n: 'เทลานจอดคอนกรีตแทนหินคลุก', qty: 290, u: 'ตร.ม.', lo: 550, hi: 770 }
  ],
  design: [0.03, 0.03],   // architect + engineer + permit, share of construction
  reserve: 0.05,          // contingency
  gfa: 364
};

(function () {
  var C = window.COST;
  function m(v) { return (v / 1e6).toFixed(2); }
  function rng(lo, hi) { return m(lo) + ' – ' + m(hi); }
  function set(id, html) { var e = document.getElementById(id); if (e) e.innerHTML = html; }
  var fLo = 1 + C.design[0] + C.reserve, fHi = 1 + C.design[1] + C.reserve;
  var sub = { 1: [0, 0], 2: [0, 0], 3: [0, 0] }, html = '', used = [], sourced = [0, 0], all = [0, 0];

  [1, 2, 3].forEach(function (p) {
    var g = C.groups[p], rows = '';
    C.items.forEach(function (it) {
      if (it.p !== p) return;
      var a = it.qty * it.lo, b = it.qty * it.hi; sub[p][0] += a; sub[p][1] += b; all[0] += a; all[1] += b;
      var unit = it.lo === it.hi ? it.lo.toLocaleString() : it.lo.toLocaleString() + '–' + it.hi.toLocaleString();
      var note = it.qty === 1 && it.u === 'ชุด' ? 'เหมา' : it.qty.toLocaleString() + ' ' + it.u + ' × ' + unit + ' บาท';
      var ref = '<span class="est">ประมาณการ</span>';
      if (it.s) {
        if (used.indexOf(it.s) < 0) used.push(it.s);
        ref = '<a class="ref" href="' + C.SRC[it.s].url + '" target="_blank" rel="noopener">[' + (used.indexOf(it.s) + 1) + ']</a>'; sourced[0] += a; sourced[1] += b;
      }
      rows += '<tr><td>' + it.n + '<small>' + note + ' ' + ref + '</small></td><td>' + rng(a, b) + '</td></tr>';
    });
    html += '<section class="tier t' + p + '"><header><span class="tag">' + p + '</span><div><h3>' + g.t + '</h3><p>' + g.d + '</p></div></header>' +
      '<table><tbody>' + rows +
      '<tr class="fee"><td>ค่าออกแบบ ขออนุญาต 3% + เงินสำรอง 5%</td><td>' + rng(sub[p][0] * (fLo - 1), sub[p][1] * (fHi - 1)) + '</td></tr>' +
      '<tr class="sum"><td>รวม' + g.t.split(' · ')[0] + '</td><td>' + rng(sub[p][0] * fLo, sub[p][1] * fHi) + '</td></tr></tbody></table></section>';
  });
  html += '<section class="tier srcs"><header><div><h3>แหล่งอ้างอิงราคา</h3><p>ราคาตามหน้าเว็บร้านค้า ณ พ.ย. 2569 โปรโมชันเปลี่ยนได้ ควรเช็กอีกครั้งก่อนซื้อ รายการที่มีแหล่งอ้างอิงคิดเป็น ' +
    Math.round(sourced[0] / all[0] * 100) + '–' + Math.round(sourced[1] / all[1] * 100) + '% ของงบก่อนค่าออกแบบ ที่เหลือเป็นประมาณการ</p></div></header><ol>' +
    used.map(function (k) { var s = C.SRC[k]; return '<li>' + s.t + ' <a href="' + s.url + '" target="_blank" rel="noopener">เปิดแหล่งที่มา</a></li>'; }).join('') + '</ol></section>';
  set('cost', html);

  var c1 = [sub[1][0] * fLo, sub[1][1] * fHi];
  var c2 = [c1[0] + sub[2][0] * fLo, c1[1] + sub[2][1] * fHi];
  var c3 = [c2[0] + sub[3][0] * fLo, c2[1] + sub[3][1] * fHi];
  var fit = c1[1] <= C.target ? 'อยู่ในเป้า 1.3 ล้านบาท' : c1[0] <= C.target ? 'เข้าเป้า 1.3 ล้าน ถ้าราคาอยู่ฝั่งต่ำ' : 'เกินเป้า 1.3 ล้านบาท';
  function card(cls, title, v, note) { return '<div class="card ' + cls + '"><p class="k">' + title + '</p><p class="v">' + rng(v[0], v[1]) + '<small> ล้านบาท</small></p><p class="s">' + note + '</p></div>'; }
  set('budgetCards',
    card('t1', 'เฟส 1 · เปิดคาเฟ่', c1, fit) +
    card('t2', 'เฟส 1 + 2 · มีออฟฟิศชั้นบน', c2, 'ต่อชั้น 2 บนโครงเดิม') +
    card('t3', 'ครบตามแบบ', c3, 'เฉลี่ย ' + Math.round(c3[0] / C.gfa / 1000) + '–' + Math.round(c3[1] / C.gfa / 1000) + ' พันบาท/ตร.ม.'));
  set('kMust', rng(c1[0], c1[1])); set('kFull', rng(c3[0], c3[1]));
  set('ph1', rng(c1[0], c1[1])); set('ph2', rng(c2[0] - c1[0], c2[1] - c1[1])); set('ph3', rng(c3[0] - c2[0], c3[1] - c2[1]));
})();
