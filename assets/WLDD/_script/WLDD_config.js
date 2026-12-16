var i;
var n;
var r;
var l;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.WLDD_config = undefined;
exports.WLDD_config = {
  w: 5,
  h: 4,
  gw: 151,
  gh: 140,
  theme_color: cc.color(110, 231, 141),
  item_type: {
    baida: 0,
    free: 1,
    gun: 2,
    jita: 3,
    yinliao: 4,
    chuizi: 5,
    iconA: 6,
    iconK: 7,
    iconQ: 8,
    iconJ: 9,
    icon10: 10
  },
  item_cnt: 11,
  item_winName: null,
  item_frame: null,
  item_sound: null,
  item_mul: null,
  item_spine_path: null,
  bundle: null,
  goldRate: 1,
  bundleName: "WLDD",
  msg: {
    start: "Msg_WLDD_Start"
  }
};
var c = exports.WLDD_config.item_type;
(i = {})[c.baida] = "anim/symbols/s_wild";
i[c.free] = "anim/symbols/s_scatter";
i[c.gun] = "anim/symbols/h1";
i[c.jita] = "anim/symbols/h2";
i[c.yinliao] = "anim/symbols/h3";
i[c.chuizi] = "anim/symbols/h4";
i[c.iconA] = "anim/symbols/la";
i[c.iconK] = "anim/symbols/lk";
i[c.iconQ] = "anim/symbols/lq";
i[c.iconJ] = "anim/symbols/lj";
i[c.icon10] = "anim/symbols/l10";
var a = i;
exports.WLDD_config.item_spine_path = a;
(n = {})[c.baida] = "win";
n[c.free] = "win";
n[c.gun] = "h1_win";
n[c.jita] = "h2_win";
n[c.yinliao] = "h3_win";
n[c.chuizi] = "h4_win";
n[c.iconA] = "la_win";
n[c.iconK] = "lk_win";
n[c.iconQ] = "lq_win";
n[c.iconJ] = "lj_win";
n[c.icon10] = "l10_win";
var s = n;
exports.WLDD_config.item_winName = s;
(r = {})[c.baida] = "baida";
r[c.free] = "duobao";
r[c.gun] = "gun";
r[c.jita] = "jita";
r[c.yinliao] = "yinliao";
r[c.chuizi] = "chuizi";
r[c.iconA] = "iconA";
r[c.iconK] = "iconK";
r[c.iconQ] = "iconQ";
r[c.iconJ] = "iconJ";
r[c.icon10] = "icon10";
var u = r;
exports.WLDD_config.item_frame = u;
(l = {})[c.icon10] = {
  3: 1,
  4: 3,
  5: 6
};
l[c.iconJ] = {
  3: 1,
  4: 3,
  5: 6
};
l[c.iconQ] = {
  3: 2,
  4: 4,
  5: 10
};
l[c.iconK] = {
  3: 3,
  4: 5,
  5: 12
};
l[c.iconA] = {
  3: 3,
  4: 5,
  5: 12
};
l[c.chuizi] = {
  3: 5,
  4: 10,
  5: 15
};
l[c.yinliao] = {
  3: 6,
  4: 15,
  5: 30
};
l[c.jita] = {
  3: 8,
  4: 20,
  5: 40
};
l[c.gun] = {
  3: 10,
  4: 25,
  5: 50
};
var d = l;
exports.WLDD_config.item_mul = d;