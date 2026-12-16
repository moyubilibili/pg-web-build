var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJDDJ_data = undefined;
var $SJDDJ_config = require("SJDDJ_config");
var exp_SJDDJ_data = function () {
  function _ctor() {
    this.showOther = 2;
    this.myGold = 0;
    this.goldRate = 1;
    this.curBetStage = 0;
    this.panelInfo = null;
    this.curWin = [];
    this.betCount = [];
    this.allBetCount = {};
    this.roomInfo = null;
    this.curResult = null;
    this.normalMuls = [[8, 9, 10, 0, 1, 2, 3], [9, 10, 0, 1, 2, 3, 4], [10, 0, 1, 2, 3, 4, 5], [0, 1, 2, 3, 4, 5, 6], [1, 2, 3, 4, 5, 6, 7], [2, 3, 4, 5, 6, 7, 8], [3, 4, 5, 6, 7, 8, 9], [4, 5, 6, 7, 8, 9, 10], [5, 6, 7, 8, 9, 10, 0], [6, 7, 8, 9, 10, 0, 1], [7, 8, 9, 10, 0, 1, 2]];
    this.freeMuls = [[8, 9, 10, 3, 4, 5, 6], [9, 10, 3, 4, 5, 6, 7], [10, 3, 4, 5, 6, 7, 8], [3, 4, 5, 6, 7, 8, 9], [4, 5, 6, 7, 8, 9, 10], [5, 6, 7, 8, 9, 10, 3], [6, 7, 8, 9, 10, 3, 4], [7, 8, 9, 10, 3, 4, 5]];
    this.first_map = [[5, 2, 1, 4, 3, 4, 5], [7, 5, 9, 17, 8, 7, 2], [5, 10, 1, 4, 10, 4, 4], [7, 5, 16, 9, 8, 7, 3], [5, 2, 1, 4, 3, 4, 5], [5, 2, 1, 4, 3, 4, 5]];
    this.newResultCB_ok = null;
    this.newResultCB_fail = null;
    this.result_map = [];
    this.remove_map = [];
    this.goldRate = $SJDDJ_config.SJDDJ_config.goldRate;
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
    gEvent.on($SJDDJ_config.SJDDJ_config.msg.start, function (t) {
      (function (o) {
        o.freeNum = o.free;
        e.curResult = o;
        e.curWin = o.score;
        console.log("原始数据:", JSON.parse(JSON.stringify(o)));
        var n = [];
        var i = [];
        for (var c = 0; c < $SJDDJ_config.SJDDJ_config.w; ++c) {
          var a = gHelper.random(2, $SJDDJ_config.SJDDJ_config.item_cnt - 1);
          n.unshift(a);
          a = gHelper.random(2, $SJDDJ_config.SJDDJ_config.item_cnt - 1);
          i.unshift(a);
        }
        for (c = 0; c < o.map.length; ++c) {
          for (var l = 0; l < o.map[c].length; ++l) {
            o.map[c][l].unshift(n[l]);
            o.map[c][l].push(i[l]);
            if (0 == l || 5 == l) {
              a = gHelper.random(2, $SJDDJ_config.SJDDJ_config.item_cnt - 1);
              o.map[c][l].unshift(a);
              a = gHelper.random(2, $SJDDJ_config.SJDDJ_config.item_cnt - 1);
              o.map[c][l].unshift(a);
            } else if (!(1 != l && 4 != l)) {
              a = gHelper.random(2, $SJDDJ_config.SJDDJ_config.item_cnt - 1);
              o.map[c][l].unshift(a);
            }
          }
        }
        e.result_map = o.map;
        o.disappear.pop();
        for (c = 0; c < o.disappear.length; ++c) {
          var s = e.newWinCard();
          for (l = 0; l < o.disappear[c].length; ++l) {
            var u = Math.floor(o.disappear[c][l] / 10);
            var d = o.disappear[c][l] % 10;
            var p = 0;
            if (0 == u || 5 == u) {
              p = 2;
            } else {
              1 != u && 4 != u || (p = 1);
            }
            s[u][d + p + 1] = e.result_map[c][u][d + p + 1];
          }
          e.remove_map.push(s);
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
    for (var o = e; o >= 0; --o) {
      this.curWin[o] && (t += this.curWin[o]);
    }
    return t;
  };
  _ctor.prototype.initFirstMap = function (e) {
    var t = [];
    var o = [];
    for (var n = 0; n < $SJDDJ_config.SJDDJ_config.w; ++n) {
      var i = gHelper.random(2, $SJDDJ_config.SJDDJ_config.item_cnt - 1);
      t.push(i);
      i = gHelper.random(2, $SJDDJ_config.SJDDJ_config.item_cnt - 1);
      o.unshift(i);
    }
    for (n = 0; n < e.length; ++n) {
      e[n].unshift(t[n]);
      e[n].push(o[n]);
      if (0 == n || 5 == n) {
        i = gHelper.random(2, $SJDDJ_config.SJDDJ_config.item_cnt - 1);
        e[n].unshift(i);
        i = gHelper.random(2, $SJDDJ_config.SJDDJ_config.item_cnt - 1);
        e[n].unshift(i);
      } else if (!(1 != n && 4 != n)) {
        i = gHelper.random(2, $SJDDJ_config.SJDDJ_config.item_cnt - 1);
        e[n].unshift(i);
      }
    }
    this.first_map = e;
  };
  _ctor.prototype.newResult = function (e, t, o) {
    return cc__awaiter(this, undefined, undefined, function () {
      var n;
      var c;
      return cc__generator(this, function () {
        this.newResultCB_ok = t;
        this.newResultCB_fail = o;
        n = this.allBetCount[e][0];
        c = {
          score: n.base,
          double: n.mul
        };
        if (typeof gConfig !== "undefined" && gConfig.unlimitedGold) {
          var self = this;
          var cfg = $SJDDJ_config.SJDDJ_config;
          var bet = e;
          var it = cfg.item_type;
          var mt = cfg.item_mul;
          var W = cfg.w, H = cfg.h;
          var L = self._local;
          if (!L) L = self._local = { freeLeft: 0, inFree: false };
          var isFree = L.inFree;
          var wildSym = it.baida, scatterSym = it.free;
          var paySyms = [];
          for (var pk in mt) { if (Number(pk) !== wildSym && Number(pk) !== scatterSym) paySyms.push(Number(pk)); }
          paySyms.sort(function (a, b) {
            var ma = 0, mb = 0;
            for (var k in mt[a]) ma = Math.max(ma, mt[a][k]);
            for (var k2 in mt[b]) mb = Math.max(mb, mt[b][k2]);
            return mb - ma;
          });
          var wts = [];
          for (var wi = 0; wi < paySyms.length; wi++) wts.push([paySyms[wi], Math.max(3, 10 - wi)]);
          wts.push([wildSym, 3]);
          wts.push([scatterSym, 6]);
          var wsum = 0;
          for (wi = 0; wi < wts.length; wi++) wsum += wts[wi][1];
          var rndSym = function () {
            var x = Math.random() * wsum;
            for (var i2 = 0; i2 < wts.length; i2++) { x -= wts[i2][1]; if (x < 0) return wts[i2][0]; }
            return paySyms[0];
          };
          var heights = [];
          for (var hh = 0; hh < W; hh++) heights.push(H - Math.floor(Math.abs(hh - (W - 1) / 2)));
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
                for (var rr = 0; rr < g[c].length; rr++) { var v = g[c][rr]; if (v === sym || v === wildSym) cnt++; }
                if (cnt === 0) break;
                cnts.push(cnt);
              }
              if (cnts.length >= 3) {
                var ways = 1;
                for (var ci = 0; ci < cnts.length; ci++) ways *= cnts[ci];
                amount += (mt[sym][cnts.length] || 0) * ways;
                for (var c2 = 0; c2 < cnts.length; c2++) for (var r2 = 0; r2 < g[c2].length; r2++) {
                  var v2 = g[c2][r2];
                  if (v2 === sym || v2 === wildSym) cells.push([c2, r2]);
                }
              }
            }
            var seen = {}, uniq = [];
            for (var q = 0; q < cells.length; q++) { var key = cells[q][0] + "_" + cells[q][1]; if (!seen[key]) { seen[key] = 1; uniq.push(cells[q]); } }
            return { amount: amount, cells: uniq };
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
        return [2, gNetWork.send($SJDDJ_config.SJDDJ_config.msg.start, c)];
      });
    });
  };
  _ctor.prototype.betPanel = function (e) {
    var t = this;
    this.roomInfo = gPlayer.getInfo("roomInfo");
    (function (o) {
      t.myGold = o.balance;
      t.panelInfo = o;
      var n = {};
      for (var i = 0; i < o.betMoney.length; ++i) {
        for (var r = 0; r < o.multiple.length; ++r) {
          for (var c = 0; c < o.baseMultiple.length; ++c) {
            var a = o.betMoney[i];
            var l = o.multiple[r];
            var s = o.baseMultiple[c];
            var u = Number((a * l * s).toFixed(2));
            n[u] || (n[u] = []);
            n[u].push({
              base: a,
              mul: l,
              baseMul: s
            });
          }
        }
      }
      t.allBetCount = n;
      var d = Object.keys(t.allBetCount);
      var p = [];
      for (i = 0; i < d.length; ++i) {
        p.push(Number(d[i]));
      }
      p.sort(function (e, t) {
        return e - t;
      });
      var h = Math.floor(p.length / 13);
      var m = [];
      for (i = 0; i < p.length; i += h) {
        m.push(p[i]);
      }
      var g = m[m.length - 1];
      var f = p[p.length - 1];
      g < f && m.push(f);
      t.betCount = m;
      var y = 6 / d.length;
      var v = {};
      for (i = 0; i < d.length; i++) {
        var S = Math.ceil((i + 1) * y);
        v[S] || (v[S] = []);
        v[S].push(d[i]);
      }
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
        if (e < (n = this.betCount[o])) {
          this.curBetStage = o;
          return n;
        }
      }
      this.curBetStage = this.betCount.length - 1;
      return this.betCount[this.curBetStage];
    }
    for (o = this.betCount.length - 1; o >= 0; --o) {
      var n;
      if (e > (n = this.betCount[o])) {
        this.curBetStage = o;
        return n;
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
exports.SJDDJ_data = exp_SJDDJ_data;