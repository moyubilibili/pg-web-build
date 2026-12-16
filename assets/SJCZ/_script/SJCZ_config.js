var i;
var n;
var r;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJCZ_config = undefined;
exports.SJCZ_config = {
  w: 5,
  h: 3,
  gw: 146,
  gh: 146,
  theme_color: cc.color(255, 200, 36),
  item_type: {
    Q: 8,
    K: 7,
    A: 6,
    bottle: 5,
    luopan: 4,
    gouzi: 3,
    pirate: 2,
    free: 1,
    baida: 0
  },
  item_cnt: 9,
  item_frame: null,
  item_sound: null,
  item_mul: null,
  item_weight: null,
  check_sound: null,
  goldRate: 1,
  bundleName: "SJCZ",
  msg: {
    start: "Msg_SJCZ_Start"
  }
};
var a = exports.SJCZ_config.item_type;
(i = {})[a.Q] = "l_q";
i[a.K] = "l_k";
i[a.A] = "l_a";
i[a.bottle] = "h_bottle";
i[a.luopan] = "h_compass";
i[a.gouzi] = "h_hook";
i[a.pirate] = "h_pirate";
i[a.free] = "s_scatter";
i[a.baida] = "s_wild";
var c = i;
exports.SJCZ_config.item_frame = c;
exports.SJCZ_config.item_sound = {};
(n = {})[a.Q] = {
  3: 3,
  4: 10,
  5: 50
};
n[a.K] = {
  3: 4,
  4: 15,
  5: 75
};
n[a.A] = {
  3: 5,
  4: 20,
  5: 100
};
n[a.bottle] = {
  3: 10,
  4: 25,
  5: 200
};
n[a.luopan] = {
  3: 15,
  4: 50,
  5: 500
};
n[a.gouzi] = {
  3: 20,
  4: 100,
  5: 1e3
};
n[a.pirate] = {
  3: 50,
  4: 250,
  5: 2500
};
var l = n;
exports.SJCZ_config.item_mul = l;
(r = {})[a.Q] = "sound/check/uiInfoNormal";
r[a.K] = "sound/check/uiInfoNormal";
r[a.A] = "sound/check/uiInfoNormal";
r[a.bottle] = "sound/check/uiInfoMap";
r[a.luopan] = "sound/check/uiInfoCompass";
r[a.gouzi] = "sound/check/uiInfoGun";
r[a.pirate] = "sound/check/uiInfoGirl";
r[a.free] = "sound/check/uiInfoScatter";
r[a.baida] = "sound/check/uiInfoWild";
var s = r;
exports.SJCZ_config.check_sound = s;