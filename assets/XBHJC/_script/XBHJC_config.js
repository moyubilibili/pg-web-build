var i;
var n;
var r;
var c;
var l;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.XBHJC_config = undefined;
exports.XBHJC_config = {
  w: 6,
  h: 5,
  gw: 126,
  gh: 105,
  theme_color: cc.color(247, 186, 101),
  item_type: {
    baida: 0,
    icon10: 1,
    iconJ: 2,
    iconQ: 3,
    iconK: 4,
    iconA: 5,
    grass: 6,
    flower: 7,
    pruple: 8,
    pink: 9,
    red: 10,
    yellow: 11,
    free: 12
  },
  item_cnt: 13,
  item_back_color: null,
  item_back: null,
  item_frame: null,
  item_mul: null,
  item_spine_path: null,
  bundle: null,
  goldRate: 1,
  bundleName: "XBHJC",
  msg: {
    start: "Msg_XBHJC_Start"
  }
};
var a = exports.XBHJC_config.item_type;
(i = {})[1] = "anim/icons/s_wild_a_atlas_symbols";
i[2] = "anim/icons/s_wild_b_atlas_symbols";
i[3] = "anim/icons/s_wild_c_atlas_symbols";
i[4] = "anim/icons/s_wild_d_atlas_symbols";
i[13] = "anim/icons/s_scatter_a_atlas_symbols";
i[14] = "anim/icons/s_scatter_b_atlas_symbols";
var s = i;
exports.XBHJC_config.item_spine_path = s;
(n = {})[a.yellow] = cc.color(255, 255, 255);
n[a.red] = cc.color(255, 255, 255);
n[a.pink] = cc.color(255, 255, 255);
n[a.pruple] = cc.color(255, 255, 255);
n[a.flower] = cc.color(255, 255, 255);
n[a.grass] = cc.color(255, 255, 255);
n[a.iconA] = cc.color(255, 255, 255);
n[a.iconK] = cc.color(255, 255, 255);
n[a.iconQ] = cc.color(196, 128, 208);
n[a.iconJ] = cc.color(137, 161, 183);
n[a.icon10] = cc.color(135, 149, 103);
var d = n;
exports.XBHJC_config.item_back_color = d;
(r = {})[a.yellow] = "h_yellow_back_";
r[a.red] = "h_red_back_";
r[a.pink] = "h_pink_back_";
r[a.pruple] = "h_purple_back_";
r[a.flower] = "h_flower_back_";
r[a.grass] = "h_grass_back_";
r[a.iconA] = "l_a_back_";
r[a.iconK] = "l_k_back_";
r[a.iconQ] = "other_back_";
r[a.iconJ] = "other_back_";
r[a.icon10] = "other_back_";
var u = r;
exports.XBHJC_config.item_back = u;
(c = {})[a.baida] = "s_wild_";
c[a.free] = "s_scatter_";
c[a.yellow] = "h_yellow";
c[a.red] = "h_red";
c[a.pink] = "h_pink";
c[a.pruple] = "h_purple";
c[a.flower] = "h_flower";
c[a.grass] = "h_grass";
c[a.iconA] = "l_a";
c[a.iconK] = "l_k";
c[a.iconQ] = "l_q";
c[a.iconJ] = "l_j";
c[a.icon10] = "l_10";
var h = c;
exports.XBHJC_config.item_frame = h;
(l = {})[a.yellow] = {
  3: 30,
  4: 40,
  5: 60,
  6: 80
};
l[a.red] = {
  3: 20,
  4: 25,
  5: 50,
  6: 70
};
l[a.pink] = {
  3: 10,
  4: 25,
  5: 40,
  6: 60
};
l[a.pruple] = {
  3: 8,
  4: 15,
  5: 20,
  6: 30
};
l[a.flower] = {
  3: 6,
  4: 10,
  5: 12,
  6: 15
};
l[a.grass] = {
  3: 6,
  4: 10,
  5: 12,
  6: 15
};
l[a.iconA] = {
  3: 4,
  4: 6,
  5: 8,
  6: 10
};
l[a.iconK] = {
  3: 4,
  4: 6,
  5: 8,
  6: 10
};
l[a.iconQ] = {
  3: 1,
  4: 2,
  5: 3,
  6: 4
};
l[a.iconJ] = {
  3: 1,
  4: 2,
  5: 3,
  6: 4
};
l[a.icon10] = {
  3: 1,
  4: 2,
  5: 3,
  6: 4
};
var p = l;
exports.XBHJC_config.item_mul = p;