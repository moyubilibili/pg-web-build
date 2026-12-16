var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.XBHJC_TestServer = undefined;
var $XBHJC_config = require("XBHJC_config");
var exp_XBHJC_TestServer = function () {
  function _ctor() {
    this.showOther = 2;
    this.myGold = 0;
    this.goldRate = 1;
    this.curBetStage = 0;
    this.normalMul = [1, 2, 3, 5];
    this.freeMul = [2, 4, 6, 10];
    this.panelInfo = null;
    this.curWin = [];
    this.betCount = [];
    this.allBetCount = {};
    this.totalLu = [];
    this.curResult = null;
    this.roomInfo = null;
    this.sssss = 0;
    this.first_map = [[4, 4, 1, 1, 12], [2, 6, 4, 9, 1, 7], [2003, 4, 2002, 5], [4104, 3, 2], [2, 3007, 12, 1], [5, 5, 4, 2, 9]];
    this.result_map = [];
    this.remove_map = [];
    this.newResultCB_ok = null;
    this.newResultCB_fail = null;
    this.goldRate = $XBHJC_config.XBHJC_config.goldRate;
  }
  _ctor.prototype.initEvent = function () {
    var e = this;
    gEvent.on($XBHJC_config.XBHJC_config.msg.start, function (t) {
      (function (o) {
        o.freeNum = o.free;
        e.curResult = o;
        e.curWin = o.score;
        console.log("原始数据:", JSON.parse(JSON.stringify(o)));
        for (var i = 0; i < o.map.length; ++i) {
          var n = o.map[i];
          var c = [];
          var l = 1;
          for (var a = 0; a < n.length; ++a) {
            var s = n[a];
            c[a] = [];
            var d = 0;
            l *= s.length;
            for (var u = 0; u < s.length; ++u) {
              if ((b = s[u]) > 1e3) {
                c[a][u + d] = b;
                var h = Math.floor(b / 1e3);
                var p = b % 1e3;
                p %= 100;
                for (var g = 1; g < h; g++) {
                  c[a][u + d + g] = p;
                }
                d = d + h - 1;
              } else {
                c[a][u + d] = b;
              }
            }
          }
          for (a = 0; a < c.length; a++) {
            var m = gHelper.random(1, $XBHJC_config.XBHJC_config.item_cnt - 2);
            c[a].unshift(m);
          }
          var f = gHelper.random(1, $XBHJC_config.XBHJC_config.item_cnt - 2);
          c[0].push(f);
          f = gHelper.random(1, $XBHJC_config.XBHJC_config.item_cnt - 2);
          c[5].push(f);
          e.result_map.push(c);
          e.totalLu.push(l);
        }
        o.disappear.pop();
        var v = [];
        for (a = 0; a < o.disappear.length; ++a) {
          var y = [];
          n = o.map[a];
          d = 0;
          for (u = 0; u < o.disappear[a].length; ++u) {
            var C = Math.floor(o.disappear[a][u] / 10);
            var B = o.disappear[a][u] % 10;
            if (C >= 1 && C <= 5) {
              s = n[C];
              var _ = 0;
              for (g = 0; g < s.length; g++) {
                var b = s[g];
                var S = 0 == Math.floor(b / 1e3) ? 1 : Math.floor(b / 1e3);
                if (B == g) {
                  for (var A = 0; A < S; A++) {
                    y[d] = 10 * C + _ + A;
                    d++;
                  }
                }
                _ += S;
              }
            } else {
              y[d] = o.disappear[a][u];
              d++;
            }
          }
          v.push(y);
        }
        for (a = 0; a < v.length; ++a) {
          A = e.newWinCard();
          for (u = 0; u < v[a].length; ++u) {
            C = Math.floor(v[a][u] / 10);
            if (5 == (B = v[a][u] % 10)) {
              A[B + 1][C] = e.result_map[a][C][B + 1];
            } else {
              A[C][B + 1] = e.result_map[a][C][B + 1];
            }
          }
          e.remove_map.push(A);
        }
        if (1 != t.status) {
          e.newResultCB_fail && e.newResultCB_fail();
        } else {
          e.newResultCB_ok && e.newResultCB_ok();
        }
      })(t.data);
    }, this);
  };
  Object.defineProperty(_ctor.prototype, "resultMap", {
    get: function () {
      return this.result_map;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "removeMap", {
    get: function () {
      return this.remove_map;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.clear = function () {
    this.result_map = [];
    this.remove_map = [];
    this.curWin = [];
    this.totalLu = [];
  };
  _ctor.prototype.getTotalWin = function (e) {
    var t = 0;
    for (var o = e; o >= 0; --o) {
      this.curWin[o] && (t += this.curWin[o]);
    }
    return t;
  };
  _ctor.prototype.initFirstMap = function (e) {
    var t = 1;
    var o = [];
    for (var i = 0; i < e.length; ++i) {
      var n = e[i];
      o[i] = [];
      var c = 0;
      t *= n.length;
      for (var l = 0; l < n.length; ++l) {
        var a = n[l];
        if (a > 1e3) {
          o[i][l + c] = a;
          var s = Math.floor(a / 1e3);
          var d = a % 1e3;
          d %= 100;
          for (var u = 1; u < s; u++) {
            o[i][l + c + u] = d;
          }
          c = c + s - 1;
        } else {
          o[i][l + c] = a;
        }
      }
    }
    for (i = 0; i < o.length; ++i) {
      if (this.result_map[0]) {
        o[i].unshift(this.result_map[0][i][0]);
      } else {
        var h = gHelper.random(1, $XBHJC_config.XBHJC_config.item_cnt - 2);
        o[i].unshift(h);
      }
    }
    var p = gHelper.random(1, $XBHJC_config.XBHJC_config.item_cnt - 2);
    o[0].push(p);
    p = gHelper.random(1, $XBHJC_config.XBHJC_config.item_cnt - 2);
    o[5].push(p);
    this.first_map = o;
    this.totalLu.push(t);
  };
  _ctor.prototype.newResult = function (e, t, o) {
    return cc__awaiter(this, undefined, undefined, function () {
      var i;
      var c;
      return cc__generator(this, function () {
        this.newResultCB_ok = t;
        this.newResultCB_fail = o;
        i = this.allBetCount[e][0];
        c = {
          score: i.base,
          double: i.mul
        };
        if (typeof gConfig !== "undefined" && gConfig.unlimitedGold) {
          var self = this;
          var cfg = $XBHJC_config.XBHJC_config;
          var bet = e;
          var it = cfg.item_type;
          var mt = cfg.item_mul;
          var W = cfg.w, H = cfg.h;
          var L = self._local;
          if (!L) L = self._local = { freeLeft: 0, inFree: false };
          var isFree = L.inFree;
          var wildSym = it.baida, scatterSym = it.free;
          var paySyms = [];
          for (var pk in mt) { var pkn = Number(pk); if (pkn !== wildSym && pkn !== scatterSym) paySyms.push(pkn); }
          paySyms.sort(function (a, b) {
            var ma = 0, mb = 0;
            for (var k in mt[a]) ma = Math.max(ma, mt[a][k]);
            for (var k2 in mt[b]) mb = Math.max(mb, mt[b][k2]);
            return mb - ma;
          });
          var wts = [];
          for (var wi = 0; wi < paySyms.length; wi++) wts.push([paySyms[wi], Math.max(3, 10 - wi)]);
          wts.push([wildSym, 2]);
          wts.push([scatterSym, 6]);
          var wsum = 0;
          for (wi = 0; wi < wts.length; wi++) wsum += wts[wi][1];
          var rndSym = function () {
            var x = Math.random() * wsum;
            for (var i2 = 0; i2 < wts.length; i2++) { x -= wts[i2][1]; if (x < 0) return wts[i2][0]; }
            return paySyms[0];
          };
          var heights = [];
          for (var hh = 0; hh < W; hh++) heights.push(H + ((hh === 0 || hh === W - 1) ? 0 : 1));
          var map = [], c, r;
          for (c = 0; c < W; c++) { var col = []; for (r = 0; r < heights[c]; r++) col.push(rndSym()); map.push(col); }
          var amount = 0;
          for (var qi = 0; qi < paySyms.length; qi++) {
            var sym = paySyms[qi], cnts = [];
            for (c = 0; c < W; c++) {
              var cnt = 0;
              for (r = 0; r < map[c].length; r++) { var v = map[c][r]; if (v === sym || v === wildSym) cnt++; }
              if (cnt === 0) break;
              cnts.push(cnt);
            }
            if (cnts.length >= 3) {
              var ways = 1;
              for (var ci = 0; ci < cnts.length; ci++) ways *= cnts[ci];
              amount += (mt[sym][cnts.length] || 0) * ways;
            }
          }
          var totalWin = Math.round(amount * bet / 10);
          var scCount = 0;
          for (c = 0; c < W; c++) for (r = 0; r < map[c].length; r++) if (map[c][r] === scatterSym) scCount++;
          var freeVal = 0;
          if (isFree) {
            if (L.freeLeft <= 0) L.inFree = false; else L.freeLeft--;
          } else if (scCount >= 3) {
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
            map: [map],
            score: [totalWin],
            free: freeVal,
            getfree: 0,
            user_gold: L.balance,
            all_score: totalWin,
            all_free: 0
          };
          setTimeout(function () {
            gEvent.emit(cfg.msg.start, { status: 1, data: localData });
          }, 250);
          return [2];
        }
        return [2, gNetWork.send($XBHJC_config.XBHJC_config.msg.start, c)];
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
        for (var r = 0; r < o.multiple.length; ++r) {
          for (var c = 0; c < o.baseMultiple.length; ++c) {
            var l = o.betMoney[n];
            var a = o.multiple[r];
            var s = o.baseMultiple[c];
            var d = Number((l * a * s).toFixed(2));
            i[d] || (i[d] = []);
            i[d].push({
              base: l,
              mul: a,
              baseMul: s
            });
          }
        }
      }
      t.allBetCount = i;
      var u = Object.keys(t.allBetCount);
      var h = [];
      for (n = 0; n < u.length; ++n) {
        h.push(Number(u[n]));
      }
      h.sort(function (e, t) {
        return e - t;
      });
      var p = Math.floor(h.length / 13);
      var g = [];
      for (n = 0; n < h.length; n += p) {
        g.push(h[n]);
      }
      var m = g[g.length - 1];
      var f = h[h.length - 1];
      m < f && g.push(f);
      t.betCount = g;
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
  _ctor.prototype.newWinCard = function () {
    return [[-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1]];
  };
  return _ctor;
}();
exports.XBHJC_TestServer = exp_XBHJC_TestServer;