Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Config = exports.GameDirection = exports.GameInType = undefined;
var i;
var o;
var r = {
  out: {
    hotUpd: "http://127.0.0.1:8080/assets/",
    http: "http://127.0.0.1:8080/",
    socket: "ws://127.0.0.1:15000",
    shareUrl: "http://www.baidu.com/",
    D_KEY: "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"
  }
};
(function (e) {
  e[e.down = 0] = "down";
  e[e.web = 1] = "web";
})(i = exports.GameInType || (exports.GameInType = {}));
(function (e) {
  e[e.v = 0] = "v";
  e[e.h = 1] = "h";
})(o = exports.GameDirection || (exports.GameDirection = {}));
var a;
var s = {
  pg: "PG",
  jili: "Jili",
  kingmidas: "KINDMIDAS",
  rt: "RT",
  kg: "KG"
};
(function (e) {
  e[e.slot = 0] = "slot";
  e[e.bingo = 1] = "bingo";
  e[e.poker = 2] = "poker";
  e[e.fish = 3] = "fish";
  e[e.count = 4] = "count";
})(a || (a = {}));
var exp_Config = function () {
  function _ctor() {
    var e;
    this.server = r.out;
    this.isHotupdate = cc.sys.isNative;
    this.show_logo = false;
    this.contorlTets = false;
    this.unlimitedGold = true;
    this.use_dun = cc.sys.isNative;
    this.game_type = a;
    this.game_in_type = i;
    this.game_type_name = ((e = {})[a.slot] = "slot", e[a.bingo] = "bingo", e[a.fish] = "fish", e[a.poker] = "poker", e);
    this.games_bundle = {
      MJHL: {
        id: 1,
        main: "prefab/MJHL_loading",
        zh_name: "麻将胡了",
        sort: 1,
        brand: s.pg,
        type: a.slot,
        inType: i.down,
        dir: o.v
      },
      MJHL2: {
        id: 4,
        main: "prefab/MJHL2_loading",
        zh_name: "麻将胡了2",
        sort: 2,
        brand: s.pg,
        type: a.slot,
        inType: i.down,
        dir: o.v
      },
      SBJN: {
        id: 2,
        main: "prefab/SBJN_loading",
        zh_name: "十倍金牛",
        sort: 3,
        brand: s.pg,
        type: a.slot,
        inType: i.down,
        dir: o.v
      },
      JYMT: {
        id: 3,
        main: "prefab/JYMT_loading",
        zh_name: "金玉满堂",
        sort: 3,
        brand: s.pg,
        type: a.slot,
        inType: i.down,
        dir: o.v
      },
      BHSJ: {
        id: 5,
        main: "prefab/BHSJ_loading",
        zh_name: "冰火双娇",
        sort: 5,
        brand: s.pg,
        type: a.slot,
        inType: i.down,
        dir: o.v
      },
      BJNTT: {
        id: 6,
        main: "prefab/BJNTT_loading",
        zh_name: "比基尼天堂",
        sort: 6,
        brand: s.pg,
        type: a.slot,
        inType: i.down,
        dir: o.v
      },
      YZJR: {
        id: 7,
        main: "prefab/YZJR_loading",
        zh_name: "夜醉佳人",
        sort: 15,
        brand: s.pg,
        type: a.slot,
        inType: i.down,
        dir: o.v
      },
      WLDD: {
        id: 9,
        main: "prefab/WLDD_loading",
        zh_name: "亡灵大盗",
        sort: 9,
        brand: s.pg,
        type: a.slot,
        inType: i.down,
        dir: o.v
      },
      HHSC: {
        id: 10,
        main: "prefab/HHSC_loading",
        zh_name: "虎虎生财",
        sort: 10,
        brand: s.pg,
        type: a.slot,
        inType: i.down,
        dir: o.v
      },
      XBHJC: {
        id: 12,
        main: "prefab/XBHJC_loading",
        zh_name: "寻宝黄金城",
        sort: 12,
        brand: s.pg,
        type: a.slot,
        inType: i.down,
        dir: o.v
      },
      ZCM: {
        id: 13,
        main: "prefab/ZCM_loading",
        zh_name: "招财猫",
        sort: 13,
        brand: s.pg,
        type: a.slot,
        inType: i.down,
        dir: o.v
      },
      SJNW: {
        id: 11,
        main: "prefab/SJNW_loading",
        zh_name: "赏金女王",
        sort: 11,
        brand: s.pg,
        type: a.slot,
        inType: i.down,
        dir: o.v
      },
      SJDDJ: {
        id: 15,
        main: "prefab/SJDDJ_loading",
        zh_name: "赏金大对决",
        sort: 12,
        brand: s.pg,
        type: a.slot,
        inType: i.down,
        dir: o.v
      },
      DOUJI: {
        id: 14,
        main: "prefab/DOUJI_loading",
        zh_name: "斗鸡",
        sort: 14,
        brand: s.pg,
        type: a.slot,
        inType: i.down,
        dir: o.v
      },
      SJCZ: {
        id: 16,
        main: "prefab/SJCZ_loading",
        zh_name: "赏金船长",
        sort: 15,
        brand: s.pg,
        type: a.slot,
        inType: i.down,
        dir: o.v
      },
      JLDB: {
        id: 17,
        main: "prefab/JLDB_loading",
        zh_name: "金龙送宝",
        sort: 16,
        brand: s.pg,
        type: a.slot,
        inType: i.down,
        dir: o.v
      },
      XYQ: {
        id: 216,
        main: "1",
        zh_name: "幸运球",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      AELJL: {
        id: 217,
        main: "1",
        zh_name: "爱尔兰精灵",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      ZSPD: {
        id: 218,
        main: "1",
        zh_name: "宝石派对",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      AJBS: {
        id: 219,
        main: "1",
        zh_name: "伽罗宝石",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      AJBS2: {
        id: 220,
        main: "1",
        zh_name: "伽罗宝石2",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      GFH: {
        id: 221,
        main: "1",
        zh_name: "功夫虎",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      HJXC: {
        id: 222,
        main: "1",
        zh_name: "黄金小丑",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      ZCM_JILI: {
        id: 223,
        main: "1",
        zh_name: "招财猫",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      HRLJ: {
        id: 224,
        main: "1",
        zh_name: "火热辣椒",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      HJZS: {
        id: 225,
        main: "1",
        zh_name: "黄金之书",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      JLCS: {
        id: 226,
        main: "1",
        zh_name: "JILI 财神",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      FAFAFA: {
        id: 227,
        main: "1",
        zh_name: "發發發",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      HJKG: {
        id: 228,
        main: "1",
        zh_name: "黄金矿工",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      SJB: {
        id: 229,
        main: "1",
        zh_name: "世界杯",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      MDS: {
        id: 230,
        main: "1",
        zh_name: "美杜莎",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      ZSX: {
        id: 231,
        main: "1",
        zh_name: "雷神X",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      CJWP: {
        id: 232,
        main: "1",
        zh_name: "超级王牌",
        sort: 16,
        brand: s.jili,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      DFDC: {
        id: 126,
        main: "1",
        zh_name: "多福多财",
        sort: 16,
        brand: s.kg,
        type: a.slot,
        inType: i.web,
        dir: o.h
      },
      SHZ: {
        id: 123,
        main: "1",
        zh_name: "水浒传",
        sort: 16,
        brand: s.kg,
        type: a.slot,
        inType: i.web,
        dir: o.h
      },
      JXLW: {
        id: 122,
        main: "1",
        zh_name: "九线拉王",
        sort: 16,
        brand: s.kg,
        type: a.slot,
        inType: i.web,
        dir: o.h
      },
      XBLY: {
        id: 324,
        main: "1",
        zh_name: "寻宝乐园",
        sort: 16,
        brand: s.kg,
        type: a.slot,
        inType: i.web,
        dir: o.h
      },
      LDYX: {
        id: 325,
        main: "1",
        zh_name: "铃铛游戏",
        sort: 16,
        brand: s.kg,
        type: a.slot,
        inType: i.web,
        dir: o.h
      },
      XSZY: {
        id: 336,
        main: "1",
        zh_name: "血色之夜",
        sort: 16,
        brand: s.kg,
        type: a.slot,
        inType: i.web,
        dir: o.h
      },
      RHEM: {
        id: 337,
        main: "1",
        zh_name: "烈火小恶魔",
        sort: 16,
        brand: s.kg,
        type: a.slot,
        inType: i.web,
        dir: o.h
      },
      CLZS: {
        id: 338,
        main: "1",
        zh_name: "丛林战士",
        sort: 16,
        brand: s.kg,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      THB: {
        id: 339,
        main: "1",
        zh_name: "海鸥传说",
        sort: 16,
        brand: s.kg,
        type: a.slot,
        inType: i.web,
        dir: o.v
      },
      BYDH: {
        id: 111,
        main: "1",
        zh_name: "捕鱼大亨",
        sort: 1,
        brand: s.kg,
        type: a.fish,
        inType: i.web,
        dir: o.h
      },
      DNTG2: {
        id: 113,
        main: "1",
        zh_name: "大闹天宫2",
        sort: 2,
        brand: s.kg,
        type: a.fish,
        inType: i.web,
        dir: o.h
      },
      XLDB: {
        id: 310,
        main: "1",
        zh_name: "寻龙夺宝",
        sort: 3,
        brand: s.kg,
        type: a.fish,
        inType: i.web,
        dir: o.h
      },
      LKPY: {
        id: 311,
        main: "1",
        zh_name: "李逵劈鱼",
        sort: 4,
        brand: s.kg,
        type: a.fish,
        inType: i.web,
        dir: o.h
      },
      JCBY: {
        id: 312,
        main: "1",
        zh_name: "金蟾捕鱼",
        sort: 5,
        brand: s.kg,
        type: a.fish,
        inType: i.web,
        dir: o.h
      },
      DNTG: {
        id: 313,
        main: "1",
        zh_name: "大闹天宫",
        sort: 6,
        brand: s.kg,
        type: a.fish,
        inType: i.web,
        dir: o.h
      },
      QZNN: {
        id: 114,
        main: "1",
        zh_name: "抢庄牛牛",
        sort: 1,
        brand: s.kg,
        type: a.poker,
        inType: i.web,
        dir: o.h
      },
      ERNN: {
        id: 115,
        main: "1",
        zh_name: "二人牛牛",
        sort: 1,
        brand: s.kg,
        type: a.poker,
        inType: i.web,
        dir: o.h
      },
      HLWZ: {
        id: 116,
        main: "1",
        zh_name: "欢乐五张",
        sort: 1,
        brand: s.kg,
        type: a.poker,
        inType: i.web,
        dir: o.h
      },
      TBNN: {
        id: 118,
        main: "1",
        zh_name: "通比牛牛",
        sort: 1,
        brand: s.kg,
        type: a.poker,
        inType: i.web,
        dir: o.h
      },
      DZPK: {
        id: 119,
        main: "1",
        zh_name: "德州扑克",
        sort: 1,
        brand: s.kg,
        type: a.poker,
        inType: i.web,
        dir: o.h
      },
      ZJH: {
        id: 120,
        main: "1",
        zh_name: "赢三张",
        sort: 1,
        brand: s.kg,
        type: a.poker,
        inType: i.web,
        dir: o.h
      },
      SRNN: {
        id: 121,
        main: "1",
        zh_name: "四人牛牛",
        sort: 1,
        brand: s.kg,
        type: a.poker,
        inType: i.web,
        dir: o.h
      },
      SDB: {
        id: 109,
        main: "1",
        zh_name: "十点半",
        sort: 1,
        brand: s.kg,
        type: a.poker,
        inType: i.web,
        dir: o.h
      },
      DDZ: {
        id: 316,
        main: "1",
        zh_name: "斗地主",
        sort: 1,
        brand: s.kg,
        type: a.poker,
        inType: i.web,
        dir: o.h
      },
      ESYD: {
        id: 332,
        main: "1",
        zh_name: "二十一点",
        sort: 1,
        brand: s.kg,
        type: a.poker,
        inType: i.web,
        dir: o.h
      },
      SG: {
        id: 334,
        main: "1",
        zh_name: "抢庄三公",
        sort: 0,
        brand: s.kg,
        type: a.poker,
        inType: i.web,
        dir: o.h
      },
      FQZS: {
        id: 101,
        main: "1",
        zh_name: "飞禽走兽",
        sort: 1,
        brand: s.kg,
        type: a.bingo,
        inType: i.web,
        dir: o.h
      },
      BRNN: {
        id: 102,
        main: "1",
        zh_name: "百人牛牛",
        sort: 1,
        brand: s.kg,
        type: a.bingo,
        inType: i.web,
        dir: o.h
      },
      HBSL: {
        id: 103,
        main: "1",
        zh_name: "红包扫雷",
        sort: 1,
        brand: s.kg,
        type: a.bingo,
        inType: i.web,
        dir: o.h
      },
      SLWH: {
        id: 104,
        main: "1",
        zh_name: "森林舞会",
        sort: 1,
        brand: s.kg,
        type: a.bingo,
        inType: i.web,
        dir: o.h
      },
      LHD: {
        id: 106,
        main: "1",
        zh_name: "龙虎斗",
        sort: 1,
        brand: s.kg,
        type: a.bingo,
        inType: i.web,
        dir: o.h
      },
      BCBM: {
        id: 107,
        main: "1",
        zh_name: "奔驰宝马",
        sort: 1,
        brand: s.kg,
        type: a.bingo,
        inType: i.web,
        dir: o.h
      },
      BJL: {
        id: 108,
        main: "1",
        zh_name: "欢乐30秒",
        sort: 1,
        brand: s.kg,
        type: a.bingo,
        inType: i.web,
        dir: o.h
      },
      HLZZ: {
        id: 129,
        main: "1",
        zh_name: "欢乐至尊",
        sort: 1,
        brand: s.kg,
        type: a.bingo,
        inType: i.web,
        dir: o.h
      },
      YYY: {
        id: 305,
        main: "1",
        zh_name: "摇一摇",
        sort: 1,
        brand: s.kg,
        type: a.bingo,
        inType: i.web,
        dir: o.h
      },
      HHDZ: {
        id: 309,
        main: "1",
        zh_name: "红黑大战",
        sort: 1,
        brand: s.kg,
        type: a.bingo,
        inType: i.web,
        dir: o.h
      }
    };
    this.games_id = {};
    this.layer = {
      balance: "prefab/Balance",
      rule: "prefab/Rule",
      odds: "prefab/Odds",
      auto: "prefab/AutoSet",
      bet_custom: "prefab/BetCustom",
      bet_record: "prefab/BetRecord",
      bet_detail: "prefab/BetDetail",
      login: "prefab/login/Login",
      logo: "prefab/login/Logo",
      resetPwd: "prefab/ResetPwd",
      hall: "prefab/hall/Hall",
      menu: "prefab/hall/MenuList",
      my: "prefab/hall/My",
      bind_phone: "prefab/BindPhone",
      nickname: "prefab/NickName",
      wallet: "prefab/hall/Wallet",
      change_phone: "prefab/ChangePhone",
      player_check: "prefab/PlayerCheck",
      sys_notice: "prefab/SysNotice",
      quit_game: "prefab/QuitGame",
      head_sel: "prefab/HeadSelect",
      friend: "prefab/hall/Friend",
      control_box: "prefab/ControlBox",
      game_web: "prefab/GameWeb",
      setting: "prefab/Setting",
      set_partner: "prefab/SetPartner",
      online_reward: "prefab/OnlineReward",
      zhuanpan: "prefab/hall/Magnata",
      egg: "prefab/hall/Egg",
      bind_gift: "prefab/hall/BindGift",
      sign: "prefab/hall/Sign",
      control_test: "prefab/test/ControlTest",
      service: "prefab/Service",
      recharge: "prefab/recharge/Recharge",
      withdrawal: "prefab/recharge/Withdrawal",
      withdrawalComfirm: "prefab/recharge/WithdrawalComfirm",
      withdrawalInfo: "prefab/recharge/WithdrawalInfo",
      addBankcard: "prefab/recharge/AddBankcard",
      record: "prefab/recharge/RechargeRecord",
      share: "prefab/Share",
      dama: "prefab/recharge/MyDama"
    };
    var t = {};
    for (var n in this.games_bundle) {
      var c = this.games_bundle[n];
      t[c.id] = c;
      t[c.id].bundle = n;
    }
    this.games_id = t;
  }
  _ctor.prototype.getGameNameById = function (e) {
    return this.games_id[e].bundle;
  };
  _ctor.prototype.getGameIdByName = function (e) {
    return this.games_bundle[e].id;
  };
  _ctor.prototype.getGameConfigByName = function (e) {
    return this.games_bundle[e];
  };
  _ctor.prototype.getGameConfigById = function (e) {
    return this.games_id[e];
  };
  _ctor.prototype.getGameAllConfig = function (e) {
    if ("name" == e) {
      return this.games_bundle;
    } else {
      return this.games_id;
    }
  };
  _ctor.prototype.getPlatform = function () {
    if (cc.sys.isBrowser) {
      return "web";
    } else {
      return "native";
    }
  };
  return _ctor;
}();
exports.Config = exp_Config;