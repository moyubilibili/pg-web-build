var i;
var n;
var l;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JLDB_config = undefined;
exports.JLDB_config = {
  w: 3,
  h: 3,
  gw: 220,
  gh: 190,
  theme_color: cc.color(255, 200, 36),
  line: [[1, 1, 1], [2, 2, 2], [0, 0, 0], [2, 1, 0], [0, 1, 2]],
  item_type: {
    baida: 0,
    coins: 1,
    ribbon: 2,
    firecracker: 3,
    lantern: 4,
    angbao: 5,
    ingot: 6,
    MULTIPLE_0: 20,
    MULTIPLE_2: 22,
    MULTIPLE_5: 25,
    MULTIPLE_10: 30
  },
  item_cnt: 7,
  item_frame: null,
  item_sound: null,
  item_mul: null,
  item_spine_path: null,
  bundle: null,
  goldRate: 1,
  bundleName: "JLDB",
  msg: {
    start: "Msg_JLSB_Start"
  }
};
var r = exports.JLDB_config.item_type;
(i = {})[r.baida] = "anim/icon/s_wild_2/s_wild";
i[r.coins] = "anim/icon/h1_coins_atlas_symbols/h1_coins_atlas_symbols";
i[r.ribbon] = "anim/icon/h2_ribbon_atlas_symbols/h2_ribbon_atlas_symbols";
i[r.firecracker] = "anim/icon/h3_firecracker_atlas_symbols/h3_firecracker_atlas_symbols";
i[r.lantern] = "anim/icon/h4_lantern_atlas_symbols/h4_lantern_atlas_symbols";
i[r.angbao] = "anim/icon/h5_angbao_atlas_symbols/h5_angbao_atlas_symbols";
i[r.ingot] = "anim/icon/h6_ingot_atlas_symbols/h6_ingot_atlas_symbols";
var c = i;
exports.JLDB_config.item_spine_path = c;
(n = {})[r.baida] = "wild";
n[r.coins] = "h1_coins";
n[r.ribbon] = "h2_ribbon";
n[r.firecracker] = "h3_firecracker";
n[r.lantern] = "h4_lantern";
n[r.angbao] = "h5_angbao";
n[r.ingot] = "h6_ingot";
var a = n;
exports.JLDB_config.item_frame = a;
(l = {})[r.baida] = {
  3: 100
};
l[r.coins] = {
  3: 2
};
l[r.ribbon] = {
  3: 3
};
l[r.firecracker] = {
  3: 5
};
l[r.lantern] = {
  3: 10
};
l[r.angbao] = {
  3: 25
};
l[r.ingot] = {
  3: 50
};
var s = l;
exports.JLDB_config.item_mul = s;