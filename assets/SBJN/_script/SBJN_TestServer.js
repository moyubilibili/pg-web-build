var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SBJN_TestServer = undefined;
var $SBJN_config = require("SBJN_config");
var exp_SBJN_TestServer = function () {
  function _ctor() {
    this.showOther = 2;
    this.myGold = 0;
    this.goldRate = 1;
    this.curBetStage = 0;
    this.normalMul = [1, 2, 3, 5];
    this.freeMul = [2, 4, 6, 10];
    this.panelInfo = null;
    this.curWin = 0;
    this.betCount = [];
    this.allBetCount = {};
    this.curResult = null;
    this.roomInfo = null;
    this.step = 0;
    this.first_map = [[6, 6, 6, 6], [7, 7, 7, 7, 7], [5, 5, 5, 5]];
    this.result_map = [];
    this.line_map = [];
    this.real_map = [];
    this.is_all = false;
    this.is_fu = false;
    this.is_halffu = false;
    this.newResultCB_ok = null;
    this.newResultCB_fail = null;
    this.goldRate = $SBJN_config.SBJN_config.goldRate;
  }
  Object.defineProperty(_ctor.prototype, "resultMap", {
    get: function () {
      return this.result_map;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "lineMap", {
    get: function () {
      return this.line_map;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "realMap", {
    get: function () {
      return this.real_map;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "isAll", {
    get: function () {
      return this.is_all;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "isFu", {
    get: function () {
      return this.is_fu;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "isHalfFu", {
    get: function () {
      return this.is_halffu;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.initEvent = function () {
    var e = this;
    gEvent.on($SBJN_config.SBJN_config.msg.start, function (t) {
      (function (i) {
        e.curResult = i;
        e.curWin = i.win;
        e.line_map = i.line;
        e.real_map = i.map;
        e.is_all = i.is_all;
        e.is_fu = i.is_fu;
        e.step = i.reward;
        console.log("原始数据:", JSON.parse(JSON.stringify(i)));
        var o = [];
        for (var n = 0; n < i.map.length; ++n) {
          o[n] = [];
          for (var l = 0; l < i.map[n].length; ++l) {
            o[n][l] = i.map[n][l];
          }
        }
        for (n = 0; n < i.map.length; ++n) {
          var r = gHelper.random(1, $SBJN_config.SBJN_config.item_cnt - 1);
          o[n].unshift(r);
          var s = gHelper.random(1, $SBJN_config.SBJN_config.item_cnt - 1);
          o[n].push(s);
        }
        e.result_map = o;
        if (!e.is_all && !e.is_fu) {
          var a = gHelper.random(1, 10);
          e.is_halffu = a <= 1;
        }
        if (1 != t.status) {
          e.newResultCB_fail && e.newResultCB_fail();
        } else {
          e.newResultCB_ok && e.newResultCB_ok();
        }
      })(t.data);
    }, this);
  };
  _ctor.prototype.clear = function () {
    this.result_map = [];
    this.curWin = 0;
    this.is_all = false;
    this.is_fu = false;
    this.is_halffu = false;
  };
  _ctor.prototype.getTotalWin = function () {
    return this.curWin;
  };
  _ctor.prototype.newResult = function (e, t, i) {
    return cc__awaiter(this, undefined, undefined, function () {
      var o;
      var l;
      return cc__generator(this, function () {
        this.newResultCB_ok = t;
        this.newResultCB_fail = i;
        o = this.allBetCount[e][0];
        l = {
          score: o.base,
          double: o.mul
        };
        if (typeof gConfig !== "undefined" && gConfig.unlimitedGold) {
          var self = this;
          var cfg = $SBJN_config.SBJN_config;
          var bet = e;
          var it = cfg.item_type;
          var mt = cfg.item_mul;
          var wildSym = it.wild;
          var shape = cfg.map;
          var W = shape.length;
          var L = self._local;
          if (!L) L = self._local = {};
          var paySyms = [];
          for (var pk in mt) { if (Number(pk) !== wildSym) paySyms.push(Number(pk)); }
          paySyms.sort(function (a, b) { return (mt[b][3] || 0) - (mt[a][3] || 0); });
          var wts = [];
          for (var wi = 0; wi < paySyms.length; wi++) wts.push([paySyms[wi], Math.max(3, 10 - wi)]);
          wts.push([wildSym, 2]);
          var wsum = 0;
          for (wi = 0; wi < wts.length; wi++) wsum += wts[wi][1];
          var rndSym = function () {
            var x = Math.random() * wsum;
            for (var i2 = 0; i2 < wts.length; i2++) { x -= wts[i2][1]; if (x < 0) return wts[i2][0]; }
            return paySyms[0];
          };
          var map = [], c, r;
          for (c = 0; c < W; c++) { var col = []; for (r = 0; r < shape[c].length; r++) col.push(rndSym()); map.push(col); }
          var lines = cfg.line || [];
          var lineWin = {}, totalWin = 0;
          for (var li = 0; li < lines.length; li++) {
            var ln = lines[li];
            var best = 0;
            for (var si = 0; si < paySyms.length; si++) {
              var s = paySyms[si], ok = true;
              for (c = 0; c < W; c++) {
                var v = map[c][ln[c]];
                if (v !== s && v !== wildSym) { ok = false; break; }
              }
              if (ok && (mt[s][3] || 0) > best) best = mt[s][3] || 0;
            }
            var allWild = true;
            for (c = 0; c < W; c++) { if (map[c][ln[c]] !== wildSym) { allWild = false; break; } }
            if (allWild && (mt[wildSym][3] || 0) > best) best = mt[wildSym][3] || 0;
            if (best > 0) {
              var w = Math.round(best * bet / 10);
              lineWin[lines.length - 1 - li] = w;
              totalWin += w;
            }
          }
          if (L.balance == null) {
            L.balance = 200;
            try { if (typeof gPlayer != "undefined" && gPlayer.getInfo) { var gg = Number(gPlayer.getInfo("gold")); if (gg > 0) L.balance = gg; } } catch (e9) {}
          }
          if (L.balance < bet) L.balance = 200;
          L.balance -= bet;
          L.balance += totalWin;
          var localData = {
            map: map,
            win: totalWin,
            line: lineWin,
            is_all: false,
            is_fu: false,
            reward: 0,
            user_gold: L.balance,
            all_score: totalWin
          };
          setTimeout(function () {
            gEvent.emit(cfg.msg.start, { status: 1, data: localData });
          }, 250);
          return [2];
        }
        return [2, gNetWork.send($SBJN_config.SBJN_config.msg.start, l)];
      });
    });
  };
  _ctor.prototype.betPanel = function (e) {
    var t = this;
    this.roomInfo = gPlayer.getInfo("roomInfo");
    (function (i) {
      t.myGold = i.balance;
      t.panelInfo = i;
      var o = {};
      for (var n = 0; n < i.betMoney.length; ++n) {
        for (var c = 0; c < i.multiple.length; ++c) {
          for (var l = 0; l < i.baseMultiple.length; ++l) {
            var r = i.betMoney[n];
            var s = i.multiple[c];
            var a = i.baseMultiple[l];
            var d = Number((r * s * a).toFixed(2));
            o[d] || (o[d] = []);
            o[d].push({
              base: r,
              mul: s,
              baseMul: a
            });
          }
        }
      }
      t.allBetCount = o;
      var u = Object.keys(t.allBetCount);
      var p = [];
      for (n = 0; n < u.length; ++n) {
        p.push(Number(u[n]));
      }
      p.sort(function (e, t) {
        return e - t;
      });
      var h = Math.floor(p.length / 13);
      var m = [];
      for (n = 0; n < p.length; n += h) {
        m.push(p[n]);
      }
      var g = m[m.length - 1];
      var f = p[p.length - 1];
      g < f && m.push(f);
      t.betCount = m;
      e(i);
    })({
      balance: this.roomInfo.gold,
      baseMultiple: this.roomInfo.base_arr,
      betMoney: this.roomInfo.score_arr,
      multiple: this.roomInfo.double_arr
    });
  };
  _ctor.prototype.getNextBet = function (e, t) {
    if (t) {
      for (var i = 0; i < this.betCount.length; ++i) {
        if (e < (o = this.betCount[i])) {
          this.curBetStage = i;
          return o;
        }
      }
      this.curBetStage = this.betCount.length - 1;
      return this.betCount[this.curBetStage];
    }
    for (i = this.betCount.length - 1; i >= 0; --i) {
      var o;
      if (e > (o = this.betCount[i])) {
        this.curBetStage = i;
        return o;
      }
    }
    this.curBetStage = 0;
    return this.betCount[0];
  };
  return _ctor;
}();
exports.SBJN_TestServer = exp_SBJN_TestServer;