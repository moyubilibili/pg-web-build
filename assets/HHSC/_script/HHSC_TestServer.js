var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.HHSC_TestServer = undefined;
var $HHSC_config = require("HHSC_config");
var exp_HHSC_TestServer = function () {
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
    this.first_map = [[6, 3, 6, 6, 6], [10, 10, 10, 10, 10], [5, 5, 5, 2, 5]];
    this.newResultCB_ok = null;
    this.newResultCB_fail = null;
    this.isAll = false;
    this.isFu = false;
    this.result_map = [];
    this.line_map = [];
    this.goldRate = $HHSC_config.HHSC_config.goldRate;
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
  _ctor.prototype.initEvent = function () {
    var e = this;
    gEvent.on($HHSC_config.HHSC_config.msg.start, function (t) {
      (function (i) {
        e.curResult = i;
        e.isAll = i.is_all;
        e.isFu = i.is_fu;
        e.line_map = i.line;
        e.curWin = i.win;
        var o = [];
        for (var n = 0; n < i.map.length; ++n) {
          o[n] = [];
          for (var c = 0; c < i.map[n].length; ++c) {
            o[n][c] = i.map[n][c];
          }
        }
        for (n = 0; n < i.map.length; ++n) {
          var l = gHelper.random(1, $HHSC_config.HHSC_config.item_cnt - 1);
          o[n].unshift(l);
          var a = gHelper.random(1, $HHSC_config.HHSC_config.item_cnt - 1);
          o[n].push(a);
        }
        e.result_map = o;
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
  };
  _ctor.prototype.getTotalWin = function () {
    return this.curWin;
  };
  _ctor.prototype.newResult = function (e, t, i) {
    return cc__awaiter(this, undefined, undefined, function () {
      var o;
      var c;
      return cc__generator(this, function () {
        this.newResultCB_ok = t;
        this.newResultCB_fail = i;
        o = this.allBetCount[e][0];
        c = {
          score: o.base,
          double: o.mul
        };
        if (typeof gConfig !== "undefined" && gConfig.unlimitedGold) {
          var self = this;
          var cfg = $HHSC_config.HHSC_config;
          var bet = e;
          var it = cfg.item_type;
          var mt = cfg.item_mul;
          var W = cfg.w, H = cfg.h;
          var L = self._local;
          if (!L) L = self._local = {};
          var wildSym = it.baida;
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
          for (c = 0; c < W; c++) { var col = []; for (r = 0; r < H; r++) col.push(rndSym()); map.push(col); }
          var lines = cfg.line || [];
          var lineWin = {}, totalWin = 0;
          for (var li = 0; li < lines.length; li++) {
            var ln = lines[li];
            var best = 0, allWild = true;
            for (var si = 0; si < paySyms.length; si++) {
              var s = paySyms[si], ok = true;
              for (c = 0; c < W; c++) {
                var v = map[c][ln[c] - 1];
                if (v !== s && v !== wildSym) { ok = false; break; }
              }
              if (ok && (mt[s][3] || 0) > best) best = mt[s][3] || 0;
            }
            for (c = 0; c < W; c++) { if (map[c][ln[c] - 1] !== wildSym) { allWild = false; break; } }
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
            user_gold: L.balance,
            all_score: totalWin
          };
          setTimeout(function () {
            gEvent.emit(cfg.msg.start, { status: 1, data: localData });
          }, 250);
          return [2];
        }
        return [2, gNetWork.send($HHSC_config.HHSC_config.msg.start, c)];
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
        for (var r = 0; r < i.multiple.length; ++r) {
          for (var c = 0; c < i.baseMultiple.length; ++c) {
            var l = i.betMoney[n];
            var a = i.multiple[r];
            var s = i.baseMultiple[c];
            var u = Number((l * a * s).toFixed(2));
            o[u] || (o[u] = []);
            o[u].push({
              base: l,
              mul: a,
              baseMul: s
            });
          }
        }
      }
      t.allBetCount = o;
      var d = Object.keys(t.allBetCount);
      var p = [];
      for (n = 0; n < d.length; ++n) {
        p.push(Number(d[n]));
      }
      p.sort(function (e, t) {
        return e - t;
      });
      var h = Math.floor(p.length / 13);
      var g = [];
      for (n = 0; n < p.length; n += h) {
        g.push(p[n]);
      }
      var m = g[g.length - 1];
      var f = p[p.length - 1];
      m < f && g.push(f);
      t.betCount = g;
      console.log("加减快捷投注:", t.betCount);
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
exports.HHSC_TestServer = exp_HHSC_TestServer;