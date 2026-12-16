var i;
var n;
var r;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJNW_config = undefined;
exports.SJNW_config = {
  w: 5,
  h: 3,
  gw: 146,
  gh: 146,
  theme_color: cc.color(255, 165, 36),
  item_type: {
    Q: 8,
    K: 7,
    A: 6,
    map: 5,
    luopan: 4,
    qiang: 3,
    woman: 2,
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
  bundleName: "SJNW",
  msg: {
    start: "Msg_SJNW_Start",
    select: "Msg_SJNW_FreeCircle"
  }
};
var l = exports.SJNW_config.item_type;
(i = {})[l.Q] = "l_q";
i[l.K] = "l_k";
i[l.A] = "l_a";
i[l.map] = "h_map";
i[l.luopan] = "h_compass";
i[l.qiang] = "h_gun";
i[l.woman] = "h_girl";
i[l.free] = "duobao";
i[l.baida] = "baida";
var a = i;
exports.SJNW_config.item_frame = a;
exports.SJNW_config.item_sound = {};
(n = {})[l.Q] = {
  3: 3,
  4: 10,
  5: 50
};
n[l.K] = {
  3: 4,
  4: 15,
  5: 75
};
n[l.A] = {
  3: 5,
  4: 20,
  5: 100
};
n[l.map] = {
  3: 10,
  4: 25,
  5: 200
};
n[l.luopan] = {
  3: 15,
  4: 50,
  5: 500
};
n[l.qiang] = {
  3: 20,
  4: 100,
  5: 1e3
};
n[l.woman] = {
  3: 50,
  4: 250,
  5: 2500
};
var c = n;
exports.SJNW_config.item_mul = c;
(r = {})[l.Q] = "sound/check/uiInfoNormal";
r[l.K] = "sound/check/uiInfoNormal";
r[l.A] = "sound/check/uiInfoNormal";
r[l.map] = "sound/check/uiInfoMap";
r[l.luopan] = "sound/check/uiInfoCompass";
r[l.qiang] = "sound/check/uiInfoGun";
r[l.woman] = "sound/check/uiInfoGirl";
r[l.free] = "sound/check/uiInfoScatter";
r[l.baida] = "sound/check/uiInfoWild";
var s = r;
exports.SJNW_config.check_sound = s;