var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BJNTT_TestServer = undefined;
var $BJNTT_config = require("BJNTT_config");
var exp_BJNTT_TestServer = function () {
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
    this.first_map = [[7, 1, 9, 5, 10, 6], [6, 8, 3, 11, 4, 7], [5, 3, 4, 7, 5, 8], [6, 8, 3, 11, 4, 7], [7, 1, 9, 5, 10, 6]];
    this.result_map = [];
    this.newResultCB_ok = null;
    this.newResultCB_fail = null;
    this.goldRate = $BJNTT_config.BJNTT_config.goldRate;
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
    gEvent.on($BJNTT_config.BJNTT_config.msg.start, function (t) {
      (function (i) {
        e.curResult = i;
        console.log("原始数据:", JSON.parse(JSON.stringify(i)));
        var o = [];
        for (var n = 0; n < i.map.length; ++n) {
          o[n] = [];
          for (var l = 0; l < i.map[n].length; ++l) {
            o[n][l] = i.map[n][l];
          }
        }
        for (n = 0; n < i.map.length; ++n) {
          var r = gHelper.random(1, $BJNTT_config.BJNTT_config.item_cnt - 2);
          o[n].unshift(r);
          var a = gHelper.random(1, $BJNTT_config.BJNTT_config.item_cnt - 2);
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
    if (!this.curResult) {
      return 0;
    }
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
      var n = gHelper.random(1, $BJNTT_config.BJNTT_config.item_cnt - 2);
      t[i].unshift(n);
      var l = gHelper.random(1, $BJNTT_config.BJNTT_config.item_cnt - 2);
      t[i].push(l);
    }
    e.length == $BJNTT_config.BJNTT_config.w && (this.first_map = t);
  };
  _ctor.prototype.newResult = function (e, t, i) {
    return cc__awaiter(this, undefined, undefined, function () {
      var o;
      var l;
      return cc__generator(this, function () {
        this.newResultCB_ok = t;
        this.newResultCB_fail = i;
        o = this.allBetCount[e][0];
        l = {
          score: o.base,
          double: o.mul
        };
        return [2, gNetWork.send($BJNTT_config.BJNTT_config.msg.start, l)];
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
          for (var l = 0; l < i.baseMultiple.length; ++l) {
            var r = i.betMoney[n];
            var a = i.multiple[c];
            var s = i.baseMultiple[l];
            var d = Number((r * a * s).toFixed(2));
            o[d] || (o[d] = []);
            o[d].push({
              base: r,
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
      var m = g[g.length - 1];
      var f = h[h.length - 1];
      m < f && g.push(f);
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
exports.BJNTT_TestServer = exp_BJNTT_TestServer;