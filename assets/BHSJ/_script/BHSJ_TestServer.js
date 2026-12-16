var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BHSJ_TestServer = undefined;
var $BHSJ_config = require("BHSJ_config");
var exp_BHSJ_TestServer = function () {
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
    this.roomInfo = null;
    this.curResult = null;
    this.first_map = [[6, 6, 4, 4], [5, 5, 2, 7, 7], [2, 2, 9, 5, 3, 3], [3, 3, 3, 9, 2, 2], [7, 7, 4, 5, 5], [4, 4, 6, 6]];
    this.free_first_map = [[6, 6, 4, 4], [5, 5, 2, 7, 7], [2, 2, 9, 6, 3, 3], [2, 5, 7, 8, 9, 3], [3, 3, 3, 9, 2, 2], [7, 7, 4, 5, 5], [4, 4, 6, 6]];
    this.result_map = [];
    this.newResultCB_ok = null;
    this.newResultCB_fail = null;
    this.goldRate = $BHSJ_config.BHSJ_config.goldRate;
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
    gEvent.on($BHSJ_config.BHSJ_config.msg.start, function (t) {
      (function (i) {
        e.curResult = i;
        console.log("原始数据:", JSON.parse(JSON.stringify(i)));
        for (var o = 0; o < i.map.length; o++) {
          var n = [];
          var r = i.map[o];
          for (var l = 0; l < r.length; ++l) {
            var a = r[l];
            n[l] = [];
            for (var s = 0; s < a.length; ++s) {
              var d = a[s];
              n[l].push(d);
            }
          }
          for (var u = 0; u < r.length; ++u) {
            var h = gHelper.random(2, $BHSJ_config.BHSJ_config.item_cnt - 1);
            n[u].unshift(h);
            var p = gHelper.random(2, $BHSJ_config.BHSJ_config.item_cnt - 1);
            n[u].push(p);
          }
          e.result_map.push(n);
        }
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
      for (var i in this.curResult.score[t]) {
        e += this.curResult.score[t][i];
      }
    }
    return e;
  };
  _ctor.prototype.getWin = function (e) {
    var t = 0;
    for (var i in this.curResult.score[e]) {
      t += this.curResult.score[e][i];
    }
    return t;
  };
  _ctor.prototype.initFirstMap = function (e) {
    for (var t = 0; t < e.length; t++) {
      var i = [];
      var o = e[t];
      for (var n = 0; n < o.length; ++n) {
        var r = o[n];
        i[n] = [];
        for (var l = 0; l < r.length; ++l) {
          var a = r[l];
          i[n].push(a);
        }
      }
      for (var s = 0; s < o.length; ++s) {
        var d = gHelper.random(2, $BHSJ_config.BHSJ_config.item_cnt - 1);
        i[s].unshift(d);
        var u = gHelper.random(2, $BHSJ_config.BHSJ_config.item_cnt - 1);
        i[s].push(u);
      }
      this.first_map.push(i);
    }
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
          var cfg = $BHSJ_config.BHSJ_config;
          var bet = e;
          var it = cfg.item_type;
          var mt = cfg.item_mul;
          var W = cfg.w, H = cfg.h;
          var L = self._local;
          if (!L) L = self._local = {};
          var wildSym = it.wild;
          var paySyms = [];
          for (var pk in mt) { if (Number(pk) !== wildSym) paySyms.push(Number(pk)); }
          paySyms.sort(function (a, b) {
            var ma = 0, mb = 0;
            for (var k in mt[a]) ma = Math.max(ma, mt[a][k]);
            for (var k2 in mt[b]) mb = Math.max(mb, mt[b][k2]);
            return mb - ma;
          });
          var wts = [];
          for (var wi = 0; wi < paySyms.length; wi++) wts.push([paySyms[wi], Math.max(3, 10 - wi)]);
          wts.push([wildSym, 2]);
          var wsum = 0;
          for (wi = 0; wi < wts.length; wi++) wsum += wts[wi][1];
          var rndSym = function () {
            var x = Math.random() * wsum;
            for (var i2 = 0; i2 < wts.length; i2++) { x -= wts[i2][1]; if (x < 0) return wts[i2][0]; }
            return paySyms[0];
          };
          var map = [], c, r;
          for (c = 0; c < W; c++) { var col = []; for (r = 0; r < H; r++) col.push(rndSym()); map.push(col); }
          var score = [], logoLine = [], totalWin = 0;
          if (Math.random() < 0.7) {
            var sym = paySyms[Math.floor(Math.random() * paySyms.length)];
            var keys = Object.keys(mt[sym]);
            var minC = Number(keys[0]);
            var maxC = Number(keys[keys.length - 1]);
            var cnt = Math.max(minC, 3 + Math.floor(Math.random() * 4));
            if (cnt > maxC) cnt = maxC;
            var row = Math.floor(Math.random() * H);
            for (c = 0; c < cnt && c < W; c++) map[c][row] = sym;
            totalWin = Math.round((mt[sym][cnt] || 1) * bet / 10);
            var scObj = {};
            scObj[sym] = totalWin;
            score = [scObj];
            var lgObj = {};
            lgObj[sym] = cnt;
            logoLine = [lgObj];
          }
          if (L.balance == null) {
            L.balance = 200;
            try { if (typeof gPlayer != "undefined" && gPlayer.getInfo) { var gg = Number(gPlayer.getInfo("gold")); if (gg > 0) L.balance = gg; } } catch (e9) {}
          }
          if (L.balance < bet) L.balance = 200;
          L.balance -= bet;
          L.balance += totalWin;
          var localData = {
            map: [map],
            score: score,
            logo_line: logoLine,
            free: 0,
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
        return [2, gNetWork.send($BHSJ_config.BHSJ_config.msg.start, r)];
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
      var f = [];
      for (n = 0; n < h.length; n += p) {
        f.push(h[n]);
      }
      var m = f[f.length - 1];
      var g = h[h.length - 1];
      m < g && f.push(g);
      t.betCount = f;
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
exports.BHSJ_TestServer = exp_BHSJ_TestServer;