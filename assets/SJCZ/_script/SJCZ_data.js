var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJCZ_data = undefined;
var $SJCZ_config = require("SJCZ_config");
var exp_SJCZ_data = function () {
  function _ctor() {
    this.showOther = 1;
    this.myGold = 0;
    this.goldRate = 1;
    this.curBetStage = 0;
    this.normalMul = [1, 2, 3, 5];
    this.freeMul = [3, 6, 9, 15];
    this.panelInfo = null;
    this.curWin = [];
    this.betCount = [];
    this.allBetCount = {};
    this.roomInfo = null;
    this.curResult = null;
    this.first_map = [[8, 6, 1, 4, 6, 8], [8, 2, 8, 7, 9, 8], [8, 5, 9, 3, 8, 8], [8, 2, 8, 7, 9, 8], [8, 6, 1, 4, 6, 8]];
    this.req_map = [[6, 2, 7, 2, 6], [1, 5, 2, 5, 1], [4, 7, 3, 7, 4]];
    this.newResultCB_ok = null;
    this.newResultCB_fail = null;
    this.result_map = [];
    this.remove_map = [];
    this.goldRate = $SJCZ_config.SJCZ_config.goldRate;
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
    gEvent.on($SJCZ_config.SJCZ_config.msg.start, function (t) {
      (function (o) {
        o.freeNum = o.free;
        e.curResult = o;
        e.curWin = o.score;
        console.log("原始数据:", JSON.parse(JSON.stringify(o)));
        var i = [];
        for (var n = 0; n < $SJCZ_config.SJCZ_config.w; ++n) {
          var a = gHelper.random(2, $SJCZ_config.SJCZ_config.item_cnt - 1);
          i.unshift(a);
        }
        for (n = 0; n < o.map.length; ++n) {
          for (var c = 0; c < o.map[n].length; ++c) {
            o.map[n][c].unshift(i[c]);
          }
        }
        e.result_map = o.map;
        o.disappear.pop();
        for (n = 0; n < o.disappear.length; ++n) {
          var l = e.newWinCard();
          for (c = 0; c < o.disappear[n].length; ++c) {
            var s = Math.floor(o.disappear[n][c] / 10);
            var u = o.disappear[n][c] % 10;
            l[s][u + 1] = e.result_map[n][s][u + 1];
          }
          e.remove_map.push(l);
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
    for (var o = 0; o < $SJCZ_config.SJCZ_config.w; ++o) {
      var i = gHelper.random(2, $SJCZ_config.SJCZ_config.item_cnt - 1);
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
      var a;
      return cc__generator(this, function () {
        this.newResultCB_ok = t;
        this.newResultCB_fail = o;
        i = this.allBetCount[e][0];
        a = {
          score: i.base,
          double: i.mul
        };
        return [2, gNetWork.send($SJCZ_config.SJCZ_config.msg.start, a)];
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
          for (var a = 0; a < o.baseMultiple.length; ++a) {
            var c = o.betMoney[n];
            var l = o.multiple[r];
            var s = o.baseMultiple[a];
            var u = Number((c * l * s).toFixed(2));
            i[u] || (i[u] = []);
            i[u].push({
              base: c,
              mul: l,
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
      var v = 6 / d.length;
      var C = {};
      for (n = 0; n < d.length; n++) {
        var y = Math.ceil((n + 1) * v);
        C[y] || (C[y] = []);
        C[y].push(d[n]);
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
exports.SJCZ_data = exp_SJCZ_data;