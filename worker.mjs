// 舞场库 v3 · 省市两级 + 时间结构化 + 位置选填
const COOKIE = 'ab';
const MAX_INTRO = 60;
const LOGO_B64 = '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';
const OG_B64 = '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';

export default {
  async fetch(request, env) {
    const u = new URL(request.url);
    const p = u.pathname;
    try {
      // 微信站长认证：/xxx.txt 内容由 secret WX_VERIFY = "文件名|内容" 提供
      if (p.endsWith('.txt')) {
        const raw = String(env.WX_VERIFY || '');
        const i = raw.indexOf('|');
        if (i > 0 && p.slice(1) === raw.slice(0, i)) {
          return new Response(raw.slice(i + 1), { headers: { 'content-type': 'text/plain;charset=utf-8', 'cache-control': 'no-store' } });
        }
      }      if (p === '/api/login' && request.method === 'POST') return await doLogin(request, env);
      if (p === '/api/logout') return json({ ok: true }, 200, { 'Set-Cookie': COOKIE + '=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax' });
      // 公开接口：任何人不用密码就能看（只读）
      if (p === '/api/venues' && request.method === 'GET') {
        const tt = await token(env);
        return await listVenues(u, env, readCookie(request, COOKIE) === tt);
      }
      if (p.startsWith('/api/')) {
        const t = await token(env);
        if (readCookie(request, COOKIE) !== t) return json({ error: '未登录' }, 401);
        if (p === '/api/venues' && request.method === 'POST') return await saveVenue(request, env, null);
        if (/^\/api\/venues\/\d+$/.test(p) && request.method === 'PUT') return await saveVenue(request, env, Number(p.split('/').pop()));
        if (/^\/api\/venues\/\d+$/.test(p) && request.method === 'DELETE') return await delVenue(env, Number(p.split('/').pop()));
        if (p === '/api/export.csv') return await exportCsv(env);
        if (p === '/api/import' && request.method === 'POST') return await importData(request, env);
        return json({ error: '未知接口' }, 404);
      }
      if (p === '/og.png') {
        const bin = Uint8Array.from(atob(OG_B64), c => c.charCodeAt(0));
        return new Response(bin, { headers: { 'content-type': 'image/png', 'cache-control': 'public, max-age=604800' } });
      }
      if (p === '/logo.png') {
        const bin = Uint8Array.from(atob(LOGO_B64), c => c.charCodeAt(0));
        return new Response(bin, { headers: { 'content-type': 'image/png', 'cache-control': 'public, max-age=604800' } });
      }
      const cf = request.cf || {};
      const page = PAGE
        .replace(/__ORIGIN__/g, u.origin)
        .replace(/__CFCITY__/g, JSON.stringify(String(cf.city || '')));
      return new Response(page, { headers: { 'content-type': 'text/html;charset=utf-8', 'cache-control': 'no-cache' } });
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

async function listVenues(u, env, authed) {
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
  return json({ items, total: items.length, provinces, cities, authed: !!authed });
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
<title>舞场库 · 全国新疆舞舞场地图</title>
<meta name="description" content="到陌生城市，三步找到当地舞场：选省份、选城市，看时间公交，一键导航。全国舞友一起补录的免费舞场库。">
<meta property="og:type" content="website">
<meta property="og:site_name" content="舞场库">
<meta property="og:title" content="舞场库 · 全国新疆舞舞场地图">
<meta property="og:description" content="到陌生城市，三步找到当地舞场：看时间、看公交、点导航。">
<meta property="og:image" content="__ORIGIN__/og.png">
<meta property="og:url" content="__ORIGIN__/">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="舞场库 · 全国新疆舞舞场地图">
<meta name="twitter:description" content="到陌生城市，三步找到当地舞场。">
<meta name="twitter:image" content="__ORIGIN__/og.png">
<meta name="apple-mobile-web-app-title" content="舞场库">
<link rel="icon" href="/og.png">
<link rel="apple-touch-icon" href="/og.png">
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
#login .btn{flex:none;width:100%}
/* ---- 字号缩放（A＋） ---- */
html{font-size:16px}
html.big{font-size:18.4px}
body{font-size:.9375rem}
.hd h1{font-size:1.25rem}
.hd span.n{font-size:.8125rem}
.hd .tools{font-size:.8125rem}
.searchbar input,.searchbar button{font-size:.9375rem}
.lbl{font-size:.75rem}
.chip{font-size:.875rem}
.chips.small .chip{font-size:.8125rem}
.nm{font-size:1.09rem}
.line{font-size:.875rem}
.intro{font-size:.8125rem}
.kv{font-size:.9375rem}
.kv .k{font-size:.8125rem}
.btn{font-size:1rem}
.inp{font-size:.9375rem}
label.f{font-size:.875rem}
.hint{font-size:.75rem}
.empty{font-size:.9375rem}
/* ---- 卡片：信息带 ---- */
.card{padding:14px 14px 12px;position:relative}
.crow{display:flex;align-items:flex-start;gap:8px}
.crow .nm{flex:1;padding-right:34px}
.navi{position:absolute;top:12px;right:12px;width:34px;height:34px;border-radius:50%;background:#e8f6f4;color:#0b6b63;border:0;display:flex;align-items:center;justify-content:center;font-size:15px;line-height:1}
.navi:active{background:#d3ece8}
.timepill{display:inline-flex;align-items:center;gap:5px;margin-top:9px;background:#0f766e;color:#fff;font-size:.875rem;font-weight:600;padding:5px 11px;border-radius:9px;letter-spacing:.3px}
.timepill .dot{width:5px;height:5px;border-radius:50%;background:#8ff0e2}
.note{font-size:.8125rem;color:#a06000;margin-left:7px}
.pinrow{font-size:.8125rem;color:#8a99a3;margin-top:7px}
.busrow{font-size:.875rem;color:#3d4d57;margin-top:5px;line-height:1.55}
.busrow b{font-weight:500;color:#8a99a3;font-size:.8125rem;margin-right:6px}
.walkrow{font-size:.8125rem;color:#5d6c76;margin-top:5px;line-height:1.55}
.walkrow b{font-weight:500;color:#a0aeb6;margin-right:6px}
.card .intro{margin-top:9px}
/* ---- 详情：关键信息卡 ---- */
.hero{background:linear-gradient(135deg,#0f766e,#12897f);border-radius:14px;padding:15px 16px 14px;color:#fff;margin:2px 0 0}
.hero .hname{font-size:1.22rem;font-weight:700;line-height:1.35}
.hero .htime{display:inline-block;margin-top:10px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.28);padding:5px 11px;border-radius:9px;font-size:.9375rem;font-weight:600}
.hero .hsub{margin-top:9px;font-size:.8125rem;color:rgba(255,255,255,.82)}
.hero .badge{background:rgba(255,255,255,.9);color:#0b6b63}
.quick{display:flex;gap:10px;margin:12px 0 4px}
.qi{flex:1;background:#f4f8f8;border:1px solid #e6eeee;border-radius:12px;padding:9px 11px}
.qk{font-size:.75rem;color:#8a99a3}
.qv{font-size:.9125rem;font-weight:600;margin-top:3px;color:#1d2f38;line-height:1.45;word-break:break-all}
.secttl{font-size:.75rem;color:#9aa8b1;margin:14px 0 2px}
/* ---- 底部品牌署名（小镜子） ---- */
.brand{margin:26px 0 6px;padding:18px 16px 22px;border-top:1px solid #e8eeee;text-align:center}
.brand img{width:64px;height:64px;display:block;margin:0 auto 10px;opacity:.95}
.brand .bt{font-size:.875rem;color:#2b3a44;font-weight:600;letter-spacing:.3px}
.brand .bs{font-size:.75rem;color:#9aa8b1;margin-top:5px;line-height:1.6}
.brandmini{text-align:center;margin:20px 0 2px;padding-top:14px;border-top:1px solid #eef2f2;font-size:.75rem;color:#a3b0b8;line-height:1.7}
.brandmini img{width:26px;height:26px;vertical-align:-8px;margin-right:6px;opacity:.9}
.empty img{width:52px;height:52px;display:block;margin:0 auto 12px;opacity:.85}
</style>
</head>
<body>
<header>
  <div class="hd"><h1>舞场库</h1><span class="n" id="count"></span><button class="tools" id="btZoom" style="margin-left:auto">A＋</button><button class="tools" id="btTools">数据</button></div>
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
<div class="brand">
  <img src="/logo.png?v=6" alt="新疆舞小镜子">
  <div class="bt">新疆舞小镜子 · 公益整理</div>
  <div class="bs">不收费、不放广告、不卖东西<br>全国舞友一起补，到哪个城市都能找到舞场</div>
</div>
<button id="fab">＋ 新增舞场</button>
<div class="mask hide" id="sheet"><div class="panel" id="panel"></div></div>
<div class="toast" id="toast"></div>
<datalist id="provList"></datalist>

<div id="login" class="hide">
  <h2>录入 / 修改</h2>
  <p>查看舞场不用密码<br>录入和修改需要密码（问群主要）</p>
  <input class="inp" id="pwd" type="password" placeholder="录入密码" style="text-align:center;letter-spacing:3px">
  <button class="btn primary" id="btnLogin" style="margin-top:16px">进入录入模式</button>
  <button class="btn ghost" id="btnCancelLogin" style="margin-top:10px">只看不改</button>
</div>

<script>
var S={province:'',city:'',q:'',items:[],provinces:[],cities:[]};
var PROVS=['海南','黑龙江','新疆','北京','上海','天津','重庆','吉林','辽宁','内蒙古','河北','山西','陕西','甘肃','宁夏','青海','山东','河南','江苏','浙江','安徽','福建','江西','湖北','湖南','广东','广西','四川','贵州','云南','西藏','香港','澳门','台湾'];
var DAYS=['每天','周一至周五','周末','周六','周日','不定期'];
var C2P=${JSON.stringify(CITY2PROV)};
function el(id){return document.getElementById(id)}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function toast(m){var t=el('toast');t.textContent=m;t.className='toast on';setTimeout(function(){t.className='toast'},1600)}
var AUTH=false, OPEN_ID=null, PENDING='';
function showLogin(a){AUTH=false;PENDING=a||'';el('login').className='';el('pwd').value='';setTimeout(function(){try{el('pwd').focus()}catch(e){}},120)}
function hideLogin(){el('login').className='hide';PENDING=''}
function afterLogin(){
  var pend=PENDING;PENDING='';
  AUTH=true;el('login').className='hide';toast('已进入录入模式');
  var reopen=OPEN_ID;
  load(function(){
    if(pend==='new')openForm(null);
    else if(pend==='tools')openTools();
    else if(reopen)openDetail(reopen);
  });
}
function api(path,opt){
  opt=opt||{};
  opt.headers=Object.assign({'content-type':'application/json'},opt.headers||{});
  opt.credentials='same-origin';
  return fetch(path,opt).then(function(r){
    if(r.status===401){showLogin();throw new Error('need login')}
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
    S.items=d.items;S.provinces=d.provinces;S.cities=d.cities;AUTH=!!d.authed;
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
    el('list').innerHTML='<div class="empty"><img src="/logo.png?v=6" alt=""><br>这里还没有舞场<br><span style="font-size:.8125rem;color:#9aa8b1">新疆舞小镜子正在一座城市一座城市地补<br>你到了这里，也可以先录入一家</span></div>';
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
      +'<button class="navi" data-nav="'+v.id+'" aria-label="导航">➤</button>'
      +'<div class="crow"><div class="nm">'+esc(v.name)+badge+'</div></div>'
      +'<div><span class="timepill"><span class="dot"></span>'+esc((v.h_days||'每天')+' '+(v.h_start||'')+'–'+(v.h_end||''))+'</span>'+(v.h_note?'<span class="note">'+esc(v.h_note)+'</span>':'')+'</div>'
      +'<div class="pinrow">'+esc(v.province+' · '+v.city+(v.district?' · '+v.district:''))+'</div>'
      +(bus.length?'<div class="busrow"><b>公交</b>'+bus.join(' · ')+'</div>':'')
      +(v.address?'<div class="walkrow"><b>怎么走</b>'+esc(v.address)+'</div>':'')
      +(v.intro?'<div class="intro">'+esc(v.intro)+'</div>':'')
      +'</div>';
  }
  el('list').innerHTML=h;
  var cards=el('list').getElementsByClassName('card');
  for(var m=0;m<cards.length;m++){
    cards[m].onclick=function(){openDetail(parseInt(this.getAttribute('data-id'),10))};
  }
  var navs=el('list').getElementsByClassName('navi');
  for(var n=0;n<navs.length;n++){
    navs[n].onclick=function(e){
      e.stopPropagation();
      var vv=findV(parseInt(this.getAttribute('data-nav'),10));
      if(vv)window.open(navUrl(vv),'_blank');
    };
  }
}
function findV(id){for(var i=0;i<S.items.length;i++)if(S.items[i].id===id)return S.items[i];return null}
function navUrl(v){
  var kw=[v.city,v.name,v.address].filter(Boolean).join(' ');
  return 'https://uri.amap.com/search?keyword='+encodeURIComponent(kw)+'&city='+encodeURIComponent(v.city||'')+'&callnative=1';
}
function showSheet(html){el('panel').innerHTML=html;el('sheet').className='mask'}
function closeSheet(){el('sheet').className='mask hide';OPEN_ID=null}

function openDetail(id){
  var v=findV(id);if(!v)return;
  OPEN_ID=id;
  var rows='';
  function kv(k,val){if(val)rows+='<div class="kv"><div class="k">'+k+'</div><div class="v">'+esc(val)+'</div></div>'}
  kv('怎么走',v.address);
  kv('电话',v.phone);
  kv('组织者',v.contact);
  kv('简介',v.intro);
  kv('提示',v.tips);
  kv('更新',v.updated_at?v.updated_at.slice(0,10)+(v.updater?' · '+v.updater:''):'');
  var quick='';
  if(v.buses)quick+='<div class="qi"><div class="qk">途经线路</div><div class="qv">'+esc(v.buses)+'</div></div>';
  if(v.stations)quick+='<div class="qi"><div class="qk">下车站</div><div class="qv">'+esc(v.stations)+'</div></div>';
  var h='<div class="toprow"><div></div><button class="x" id="x1">✕</button></div>'
    +'<div class="hero">'
      +'<div class="hname">'+esc(v.name)+(isIndoor(v.name)?' <span class="badge">室内</span>':'')+'</div>'
      +'<div><span class="htime">'+(v.h_days||'每天')+' '+(v.h_start||'')+'–'+(v.h_end||'')+'</span>'+(v.h_note?'<span class="note" style="color:#ffe2a8"> · '+esc(v.h_note)+'</span>':'')+'</div>'
      +'<div class="hsub">'+esc(v.province+' · '+v.city+(v.district?' · '+v.district:''))+'</div>'
    +'</div>'
    +(quick?'<div class="quick">'+quick+'</div>':'')
    +(rows?'<div class="secttl">详细</div>'+rows:'')
    +'<div class="btnrow">'
    +'<a class="btn primary" href="'+navUrl(v)+'" target="_blank">导航过去</a>'
    +(v.phone?'<a class="btn ghost" href="tel:'+esc(v.phone)+'">打电话</a>':'')
    +'</div>'
    +'<div class="btnrow"><button class="btn ghost" id="btShare">复制分享链接</button>'+(AUTH?'<button class="btn" id="btEdit">编辑</button><button class="btn warn" id="btDel">删除</button>':'')+'</div>'
    +'<div class="brandmini">新疆舞小镜子 · 公益整理 · 永久免费</div>';
  showSheet(h);
  el('x1').onclick=closeSheet;
  if(AUTH){
    el('btEdit').onclick=function(){openForm(v)};
    el('btDel').onclick=function(){
      if(!confirm('确定删除「'+v.name+'」？'))return;
      api('/api/venues/'+v.id,{method:'DELETE'}).then(function(){closeSheet();toast('已删除');load()});
    };
  }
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
el('fab').onclick=function(){if(!AUTH){showLogin('new');return}openForm(null)};
el('btTools').onclick=function(){if(!AUTH){showLogin('tools');return}openTools()};
el('sheet').onclick=function(e){if(e.target===el('sheet'))closeSheet()};
el('btnLogin').onclick=function(){
  var pv=el('pwd').value;
  fetch('/api/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({pwd:pv})})
    .then(function(r){return r.json()})
    .then(function(j){
      if(j.ok){afterLogin()}else{toast(j.error||'密码不对')}
    });
};
el('pwd').onkeydown=function(e){if(e.key==='Enter')el('btnLogin').click()};
el('btnCancelLogin').onclick=hideLogin;

function afterLoad(){
  var m=location.search.match(/[?&]id=(\d+)/);
  if(m){var id=parseInt(m[1],10);var v=findV(id);if(v)openDetail(id)}
}

/* ---- A＋ 字号 ---- */
function applyZoom(on){
  document.documentElement.className=on?'big':'';
  el('btZoom').style.background=on?'#0f766e':'#f3faf9';
  el('btZoom').style.color=on?'#fff':'#0f766e';
}
var zoomOn=localStorage.getItem('ab_zoom')==='1';
applyZoom(zoomOn);
el('btZoom').onclick=function(){
  zoomOn=!zoomOn;localStorage.setItem('ab_zoom',zoomOn?'1':'0');applyZoom(zoomOn);
};

/* ---- 自动定位到所在城市（按访问者 IP 的城市） ---- */
var AUTO_CITY=__CFCITY__;
function tryLocate(){
  if(S.province||S.city)return;
  if(!AUTO_CITY)return;
  var m=null;
  for(var i=0;i<S.items.length;i++){
    if(S.items[i].city===AUTO_CITY){m=S.items[i];break}
  }
  if(!m){for(var j=0;j<S.items.length;j++){if(AUTO_CITY.indexOf(S.items[j].city)>=0||S.items[j].city.indexOf(AUTO_CITY)>=0){m=S.items[j];break}}}
  if(!m)return;
  S.province=m.province;S.city=m.city;
  load(function(){toast('已定位到 '+m.city)});
}
load(function(){afterLoad();tryLocate()});
</script>
</body>
</html>`;
