var i;
var n;
var r;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MJHL_config = undefined;
exports.MJHL_config = {
  w: 5,
  h: 4,
  gw: 142,
  gh: 159,
  theme_color: cc.color(180, 120, 80),
  item_type: {
    ertong: 1,
    ertiao: 2,
    wutong: 3,
    wutiao: 4,
    bawan: 5,
    baiban: 6,
    hongzhong: 7,
    facai: 8,
    free: 9,
    baida: 10
  },
  item_cnt: 10,
  item_frame: null,
  item_sound: null,
  item_mul: null,
  goldRate: 1,
  bundleName: "MJHL",
  msg: {
    start: "Msg_MJHL_Start"
  }
};
var l = exports.MJHL_config.item_type;
(i = {})[l.ertong] = "l_ball_2";
i[l.ertiao] = "l_bamboo_2";
i[l.wutong] = "l_ball_5";
i[l.wutiao] = "l_bamboo_5";
i[l.bawan] = "h_char_8";
i[l.baiban] = "h_white";
i[l.hongzhong] = "h_red";
i[l.facai] = "h_green";
i[l.baida] = "s_wild";
i[l.free] = "";
var c = i;
exports.MJHL_config.item_frame = c;
(n = {})[l.ertong] = "sound/2/tong2";
n[l.ertiao] = "sound/2/tiao2";
n[l.wutong] = "sound/2/tong5";
n[l.wutiao] = "sound/2/tiao5";
n[l.bawan] = "sound/2/wan8";
n[l.baiban] = "sound/2/baiban";
n[l.hongzhong] = "sound/2/hongzhong";
n[l.facai] = "sound/2/facai";
var a = n;
exports.MJHL_config.item_sound = a;
(r = {})[l.ertong] = {
  3: 2,
  4: 5,
  5: 10
};
r[l.ertiao] = {
  3: 2,
  4: 5,
  5: 10
};
r[l.wutong] = {
  3: 4,
  4: 10,
  5: 20
};
r[l.wutiao] = {
  3: 4,
  4: 10,
  5: 20
};
r[l.bawan] = {
  3: 6,
  4: 15,
  5: 40
};
r[l.baiban] = {
  3: 8,
  4: 20,
  5: 60
};
r[l.hongzhong] = {
  3: 10,
  4: 40,
  5: 80
};
r[l.facai] = {
  3: 15,
  4: 60,
  5: 100
};
var s = r;
exports.MJHL_config.item_mul = s;