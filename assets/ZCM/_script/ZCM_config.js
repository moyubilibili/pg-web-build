var o;
var n;
var r;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ZCM_config = undefined;
exports.ZCM_config = {
  w: 6,
  h: 5,
  gw: 126,
  gh: 105,
  theme_color: cc.color(255, 200, 36),
  item_type: {
    baida: 0,
    icon10: 1,
    iconJ: 2,
    iconQ: 3,
    iconK: 4,
    iconA: 5,
    shousi: 6,
    fantuan: 7,
    shanzi: 8,
    denglong: 9,
    gu: 10,
    cat: 11,
    free: 12
  },
  item_cnt: 13,
  item_back: null,
  item_frame: null,
  item_mul: null,
  goldRate: 1,
  bundleName: "ZCM",
  msg: {
    start: "Msg_ZCM_Start"
  }
};
var c = exports.ZCM_config.item_type;
(o = {})[c.cat] = "h_block_yellow_";
o[c.gu] = "h_block_orange_";
o[c.denglong] = "h_block_red_";
o[c.shanzi] = "h_block_violet_";
o[c.fantuan] = "h_block_blue_";
o[c.shousi] = "h_block_green_";
o[c.iconA] = "l_block_orange_";
o[c.iconK] = "l_block_red_";
o[c.iconQ] = "l_block_purple_";
o[c.iconJ] = "l_block_blue_";
o[c.icon10] = "l_block_green_";
var l = o;
exports.ZCM_config.item_back = l;
(n = {})[c.baida] = "s_wild_";
n[c.free] = "s_scatter_";
n[c.cat] = "h_neko";
n[c.gu] = "h_drum";
n[c.denglong] = "h_lantern";
n[c.shanzi] = "h_fan";
n[c.fantuan] = "h_f_sushi";
n[c.shousi] = "h_sushi";
n[c.iconA] = "l_a";
n[c.iconK] = "l_k";
n[c.iconQ] = "l_q";
n[c.iconJ] = "l_j";
n[c.icon10] = "l_10";
var a = n;
exports.ZCM_config.item_frame = a;
(r = {})[c.cat] = {
  3: 30,
  4: 40,
  5: 50,
  6: 80
};
r[c.gu] = {
  3: 20,
  4: 25,
  5: 30,
  6: 50
};
r[c.denglong] = {
  3: 10,
  4: 25,
  5: 30,
  6: 40
};
r[c.shanzi] = {
  3: 8,
  4: 15,
  5: 20,
  6: 30
};
r[c.fantuan] = {
  3: 6,
  4: 10,
  5: 12,
  6: 15
};
r[c.shousi] = {
  3: 6,
  4: 10,
  5: 12,
  6: 15
};
r[c.iconA] = {
  3: 4,
  4: 6,
  5: 8,
  6: 10
};
r[c.iconK] = {
  3: 4,
  4: 6,
  5: 8,
  6: 10
};
r[c.iconQ] = {
  3: 1,
  4: 2,
  5: 3,
  6: 4
};
r[c.iconJ] = {
  3: 1,
  4: 2,
  5: 3,
  6: 4
};
r[c.icon10] = {
  3: 1,
  4: 2,
  5: 3,
  6: 4
};
var s = r;
exports.ZCM_config.item_mul = s;