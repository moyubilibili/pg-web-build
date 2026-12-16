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