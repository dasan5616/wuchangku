-- 舞场库 D1 表结构（Cloudflare D1 / SQLite）
-- 用法：wrangler d1 execute wuchangku --remote --file=./schema.sql

DROP TABLE IF EXISTS venues;

CREATE TABLE venues (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  province    TEXT NOT NULL,   -- 省份，省名不带“省”字，如 海南 / 黑龙江 / 新疆
  city        TEXT NOT NULL,   -- 城市，如 三亚 / 哈尔滨 / 乌鲁木齐
  district    TEXT,            -- 城区 / 商圈，选填，如 天涯区
  name        TEXT NOT NULL,   -- 舞场名称，室内写在名称里，如「人民公园舞厅（室内）」
  h_days      TEXT,            -- 适用日：每天 / 周一至周五 / 周末 / 周六 / 周日 / 不定期
  h_start     TEXT,            -- 开始时间，24 小时制、半小时一档，如 18:30
  h_end       TEXT,            -- 结束时间，如 21:30
  h_note      TEXT,            -- 时间备注，如 雨天停 / 夏季提前半小时
  address     TEXT,            -- 怎么走（不用门牌号），如 人民公园东门里侧空地
  stations    TEXT,            -- 附近公交站
  buses       TEXT,            -- 途经线路
  phone       TEXT,            -- 联系电话
  contact     TEXT,            -- 组织者 / 领舞
  intro       TEXT NOT NULL,   -- 简介，60 字内（服务端硬截断）
  tips        TEXT,            -- 一句提示
  updater     TEXT,            -- 更新人
  created_at  TEXT,
  updated_at  TEXT,
  added_by    TEXT DEFAULT ''  -- 用临时密码新增时记录的设备编号，仅供后台追溯，页面不展示
);

CREATE INDEX idx_venues_prov ON venues(province);
CREATE INDEX idx_venues_city ON venues(city);
CREATE INDEX idx_venues_time ON venues(h_start);
