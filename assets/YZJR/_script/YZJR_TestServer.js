var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.YZJR_TestServer = undefined;
var $YZJR_config = require("YZJR_config");
var exp_YZJR_TestServer = function () {
  function _ctor() {
    this.showOther = 1;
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
    this.roomInfo = null;
    this.curResult = null;
    this.temp_map = [];
    this.first_map = [[5, 2, 1, 4, 3], [7, 5, 9, 8, 7], [5, 10, 1, 4, 4], [7, 5, 9, 8, 7], [5, 2, 1, 4, 4]];
    this.no_map = [[3, 7, 1, 3, 4, 2], [2003, 3009, 2], [2, 4006, 2], [3010, 3, 3, 2], [4, 2009, 2008, 2], [3, 3, 1, 7, 7, 2]];
    this.newResultCB_ok = null;
    this.newResultCB_fail = null;
    this.result_map = [];
    this.remove_map = [];
    this.goldRate = $YZJR_config.YZJR_config.goldRate;
  }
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
  _ctor.prototype.initEvent = function () {
    var e = this;
    gEvent.on($YZJR_config.YZJR_config.msg.start, function (t) {
      (function (i) {
        i.freeNum = i.free;
        e.curResult = i;
        e.curWin = i.score;
        console.log("原始数据:", JSON.parse(JSON.stringify(i)));
        for (var o = 0; o < i.map.length; ++o) {
          var n = i.map[o];
          var r = [];
          var c = 1;
          for (var s = 0; s < n.length; ++s) {
            var l = n[s];
            r[s] = [];
            var u = 0;
            c *= l.length;
            for (var d = 0; d < l.length; ++d) {
              if ((b = l[d]) > 1e3) {
                r[s][d + u] = b;
                var h = Math.floor(b / 1e3);
                var p = b % 1e3;
                p %= 100;
                for (var m = 1; m < h; m++) {
                  r[s][d + u + m] = p;
                }
                u = u + h - 1;
              } else {
                r[s][d + u] = b;
              }
            }
          }
          for (s = 0; s < r.length; s++) {
            var g = gHelper.random(1, $YZJR_config.YZJR_config.item_cnt - 2);
            r[s].unshift(g);
          }
          e.result_map.push(r);
          e.totalLu.push(c);
        }
        i.disappear.pop();
        var f = [];
        for (s = 0; s < i.disappear.length; ++s) {
          var v = [];
          n = i.map[s];
          u = 0;
          for (d = 0; d < i.disappear[s].length; ++d) {
            var y = Math.floor(i.disappear[s][d] / 10);
            var C = i.disappear[s][d] % 10;
            if (y >= 1 && y <= 5) {
              l = n[y];
              var _ = 0;
              for (m = 0; m < l.length; m++) {
                var b = l[m];
                var S = 0 == Math.floor(b / 1e3) ? 1 : Math.floor(b / 1e3);
                if (C == m) {
                  for (var B = 0; B < S; B++) {
                    v[u] = 10 * y + _ + B;
                    u++;
                  }
                }
                _ += S;
              }
            } else {
              v[u] = i.disappear[s][d];
              u++;
            }
          }
          f.push(v);
        }
        for (s = 0; s < f.length; ++s) {
          B = e.newWinCard();
          for (d = 0; d < f[s].length; ++d) {
            y = Math.floor(f[s][d] / 10);
            if (5 == (C = f[s][d] % 10)) {
              B[C + 1][y] = e.result_map[s][y][C + 1];
            } else {
              B[y][C + 1] = e.result_map[s][y][C + 1];
            }
          }
          e.remove_map.push(B);
        }
        console.log("------------------转换后的结果");
        console.log(e.resultMap);
        console.log("------------------转换后的消除");
        console.log(e.removeMap);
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
    this.remove_map = [];
    this.curWin = [];
  };
  _ctor.prototype.getTotalWin = function (e) {
    var t = 0;
    for (var i = e; i >= 0; --i) {
      this.curWin[i] && (t += this.curWin[i]);
    }
    return t;
  };
  _ctor.prototype.initFirstMap = function (e) {
    var t = 1;
    var i = [];
    e.length <= 0 && (e = this.no_map);
    for (var o = 0; o < e.length; ++o) {
      var n = e[o];
      i[o] = [];
      var r = 0;
      t *= n.length;
      for (var c = 0; c < n.length; ++c) {
        var s = n[c];
        if (s > 1e3) {
          i[o][c + r] = s;
          var l = Math.floor(s / 1e3);
          var u = s % 1e3;
          u %= 100;
          for (var d = 1; d < l; d++) {
            i[o][c + r + d] = u;
          }
          r = r + l - 1;
        } else {
          i[o][c + r] = s;
        }
      }
    }
    for (o = 0; o < i.length; ++o) {
      if (this.result_map[0]) {
        i[o].unshift(this.result_map[0][o][0]);
      } else {
        var h = gHelper.random(1, $YZJR_config.YZJR_config.item_cnt - 2);
        i[o].unshift(h);
      }
    }
    this.first_map = i;
    this.totalLu.push(t);
  };
  _ctor.prototype.newResult = function (e, t, i) {
    return cc__awaiter(this, undefined, undefined, function () {
      var o;
      var r;
      return cc__generator(this, function () {
        this.newResultCB_ok = t;
        this.newResultCB_fail = i;
        o = this.allBetCount[e][0];
        r = {
          score: o.base,
          double: o.mul
        };
        if (typeof gConfig !== "undefined" && gConfig.unlimitedGold) {
          var self = this;
          var cfg = $YZJR_config.YZJR_config;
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
        return [2, gNetWork.send($YZJR_config.YZJR_config.msg.start, r)];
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
        for (var a = 0; a < i.multiple.length; ++a) {
          for (var r = 0; r < i.baseMultiple.length; ++r) {
            var c = i.betMoney[n];
            var s = i.multiple[a];
            var l = i.baseMultiple[r];
            var u = Number((c * s * l).toFixed(2));
            o[u] || (o[u] = []);
            o[u].push({
              base: c,
              mul: s,
              baseMul: l
            });
          }
        }
      }
      t.allBetCount = o;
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
      var v = 6 / d.length;
      var y = {};
      for (n = 0; n < d.length; n++) {
        var C = Math.ceil((n + 1) * v);
        y[C] || (y[C] = []);
        y[C].push(d[n]);
      }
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
  _ctor.prototype.newWinCard = function () {
    return [[-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1]];
  };
  return _ctor;
}();
exports.YZJR_TestServer = exp_YZJR_TestServer;