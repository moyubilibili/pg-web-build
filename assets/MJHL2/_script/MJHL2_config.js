var i;
var n;
var r;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MJHL2_config = undefined;
exports.MJHL2_config = {
  w: 5,
  h: 5,
  gw: 130,
  gh: 147,
  theme_color: cc.color(245, 172, 88),
  item_type: {
    ertong: 1,
    ertiao: 2,
    wutong: 3,
    wutiao: 4,
    bawan: 5,
    baiban: 6,
    hongzhong: 7,
    facai: 8,
    santong: 9,
    free: 10,
    baida: 11
  },
  item_cnt: 11,
  item_frame: null,
  item_sound: null,
  item_mul: null,
  goldRate: 1,
  bundleName: "MJHL2",
  msg: {
    start: "Msg_MJHLT_Start"
  }
};
var a = exports.MJHL2_config.item_type;
(i = {})[a.ertong] = "l_ball_2";
i[a.ertiao] = "l_bamboo_2";
i[a.wutong] = "l_ball_5";
i[a.wutiao] = "l_bamboo_5";
i[a.bawan] = "h_char_8";
i[a.baiban] = "h_white";
i[a.hongzhong] = "h_red";
i[a.facai] = "h_green";
i[a.baida] = "s_wild";
i[a.free] = "";
i[a.santong] = "l_ball_3";
var l = i;
exports.MJHL2_config.item_frame = l;
(n = {})[a.ertong] = "sound/2/tong2";
n[a.ertiao] = "sound/2/tiao2";
n[a.wutong] = "sound/2/tong5";
n[a.wutiao] = "sound/2/tiao5";
n[a.bawan] = "sound/2/wan8";
n[a.baiban] = "sound/2/baiban";
n[a.hongzhong] = "sound/2/hongzhong";
n[a.facai] = "sound/2/facai";
n[a.santong] = "sound/2/tong3";
var c = n;
exports.MJHL2_config.item_sound = c;
(r = {})[a.ertong] = {
  3: 1,
  4: 3,
  5: 6
};
r[a.ertiao] = {
  3: 1,
  4: 3,
  5: 6
};
r[a.santong] = {
  3: 2,
  4: 4,
  5: 10
};
r[a.wutong] = {
  3: 3,
  4: 5,
  5: 12
};
r[a.wutiao] = {
  3: 3,
  4: 5,
  5: 12
};
r[a.bawan] = {
  3: 5,
  4: 10,
  5: 15
};
r[a.baiban] = {
  3: 6,
  4: 15,
  5: 30
};
r[a.hongzhong] = {
  3: 8,
  4: 20,
  5: 40
};
r[a.facai] = {
  3: 10,
  4: 25,
  5: 50
};
var s = r;
exports.MJHL2_config.item_mul = s;