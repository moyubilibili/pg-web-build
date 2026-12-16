var i;
var n;
var r;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DOUJI_config = undefined;
exports.DOUJI_config = {
  w: 6,
  h: 5,
  gw: 126,
  gh: 128,
  theme_color: cc.color(221, 135, 83),
  item_type: {
    it_9: 1,
    it_10: 2,
    it_j: 3,
    it_q: 4,
    it_k: 5,
    it_a: 6,
    it_pouch: 7,
    it_claw: 8,
    it_hand: 9,
    it_cash: 10,
    it_cockw: 11,
    it_cockd: 12,
    it_scatter: 13,
    it_wild: 14,
    it_wild0: 15,
    it_wild1: 16,
    it_wild2: 24,
    it_wild3: 34,
    it_wild4: 44,
    it_wild5: 54
  },
  item_cnt: 12,
  item_frame: null,
  item_sound: null,
  item_mul: null,
  item_weight: null,
  bundle: null,
  goldRate: 1,
  bundleName: "DOUJI",
  msg: {
    start: "Msg_DJ_Start"
  }
};
var c = exports.DOUJI_config.item_type;
(i = {})[c.it_9] = "l_9";
i[c.it_10] = "l_10";
i[c.it_j] = "l_j";
i[c.it_q] = "l_q";
i[c.it_k] = "l_k";
i[c.it_a] = "l_a";
i[c.it_pouch] = "h_pouch";
i[c.it_claw] = "h_claw";
i[c.it_hand] = "h_hand";
i[c.it_cash] = "h_cash";
i[c.it_cockw] = "h_cockwhite";
i[c.it_cockd] = "h_cockdark";
i[c.it_scatter] = "s_scatter";
i[c.it_wild] = "s_wild";
i[c.it_wild0] = "s_wild0";
i[c.it_wild1] = "s_wild1";
i[c.it_wild2] = "s_wild2";
i[c.it_wild3] = "s_wild3";
i[c.it_wild4] = "s_wild4";
i[c.it_wild5] = "s_wild5";
var a = i;
exports.DOUJI_config.item_frame = a;
(n = {})[c.it_9] = {
  3: 1,
  4: 2,
  5: 3,
  6: 4
};
n[c.it_10] = {
  3: 1,
  4: 2,
  5: 3,
  6: 4
};
n[c.it_j] = {
  3: 1,
  4: 2,
  5: 3,
  6: 4
};
n[c.it_q] = {
  3: 4,
  4: 6,
  5: 8,
  6: 10
};
n[c.it_k] = {
  3: 4,
  4: 6,
  5: 8,
  6: 10
};
n[c.it_a] = {
  3: 4,
  4: 6,
  5: 8,
  6: 10
};
n[c.it_pouch] = {
  3: 6,
  4: 10,
  5: 12,
  6: 15
};
n[c.it_claw] = {
  3: 6,
  4: 10,
  5: 12,
  6: 15
};
n[c.it_hand] = {
  3: 8,
  4: 15,
  5: 20,
  6: 30
};
n[c.it_cash] = {
  3: 10,
  4: 25,
  5: 30,
  6: 40
};
n[c.it_cockw] = {
  3: 20,
  4: 25,
  5: 30,
  6: 50
};
n[c.it_cockd] = {
  3: 30,
  4: 40,
  5: 50,
  6: 80
};
var l = n;
exports.DOUJI_config.item_mul = l;
(r = {})[c.it_9] = 1e3;
r[c.it_10] = 1e3;
r[c.it_j] = 1e3;
r[c.it_q] = 1e3;
r[c.it_k] = 1e3;
r[c.it_a] = 1e3;
r[c.it_pouch] = 1e3;
r[c.it_claw] = 1e3;
r[c.it_cash] = 1e3;
r[c.it_cockw] = 1e3;
r[c.it_cockd] = 1e3;
r[c.it_scatter] = 100;
r[c.it_wild] = 0;
var s = r;
exports.DOUJI_config.item_weight = s;