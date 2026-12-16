var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JYMT_TestServer = undefined;
var $JYMT_config = require("JYMT_config");
var exp_JYMT_TestServer = function () {
  function _ctor() {
    this.showOther = 2;
    this.myGold = 0;
    this.goldRate = 1;
    this.curBetStage = 0;
    this.normalMul = [1, 2, 3, 5];
    this.freeMul = [2, 4, 6, 10];
    this.panelInfo = null;
    this.betCount = [];
    this.allBetCount = {};
    this.curResult = null;
    this.roomInfo = null;
    this.first_map = [[6, 6, 9, 1, 5, 5], [5, 0, 0, 0, 0, 6], [4, 11, 11, 11, 11, 7], [3, 10, 10, 10, 10, 8], [7, 0, 0, 0, 0, 9], [8, 3, 8, 2, 4, 10]];
    this.result_map = [];
    this.newResultCB_ok = null;
    this.newResultCB_fail = null;
    this.goldRate = $JYMT_config.JYMT_config.goldRate;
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
    gEvent.on($JYMT_config.JYMT_config.msg.start, function (t) {
      (function (i) {
        e.curResult = i;
        console.log("原始数据:", JSON.parse(JSON.stringify(i)));
        var o = [];
        for (var n = 0; n < i.map.length; ++n) {
          o[n] = [];
          for (var r = 0; r < i.map[n].length; ++r) {
            o[n][r] = i.map[n][r];
          }
        }
        for (n = 0; n < i.map.length; ++n) {
          var l = gHelper.random(2, $JYMT_config.JYMT_config.item_cnt - 2);
          o[n].unshift(l);
          var a = gHelper.random(2, $JYMT_config.JYMT_config.item_cnt - 2);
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
  };
  _ctor.prototype.getTotalWin = function () {
    var e = 0;
    for (var t in this.curResult.score) {
      e += this.curResult.score[t];
    }
    return e;
  };
  _ctor.prototype.initFirstMap = function (e) {
    var t = [];
    for (var i = 0; i < e.length; ++i) {
      t[i] = [];
      for (var o = 0; o < e[i].length; ++o) {
        t[i][o] = e[i][o];
      }
    }
    for (i = 0; i < e.length; ++i) {
      var n = gHelper.random(2, $JYMT_config.JYMT_config.item_cnt - 2);
      t[i].unshift(n);
      var r = gHelper.random(2, $JYMT_config.JYMT_config.item_cnt - 2);
      t[i].push(r);
    }
    e.length == $JYMT_config.JYMT_config.w && (this.first_map = t);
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
        return [2, gNetWork.send($JYMT_config.JYMT_config.msg.start, r)];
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
        for (var c = 0; c < i.multiple.length; ++c) {
          for (var r = 0; r < i.baseMultiple.length; ++r) {
            var l = i.betMoney[n];
            var a = i.multiple[c];
            var s = i.baseMultiple[r];
            var d = Number((l * a * s).toFixed(2));
            o[d] || (o[d] = []);
            o[d].push({
              base: l,
              mul: a,
              baseMul: s
            });
          }
        }
      }
      t.allBetCount = o;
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
      var f = g[g.length - 1];
      var m = h[h.length - 1];
      f < m && g.push(m);
      t.betCount = g;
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
exports.JYMT_TestServer = exp_JYMT_TestServer;