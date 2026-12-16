var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.WLDD_TestServer = undefined;
var $WLDD_config = require("WLDD_config");
var exp_WLDD_TestServer = function () {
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
    this.curResult = null;
    this.roomInfo = null;
    this.first_map = [[5, 2, 1, 4, 3, 4], [7, 5, 9, 107, 8, 7], [5, 10, 1, 4, 10, 4], [7, 5, 6, 9, 8, 7], [5, 2, 1, 4, 3, 4]];
    this.result_map = [];
    this.remove_map = [];
    this.newResultCB_ok = null;
    this.newResultCB_fail = null;
    this.goldRate = $WLDD_config.WLDD_config.goldRate;
  }
  _ctor.prototype.initEvent = function () {
    var e = this;
    gEvent.on($WLDD_config.WLDD_config.msg.start, function (t) {
      (function (o) {
        o.freeNum = o.free;
        e.curResult = o;
        e.curWin = o.score;
        console.log("原始数据:", JSON.parse(JSON.stringify(o)));
        var i = [];
        for (var n = 0; n < $WLDD_config.WLDD_config.w; ++n) {
          var l = gHelper.random(1, $WLDD_config.WLDD_config.item_cnt - 1);
          i.unshift(l);
        }
        for (n = 0; n < o.map.length; ++n) {
          for (var c = 0; c < o.map[n].length; ++c) {
            o.map[n][c].unshift(i[c]);
          }
        }
        e.result_map = o.map;
        o.disappear.pop();
        for (n = 0; n < o.disappear.length; ++n) {
          var a = e.newWinCard();
          for (c = 0; c < o.disappear[n].length; ++c) {
            var s = Math.floor(o.disappear[n][c] / 10);
            var u = o.disappear[n][c] % 10;
            a[s][u + 1] = e.result_map[n][s][u + 1];
          }
          e.remove_map.push(a);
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
  };
  _ctor.prototype.getTotalWin = function (e) {
    var t = 0;
    for (var o = e; o >= 0; --o) {
      this.curWin[o] && (t += this.curWin[o]);
    }
    return t;
  };
  _ctor.prototype.initFirstMap = function (e) {
    var t = [];
    for (var o = 0; o < $WLDD_config.WLDD_config.w; ++o) {
      var i = gHelper.random(1, $WLDD_config.WLDD_config.item_cnt - 1);
      t.push(i);
    }
    for (o = 0; o < e.length; ++o) {
      e[o].unshift(t[o]);
    }
    this.first_map = e;
  };
  _ctor.prototype.newResult = function (e, t, o) {
    return cc__awaiter(this, undefined, undefined, function () {
      var i;
      var l;
      return cc__generator(this, function () {
        this.newResultCB_ok = t;
        this.newResultCB_fail = o;
        i = this.allBetCount[e][0];
        l = {
          score: i.base,
          double: i.mul
        };
        if (typeof gConfig !== "undefined" && gConfig.unlimitedGold) {
          var self = this;
          var cfg = $WLDD_config.WLDD_config;
          var bet = e;
          var it = cfg.item_type;
          var mulTbl = cfg.item_mul;
          var wildSym = it.baida;
          var freeSym = it.free;
          var W = cfg.w, H = cfg.h;
          var L = self._local;
          if (!L) L = self._local = { freeLeft: 0, inFree: false };
          var isFree = L.inFree;
          var mulArr = isFree ? self.freeMul : self.normalMul;
          var paySyms = Object.keys(mulTbl).map(Number);
          var wts = [];
          paySyms.sort(function (a, b) {
            var ma = 0, mb = 0;
            for (var k in mulTbl[a]) ma = Math.max(ma, mulTbl[a][k]);
            for (var k2 in mulTbl[b]) mb = Math.max(mb, mulTbl[b][k2]);
            return mb - ma;
          });
          for (var wi = 0; wi < paySyms.length; wi++) wts.push([paySyms[wi], Math.max(3, 10 - wi)]);
          wts.push([wildSym, 3]);
          wts.push([freeSym, 8]);
          var wsum = 0;
          for (wi = 0; wi < wts.length; wi++) wsum += wts[wi][1];
          var rndSym = function () {
            var x = Math.random() * wsum;
            for (var i2 = 0; i2 < wts.length; i2++) { x -= wts[i2][1]; if (x < 0) return wts[i2][0]; }
            return paySyms[0];
          };
          var makeGrid = function () {
            var g = [], c, kk;
            for (c = 0; c < W; c++) { var col = []; for (kk = 0; kk < H + 1; kk++) col.push(rndSym()); g.push(col); }
            return g;
          };
          var evalWays = function (g) {
            var cells = [], amount = 0;
            for (var qi = 0; qi < paySyms.length; qi++) {
              var sym = paySyms[qi];
              var cnts = [];
              for (var c = 0; c < W; c++) {
                var cnt = 0;
                for (var rr = 0; rr < H; rr++) { var v = g[c][rr]; if (v === sym || v === wildSym) cnt++; }
                if (cnt === 0) break;
                cnts.push(cnt);
              }
              if (cnts.length >= 3) {
                var ways = 1;
                for (var ci = 0; ci < cnts.length; ci++) ways *= cnts[ci];
                amount += (mulTbl[sym][cnts.length] || 0) * ways;
                for (var c2 = 0; c2 < cnts.length; c2++) for (var r2 = 0; r2 < H; r2++) {
                  var v2 = g[c2][r2];
                  if (v2 === sym || v2 === wildSym) cells.push([c2, r2]);
                }
              }
            }
            var seen = {}, uniq = [];
            for (var q = 0; q < cells.length; q++) { var key = cells[q][0] + "_" + cells[q][1]; if (!seen[key]) { seen[key] = 1; uniq.push(cells[q]); } }
            return { amount: amount, cells: uniq };
          };
          var steps = [], scores = [], diss = [], totalWin = 0, mulIdx = 0, guard = 0;
          var grid = makeGrid();
          var scCount = 0;
          for (var cc2 = 0; cc2 < W; cc2++) for (var rr2 = 0; rr2 < H; rr2++) if (grid[cc2][rr2] === freeSym) scCount++;
          var triggerFree = !isFree && scCount >= 3;
          while (true) {
            var ev = evalWays(grid);
            steps.push(grid);
            if (ev.cells.length > 0 && guard < 6) {
              var m = mulArr[Math.min(mulIdx, mulArr.length - 1)];
              var w = Math.round(ev.amount * bet / 10 * m);
              scores.push(w); totalWin += w;
              var pos = [];
              for (var pi = 0; pi < ev.cells.length; pi++) pos.push(ev.cells[pi][0] * 10 + ev.cells[pi][1]);
              diss.push(pos);
              mulIdx++; guard++;
              grid = makeGrid();
            } else {
              scores.push(0);
              break;
            }
          }
          var freeVal = 0, getfreeVal = 0;
          if (isFree) {
            freeVal = L.freeLeft;
            if (L.freeLeft <= 0) L.inFree = false; else L.freeLeft--;
          } else if (triggerFree) {
            freeVal = 10;
            L.inFree = true;
            L.freeLeft = 9;
          }
          if (isFree) { freeVal = 0; getfreeVal = 0; }
          if (L.balance == null) {
            L.balance = 200;
            try { if (typeof gPlayer != "undefined" && gPlayer.getInfo) { var gg = Number(gPlayer.getInfo("gold")); if (gg > 0) L.balance = gg; } } catch (e9) {}
          }
          if (!isFree) {
            if (L.balance < bet) L.balance = 200;
            L.balance -= bet;
          }
          L.balance += totalWin;
          var disArr = diss.slice();
          disArr.push([]);
          var localData = {
            map: steps,
            disappear: disArr,
            score: scores,
            free: freeVal,
            getfree: getfreeVal,
            user_gold: L.balance,
            all_score: totalWin,
            all_free: 0
          };
          setTimeout(function () {
            gEvent.emit(cfg.msg.start, { status: 1, data: localData });
          }, 250);
          return [2];
        }
        return [2, gNetWork.send($WLDD_config.WLDD_config.msg.start, l)];
      });
    });
  };
  _ctor.prototype.newResultFake = function (e, t, o) {
    var i = this;
    this.allBetCount[e][0];
    (function () {
      i.curResult = t;
      i.curWin.push(t.win);
      console.log("原始数据:", JSON.parse(JSON.stringify(t)));
      var e = [];
      for (var n = 0; n < t.cards.length; ++n) {
        var l = t.cards[n];
        for (var c = 0; c < l.length; ++c) {
          var a = l[c];
          if (e[c]) {
            e[c].push(a);
          } else {
            e.push([a]);
          }
        }
      }
      for (var s = 0; s < e.length; ++s) {
        if (i.result_map[0]) {
          e[s].unshift(i.result_map[0][s][0]);
        } else {
          var u = gHelper.random(1, $WLDD_config.WLDD_config.item_cnt - 2);
          s > 0 && s < e.length - 1 && gHelper.random(0, 9) < 2 && (u = gHelper.random(11, 18));
          e[s].unshift(u);
        }
      }
      i.result_map.push(e);
      var d = [];
      for (n = 0; n < t.wincards.length; ++n) {
        l = t.wincards[n];
        for (c = 0; c < l.length; ++c) {
          a = l[c];
          if (d[c]) {
            d[c].push(a);
          } else {
            d.push([a]);
          }
        }
      }
      var h = false;
      for (s = 0; s < d.length; ++s) {
        for (var p = 0; p < d[s].length; ++p) {
          d[s][p] && (h = true);
        }
        d[s].push(0);
        d[s].unshift(0);
      }
      h && i.remove_map.push(d);
      console.log("------------------转换后的结果");
      console.log(i.resultMap);
      console.log("------------------转换后的消除");
      console.log(i.removeMap);
      o();
    })();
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
          for (var l = 0; l < o.baseMultiple.length; ++l) {
            var c = o.betMoney[n];
            var a = o.multiple[r];
            var s = o.baseMultiple[l];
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
      var g = [];
      for (n = 0; n < h.length; n += p) {
        g.push(h[n]);
      }
      var m = g[g.length - 1];
      var f = h[h.length - 1];
      m < f && g.push(f);
      t.betCount = g;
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
    return [[-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1]];
  };
  return _ctor;
}();
exports.WLDD_TestServer = exp_WLDD_TestServer;