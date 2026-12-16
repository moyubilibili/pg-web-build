var o;
var n;
var c;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BHSJ_config = undefined;
exports.BHSJ_config = {
  h: 4,
  w: 6,
  freeW: 7,
  width: 124,
  height: 124,
  theme_color: cc.color(255, 200, 36),
  item_type: {
    wild: 0,
    free: 1,
    box: 2,
    purse: 3,
    armlet: 4,
    clover: 5,
    black: 6,
    red: 7,
    plum: 8,
    squares: 9
  },
  item_cnt: 10,
  item_frame: null,
  item_mul: null,
  item_spine_path: null,
  bundle: null,
  goldRate: 1,
  bundleName: "BHSJ",
  msg: {
    start: "Msg_BHSJ_Start"
  }
};
var r = exports.BHSJ_config.item_type;
(o = {})[r.wild] = "anim/icons/s_wild_atlas_specials";
o[r.free] = "anim/icons/s_scatter_atlas_specials";
o[r.box] = "anim/icons/h_chest_atlas_symbols";
o[r.purse] = "anim/icons/h_coinjar_atlas_symbols";
o[r.armlet] = "anim/icons/h_horseshoe_atlas_symbols";
o[r.clover] = "anim/icons/h_clover_atlas_symbols";
o[r.black] = "anim/icons/l_spade_atlas_symbols";
o[r.red] = "anim/icons/l_heart_atlas_symbols";
o[r.plum] = "anim/icons/l_club_atlas_symbols";
o[r.squares] = "anim/icons/l_diamond_atlas_symbols";
var l = o;
exports.BHSJ_config.item_spine_path = l;
(n = {})[r.wild] = "wild";
n[r.free] = "free";
n[r.box] = "box";
n[r.purse] = "purse";
n[r.armlet] = "armlet";
n[r.clover] = "clover";
n[r.black] = "black";
n[r.red] = "red";
n[r.plum] = "plum";
n[r.squares] = "squares";
var a = n;
exports.BHSJ_config.item_frame = a;
(c = {})[r.box] = {
  3: 40,
  4: 60,
  5: 80,
  6: 100,
  7: 200
};
c[r.purse] = {
  3: 30,
  4: 50,
  5: 60,
  6: 90,
  7: 150
};
c[r.armlet] = {
  3: 20,
  4: 40,
  5: 50,
  6: 80,
  7: 100
};
c[r.clover] = {
  3: 20,
  4: 30,
  5: 40,
  6: 50,
  7: 80
};
c[r.black] = {
  3: 6,
  4: 15,
  5: 30,
  6: 40,
  7: 50
};
c[r.red] = {
  3: 6,
  4: 15,
  5: 30,
  6: 40,
  7: 50
};
c[r.plum] = {
  3: 5,
  4: 10,
  5: 20,
  6: 30,
  7: 40
};
c[r.squares] = {
  3: 5,
  4: 10,
  5: 20,
  6: 30,
  7: 40
};
var s = c;
exports.BHSJ_config.item_mul = s;