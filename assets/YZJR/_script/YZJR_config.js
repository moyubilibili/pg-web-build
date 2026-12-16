var o;
var n;
var a;
var r;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.YZJR_config = undefined;
exports.YZJR_config = {
  w: 6,
  h: 5,
  gw: 122,
  gh: 118,
  theme_color: cc.color(111, 216, 255),
  freeMuls: [2, 2, 2, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22, 24, 26, 28, 30, 32, 34, 36, 38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 60],
  item_type: {
    baida: 0,
    S: 1,
    J: 2,
    Q: 3,
    K: 4,
    A: 5,
    J1: 6,
    J2: 7,
    J3: 8,
    J4: 9,
    J5: 10,
    J6: 11,
    free: 12
  },
  item_cnt: 13,
  item_back: null,
  item_frame: null,
  item_sound: null,
  item_mul: null,
  item_spine_path: null,
  bundle: null,
  goldRate: 1,
  bundleName: "YZJR",
  msg: {
    start: "Msg_YZJR_Start"
  }
};
var c = exports.YZJR_config.item_type;
(o = {})[c.S] = "anim/icons/l_10_atlas_symbols";
o[c.J] = "anim/icons/l_j_atlas_symbols";
o[c.Q] = "anim/icons/l_q_atlas_symbols";
o[c.K] = "anim/icons/l_k_atlas_symbols";
o[c.A] = "anim/icons/l_a_atlas_symbols";
o[c.J1 + 100] = "anim/icons/h_shot_a_atlas_symbols";
o[c.J1 + 200] = "anim/icons/h_shot_b_atlas_symbols";
o[c.J1 + 300] = "anim/icons/h_shot_c_atlas_symbols";
o[c.J1 + 400] = "anim/icons/h_shot_d_atlas_symbols";
o[c.J2 + 100] = "anim/icons/h_peachcocktail_a_atlas_symbols";
o[c.J2 + 200] = "anim/icons/h_peachcocktail_b_atlas_symbols";
o[c.J2 + 300] = "anim/icons/h_peachcocktail_c_atlas_symbols";
o[c.J2 + 400] = "anim/icons/h_peachcocktail_d_atlas_symbols";
o[c.J3 + 100] = "anim/icons/h_greencocktail_a_atlas_symbols";
o[c.J3 + 200] = "anim/icons/h_greencocktail_b_atlas_symbols";
o[c.J3 + 300] = "anim/icons/h_greencocktail_c_atlas_symbols";
o[c.J3 + 400] = "anim/icons/h_greencocktail_d_atlas_symbols";
o[c.J4 + 100] = "anim/icons/h_bluecocktail_a_atlas_symbols";
o[c.J4 + 200] = "anim/icons/h_bluecocktail_b_atlas_symbols";
o[c.J4 + 300] = "anim/icons/h_bluecocktail_c_atlas_symbols";
o[c.J4 + 400] = "anim/icons/h_bluecocktail_d_atlas_symbols";
o[c.J5 + 100] = "anim/icons/h_xoglass_a_atlas_symbols";
o[c.J5 + 200] = "anim/icons/h_xoglass_b_atlas_symbols";
o[c.J5 + 300] = "anim/icons/h_xoglass_c_atlas_symbols";
o[c.J5 + 400] = "anim/icons/h_xoglass_d_atlas_symbols";
o[c.J6 + 100] = "anim/icons/h_xobottle_a_atlas_symbols";
o[c.J6 + 200] = "anim/icons/h_xobottle_b_atlas_symbols";
o[c.J6 + 300] = "anim/icons/h_xobottle_c_atlas_symbols";
o[c.J6 + 400] = "anim/icons/h_xobottle_d_atlas_symbols";
o[c.free + 100] = "anim/icons/s_scatter_a_atlas_specials";
o[c.free + 200] = "anim/icons/s_scatter_b_atlas_specials";
o[c.free + 300] = "anim/icons/s_scatter_c_atlas_specials";
o[c.free + 400] = "anim/icons/s_scatter_d_atlas_specials";
o[c.baida + 100] = "anim/icons/s_wild_a_atlas_specials";
o[c.baida + 200] = "anim/icons/s_wild_b_atlas_specials";
o[c.baida + 300] = "anim/icons/s_wild_c_atlas_specials";
o[c.baida + 400] = "anim/icons/s_wild_d_atlas_specials";
var s = o;
exports.YZJR_config.item_spine_path = s;
(n = {})[c.S] = "iconS";
n[c.J] = "iconJ";
n[c.Q] = "iconQ";
n[c.K] = "iconK";
n[c.A] = "iconA";
n[c.J1] = "iconJ1";
n[c.J2] = "iconJ2";
n[c.J3] = "iconJ3";
n[c.J4] = "iconJ4";
n[c.J5] = "iconJ5";
n[c.J6] = "iconJ6";
n[c.free] = "iconFree";
n[c.baida] = "iconWild";
var l = n;
exports.YZJR_config.item_frame = l;
(a = {})[c.S] = "back_normal";
a[c.J] = "back_normal";
a[c.Q] = "back_normal";
a[c.K] = "back_normal";
a[c.A] = "back_normal";
a[c.J1] = "back_J2";
a[c.J2] = "back_J1";
a[c.J3] = "back_J3";
a[c.J4] = "back_J4";
a[c.J5] = "back_J6";
a[c.J6] = "back_J5";
var u = a;
exports.YZJR_config.item_back = u;
(r = {})[c.S] = {
  3: 1,
  4: 2,
  5: 3,
  6: 4
};
r[c.J] = {
  3: 1,
  4: 2,
  5: 3,
  6: 4
};
r[c.Q] = {
  3: 1,
  4: 2,
  5: 3,
  6: 4
};
r[c.K] = {
  3: 4,
  4: 6,
  5: 8,
  6: 10
};
r[c.A] = {
  3: 4,
  4: 6,
  5: 8,
  6: 10
};
r[c.J1] = {
  3: 6,
  4: 10,
  5: 12,
  6: 15
};
r[c.J2] = {
  3: 6,
  4: 10,
  5: 12,
  6: 15
};
r[c.J3] = {
  3: 8,
  4: 15,
  5: 20,
  6: 30
};
r[c.J4] = {
  3: 10,
  4: 25,
  5: 30,
  6: 40
};
r[c.J5] = {
  3: 20,
  4: 25,
  5: 50,
  6: 60
};
r[c.J6] = {
  3: 30,
  4: 40,
  5: 50,
  6: 80
};
var d = r;
exports.YZJR_config.item_mul = d;