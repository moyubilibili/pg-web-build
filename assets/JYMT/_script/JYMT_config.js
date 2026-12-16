var o;
var n;
var c;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JYMT_config = undefined;
exports.JYMT_config = {
  h: 4,
  w: 6,
  width: 124,
  height: 138,
  theme_color: cc.color(241, 179, 59),
  item_type: {
    wild: 0,
    duobao: 1,
    coin10: 2,
    coinJ: 3,
    coinQ: 4,
    coinK: 5,
    coinA: 6,
    bell: 7,
    lock: 8,
    hulu: 9,
    fu: 10,
    ruyi: 11,
    free: 12
  },
  item_cnt: 13,
  item_frame: null,
  item_mul: null,
  item_spine_path: null,
  bundle: null,
  goldRate: 1,
  bundleName: "JYMT",
  msg: {
    start: "Msg_JYMT_Start"
  }
};
var r = exports.JYMT_config.item_type;
(o = {})[r.free] = "anim/icons/s_plusone_atlas_specials";
o[r.wild] = "anim/icons/s_wild_atlas_specials";
o[r.duobao] = "anim/icons/s_scatter_atlas_specials";
o[r.coin10] = "anim/icons/l_10_atlas_symbols";
o[r.coinJ] = "anim/icons/l_j_atlas_symbols";
o[r.coinQ] = "anim/icons/l_q_atlas_symbols";
o[r.coinK] = "anim/icons/l_k_atlas_symbols";
o[r.coinA] = "anim/icons/l_a_atlas_symbols";
o[r.bell] = "anim/icons/h_bell_atlas_symbols";
o[r.lock] = "anim/icons/h_silverpendant_atlas_symbols";
o[r.hulu] = "anim/icons/h_hulu_atlas_symbols";
o[r.fu] = "anim/icons/h_jade_atlas_symbols";
o[r.ruyi] = "anim/icons/h_ruyi_atlas_symbols";
var l = o;
exports.JYMT_config.item_spine_path = l;
(n = {})[r.free] = "s_plusone";
n[r.wild] = "s_wild";
n[r.duobao] = "s_scatter";
n[r.coin10] = "l_10";
n[r.coinJ] = "l_j";
n[r.coinQ] = "l_q";
n[r.coinK] = "l_k";
n[r.coinA] = "l_a";
n[r.bell] = "h_bell";
n[r.lock] = "h_silverpendant";
n[r.hulu] = "h_hulu";
n[r.fu] = "h_jade";
n[r.ruyi] = "h_ruyi";
var a = n;
exports.JYMT_config.item_frame = a;
(c = {})[r.duobao] = {
  3: 100,
  4: 400,
  5: 1e3,
  6: 2e3
};
c[r.coin10] = {
  3: 2,
  4: 4,
  5: 8,
  6: 10
};
c[r.coinJ] = {
  3: 2,
  4: 4,
  5: 8,
  6: 10
};
c[r.coinQ] = {
  3: 2,
  4: 5,
  5: 12,
  6: 15
};
c[r.coinK] = {
  3: 2,
  4: 5,
  5: 12,
  6: 15
};
c[r.coinA] = {
  3: 2,
  4: 6,
  5: 15,
  6: 20
};
c[r.bell] = {
  3: 3,
  4: 8,
  5: 20,
  6: 25
};
c[r.lock] = {
  3: 4,
  4: 10,
  5: 20,
  6: 30
};
c[r.hulu] = {
  3: 4,
  4: 12,
  5: 20,
  6: 30
};
c[r.fu] = {
  3: 6,
  4: 15,
  5: 50,
  6: 100
};
c[r.ruyi] = {
  2: 10,
  3: 25,
  4: 75,
  5: 200,
  6: 500
};
var s = c;
exports.JYMT_config.item_mul = s;