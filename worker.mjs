// 舞场库 v3 · 省市两级 + 时间结构化 + 位置选填
const COOKIE = 'ab';
const MAX_INTRO = 60;

export default {
  async fetch(request, env) {
    const u = new URL(request.url);
    const p = u.pathname;
    try {
      if (p === '/api/login' && request.method === 'POST') return await doLogin(request, env);
      if (p === '/api/logout') return json({ ok: true }, 200, { 'Set-Cookie': COOKIE + '=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax' });
      if (p.startsWith('/api/')) {
        const t = await token(env);
        if (readCookie(request, COOKIE) !== t) return json({ error: '未登录' }, 401);
        if (p === '/api/venues' && request.method === 'GET') return await listVenues(u, env);
        if (p === '/api/venues' && request.method === 'POST') return await saveVenue(request, env, null);
        if (/^\/api\/venues\/\d+$/.test(p) && request.method === 'PUT') return await saveVenue(request, env, Number(p.split('/').pop()));
        if (/^\/api\/venues\/\d+$/.test(p) && request.method === 'DELETE') return await delVenue(env, Number(p.split('/').pop()));
        if (p === '/api/export.csv') return await exportCsv(env);
        if (p === '/api/import' && request.method === 'POST') return await importData(request, env);
        return json({ error: '未知接口' }, 404);
      }
      return new Response(PAGE, { headers: { 'content-type': 'text/html;charset=utf-8', 'cache-control': 'no-cache' } });
    } catch (e) {
      return json({ error: String((e && e.message) || e) }, 500);
    }
  }
};

function json(obj, status, extra) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: Object.assign({ 'content-type': 'application/json;charset=utf-8' }, extra || {})
  });
}
async function hmac(secret, msg) {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(msg));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function token(env) { return await hmac(env.SECRET || 'seed-secret', 'dance-venues-v3'); }
function readCookie(req, name) {
  const c = req.headers.get('cookie') || '';
  const m = c.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  return m ? m[1] : '';
}
async function doLogin(req, env) {
  let body = {};
  try { body = await req.json(); } catch (e) { return json({ error: '格式错误' }, 400); }
  const pwd = String(body.pwd || '');
  const real = String(env.PASSWORD || '');
  if (!real || pwd !== real) return json({ error: '密码不对' }, 401);
  const t = await token(env);
  return json({ ok: true }, 200, { 'Set-Cookie': COOKIE + '=' + t + '; Path=/; Max-Age=31536000; HttpOnly; Secure; SameSite=Lax' });
}
function cut(s, n) {
  const arr = Array.from(String(s || ''));
  return arr.length > n ? arr.slice(0, n).join('') : arr.join('');
}
// 市 → 省（省名不带“省”字）
const CITY2PROV = {
  三亚:'海南',海口:'海南',三沙:'海南',儋州:'海南',琼海:'海南',文昌:'海南',万宁:'海南',东方:'海南',五指山:'海南',
  哈尔滨:'黑龙江',齐齐哈尔:'黑龙江',牡丹江:'黑龙江',佳木斯:'黑龙江',大庆:'黑龙江',鸡西:'黑龙江',双鸭山:'黑龙江',
  伊春:'黑龙江',七台河:'黑龙江',鹤岗:'黑龙江',黑河:'黑龙江',绥化:'黑龙江',大兴安岭:'黑龙江',
  长春:'吉林',吉林:'吉林',四平:'吉林',辽源:'吉林',通化:'吉林',白山:'吉林',松原:'吉林',白城:'吉林',延吉:'吉林',延边:'吉林',
  沈阳:'辽宁',大连:'辽宁',鞍山:'辽宁',抚顺:'辽宁',本溪:'辽宁',丹东:'辽宁',锦州:'辽宁',营口:'辽宁',阜新:'辽宁',
  辽阳:'辽宁',盘锦:'辽宁',铁岭:'辽宁',朝阳:'辽宁',葫芦岛:'辽宁',
  北京:'北京',天津:'天津',上海:'上海',重庆:'重庆',
  呼和浩特:'内蒙古',包头:'内蒙古',乌海:'内蒙古',赤峰:'内蒙古',通辽:'内蒙古',鄂尔多斯:'内蒙古',呼伦贝尔:'内蒙古',
  巴彦淖尔:'内蒙古',乌兰察布:'内蒙古',兴安盟:'内蒙古',锡林郭勒:'内蒙古',阿拉善:'内蒙古',
  石家庄:'河北',唐山:'河北',秦皇岛:'河北',邯郸:'河北',邢台:'河北',保定:'河北',张家口:'河北',承德:'河北',沧州:'河北',廊坊:'河北',衡水:'河北',
  太原:'山西',大同:'山西',阳泉:'山西',长治:'山西',晋城:'山西',朔州:'山西',晋中:'山西',运城:'山西',忻州:'山西',临汾:'山西',吕梁:'山西',
  西安:'陕西',铜川:'陕西',宝鸡:'陕西',咸阳:'陕西',渭南:'陕西',延安:'陕西',汉中:'陕西',榆林:'陕西',安康:'陕西',商洛:'陕西',
  兰州:'甘肃',嘉峪关:'甘肃',金昌:'甘肃',白银:'甘肃',天水:'甘肃',武威:'甘肃',张掖:'甘肃',平凉:'甘肃',酒泉:'甘肃',
  庆阳:'甘肃',定西:'甘肃',陇南:'甘肃',临夏:'甘肃',甘南:'甘肃',
  银川:'宁夏',石嘴山:'宁夏',吴忠:'宁夏',固原:'宁夏',中卫:'宁夏',
  西宁:'青海',海东:'青海',海北:'青海',黄南:'青海',果洛:'青海',玉树:'青海',海西:'青海',
  济南:'山东',青岛:'山东',淄博:'山东',枣庄:'山东',东营:'山东',烟台:'山东',潍坊:'山东',济宁:'山东',泰安:'山东',
  威海:'山东',日照:'山东',临沂:'山东',德州:'山东',聊城:'山东',滨州:'山东',菏泽:'山东',
  郑州:'河南',开封:'河南',洛阳:'河南',平顶山:'河南',安阳:'河南',鹤壁:'河南',新乡:'河南',焦作:'河南',濮阳:'河南',
  许昌:'河南',漯河:'河南',三门峡:'河南',南阳:'河南',商丘:'河南',信阳:'河南',周口:'河南',驻马店:'河南',济源:'河南',
  南京:'江苏',无锡:'江苏',徐州:'江苏',常州:'江苏',苏州:'江苏',南通:'江苏',连云港:'江苏',淮安:'江苏',盐城:'江苏',
  扬州:'江苏',镇江:'江苏',泰州:'江苏',宿迁:'江苏',
  杭州:'浙江',宁波:'浙江',温州:'浙江',嘉兴:'浙江',湖州:'浙江',绍兴:'浙江',金华:'浙江',衢州:'浙江',舟山:'浙江',台州:'浙江',丽水:'浙江',
  合肥:'安徽',芜湖:'安徽',蚌埠:'安徽',淮南:'安徽',马鞍山:'安徽',淮北:'安徽',铜陵:'安徽',安庆:'安徽',黄山:'安徽',
  滁州:'安徽',阜阳:'安徽',宿州:'安徽',六安:'安徽',亳州:'安徽',池州:'安徽',宣城:'安徽',
  福州:'福建',厦门:'福建',莆田:'福建',三明:'福建',泉州:'福建',漳州:'福建',南平:'福建',龙岩:'福建',宁德:'福建',
  南昌:'江西',景德镇:'江西',萍乡:'江西',九江:'江西',新余:'江西',鹰潭:'江西',赣州:'江西',吉安:'江西',宜春:'江西',抚州:'江西',上饶:'江西',
  武汉:'湖北',黄石:'湖北',十堰:'湖北',宜昌:'湖北',襄阳:'湖北',鄂州:'湖北',荆门:'湖北',孝感:'湖北',荆州:'湖北',
  黄冈:'湖北',咸宁:'湖北',随州:'湖北',恩施:'湖北',仙桃:'湖北',潜江:'湖北',天门:'湖北',神农架:'湖北',
  长沙:'湖南',株洲:'湖南',湘潭:'湖南',衡阳:'湖南',邵阳:'湖南',岳阳:'湖南',常德:'湖南',张家界:'湖南',益阳:'湖南',
  郴州:'湖南',永州:'湖南',怀化:'湖南',娄底:'湖南',湘西:'湖南',
  广州:'广东',深圳:'广东',珠海:'广东',汕头:'广东',佛山:'广东',韶关:'广东',湛江:'广东',肇庆:'广东',江门:'广东',
  茂名:'广东',惠州:'广东',梅州:'广东',汕尾:'广东',河源:'广东',阳江:'广东',清远:'广东',东莞:'广东',中山:'广东',
  潮州:'广东',揭阳:'广东',云浮:'广东',
  南宁:'广西',柳州:'广西',桂林:'广西',梧州:'广西',北海:'广西',防城港:'广西',钦州:'广西',贵港:'广西',玉林:'广西',
  百色:'广西',贺州:'广西',河池:'广西',来宾:'广西',崇左:'广西',
  成都:'四川',自贡:'四川',攀枝花:'四川',泸州:'四川',德阳:'四川',绵阳:'四川',广元:'四川',遂宁:'四川',内江:'四川',
  乐山:'四川',南充:'四川',眉山:'四川',宜宾:'四川',广安:'四川',达州:'四川',雅安:'四川',巴中:'四川',资阳:'四川',
  阿坝:'四川',甘孜:'四川',凉山:'四川',
  贵阳:'贵州',六盘水:'贵州',遵义:'贵州',安顺:'贵州',毕节:'贵州',铜仁:'贵州',黔西南:'贵州',黔东南:'贵州',黔南:'贵州',
  昆明:'云南',曲靖:'云南',玉溪:'云南',保山:'云南',昭通:'云南',丽江:'云南',普洱:'云南',临沧:'云南',楚雄:'云南',
  红河:'云南',文山:'云南',西双版纳:'云南',大理:'云南',德宏:'云南',怒江:'云南',迪庆:'云南',
  拉萨:'西藏',日喀则:'西藏',昌都:'西藏',林芝:'西藏',山南:'西藏',那曲:'西藏',阿里:'西藏',
  乌鲁木齐:'新疆',克拉玛依:'新疆',吐鲁番:'新疆',哈密:'新疆',昌吉:'新疆',阜康:'新疆',博乐:'新疆',库尔勒:'新疆',
  阿克苏:'新疆',阿图什:'新疆',喀什:'新疆',和田:'新疆',伊宁:'新疆',奎屯:'新疆',塔城:'新疆',阿勒泰:'新疆',
  石河子:'新疆',五家渠:'新疆',阿拉尔:'新疆',图木舒克:'新疆',北屯:'新疆',铁门关:'新疆',双河:'新疆',
  可克达拉:'新疆',昆玉:'新疆',胡杨河:'新疆',新星:'新疆',
  香港:'香港',澳门:'澳门',台北:'台湾',高雄:'台湾',台中:'台湾',台南:'台湾'
};
function cityKey(s) {
  return String(s || '').trim().replace(/\s+/g, '').replace(/市$/, '');
}
// 只做“城市 → 省份”自动归属；区/县留空自己填
function resolveOrg(prov, city, district) {
  let p = prov, c = city, d = district;
  if (!p && c) p = CITY2PROV[cityKey(c)] || '';
  return [p || '', c || '', d || ''];
}
function normTime(v, def) {
  const s = String(v || '').trim();
  const m = s.match(/^(\d{1,2}):(\d{2})$/);
  if (!m) return def;
  let h = parseInt(m[1], 10), mi = parseInt(m[2], 10);
  if (h > 23) h = 23;
  if (mi > 59) mi = 0;
  const half = mi >= 30 ? 30 : 0;
  return (h < 10 ? '0' : '') + h + ':' + (half ? '30' : '00');
}
function row2obj(r) {
  return {
    id: r.id, province: r.province || '', city: r.city || '', district: r.district || '',
    name: r.name || '', h_days: r.h_days || '', h_start: r.h_start || '', h_end: r.h_end || '',
    h_note: r.h_note || '', address: r.address || '', stations: r.stations || '',
    buses: r.buses || '', phone: r.phone || '', contact: r.contact || '',
    intro: r.intro || '', tips: r.tips || '', updater: r.updater || '',
    created_at: r.created_at || '', updated_at: r.updated_at || ''
  };
}
function normalize(d) {
  const g = k => String(d[k] == null ? '' : d[k]).trim();
  const org = resolveOrg(cut(g('province'), 20), cut(g('city'), 20), cut(g('district'), 20));
  return {
    province: org[0], city: org[1], district: org[2],
    name: cut(g('name'), 40), h_days: cut(g('h_days') || '每天', 10),
    h_start: normTime(g('h_start'), '18:30'), h_end: normTime(g('h_end'), '21:30'),
    h_note: cut(g('h_note'), 40), address: cut(g('address'), 120),
    stations: cut(g('stations'), 60), buses: cut(g('buses'), 80), phone: cut(g('phone'), 40),
    contact: cut(g('contact'), 30), intro: cut(g('intro'), MAX_INTRO), tips: cut(g('tips'), 80),
    updater: cut(g('updater'), 20)
  };
}

async function listVenues(u, env) {
  const province = (u.searchParams.get('province') || '').trim();
  const city = (u.searchParams.get('city') || '').trim();
  const q = (u.searchParams.get('q') || '').trim();
  let sql = 'SELECT * FROM venues WHERE 1=1';
  const b = [];
  if (province) { sql += ' AND province=?'; b.push(province); }
  if (city) { sql += ' AND city=?'; b.push(city); }
  if (q) {
    sql += ' AND (name LIKE ? OR address LIKE ? OR buses LIKE ? OR stations LIKE ? OR district LIKE ? OR city LIKE ? OR intro LIKE ? OR contact LIKE ? OR tips LIKE ? OR h_note LIKE ?)';
    const k = '%' + q + '%';
    for (let i = 0; i < 10; i++) b.push(k);
  }
  sql += ' ORDER BY updated_at DESC, name';
  const r = await env.DB.prepare(sql).bind(...b).all();
  const items = (r.results || []).map(row2obj);

  const pv = await env.DB.prepare('SELECT province, COUNT(*) AS n FROM venues GROUP BY province ORDER BY n DESC, province').all();
  const provinces = (pv.results || []).map(x => ({ province: x.province, count: x.n }));

  let cities = [];
  if (province) {
    const cv = await env.DB.prepare('SELECT city, COUNT(*) AS n FROM venues WHERE province=? GROUP BY city ORDER BY n DESC, city').bind(province).all();
    cities = (cv.results || []).map(x => ({ city: x.city, count: x.n }));
  }
  return json({ items, total: items.length, provinces, cities });
}

async function saveVenue(req, env, id) {
  let d = {};
  try { d = await req.json(); } catch (e) { return json({ error: '格式错误' }, 400); }
  const f = normalize(d);
  if (!f.province || !f.city || !f.name || !f.intro) return json({ error: '省份、城市、舞场名称、简介必须填' }, 400);
  const now = new Date().toISOString();
  if (id) {
    const old = await env.DB.prepare('SELECT id FROM venues WHERE id=?').bind(id).first();
    if (!old) return json({ error: '记录不存在' }, 404);
    await env.DB.prepare('UPDATE venues SET province=?,city=?,district=?,name=?,h_days=?,h_start=?,h_end=?,h_note=?,address=?,stations=?,buses=?,phone=?,contact=?,intro=?,tips=?,updater=?,updated_at=? WHERE id=?')
      .bind(f.province, f.city, f.district, f.name, f.h_days, f.h_start, f.h_end, f.h_note, f.address, f.stations, f.buses, f.phone, f.contact, f.intro, f.tips, f.updater, now, id).run();
    return json({ ok: true, id });
  }
  const res = await env.DB.prepare('INSERT INTO venues (province,city,district,name,h_days,h_start,h_end,h_note,address,stations,buses,phone,contact,intro,tips,updater,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
    .bind(f.province, f.city, f.district, f.name, f.h_days, f.h_start, f.h_end, f.h_note, f.address, f.stations, f.buses, f.phone, f.contact, f.intro, f.tips, f.updater, now, now).run();
  return json({ ok: true, id: res.meta ? res.meta.last_row_id : null });
}

async function delVenue(env, id) {
  await env.DB.prepare('DELETE FROM venues WHERE id=?').bind(id).run();
  return json({ ok: true });
}

const CSV_HEAD = ['省份', '城市', '城区/商圈', '舞场名称', '适用日', '开始时间', '结束时间', '时间备注', '位置说明', '附近公交站', '途经线路', '联系电话', '组织者', '简介', '提示', '更新人'];
function csvCell(v) {
  const s = String(v == null ? '' : v);
  return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}
async function exportCsv(env) {
  const r = await env.DB.prepare('SELECT * FROM venues ORDER BY province, city, name').all();
  const lines = [CSV_HEAD.join(',')];
  for (const x of (r.results || [])) {
    const v = row2obj(x);
    lines.push([v.province, v.city, v.district, v.name, v.h_days, v.h_start, v.h_end, v.h_note, v.address, v.stations, v.buses, v.phone, v.contact, v.intro, v.tips, v.updater].map(csvCell).join(','));
  }
  return new Response('\uFEFF' + lines.join('\r\n'), {
    headers: {
      'content-type': 'text/csv;charset=utf-8',
      'content-disposition': 'attachment; filename="venues.csv"'
    }
  });
}

function parseCsv(text) {
  const rows = [];
  let row = [], cur = '', q = false;
  const s = String(text || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (q) {
      if (ch === '"') { if (s[i + 1] === '"') { cur += '"'; i++; } else q = false; }
      else cur += ch;
    } else {
      if (ch === '"') q = true;
      else if (ch === ',') { row.push(cur); cur = ''; }
      else if (ch === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
      else cur += ch;
    }
  }
  if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
  return rows.filter(r => r.some(c => String(c).trim() !== ''));
}

async function importData(req, env) {
  let body = {};
  try { body = await req.json(); } catch (e) { return json({ error: '格式错误' }, 400); }
  const rows = parseCsv(String(body.csv || '').replace(/^\uFEFF/, ''));
  if (rows.length < 2) return json({ error: '文件里没有数据行' }, 400);
  const head = rows[0].map(h => String(h).trim());
  const idx = {};
  for (const name of CSV_HEAD) idx[name] = head.indexOf(name);
  const pick = (r, name) => (idx[name] >= 0 ? String(r[idx[name]] == null ? '' : r[idx[name]]).trim() : '');
  let ok = 0, skip = 0;
  const now = new Date().toISOString();
  for (let i = 1; i < rows.length; i++) {
    const r = rows[i];
    const f = normalize({
      province: pick(r, '省份'), city: pick(r, '城市'), district: pick(r, '城区/商圈'),
      name: pick(r, '舞场名称'), h_days: pick(r, '适用日'), h_start: pick(r, '开始时间'),
      h_end: pick(r, '结束时间'), h_note: pick(r, '时间备注'), address: pick(r, '位置说明'),
      stations: pick(r, '附近公交站'), buses: pick(r, '途经线路'), phone: pick(r, '联系电话'),
      contact: pick(r, '组织者'), intro: pick(r, '简介'), tips: pick(r, '提示'), updater: pick(r, '更新人')
    });
    if (!f.province || !f.city || !f.name) { skip++; continue; }
    await env.DB.prepare('INSERT INTO venues (province,city,district,name,h_days,h_start,h_end,h_note,address,stations,buses,phone,contact,intro,tips,updater,created_at,updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
      .bind(f.province, f.city, f.district, f.name, f.h_days, f.h_start, f.h_end, f.h_note, f.address, f.stations, f.buses, f.phone, f.contact, f.intro, f.tips, f.updater, now, now).run();
    ok++;
  }
  return json({ ok: true, added: ok, skipped: skip });
}

const PAGE = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#0f766e">
<title>舞场库</title>
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;background:#f2f5f6;color:#16232b;padding-bottom:96px}
header{position:sticky;top:0;z-index:10;background:#fff;padding:12px 14px 0;box-shadow:0 2px 10px rgba(16,42,56,.07)}
.hd{display:flex;align-items:baseline;gap:8px}
.hd h1{font-size:20px;margin:0;letter-spacing:1px}
.hd span.n{font-size:13px;color:#7c8b94}
.hd .tools{margin-left:auto;font-size:13px;color:#0f766e;border:1px solid #cfe3e0;border-radius:8px;padding:3px 9px;background:#f3faf9}
.searchbar{display:flex;gap:8px;margin-top:10px;padding-bottom:8px}
.searchbar input{flex:1;height:42px;border:1px solid #dfe6ea;border-radius:10px;padding:0 12px;font-size:15px;background:#f7f9fa;outline:none}
.searchbar input:focus{border-color:#0f766e;background:#fff}
.searchbar button{height:42px;padding:0 16px;border:0;border-radius:10px;background:#0f766e;color:#fff;font-size:15px}
.chips{display:flex;gap:8px;overflow-x:auto;padding:0 14px 10px;margin:0 -14px;scrollbar-width:none}
.chips::-webkit-scrollbar{display:none}
.chips.small .chip{font-size:13px;padding:5px 12px}
.lbl{font-size:12px;color:#93a2ab;padding:0 0 6px}
.chip{flex:0 0 auto;padding:7px 14px;border-radius:999px;background:#eef2f4;color:#456;font-size:14px;border:1px solid transparent}
.chip.on{background:#0f766e;color:#fff;border-color:#0f766e}
main{padding:12px 14px}
.card{background:#fff;border-radius:14px;padding:14px;margin-bottom:12px;box-shadow:0 1px 6px rgba(16,42,56,.06)}
.nm{font-size:17px;font-weight:600;line-height:1.4}
.badge{font-size:11px;color:#a06000;background:#fff4e0;padding:2px 7px;border-radius:5px;margin-left:6px;vertical-align:2px}
.line{font-size:14px;color:#3d4d57;line-height:1.7;word-break:break-all;margin-top:3px}
.line b{font-weight:500;color:#8a99a3;margin-right:6px;font-size:13px}
.time{font-size:14px;color:#0f766e;font-weight:500;margin-top:6px}
.intro{margin-top:8px;font-size:13px;color:#6b7a84;line-height:1.6;border-left:3px solid #d6e7e4;padding-left:8px}
.empty{text-align:center;color:#94a3ad;padding:60px 0;font-size:15px;line-height:2}
#fab{position:fixed;left:14px;right:14px;bottom:18px;height:52px;border:0;border-radius:14px;background:#0f766e;color:#fff;font-size:17px;font-weight:600;box-shadow:0 6px 20px rgba(15,118,110,.35);z-index:12}
.mask{position:fixed;inset:0;background:rgba(10,25,35,.45);z-index:20;display:flex;align-items:flex-end;justify-content:center}
.mask.hide{display:none}
.panel{background:#fff;width:100%;max-width:640px;max-height:92vh;overflow-y:auto;border-radius:18px 18px 0 0;padding:16px 16px 28px}
.panel h2{font-size:18px;margin:4px 0 12px}
.kv{display:flex;gap:10px;padding:9px 0;border-bottom:1px solid #f0f3f5;font-size:15px;line-height:1.6}
.kv .k{flex:0 0 66px;color:#8a99a3;font-size:13px;padding-top:2px}
.kv .v{flex:1;word-break:break-all}
.btnrow{display:flex;gap:10px;margin-top:16px}
.btn{flex:1;height:48px;border:0;border-radius:12px;font-size:16px;font-weight:500;background:#eef2f4;color:#2b3a44;text-align:center;line-height:48px;text-decoration:none}
.btn.primary{background:#0f766e;color:#fff}
.btn.warn{background:#fdecea;color:#c0392b}
.btn.ghost{background:#fff;border:1px solid #dfe6ea;color:#456}
label.f{display:block;margin:14px 0 6px;font-size:14px;color:#43535e}
label.f i{color:#e03131;font-style:normal}
.inp{width:100%;height:44px;border:1px solid #dfe6ea;border-radius:10px;padding:0 12px;font-size:15px;background:#fbfcfd;outline:none;font-family:inherit}
.inp:focus{border-color:#0f766e;background:#fff}
select.inp{appearance:none;background-image:linear-gradient(45deg,transparent 50%,#8a99a3 50%),linear-gradient(135deg,#8a99a3 50%,transparent 50%);background-position:calc(100% - 16px) 19px,calc(100% - 11px) 19px;background-size:5px 5px;background-repeat:no-repeat}
textarea.inp{height:auto;min-height:76px;padding:10px 12px;line-height:1.6;resize:vertical}
.counter{text-align:right;font-size:12px;color:#9aa8b1;margin-top:4px}
.two{display:flex;gap:10px}
.two>div{flex:1}
.three{display:flex;gap:8px}
.three>div{flex:1}
.toprow{display:flex;justify-content:space-between;align-items:center;margin-bottom:4px}
.x{width:32px;height:32px;border:0;background:#f0f3f5;border-radius:50%;font-size:16px;color:#67757f}
.toast{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(20,35,45,.9);color:#fff;padding:12px 18px;border-radius:10px;font-size:15px;z-index:40;opacity:0;transition:opacity .2s;pointer-events:none}
.toast.on{opacity:1}
.foot{display:flex;gap:10px;margin-top:20px}
.foot .btn{height:44px;line-height:44px;font-size:15px}
.hint{font-size:12px;color:#9aa8b1;margin-top:5px;line-height:1.5}
#login{position:fixed;inset:0;background:#f2f5f6;z-index:50;display:flex;flex-direction:column;justify-content:center;padding:0 28px}
#login.hide{display:none}
#login h2{font-size:22px;text-align:center;margin-bottom:6px}
#login p{text-align:center;color:#8a99a3;font-size:14px;margin:0 0 22px}
</style>
</head>
<body>
<header>
  <div class="hd"><h1>舞场库</h1><span class="n" id="count"></span><button class="tools" id="btTools">数据</button></div>
  <div class="searchbar">
    <input id="q" placeholder="搜舞场名 / 地址 / 公交线路 / 车站">
    <button id="btnSearch">搜索</button>
  </div>
  <div class="lbl">选省份</div>
  <div class="chips" id="provs"></div>
  <div id="cityBox" style="display:none">
    <div class="lbl">选城市</div>
    <div class="chips small" id="cities"></div>
  </div>
</header>
<main id="list"></main>
<button id="fab">＋ 新增舞场</button>
<div class="mask hide" id="sheet"><div class="panel" id="panel"></div></div>
<div class="toast" id="toast"></div>
<datalist id="provList"></datalist>

<div id="login" class="hide">
  <h2>舞场库</h2>
  <p>请输入访问密码</p>
  <input class="inp" id="pwd" type="password" placeholder="访问密码" style="text-align:center;letter-spacing:3px">
  <button class="btn primary" id="btnLogin" style="margin-top:16px">进入</button>
</div>

<script>
var S={province:'',city:'',q:'',items:[],provinces:[],cities:[]};
var PROVS=['海南','黑龙江','新疆','北京','上海','天津','重庆','吉林','辽宁','内蒙古','河北','山西','陕西','甘肃','宁夏','青海','山东','河南','江苏','浙江','安徽','福建','江西','湖北','湖南','广东','广西','四川','贵州','云南','西藏','香港','澳门','台湾'];
var DAYS=['每天','周一至周五','周末','周六','周日','不定期'];
var C2P=${JSON.stringify(CITY2PROV)};
function el(id){return document.getElementById(id)}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function toast(m){var t=el('toast');t.textContent=m;t.className='toast on';setTimeout(function(){t.className='toast'},1600)}
function api(path,opt){
  opt=opt||{};
  opt.headers=Object.assign({'content-type':'application/json'},opt.headers||{});
  opt.credentials='same-origin';
  return fetch(path,opt).then(function(r){
    if(r.status===401){el('login').className='';throw new Error('need login')}
    return r.json().then(function(j){if(j&&j.error){toast(j.error);throw new Error(j.error)}return j});
  });
}
function isIndoor(name){return /室内|舞厅|场馆|馆内/.test(String(name||''))}
function hoursText(v){
  var s=(v.h_days||'每天')+' '+(v.h_start||'')+'–'+(v.h_end||'');
  if(v.h_note)s+=' · '+v.h_note;
  return s;
}
function load(cb){
  var url='/api/venues?province='+encodeURIComponent(S.province)+'&city='+encodeURIComponent(S.city)+'&q='+encodeURIComponent(S.q);
  api(url).then(function(d){
    S.items=d.items;S.provinces=d.provinces;S.cities=d.cities;
    renderProvs();renderCities();renderList();
    if(cb)cb();
  }).catch(function(){});
}
function renderProvs(){
  var h='<div class="chip'+(S.province?'':' on')+'" data-v="">全部</div>';
  for(var i=0;i<S.provinces.length;i++){
    var c=S.provinces[i];
    h+='<div class="chip'+(S.province===c.province?' on':'')+'" data-v="'+esc(c.province)+'">'+esc(c.province)+' '+c.count+'</div>';
  }
  el('provs').innerHTML=h;
  var ks=el('provs').getElementsByClassName('chip');
  for(var k=0;k<ks.length;k++){
    ks[k].onclick=function(){S.province=this.getAttribute('data-v');S.city='';load()};
  }
}
function renderCities(){
  if(!S.province){el('cityBox').style.display='none';return}
  el('cityBox').style.display='block';
  var h='<div class="chip'+(S.city?'':' on')+'" data-v="">全部</div>';
  for(var i=0;i<S.cities.length;i++){
    var c=S.cities[i];
    h+='<div class="chip'+(S.city===c.city?' on':'')+'" data-v="'+esc(c.city)+'">'+esc(c.city)+' '+c.count+'</div>';
  }
  el('cities').innerHTML=h;
  var ks=el('cities').getElementsByClassName('chip');
  for(var k=0;k<ks.length;k++){
    ks[k].onclick=function(){S.city=this.getAttribute('data-v');load()};
  }
}
function renderList(){
  el('count').textContent='共 '+S.items.length+' 家';
  if(!S.items.length){
    el('list').innerHTML='<div class="empty">这里还没有舞场<br>点下面的按钮录入第一家</div>';
    return;
  }
  var h='';
  for(var i=0;i<S.items.length;i++){
    var v=S.items[i];
    var badge=isIndoor(v.name)?'<span class="badge">室内</span>':'';
    var bus=[];
    if(v.buses)bus.push(esc(v.buses));
    if(v.stations)bus.push(esc(v.stations));
    h+='<div class="card" data-id="'+v.id+'">'
      +'<div class="nm">'+esc(v.name)+badge+'</div>'
      +'<div class="time">'+esc(hoursText(v))+'</div>'
      +(v.address?'<div class="line"><b>怎么走</b>'+esc(v.address)+'</div>':'')
      +(bus.length?'<div class="line"><b>公交</b>'+bus.join(' · ')+'</div>':'')
      +'<div class="line"><b>在哪</b>'+esc(v.province+' '+v.city+(v.district?' '+v.district:''))+'</div>'
      +(v.intro?'<div class="intro">'+esc(v.intro)+'</div>':'')
      +'</div>';
  }
  el('list').innerHTML=h;
  var cards=el('list').getElementsByClassName('card');
  for(var m=0;m<cards.length;m++){
    cards[m].onclick=function(){openDetail(parseInt(this.getAttribute('data-id'),10))};
  }
}
function findV(id){for(var i=0;i<S.items.length;i++)if(S.items[i].id===id)return S.items[i];return null}
function navUrl(v){
  var kw=[v.city,v.name,v.address].filter(Boolean).join(' ');
  return 'https://uri.amap.com/search?keyword='+encodeURIComponent(kw)+'&city='+encodeURIComponent(v.city||'')+'&callnative=1';
}
function showSheet(html){el('panel').innerHTML=html;el('sheet').className='mask'}
function closeSheet(){el('sheet').className='mask hide'}

function openDetail(id){
  var v=findV(id);if(!v)return;
  var rows='';
  function kv(k,val){if(val)rows+='<div class="kv"><div class="k">'+k+'</div><div class="v">'+esc(val)+'</div></div>'}
  kv('省市',v.province+' · '+v.city+(v.district?' · '+v.district:''));
  kv('时间',hoursText(v));
  kv('怎么走',v.address);
  kv('车站',v.stations);
  kv('线路',v.buses);
  kv('电话',v.phone);
  kv('组织者',v.contact);
  kv('简介',v.intro);
  kv('提示',v.tips);
  kv('更新',v.updated_at?v.updated_at.slice(0,10)+(v.updater?' · '+v.updater:''):'');
  var h='<div class="toprow"><h2>'+esc(v.name)+(isIndoor(v.name)?' <span class="badge">室内</span>':'')+'</h2><button class="x" id="x1">✕</button></div>'+rows
    +'<div class="btnrow">'
    +'<a class="btn primary" href="'+navUrl(v)+'" target="_blank">导航过去</a>'
    +(v.phone?'<a class="btn ghost" href="tel:'+esc(v.phone)+'">打电话</a>':'')
    +'</div>'
    +'<div class="btnrow"><button class="btn ghost" id="btShare">复制分享链接</button><button class="btn" id="btEdit">编辑</button><button class="btn warn" id="btDel">删除</button></div>';
  showSheet(h);
  el('x1').onclick=closeSheet;
  el('btEdit').onclick=function(){openForm(v)};
  el('btDel').onclick=function(){
    if(!confirm('确定删除「'+v.name+'」？'))return;
    api('/api/venues/'+v.id,{method:'DELETE'}).then(function(){closeSheet();toast('已删除');load()});
  };
  el('btShare').onclick=function(){
    var link=location.origin+'/?id='+v.id;
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(link).then(function(){toast('链接已复制，去微信粘贴')},function(){prompt('长按复制链接',link)});
    }else{prompt('长按复制链接',link)}
  };
}

function timeOpts(sel){
  var h='';
  for(var i=0;i<48;i++){
    var hh=Math.floor(i/2);
    var t=(hh<10?'0':'')+hh+':'+(i%2?'30':'00');
    h+='<option value="'+t+'"'+(t===sel?' selected':'')+'>'+t+'</option>';
  }
  return h;
}
function dayOpts(sel){
  var h='';
  for(var i=0;i<DAYS.length;i++)h+='<option value="'+DAYS[i]+'"'+(DAYS[i]===sel?' selected':'')+'>'+DAYS[i]+'</option>';
  return h;
}

function openForm(v){
  var d=v||{province:S.province,city:S.city,h_days:'每天',h_start:'18:30',h_end:'21:30'};
  var dl='';
  for(var i=0;i<PROVS.length;i++)dl+='<option value="'+PROVS[i]+'">';
  el('provList').innerHTML=dl;
  var h='<div class="toprow"><h2>'+(v?'编辑舞场':'新增舞场')+'</h2><button class="x" id="xf">✕</button></div>'
    +'<div class="two"><div><label class="f">省份 <i>*</i></label><input class="inp" id="f_prov" list="provList" value="'+esc(d.province)+'" placeholder="如 海南"></div>'
    +'<div><label class="f">城市 <i>*</i></label><input class="inp" id="f_city" value="'+esc(d.city)+'" placeholder="如 三亚，会自动带出省份"></div></div>'
    +'<label class="f">城区 / 商圈</label><input class="inp" id="f_district" value="'+esc(d.district)+'" placeholder="选填，如 天涯区">'
    +'<label class="f">舞场名称 <i>*</i></label><input class="inp" id="f_name" value="'+esc(d.name)+'" placeholder="室内的写在名称里，如「人民公园舞厅（室内）」">'
    +'<label class="f">跳舞时间</label>'
    +'<div class="three">'
      +'<div><select class="inp" id="f_days">'+dayOpts(d.h_days||'每天')+'</select></div>'
      +'<div><select class="inp" id="f_start">'+timeOpts(d.h_start||'18:30')+'</select></div>'
      +'<div><select class="inp" id="f_end">'+timeOpts(d.h_end||'21:30')+'</select></div>'
    +'</div>'
    +'<div class="hint">左边选日子，中间开始、右边结束（24 小时制，半小时一档；点开后可直接按 ↑ ↓ 键调）</div>'
    +'<label class="f">时间备注</label><input class="inp" id="f_hn" value="'+esc(d.h_note)+'" placeholder="选填，如 雨天停、夏季提前半小时">'
    +'<label class="f">怎么走（不用门牌号）</label><input class="inp" id="f_addr" value="'+esc(d.address)+'" placeholder="如 人民公园东门里侧空地、海边栈道尽头">'
    +'<div class="hint">写清在哪个广场/公园的哪个位置即可，导航是按“城市＋舞场名称”找的</div>'
    +'<div class="two"><div><label class="f">附近公交站</label><input class="inp" id="f_station" value="'+esc(d.stations)+'" placeholder="如 海月广场站"></div>'
    +'<div><label class="f">途经线路</label><input class="inp" id="f_bus" value="'+esc(d.buses)+'" placeholder="如 3路、17路"></div></div>'
    +'<div class="two"><div><label class="f">联系电话</label><input class="inp" id="f_phone" value="'+esc(d.phone)+'" inputmode="tel" placeholder="选填"></div>'
    +'<div><label class="f">组织者 / 领舞</label><input class="inp" id="f_contact" value="'+esc(d.contact)+'" placeholder="昵称，选填"></div></div>'
    +'<label class="f">简介（60 字内） <i>*</i></label><textarea class="inp" id="f_intro" maxlength="60" placeholder="地面、人多不多、新手友不友好">'+esc(d.intro)+'</textarea><div class="counter" id="cnt">0 / 60</div>'
    +'<label class="f">提示（一句话）</label><input class="inp" id="f_tips" value="'+esc(d.tips)+'" placeholder="如 20点后人最多、节假日停">'
    +'<label class="f">你的名字（更新人）</label><input class="inp" id="f_updater" value="'+esc(d.updater||localStorage.getItem('ab_name')||'')+'" placeholder="方便别人知道找谁核实">'
    +'<div class="foot"><button class="btn ghost" id="fcancel">取消</button><button class="btn primary" id="fsave">保存</button></div>';
  showSheet(h);
  var cnt=el('cnt');
  function updCnt(){cnt.textContent=Array.from(el('f_intro').value).length+' / 60'}
  el('f_intro').oninput=updCnt;updCnt();
  el('xf').onclick=closeSheet;el('fcancel').onclick=closeSheet;
  var pe=el('f_prov'),ce=el('f_city');
  ce.onblur=function(){
    var cv=String(ce.value||'').trim().replace(/\s+/g,'').replace(/市$/,'');
    var h=C2P[cv];
    if(!h)return;
    if(!pe.value.trim()||pe.getAttribute('data-auto')==='1'){pe.value=h;pe.setAttribute('data-auto','1');toast(h+' · '+cv)}
  };
  pe.oninput=function(){pe.setAttribute('data-auto','0')};
  el('fsave').onclick=function(){
    var data={
      province:el('f_prov').value,city:el('f_city').value,district:el('f_district').value,
      name:el('f_name').value,h_days:el('f_days').value,h_start:el('f_start').value,
      h_end:el('f_end').value,h_note:el('f_hn').value,address:el('f_addr').value,
      stations:el('f_station').value,buses:el('f_bus').value,phone:el('f_phone').value,
      contact:el('f_contact').value,intro:el('f_intro').value,tips:el('f_tips').value,
      updater:el('f_updater').value
    };
    if(!data.province||!data.city||!data.name||!data.intro){toast('省份、城市、名称、简介必填');return}
    if(Array.from(data.intro).length>60){toast('简介超过 60 字');return}
    if(data.h_end<=data.h_start){toast('结束时间要晚于开始时间');return}
    var opt={method:v?'PUT':'POST',body:JSON.stringify(data)};
    var url=v?('/api/venues/'+v.id):'/api/venues';
    api(url,opt).then(function(){
      if(data.updater)localStorage.setItem('ab_name',data.updater);
      closeSheet();toast(v?'已保存':'已添加');
      S.province=data.province;S.city=data.city;load();
    });
  };
}

function openTools(){
  var h='<div class="toprow"><h2>数据</h2><button class="x" id="xt">✕</button></div>'
    +'<div class="kv"><div class="v">导出后可用 Excel 打开批量编辑，再导入回来。</div></div>'
    +'<div class="btnrow"><button class="btn" id="btExp">导出 CSV</button><button class="btn" id="btImp">导入 CSV</button></div>'
    +'<div class="btnrow"><button class="btn ghost" id="btOut">退出登录</button></div>'
    +'<input type="file" id="file" accept=".csv,text/csv" style="display:none">';
  showSheet(h);
  el('xt').onclick=closeSheet;
  el('btExp').onclick=function(){location.href='/api/export.csv'};
  el('btImp').onclick=function(){el('file').click()};
  el('btOut').onclick=function(){
    api('/api/logout',{method:'POST'}).then(function(){location.reload()});
  };
  el('file').onchange=function(){
    var f=this.files[0];if(!f)return;
    var rd=new FileReader();
    rd.onload=function(){
      api('/api/import',{method:'POST',body:JSON.stringify({csv:rd.result})}).then(function(r){
        closeSheet();toast('导入 '+r.added+' 条，跳过 '+r.skipped+' 条');load();
      });
    };
    rd.readAsText(f,'utf-8');
  };
}

el('btnSearch').onclick=function(){S.q=el('q').value.trim();load()};
el('q').onkeydown=function(e){if(e.key==='Enter'){S.q=this.value.trim();load()}};
el('fab').onclick=function(){openForm(null)};
el('btTools').onclick=openTools;
el('sheet').onclick=function(e){if(e.target===el('sheet'))closeSheet()};
el('btnLogin').onclick=function(){
  var pv=el('pwd').value;
  fetch('/api/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({pwd:pv})})
    .then(function(r){return r.json()})
    .then(function(j){
      if(j.ok){el('login').className='hide';load(afterLoad)}else{toast(j.error||'密码不对')}
    });
};
el('pwd').onkeydown=function(e){if(e.key==='Enter')el('btnLogin').click()};

function afterLoad(){
  var m=location.search.match(/[?&]id=(\\d+)/);
  if(m){var id=parseInt(m[1],10);var v=findV(id);if(v)openDetail(id)}
}
load(afterLoad);
</script>
</body>
</html>`;
