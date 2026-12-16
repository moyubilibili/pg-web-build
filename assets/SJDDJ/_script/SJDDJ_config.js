var n;
var i;
var r;
var c;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJDDJ_config = undefined;
exports.SJDDJ_config = {
  w: 6,
  h: 5,
  gw: 126,
  gh: 126,
  theme_color: cc.color(252, 210, 0),
  item_type: {
    J: 9,
    Q: 8,
    K: 7,
    A: 6,
    jiu: 5,
    maozi: 4,
    qiang: 3,
    man: 2,
    free: 1,
    baida: 0
  },
  item_cnt: 10,
  item_frame: null,
  item_sound: null,
  item_mul: null,
  item_weight: null,
  goldRate: 1,
  bundleName: "SJDDJ",
  msg: {
    start: "Msg_SJDDJ_Start"
  }
};
var a = exports.SJDDJ_config.item_type;
(n = {})[a.J] = "l_j";
n[a.Q] = "l_q";
n[a.K] = "l_k";
n[a.A] = "l_a";
n[a.jiu] = "h_whisky";
n[a.maozi] = "h_hat";
n[a.qiang] = "h_gun";
n[a.man] = "h_bandit";
n[a.baida] = "s_wild";
n[a.free] = "s_scatter";
var l = n;
exports.SJDDJ_config.item_frame = l;
(i = {})[a.J] = "sound/2/tong2";
i[a.Q] = "sound/2/tiao2";
i[a.K] = "sound/2/tong5";
i[a.A] = "sound/2/tiao5";
i[a.jiu] = "sound/2/wan8";
i[a.maozi] = "sound/2/baiban";
i[a.qiang] = "sound/2/hongzhong";
i[a.man] = "sound/2/facai";
var s = i;
exports.SJDDJ_config.item_sound = s;
(r = {})[a.J] = {
  3: 1,
  4: 2,
  5: 3,
  6: 5
};
r[a.Q] = {
  3: 1,
  4: 2,
  5: 3,
  6: 5
};
r[a.K] = {
  3: 2,
  4: 4,
  5: 6,
  6: 10
};
r[a.A] = {
  3: 2,
  4: 4,
  5: 6,
  6: 10
};
r[a.jiu] = {
  3: 5,
  4: 10,
  5: 15,
  6: 20
};
r[a.maozi] = {
  3: 5,
  4: 10,
  5: 15,
  6: 20
};
r[a.qiang] = {
  3: 8,
  4: 15,
  5: 20,
  6: 30
};
r[a.man] = {
  3: 10,
  4: 20,
  5: 30,
  6: 50
};
var u = r;
exports.SJDDJ_config.item_mul = u;
(c = {})[a.J] = 1e3;
c[a.Q] = 1e3;
c[a.K] = 1e3;
c[a.A] = 1e3;
c[a.jiu] = 1e3;
c[a.maozi] = 1e3;
c[a.qiang] = 1e3;
c[a.man] = 1e3;
c[a.free] = 50;
c[a.baida] = 0;
var d = c;
exports.SJDDJ_config.item_weight = d;