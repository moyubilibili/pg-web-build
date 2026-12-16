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
        if (typeof gConfig !== "undefined" && gConfig.unlimitedGold) {
          var self = this;
          var cfg = $JYMT_config.JYMT_config;
          var bet = e;
          var it = cfg.item_type;
          var mt = cfg.item_mul;
          var W = cfg.w, H = cfg.h;
          var L = self._local;
          if (!L) L = self._local = { inFree: false, freeLeft: 0 };
          var isFree = L.inFree;
          var paySyms = Object.keys(mt).map(Number);
          var dup = it.duobao, freeSym = it.free, wildSym = it.wild;
          var wts = [];
          paySyms.sort(function (a, b) {
            var ma = 0, mb = 0;
            for (var k in mt[a]) ma = Math.max(ma, mt[a][k]);
            for (var k2 in mt[b]) mb = Math.max(mb, mt[b][k2]);
            return mb - ma;
          });
          for (var wi = 0; wi < paySyms.length; wi++) wts.push([paySyms[wi], Math.max(3, 10 - wi)]);
          wts.push([dup, 2]);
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
          var scCount = 0;
          for (c = 0; c < W; c++) for (r = 0; r < H; r++) if (map[c][r] === dup) scCount++;
          var triggerFree = !isFree && scCount >= 3;
          var score = {}, logoLine = {}, win = 0;
          if (Math.random() < 0.6) {
            var sym = paySyms[Math.floor(Math.random() * paySyms.length)];
            var cnt = 3 + Math.floor(Math.random() * 4);
            var keys = Object.keys(mt[sym]);
            var maxcnt = Number(keys[keys.length - 1]);
            if (cnt > maxcnt) cnt = maxcnt;
            var row = Math.floor(Math.random() * H);
            for (c = 0; c < cnt; c++) map[c][row] = sym;
            win = Math.round((mt[sym][cnt] || 1) * bet / 8);
            score[sym] = win;
            logoLine[sym] = cnt;
          }
          var freeVal = 0, getfreeVal = 0;
          if (isFree) {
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
          L.balance += win;
          var localData = {
            map: map,
            score: score,
            logo_line: logoLine,
            free: freeVal,
            getfree: getfreeVal,
            free_coin: freeSym,
            user_gold: L.balance,
            all_score: win,
            all_free: 0
          };
          setTimeout(function () {
            gEvent.emit(cfg.msg.start, { status: 1, data: localData });
          }, 250);
          return [2];
        }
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