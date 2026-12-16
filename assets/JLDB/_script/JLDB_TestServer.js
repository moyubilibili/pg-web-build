var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JLDB_TestServer = undefined;
var $JLDB_config = require("JLDB_config");
var exp_JLDB_TestServer = function () {
  function _ctor() {
    this.showOther = 2;
    this.myGold = 0;
    this.goldRate = 1;
    this.curBetStage = 0;
    this.panelInfo = null;
    this.curWin = 0;
    this.betCount = [];
    this.allBetCount = {};
    this.curResult = null;
    this.roomInfo = null;
    this.first_map = [[1, 3, 6, 6, 5], [1, 0, 0, 0, 5], [1, 5, 5, 2, 5]];
    this.req_map = [[5, 3, 6, 6, 5], [5, 4, 4, 4, 5], [5, 5, 5, 2, 5]];
    this.newResultCB_ok = null;
    this.newResultCB_fail = null;
    this.result_map = [];
    this.goldRate = $JLDB_config.JLDB_config.goldRate;
  }
  Object.defineProperty(_ctor.prototype, "resultMap", {
    get: function () {
      return this.result_map;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.initEvent = function () {
    var e = this;
    gEvent.on($JLDB_config.JLDB_config.msg.start, function (t) {
      (function (o) {
        e.curResult = o;
        e.curWin = o.all_win;
        var i = [];
        for (var n = 0; n < o.map.length; ++n) {
          i[n] = [];
          for (var r = 0; r < o.map[n].length; ++r) {
            i[n][r] = o.map[n][r];
          }
        }
        for (n = 0; n < i.length; ++n) {
          if (e.result_map[0]) {
            i[n].unshift(e.result_map[0][n][0]);
          } else {
            var c = gHelper.random(1, $JLDB_config.JLDB_config.item_cnt - 1);
            i[n].unshift(c);
          }
        }
        e.result_map = i;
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
  _ctor.prototype.initFirstMapNormal = function (e) {
    if (e && 0 != e.length) {
      var t = [];
      for (var o = 0; o < e.length; ++o) {
        t[o] = [];
        for (var i = 0; i < e[o].length; ++i) {
          t[o][i] = e[o][i];
        }
      }
      var n = [5, 5, 5];
      for (o = 0; o < t.length; ++o) {
        t[o].unshift(n[o]);
      }
      this.first_map = t;
    }
  };
  _ctor.prototype.newResult = function (e, t, o) {
    return cc__awaiter(this, undefined, undefined, function () {
      var i;
      var r;
      return cc__generator(this, function () {
        this.newResultCB_ok = t;
        this.newResultCB_fail = o;
        i = this.allBetCount[e][0];
        r = {
          score: i.base,
          double: i.mul
        };
        if (typeof gConfig !== "undefined" && gConfig.unlimitedGold) {
          var self = this;
          var cfg = $JLDB_config.JLDB_config;
          var bet = e;
          var it = cfg.item_type;
          var mt = cfg.item_mul;
          var W = cfg.w, H = cfg.h;
          var L = self._local;
          if (!L) L = self._local = { freeLeft: 0, inFree: false };
          var isFree = L.inFree;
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
          for (c = 0; c < W; c++) { var col = []; for (r = 0; r < H + 1; r++) col.push(rndSym()); map.push(col); }
          var lines = cfg.line || [];
          var lineWin = {}, scoreWin = {}, totalWin = 0;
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
              lineWin[li] = w;
              scoreWin[li] = w;
              totalWin += w;
            }
          }
          var freeVal = 0;
          if (isFree) {
            freeVal = L.freeLeft;
            if (L.freeLeft <= 0) L.inFree = false; else L.freeLeft--;
          } else if (Math.random() < 0.1) {
            freeVal = 10;
            L.inFree = true;
            L.freeLeft = 9;
          }
          if (L.balance == null) {
            L.balance = 200;
            try { if (typeof gPlayer != "undefined" && gPlayer.getInfo) { var gg = Number(gPlayer.getInfo("gold")); if (gg > 0) L.balance = gg; } } catch (e9) {}
          }
          if (!isFree) {
            if (L.balance < bet) L.balance = 200;
            L.balance -= bet;
          }
          L.balance += totalWin;
          var localData = {
            map: map,
            line: lineWin,
            score: scoreWin,
            map_double: [1, 1, 1, 1],
            free: freeVal,
            getfree: 0,
            user_gold: L.balance,
            all_win: totalWin,
            all_score: totalWin
          };
          setTimeout(function () {
            gEvent.emit(cfg.msg.start, { status: 1, data: localData });
          }, 250);
          return [2];
        }
        return [2, gNetWork.send($JLDB_config.JLDB_config.msg.start, r)];
      });
    });
  };
  _ctor.prototype.betPanel = function (e) {
    var t = this;
    this.roomInfo = gPlayer.getInfo("roomInfo");
    (function (o) {
      t.myGold = o.balance;
      t.panelInfo = o;
      var i = {};
      for (var n = 0; n < o.betMoney.length; ++n) {
        for (var l = 0; l < o.multiple.length; ++l) {
          for (var r = 0; r < o.baseMultiple.length; ++r) {
            var c = o.betMoney[n];
            var a = o.multiple[l];
            var s = o.baseMultiple[r];
            var u = Number((c * a * s).toFixed(2));
            i[u] || (i[u] = []);
            i[u].push({
              base: c,
              mul: a,
              baseMul: s
            });
          }
        }
      }
      t.allBetCount = i;
      var d = Object.keys(t.allBetCount);
      var h = [];
      for (n = 0; n < d.length; ++n) {
        h.push(Number(d[n]));
      }
      h.sort(function (e, t) {
        return e - t;
      });
      var p = Math.floor(h.length / 13);
      var m = [];
      for (n = 0; n < h.length; n += p) {
        m.push(h[n]);
      }
      var g = m[m.length - 1];
      var f = h[h.length - 1];
      g < f && m.push(f);
      t.betCount = m;
      console.log("加减快捷投注:", t.betCount);
      e(o);
    })({
      balance: this.roomInfo.gold,
      baseMultiple: this.roomInfo.base_arr,
      betMoney: this.roomInfo.score_arr,
      multiple: this.roomInfo.double_arr
    });
  };
  _ctor.prototype.getNextBet = function (e, t) {
    if (t) {
      for (var o = 0; o < this.betCount.length; ++o) {
        if (e < (i = this.betCount[o])) {
          this.curBetStage = o;
          return i;
        }
      }
      this.curBetStage = this.betCount.length - 1;
      return this.betCount[this.curBetStage];
    }
    for (o = this.betCount.length - 1; o >= 0; --o) {
      var i;
      if (e > (i = this.betCount[o])) {
        this.curBetStage = o;
        return i;
      }
    }
    this.curBetStage = 0;
    return this.betCount[0];
  };
  return _ctor;
}();
exports.JLDB_TestServer = exp_JLDB_TestServer;