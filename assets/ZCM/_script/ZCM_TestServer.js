var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ZCM_TestServer = undefined;
var $ZCM_config = require("ZCM_config");
var exp_ZCM_TestServer = function () {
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
    this.goldRate = $ZCM_config.ZCM_config.goldRate;
  }
  _ctor.prototype.initEvent = function () {
    var e = this;
    gEvent.on($ZCM_config.ZCM_config.msg.start, function (t) {
      (function (i) {
        i.freeNum = i.free;
        e.curResult = i;
        e.curWin = i.score;
        console.log("原始数据:", JSON.parse(JSON.stringify(i)));
        for (var o = 0; o < i.map.length; ++o) {
          var n = i.map[o];
          var c = [];
          var l = 1;
          for (var a = 0; a < n.length; ++a) {
            var s = n[a];
            c[a] = [];
            var d = 0;
            l *= s.length;
            for (var u = 0; u < s.length; ++u) {
              if ((A = s[u]) > 1e3) {
                c[a][u + d] = A;
                var h = Math.floor(A / 1e3);
                var p = A % 1e3;
                p %= 100;
                for (var g = 1; g < h; g++) {
                  c[a][u + d + g] = p;
                }
                d = d + h - 1;
              } else {
                c[a][u + d] = A;
              }
            }
          }
          for (a = 0; a < c.length; a++) {
            var m = gHelper.random(1, $ZCM_config.ZCM_config.item_cnt - 2);
            c[a].unshift(m);
          }
          var f = gHelper.random(1, $ZCM_config.ZCM_config.item_cnt - 2);
          c[0].push(f);
          f = gHelper.random(1, $ZCM_config.ZCM_config.item_cnt - 2);
          c[5].push(f);
          e.result_map.push(c);
          e.totalLu.push(l);
        }
        i.disappear.pop();
        var v = [];
        for (a = 0; a < i.disappear.length; ++a) {
          var y = [];
          n = i.map[a];
          d = 0;
          for (u = 0; u < i.disappear[a].length; ++u) {
            var C = Math.floor(i.disappear[a][u] / 10);
            var _ = i.disappear[a][u] % 10;
            if (C >= 1 && C <= 5) {
              s = n[C];
              var S = 0;
              for (g = 0; g < s.length; g++) {
                var A = s[g];
                var b = 0 == Math.floor(A / 1e3) ? 1 : Math.floor(A / 1e3);
                if (_ == g) {
                  for (var B = 0; B < b; B++) {
                    y[d] = 10 * C + S + B;
                    d++;
                  }
                }
                S += b;
              }
            } else {
              y[d] = i.disappear[a][u];
              d++;
            }
          }
          v.push(y);
        }
        for (a = 0; a < v.length; ++a) {
          B = e.newWinCard();
          for (u = 0; u < v[a].length; ++u) {
            C = Math.floor(v[a][u] / 10);
            if (5 == (_ = v[a][u] % 10)) {
              B[_ + 1][C] = e.result_map[a][C][_ + 1];
            } else {
              B[C][_ + 1] = e.result_map[a][C][_ + 1];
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
    for (var i = e; i >= 0; --i) {
      this.curWin[i] && (t += this.curWin[i]);
    }
    return t;
  };
  _ctor.prototype.initFirstMap = function (e) {
    var t = 1;
    var i = [];
    for (var o = 0; o < e.length; ++o) {
      var n = e[o];
      i[o] = [];
      var c = 0;
      t *= n.length;
      for (var l = 0; l < n.length; ++l) {
        var a = n[l];
        if (a > 1e3) {
          i[o][l + c] = a;
          var s = Math.floor(a / 1e3);
          var d = a % 1e3;
          d %= 100;
          for (var u = 1; u < s; u++) {
            i[o][l + c + u] = d;
          }
          c = c + s - 1;
        } else {
          i[o][l + c] = a;
        }
      }
    }
    for (o = 0; o < i.length; ++o) {
      if (this.result_map[0]) {
        i[o].unshift(this.result_map[0][o][0]);
      } else {
        var h = gHelper.random(1, $ZCM_config.ZCM_config.item_cnt - 2);
        i[o].unshift(h);
      }
    }
    var p = gHelper.random(1, $ZCM_config.ZCM_config.item_cnt - 2);
    i[0].push(p);
    p = gHelper.random(1, $ZCM_config.ZCM_config.item_cnt - 2);
    i[5].push(p);
    this.first_map = i;
    this.totalLu.push(t);
  };
  _ctor.prototype.newResult = function (e, t, i) {
    return cc__awaiter(this, undefined, undefined, function () {
      var o;
      var c;
      return cc__generator(this, function () {
        this.newResultCB_ok = t;
        this.newResultCB_fail = i;
        o = this.allBetCount[e][0];
        c = {
          score: o.base,
          double: o.mul
        };
        return [2, gNetWork.send($ZCM_config.ZCM_config.msg.start, c)];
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
        for (var r = 0; r < i.multiple.length; ++r) {
          for (var c = 0; c < i.baseMultiple.length; ++c) {
            var l = i.betMoney[n];
            var a = i.multiple[r];
            var s = i.baseMultiple[c];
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
  _ctor.prototype.newWinCard = function () {
    return [[-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1, -1]];
  };
  return _ctor;
}();
exports.ZCM_TestServer = exp_ZCM_TestServer;