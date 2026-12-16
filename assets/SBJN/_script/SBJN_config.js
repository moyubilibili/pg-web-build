var o;
var n;
var c;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SBJN_config = undefined;
exports.SBJN_config = {
  w: 3,
  width: 200,
  height: 168,
  theme_color: cc.color(255, 200, 36),
  initList: [[6, 6, 6, 6, 6, 6], [7, 7, 7, 7, 7, 7], [5, 5, 5, 5, 5, 5]],
  map: [[1, 1, 1], [1, 1, 1, 1], [1, 1, 1]],
  line: [[2, 3, 2], [2, 2, 2], [2, 2, 1], [1, 2, 2], [1, 2, 1], [1, 1, 1], [1, 1, 0], [0, 1, 1], [0, 1, 0], [0, 0, 0]],
  item_type: {
    crackers: 1,
    oranges: 2,
    packets: 3,
    bag: 4,
    chest: 5,
    ingot: 6,
    wild: 7
  },
  item_cnt: 7,
  item_frame: null,
  item_mul: null,
  item_spine_path: null,
  bundle: null,
  goldRate: 1,
  bundleName: "SBJN",
  msg: {
    start: "Msg_SBJN_Start"
  }
};
var l = exports.SBJN_config.item_type;
(o = {})[l.crackers] = "anim/icons/h_crackers_atlas_symbols";
o[l.oranges] = "anim/icons/h_oranges_atlas_symbols";
o[l.packets] = "anim/icons/h_packets_atlas_symbols";
o[l.bag] = "anim/icons/h_bag_atlas_symbols";
o[l.chest] = "anim/icons/h_chest_atlas_symbols";
o[l.ingot] = "anim/icons/h_ingots_atlas_symbols";
o[l.wild] = "anim/icons/s_wild_atlas_specials";
var r = o;
exports.SBJN_config.item_spine_path = r;
(n = {})[l.crackers] = "h_crackers_bg";
n[l.oranges] = "h_oranges_bg";
n[l.packets] = "h_packets_bg";
n[l.bag] = "h_bag_bg";
n[l.chest] = "h_chest_bg";
n[l.ingot] = "h_ingots_bg";
n[l.wild] = "s_wild_bg";
var s = n;
exports.SBJN_config.item_frame = s;
(c = {})[l.crackers] = {
  3: 3
};
c[l.oranges] = {
  3: 5
};
c[l.packets] = {
  3: 10
};
c[l.bag] = {
  3: 20
};
c[l.chest] = {
  3: 50
};
c[l.ingot] = {
  3: 100
};
c[l.wild] = {
  3: 200
};
var a = c;
exports.SBJN_config.item_mul = a;