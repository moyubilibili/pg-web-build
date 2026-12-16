var o;
var n;
var c;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BJNTT_config = undefined;
exports.BJNTT_config = {
  h: 4,
  w: 5,
  width: 151,
  height: 150,
  theme_color: cc.color(255, 224, 4),
  line: [[3, 3, 3, 3, 3], [2, 2, 2, 2, 2], [1, 1, 1, 1, 1], [0, 0, 0, 0, 0], [3, 2, 3, 2, 3], [2, 1, 2, 1, 2], [1, 0, 1, 0, 1], [2, 3, 2, 3, 2], [1, 2, 1, 2, 1], [0, 1, 0, 1, 0], [3, 3, 2, 3, 3], [2, 2, 1, 2, 2], [2, 2, 3, 2, 2], [1, 1, 2, 1, 1], [0, 0, 1, 0, 0], [3, 2, 2, 2, 3], [2, 1, 1, 1, 2], [1, 0, 0, 0, 1], [2, 3, 3, 3, 2], [1, 2, 2, 2, 1], [0, 1, 1, 1, 0], [3, 2, 1, 2, 3], [2, 1, 0, 1, 2], [1, 2, 3, 2, 1], [0, 1, 2, 1, 0]],
  item_type: {
    wild: 0,
    coin10: 1,
    coinJ: 2,
    coinQ: 3,
    coinK: 4,
    coinA: 5,
    maojin: 6,
    haixing: 7,
    yanjing: 8,
    yinliao: 9,
    huaban: 10,
    duobao: 11
  },
  item_cnt: 12,
  item_frame: null,
  item_mul: null,
  item_spine_path: null,
  bundle: null,
  goldRate: 1,
  bundleName: "BJNTT",
  msg: {
    start: "Msg_BJNTT_Start"
  }
};
var l = exports.BJNTT_config.item_type;
(o = {})[l.wild + 1] = "anim/icons/s_wild_girl_x1_atlas_wild";
o[l.wild + 2] = "anim/icons/s_wild_girl_x2_atlas_wild";
o[l.wild + 3] = "anim/icons/s_wild_girl_x3_atlas_wild";
o[l.wild + 4] = "anim/icons/s_wild_girl_x4_atlas_wild";
o[l.wild + 5] = "anim/icons/s_wild_girl_x5_atlas_wild";
o[l.maojin] = "anim/icons/h_towel_atlas_symbols";
o[l.haixing] = "anim/icons/h_starfish_atlas_symbols";
o[l.yanjing] = "anim/icons/h_sunglasses_atlas_symbols";
o[l.yinliao] = "anim/icons/h_cocktail_atlas_symbols";
o[l.huaban] = "anim/icons/h_surfboard_atlas_symbols";
o[l.duobao] = "anim/icons/s_scatter_atlas_symbols";
var r = o;
exports.BJNTT_config.item_spine_path = r;
(n = {})[l.wild] = "s_wild_girl_x";
n[l.coin10] = "l_10";
n[l.coinJ] = "l_j";
n[l.coinQ] = "l_q";
n[l.coinK] = "l_k";
n[l.coinA] = "l_a";
n[l.maojin] = "h_towel";
n[l.haixing] = "h_starfish";
n[l.yanjing] = "h_sunglasses";
n[l.yinliao] = "h_cocktail";
n[l.huaban] = "h_surfboard";
n[l.duobao] = "s_scatter";
var a = n;
exports.BJNTT_config.item_frame = a;
(c = {})[l.coin10] = {
  3: 5,
  4: 10,
  5: 15
};
c[l.coinJ] = {
  3: 5,
  4: 10,
  5: 15
};
c[l.coinQ] = {
  3: 5,
  4: 10,
  5: 15
};
c[l.coinK] = {
  3: 5,
  4: 10,
  5: 15
};
c[l.coinA] = {
  3: 5,
  4: 10,
  5: 15
};
c[l.maojin] = {
  3: 10,
  4: 15,
  5: 20
};
c[l.haixing] = {
  3: 10,
  4: 15,
  5: 20
};
c[l.yanjing] = {
  3: 15,
  4: 20,
  5: 25
};
c[l.yinliao] = {
  3: 15,
  4: 20,
  5: 25
};
c[l.huaban] = {
  3: 20,
  4: 25,
  5: 30
};
var s = c;
exports.BJNTT_config.item_mul = s;