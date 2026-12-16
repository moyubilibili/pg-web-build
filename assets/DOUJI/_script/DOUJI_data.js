var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DOUJI_data = undefined;
var $DOUJI_config = require("DOUJI_config");
var exp_DOUJI_data = function () {
  function _ctor() {
    this.fakeCt = 0;
    this.showOther = 1;
    this.myGold = 0;
    this.goldRate = 1;
    this.curBetStage = 0;
    this.panelInfo = null;
    this.curWin = [];
    this.betCount = [];
    this.allBetCount = {};
    this.curResult = null;
    this.roomInfo = null;
    this.first_map = [[5, 5, 5, 5, 5, 5], [7, 7, 7, 7, 7, 7], [9, 9, 9, 9, 9, 9], [8, 8, 8, 8, 8, 8], [6, 6, 6, 6, 6, 6], [4, 4, 4, 4, 4, 4]];
    this.fake_map = [[1, 1, 1, 12, 9, 6], [7, 2, 12, 12, 12, 9], [9, 3, 10, 8, 4, 7], [9, 3, 10, 8, 4, 7], [7, 2, 11, 11, 11, 9], [1, 1, 1, 11, 9, 6]];
    this.result_map = [];
    this.remove_map = [];
    this.newResultCB_ok = null;
    this.newResultCB_fail = null;
    this.goldRate = $DOUJI_config.DOUJI_config.goldRate;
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
    gEvent.on($DOUJI_config.DOUJI_config.msg.start, function (t) {
      (function (o) {
        o.freeNum = o.free;
        e.curResult = o;
        e.curWin = o.score;
        console.log("原始数据:", JSON.parse(JSON.stringify(o)));
        var i = [];
        for (var n = 0; n < $DOUJI_config.DOUJI_config.w; ++n) {
          var c = gHelper.random(1, $DOUJI_config.DOUJI_config.item_cnt - 2);
          i.unshift(c);
        }
        for (n = 0; n < o.map.length; ++n) {
          for (var a = 0; a < o.map[n].length; ++a) {
            0 != a && a != o.map[n].length - 1 || o.map[n][a].unshift(0);
            o.map[n][a].unshift(i[a]);
          }
        }
        e.result_map = o.map;
        for (n = 0; n < e.result_map.length; ++n) {
          for (a = 0; a < e.result_map[n].length; ++a) {
            var l = e.result_map[n][a];
            for (var s = 0; s < l.length; s++) {
              if (-1 == l[s]) {
                e.result_map[n][a][s] = $DOUJI_config.DOUJI_config.item_type.it_wild;
              } else if (-2 == l[s]) {
                e.result_map[n][a][s] = $DOUJI_config.DOUJI_config.item_type.it_wild2;
              } else if (-3 == l[s]) {
                e.result_map[n][a][s] = $DOUJI_config.DOUJI_config.item_type.it_wild3;
              } else if (-4 == l[s]) {
                e.result_map[n][a][s] = $DOUJI_config.DOUJI_config.item_type.it_wild4;
              } else {
                -5 == l[s] && (e.result_map[n][a][s] = $DOUJI_config.DOUJI_config.item_type.it_wild5);
              }
            }
          }
        }
        o.disappear.pop();
        for (n = 0; n < o.disappear.length; ++n) {
          var d = e.newWinCard();
          for (a = 0; a < o.disappear[n].length; ++a) {
            var u = Math.floor(o.disappear[n][a] / 10);
            var p = o.disappear[n][a] % 10;
            0 != u && u != $DOUJI_config.DOUJI_config.w - 1 || (p += 1);
            d[u][p + 1] = e.result_map[n][u][p + 1];
          }
          e.remove_map.push(d);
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
  _ctor.prototype.getTotalWin = function () {
    var e = 0;
    for (var t = 0; t < this.curWin.length; ++t) {
      e += this.curWin[t];
    }
    return e;
  };
  _ctor.prototype.initFirstMap = function (e) {
    var t = [];
    for (var o = 0; o < $DOUJI_config.DOUJI_config.w; ++o) {
      var i = gHelper.random(1, $DOUJI_config.DOUJI_config.item_cnt - 2);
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
          var cfg = $DOUJI_config.DOUJI_config;
          var bet = e;
          var it = cfg.item_type;
          var mt = cfg.item_mul;
          var W = cfg.w, H = cfg.h;
          var L = self._local;
          if (!L) L = self._local = { freeLeft: 0, inFree: false };
          var isFree = L.inFree;
          var scatterSym = it.it_scatter;
          var paySyms = [];
          for (var pk in mt) { paySyms.push(Number(pk)); }
          paySyms.sort(function (a, b) {
            var ma = 0, mb = 0;
            for (var k in mt[a]) ma = Math.max(ma, mt[a][k]);
            for (var k2 in mt[b]) mb = Math.max(mb, mt[b][k2]);
            return mb - ma;
          });
          var wts = [];
          for (var wi = 0; wi < paySyms.length; wi++) wts.push([paySyms[wi], Math.max(3, 10 - wi)]);
          wts.push([scatterSym, 6]);
          var wsum = 0;
          for (wi = 0; wi < wts.length; wi++) wsum += wts[wi][1];
          var rndSym = function () {
            var x = Math.random() * wsum;
            for (var i2 = 0; i2 < wts.length; i2++) { x -= wts[i2][1]; if (x < 0) return wts[i2][0]; }
            return paySyms[0];
          };
          var heights = [];
          for (var hh = 0; hh < W; hh++) heights.push(H - ((hh === 0 || hh === W - 1) ? 1 : 0));
          var makeGrid = function () {
            var g = [], c, rr;
            for (c = 0; c < W; c++) { var col = []; for (rr = 0; rr < heights[c]; rr++) col.push(rndSym()); g.push(col); }
            return g;
          };
          var evalWays = function (g) {
            var cells = [], amount = 0;
            for (var qi = 0; qi < paySyms.length; qi++) {
              var sym = paySyms[qi], cnts = [];
              for (var c = 0; c < W; c++) {
                var cnt = 0;
                for (var rr = 0; rr < g[c].length; rr++) { if (g[c][rr] === sym) cnt++; }
                if (cnt === 0) break;
                cnts.push(cnt);
              }
              if (cnts.length >= 3) {
                var ways = 1;
                for (var ci = 0; ci < cnts.length; ci++) ways *= cnts[ci];
                amount += (mt[sym][cnts.length] || 0) * ways;
                for (var c2 = 0; c2 < cnts.length; c2++) for (var r2 = 0; r2 < g[c2].length; r2++) {
                  if (g[c2][r2] === sym) cells.push([c2, r2]);
                }
              }
            }
            return { amount: amount, cells: cells };
          };
          var steps = [], scores = [], diss = [], totalWin = 0, guard = 0;
          var grid = makeGrid();
          var scCount = 0;
          for (var c3 = 0; c3 < W; c3++) for (var r3 = 0; r3 < grid[c3].length; r3++) if (grid[c3][r3] === scatterSym) scCount++;
          var triggerFree = !isFree && scCount >= 3;
          while (true) {
            var ev = evalWays(grid);
            steps.push(grid);
            if (ev.cells.length > 0 && guard < 6) {
              var w = Math.round(ev.amount * bet / 10);
              scores.push(w); totalWin += w;
              var pos = [];
              for (var pi = 0; pi < ev.cells.length; pi++) pos.push(ev.cells[pi][0] * 10 + ev.cells[pi][1]);
              diss.push(pos);
              guard++;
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
        return [2, gNetWork.send($DOUJI_config.DOUJI_config.msg.start, c)];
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
            var a = o.betMoney[n];
            var l = o.multiple[r];
            var s = o.baseMultiple[c];
            var d = Number((a * l * s).toFixed(2));
            i[d] || (i[d] = []);
            i[d].push({
              base: a,
              mul: l,
              baseMul: s
            });
          }
        }
      }
      t.allBetCount = i;
      console.log("所有投注组合:", t.allBetCount);
      var u = Object.keys(t.allBetCount);
      var p = [];
      for (n = 0; n < u.length; ++n) {
        p.push(Number(u[n]));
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
    return [[0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0]];
  };
  return _ctor;
}();
exports.DOUJI_data = exp_DOUJI_data;