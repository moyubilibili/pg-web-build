var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJNW_data = undefined;
var $SJNW_config = require("SJNW_config");
var exp_SJNW_data = function () {
  function _ctor() {
    var e;
    var t;
    this.showOther = 2;
    this.myGold = 0;
    this.goldRate = 1;
    this.curBetStage = 0;
    this.normalMul = [1, 2, 3, 5];
    this.panelInfo = null;
    this.curWin = [];
    this.stageCount = ((e = {})[1] = 20, e[2] = 10, e[3] = 5, e);
    this.satgeSel = 0;
    this.stageConfig = ((t = {})[1] = [1, 2, 3, 5], t[2] = [3, 6, 9, 20], t[3] = [6, 12, 18, 40], t);
    this.betCount = [];
    this.allBetCount = {};
    this.roomInfo = null;
    this.curResult = null;
    this.first_map = [[1, 6, 1, 4, 6, 1], [1, 2, 8, 7, 9, 1], [1, 5, 9, 3, 8, 1], [1, 2, 8, 7, 9, 1], [1, 6, 1, 4, 6, 1]];
    this.newResultCB_ok = null;
    this.newResultCB_fail = null;
    this.freeSelectCB_ok = null;
    this.freeSelectCB_fail = null;
    this.result_map = [];
    this.remove_map = [];
    this.goldRate = $SJNW_config.SJNW_config.goldRate;
  }
  _ctor.prototype.initEvent = function () {
    var e = this;
    gEvent.on($SJNW_config.SJNW_config.msg.start, function (t) {
      (function (o) {
        o.freeNum = o.free;
        e.curResult = o;
        e.curWin = o.score;
        console.log("原始数据:", JSON.parse(JSON.stringify(o)));
        var i = [];
        for (var n = 0; n < $SJNW_config.SJNW_config.w; ++n) {
          var l = gHelper.random(2, $SJNW_config.SJNW_config.item_cnt - 1);
          i.unshift(l);
        }
        for (n = 0; n < o.map.length; ++n) {
          for (var a = 0; a < o.map[n].length; ++a) {
            o.map[n][a].unshift(i[a]);
          }
        }
        e.result_map = o.map;
        o.disappear.pop();
        for (n = 0; n < o.disappear.length; ++n) {
          var c = e.newWinCard();
          for (a = 0; a < o.disappear[n].length; ++a) {
            var s = Math.floor(o.disappear[n][a] / 10);
            var d = o.disappear[n][a] % 10;
            c[s][d + 1] = e.result_map[n][s][d + 1];
          }
          e.remove_map.push(c);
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
    gEvent.on($SJNW_config.SJNW_config.msg.select, function (t) {
      var o;
      o = t.data;
      if (1 != t.status) {
        e.freeSelectCB_fail && e.freeSelectCB_fail();
      } else {
        e.freeSelectCB_ok && e.freeSelectCB_ok(o.circle);
      }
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
    for (var o = 0; o < $SJNW_config.SJNW_config.w; ++o) {
      var i = gHelper.random(2, $SJNW_config.SJNW_config.item_cnt - 1);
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
          var bet = e;
          var mulTbl = $SJNW_config.SJNW_config.item_mul;
          var wts = [[8, 14], [7, 13], [6, 12], [5, 9], [4, 7], [3, 5], [2, 4], [0, 3], [1, 8]];
          var wsum = 0, wi;
          for (wi = 0; wi < wts.length; wi++) wsum += wts[wi][1];
          var rndSym = function () {
            var x = Math.random() * wsum;
            for (var i2 = 0; i2 < wts.length; i2++) { x -= wts[i2][1]; if (x < 0) return wts[i2][0]; }
            return 8;
          };
          var makeGrid = function () {
            var g = [], c, kk;
            for (c = 0; c < 5; c++) { var col = []; for (kk = 0; kk < 4; kk++) col.push(rndSym()); g.push(col); }
            return g;
          };
          var evalWays = function (g) {
            var cells = [], amount = 0;
            for (var sym = 2; sym <= 8; sym++) {
              var cnts = [];
              for (var c = 0; c < 5; c++) {
                var cnt = 0;
                for (var rr = 0; rr < 3; rr++) { var v = g[c][rr]; if (v === sym || v === 0) cnt++; }
                if (cnt === 0) break;
                cnts.push(cnt);
              }
              if (cnts.length >= 3) {
                var ways = 1;
                for (var ci = 0; ci < cnts.length; ci++) ways *= cnts[ci];
                amount += (mulTbl[sym][cnts.length] || 0) * ways;
                for (var c2 = 0; c2 < cnts.length; c2++)
                  for (var r2 = 0; r2 < 3; r2++) {
                    var v2 = g[c2][r2];
                    if (v2 === sym || v2 === 0) cells.push([c2, r2]);
                  }
              }
            }
            var seen = {}, uniq = [];
            for (var q = 0; q < cells.length; q++) { var key = cells[q][0] + "_" + cells[q][1]; if (!seen[key]) { seen[key] = 1; uniq.push(cells[q]); } }
            return { amount: amount, cells: uniq };
          };
          var L = self._local;
          if (!L) L = self._local = { freeLeft: 0, inFree: false };
          var isFreeSpin = L.inFree;
          var mulArr = isFreeSpin ? (self.stageConfig[self.satgeSel] || [1, 2, 3, 5]) : [1, 2, 3, 5];
          var mulIdx = 0;
          var steps = [], scores = [], diss = [], totalWin = 0, guard = 0;
          var grid = makeGrid();
          var scCount = 0;
          for (var cc = 0; cc < 5; cc++) for (var rr2 = 0; rr2 < 3; rr2++) if (grid[cc][rr2] === 1) scCount++;
          var triggerFree = !isFreeSpin && scCount >= 3;
          while (true) {
            var ev = evalWays(grid);
            steps.push(grid);
            if (ev.cells.length > 0 && guard < 6) {
              var m = mulArr[Math.min(mulIdx, mulArr.length - 1)];
              var w = Math.round(ev.amount * bet / 30 * m);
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
          if (isFreeSpin) {
            freeVal = L.freeLeft;
            if (L.freeLeft <= 0) L.inFree = false; else L.freeLeft--;
          } else if (triggerFree) {
            getfreeVal = 1;
          }
          if (L.balance == null) {
            L.balance = 200;
            try { if (typeof gPlayer != "undefined" && gPlayer.getInfo) { var gg = Number(gPlayer.getInfo("gold")); if (gg > 0) L.balance = gg; } } catch (e9) {}
          }
          if (!isFreeSpin) {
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
            gEvent.emit($SJNW_config.SJNW_config.msg.start, { status: 1, data: localData });
          }, 250);
          return [2];
        }

        return [2, gNetWork.send($SJNW_config.SJNW_config.msg.start, l)];
      });
    });
  };
  _ctor.prototype.freeSelectReq = function (e, t, o) {
    this.freeSelectCB_ok = t;
    this.freeSelectCB_fail = o;
    this.satgeSel = e;
    var i = 0;
    switch (e) {
      case 1:
        i = 20;
        break;
      case 2:
        i = 10;
        break;
      case 3:
        i = 5;
    }
    if (typeof gConfig !== "undefined" && gConfig.unlimitedGold) {
      var fsSelf = this;
      if (!this._local) this._local = { freeLeft: 0, inFree: false };
      this._local.inFree = true;
      this._local.freeLeft = i - 1;
      setTimeout(function () {
        fsSelf.freeSelectCB_ok && fsSelf.freeSelectCB_ok(i);
      }, 300);
      return;
    }
    gNetWork.send($SJNW_config.SJNW_config.msg.select, {
      circle: i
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
          for (var l = 0; l < o.baseMultiple.length; ++l) {
            var a = o.betMoney[n];
            var c = o.multiple[r];
            var s = o.baseMultiple[l];
            var d = Number((a * c * s).toFixed(2));
            i[d] || (i[d] = []);
            i[d].push({
              base: a,
              mul: c,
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
      var v = 6 / u.length;
      var y = {};
      for (n = 0; n < u.length; n++) {
        var S = Math.ceil((n + 1) * v);
        y[S] || (y[S] = []);
        y[S].push(u[n]);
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
exports.SJNW_data = exp_SJNW_data;