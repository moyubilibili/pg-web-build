var o;
var n;
var r;
var c;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.HHSC_config = undefined;
exports.HHSC_config = {
  w: 3,
  h: 3,
  gw: 226,
  gh: 210,
  theme_color: cc.color(255, 200, 36),
  line: [[2, 2, 2], [3, 3, 3], [1, 1, 1], [3, 2, 1], [1, 2, 3]],
  item_type: {
    kong: 0,
    juzi: 1,
    bianpao: 2,
    hongbao: 3,
    fudai: 4,
    yuruyi: 5,
    yuanbao: 6,
    baida: 10
  },
  item_cnt: 7,
  item_in_anim: null,
  item_frame: null,
  item_mul: null,
  item_spine_path: null,
  bundle: null,
  goldRate: 1,
  bundleName: "HHSC",
  msg: {
    start: "Msg_HHSC_Start"
  }
};
var l = exports.HHSC_config.item_type;
(o = {})[l.baida] = "anim/symbols/s_wild";
o[l.yuanbao] = "anim/symbols/h_ingot_atlas_symbols";
o[l.yuruyi] = "anim/symbols/h_ruyi_atlas_symbols";
o[l.fudai] = "anim/symbols/h_pouch_atlas_symbols";
o[l.hongbao] = "anim/symbols/h_angbao_atlas_symbols";
o[l.bianpao] = "anim/symbols/h_firecracker_atlas_symbols";
o[l.juzi] = "anim/symbols/h_orange_atlas_symbols";
var a = o;
exports.HHSC_config.item_spine_path = a;
(n = {})[l.yuanbao] = "h1";
n[l.yuruyi] = "h2";
n[l.fudai] = "h3";
n[l.hongbao] = "l1";
n[l.bianpao] = "l2";
n[l.juzi] = "l3";
var s = n;
exports.HHSC_config.item_in_anim = s;
(r = {})[l.baida] = "baida";
r[l.yuanbao] = "yuanbao";
r[l.yuruyi] = "yuruyi";
r[l.fudai] = "fudai";
r[l.hongbao] = "hongbao";
r[l.bianpao] = "bianpao";
r[l.juzi] = "juzi";
var u = r;
exports.HHSC_config.item_frame = u;
(c = {})[l.baida] = {
  3: 250
};
c[l.yuanbao] = {
  3: 100
};
c[l.yuruyi] = {
  3: 25
};
c[l.fudai] = {
  3: 10
};
c[l.hongbao] = {
  3: 8
};
c[l.bianpao] = {
  3: 5
};
c[l.juzi] = {
  3: 3
};
var d = c;
exports.HHSC_config.item_mul = d;