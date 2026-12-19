// 舞场库 v3 · 省市两级 + 时间结构化 + 位置选填
const COOKIE = 'ab';
const WCOOKIE = 'abw'; // 临时密码身份的个人编号，用于「只能导出自己新增的」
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
        return await listVenues(u, env, await readRole(request, env));
      }
      if (p.startsWith('/api/')) {
        const role = await readRole(request, env);
        if (!role) return json({ error: '未登录' }, 401);
        // 临时密码：只能新增一条，其余一律拒绝（不能改、不能删、不能导出、不能导入）
        if (role === 'temp') {
          const canCreate = (p === '/api/venues' && request.method === 'POST');
          if (!canCreate) return json({ error: '临时密码只能新增舞场，不能导出、修改或删除' }, 403);
          const wid = readWriter(request);
          if (!wid) return json({ error: '请先退出登录、用临时密码重新登录一次' }, 401);
          return await saveVenue(request, env, null, wid);
        }
        if (p === '/api/venues' && request.method === 'POST') return await saveVenue(request, env, null, '');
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
// 管理密码 = 全权限；临时密码 = 只能新增，不能改/删/批量导入
async function token(env, role) { return await hmac(env.SECRET || 'seed-secret', 'dance-venues-v3' + (role === 'temp' ? ':temp' : '')); }
function readCookie(req, name) {
  const c = req.headers.get('cookie') || '';
  const m = c.match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  return m ? m[1] : '';
}
async function readRole(req, env) {
  const v = readCookie(req, COOKIE);
  if (!v) return '';
  if (v === await token(env, 'admin')) return 'admin';
  if (v === await token(env, 'temp')) return 'temp';
  return '';
}
function readWriter(req) {
  const w = readCookie(req, WCOOKIE);
  return /^[a-z0-9]{6,32}$/.test(w) ? w : '';
}
async function doLogin(req, env) {
  let body = {};
  try { body = await req.json(); } catch (e) { return json({ error: '格式错误' }, 400); }
  const pwd = String(body.pwd || '');
  const real = String(env.PASSWORD || '');
  const temp = String(env.TEMP_PASSWORD || '');
  let role = '';
  if (real && pwd === real) role = 'admin';
  else if (temp && pwd === temp) role = 'temp';
  if (!role) return json({ error: '密码不对' }, 401);
  const t = await token(env, role);
  const cookie = COOKIE + '=' + t + '; Path=/; Max-Age=31536000; HttpOnly; Secure; SameSite=Lax';
  if (role === 'temp') {
    const wid = Array.from(crypto.getRandomValues(new Uint8Array(8))).map(b => b.toString(16).padStart(2, '0')).join('');
    return json({ ok: true, role }, 200, { 'Set-Cookie': cookie + ', ' + WCOOKIE + '=' + wid + '; Path=/; Max-Age=31536000; HttpOnly; Secure; SameSite=Lax' });
  }
  return json({ ok: true, role }, 200, { 'Set-Cookie': cookie });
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

async function listVenues(u, env, role) {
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
  return json({ items, total: items.length, provinces, cities, authed: !!role, role: role || '' });
}

async function saveVenue(req, env, id, writer) {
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
  const res = await env.DB.prepare('INSERT INTO venues (province,city,district,name,h_days,h_start,h_end,h_note,address,stations,buses,phone,contact,intro,tips,updater,created_at,updated_at,added_by) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)')
    .bind(f.province, f.city, f.district, f.name, f.h_days, f.h_start, f.h_end, f.h_note, f.address, f.stations, f.buses, f.phone, f.contact, f.intro, f.tips, f.updater, now, now, String(writer || '')).run();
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
  <div class="bt">新疆舞小镜子 · 公益整理</div>
  <div class="bs">不收费、不放广告、不卖东西<br>全国舞友一起补，到哪个城市都能找到舞场</div>
</div>
<button id="fab">＋ 新增舞场</button>
<div class="mask hide" id="sheet"><div class="panel" id="panel"></div></div>
<div class="toast" id="toast"></div>
<datalist id="provList"></datalist>

<div id="login" class="hide">
  <h2>录入 / 修改</h2>
  <p>查看舞场不用密码<br>新增或修改需要密码（问群主要）<br><span style="font-size:.75rem;color:#8a9aa3">临时密码也能用，但只能新增、不能改</span></p>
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
var AUTH=false, ROLE='', OPEN_ID=null, PENDING='';
function showLogin(a){AUTH=false;PENDING=a||'';el('login').className='';el('pwd').value='';setTimeout(function(){try{el('pwd').focus()}catch(e){}},120)}
function hideLogin(){el('login').className='hide';PENDING=''}
function afterLogin(role){
  var pend=PENDING;PENDING='';
  AUTH=true;ROLE=role||'';el('login').className='hide';
  toast(ROLE==='temp'?'已进入录入模式（临时密码：只能新增）':'已进入录入模式');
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
    S.items=d.items;S.provinces=d.provinces;S.cities=d.cities;AUTH=!!d.authed;ROLE=d.role||'';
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
    el('list').innerHTML='<div class="empty">这里还没有舞场<br><span style="font-size:.8125rem;color:#9aa8b1">新疆舞小镜子正在一座城市一座城市地补<br>你到了这里，也可以先录入一家</span></div>';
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
    +'<div class="btnrow"><button class="btn ghost" id="btShare">复制分享链接</button>'+(ROLE==='admin'?'<button class="btn" id="btEdit">编辑</button><button class="btn warn" id="btDel">删除</button>':'')+'</div>'
    +'<div class="brandmini">新疆舞小镜子 · 公益整理 · 永久免费</div>';
  showSheet(h);
  el('x1').onclick=closeSheet;
  if(ROLE==='admin'){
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
  var admin=ROLE==='admin';
  if(!admin){
    var h0='<div class="toprow"><h2>数据</h2><button class="x" id="xt">✕</button></div>'
      +'<div class="kv"><div class="v">临时密码：只能新增舞场。<br>不能导出、不能改、不能删，导不到整库，放心借给别人用。</div></div>'
      +'<div class="btnrow"><button class="btn ghost" id="btOut">退出登录</button></div>';
    showSheet(h0);
    el('xt').onclick=closeSheet;
    el('btOut').onclick=function(){
      api('/api/logout',{method:'POST'}).then(function(){location.reload()});
    };
    return;
  }
  var h='<div class="toprow"><h2>数据</h2><button class="x" id="xt">✕</button></div>'
    +'<div class="kv"><div class="v">导出后可用 Excel 打开批量编辑，再导入回来。</div></div>'
    +'<div class="btnrow"><button class="btn" id="btExp">导出 CSV</button><button class="btn" id="btImp">导入 CSV</button></div>'
    +'<div class="btnrow"><button class="btn ghost" id="btOut">退出登录</button></div>'
    +'<input type="file" id="file" accept=".csv,text/csv" style="display:none">';
  showSheet(h);
  el('xt').onclick=closeSheet;
  el('btExp').onclick=function(){location.href='/api/export.csv'};
  if(admin)el('btImp').onclick=function(){el('file').click()};
  el('btOut').onclick=function(){
    api('/api/logout',{method:'POST'}).then(function(){location.reload()});
  };
  if(!admin)return;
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
      if(j.ok){afterLogin(j.role)}else{toast(j.error||'密码不对')}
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
