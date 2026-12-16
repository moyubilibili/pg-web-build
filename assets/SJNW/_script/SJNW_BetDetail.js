var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJNW_BetDetail = undefined;
var $LayerBase = require("LayerBase");
var $Events = require("Events");
var $SJNW_config = require("SJNW_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_SJNW_BetDetail = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.bg = null;
    t.topView = null;
    t.recordPage = null;
    t.leftBtn = null;
    t.rightBtn = null;
    t.freeList = null;
    t.mapFrame = null;
    t.cardFrame = null;
    t.paoFrame = null;
    t.detailData = null;
    t.goldRate = 1;
    t.pageIndex = 0;
    t.pageCount = 0;
    t.freeTotal = 0;
    t.freeListData = [];
    t.themeColor = null;
    t.freeType = -1;
    t.mulConfig = null;
    t.detailId = 0;
    t.order = "";
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.init = function (e) {
    var t = this;
    this.goldRate = e.goldRate;
    this.themeColor = e.color;
    this.freeType = e.freeType;
    this.mulConfig = e.mulConfig;
    this.detailId = e.detailId;
    this.order = e.order;
    this.rightBtn.children[0].color = this.themeColor;
    this.leftBtn.children[0].color = this.themeColor;
    gEvent.on($Events.GameEvent.GAME_DETAIL, function (e) {
      t.detailData = t.dealData(e.data);
      t.initPage();
    }, this);
    this.reqDetail();
  };
  _ctor.prototype.reqDetail = function () {
    gNetWork.send($Events.GameEvent.GAME_DETAIL, {
      id: this.detailId
    }, true);
  };
  _ctor.prototype.show = function (e) {
    var t = this;
    this.node.active = true;
    this.recordPage.node.active = false;
    this.topView.active = false;
    var o = cc.winSize;
    var i = this.node.getChildByName("bg");
    i.x = o.width;
    var n = cc.moveBy(.15, cc.v2(-o.width, 0));
    var r = cc.callFunc(function () {
      t.recordPage.node.active = true;
      t.topView.active = true;
      e && e();
    });
    i.runAction(cc.sequence(n, r));
  };
  _ctor.prototype.hide = function (e) {
    var t = cc.winSize;
    var o = this.node.getChildByName("bg");
    var i = cc.moveBy(.15, cc.v2(t.width, 0));
    var n = cc.callFunc(function () {
      e && e();
    });
    o.runAction(cc.sequence(i, n));
  };
  _ctor.prototype.initPage = function () {
    var e = this;
    var t = this.recordPage.content;
    for (var o = 0; o < t.childrenCount; ++o) {
      t.children[o].active = false;
    }
    this.pageIndex = 0;
    cc.find("bg/top/close", this.node).getComponent(cc.Button).normalColor = this.themeColor;
    var i = function (e) {
      var o;
      var i = n.detailData[e];
      var r = t.children[e];
      if (!r) {
        r = cc.instantiate(t.children[0]);
        n.recordPage.addPage(r);
      }
      r.active = true;
      var l = r.getChildByName("title");
      l.getChildByName("danhao").getComponent(cc.Label).string = n.order;
      l.getChildByName("bet").getComponent(cc.Label).string = "" + i.use.toFixed(2);
      l.getChildByName("yinli").getComponent(cc.Label).string = "" + (i.score - i.use).toFixed(2);
      l.getChildByName("yue").getComponent(cc.Label).string = "" + i.user_gold.toFixed(2);
      l.getChildByName("des1").color = n.themeColor;
      l.getChildByName("des2").color = n.themeColor;
      l.getChildByName("des3").color = n.themeColor;
      l.getChildByName("des4").color = n.themeColor;
      var a = r.getChildByName("list").getComponent(cc.ScrollView).content;
      a.off("click");
      a.on("click", function () {
        var e = a.getChildByName("detail");
        for (var t = 0; t < e.childrenCount; ++t) {
          e.children[t].getChildByName("box").active = false;
        }
      });
      var s = a.getChildByName("top");
      s.children[1].active = s.children[0].active = i.round > 0;
      s.children[0].getComponent(cc.Label).string = "第" + i.round + "回合";
      s.children[0].color = n.themeColor;
      s.children[2].getComponent(cc.Label).string = "投注大小 " + i.bet;
      s.children[4].getComponent(cc.Label).string = "投注倍数 " + i.bei;
      var d = a.getChildByName("card").getChildByName("pao");
      d.getChildByName("free").active = i.isfree;
      (o = {})[1] = [1, 2, 3, 5];
      o[2] = [3, 6, 9, 20];
      o[3] = [6, 12, 18, 40];
      var u = o;
      var h = null;
      for (var p in u) {
        var g = u[p];
        if (g[0] == i.win_double_arr[0]) {
          h = g;
          break;
        }
      }
      h || (h = u[1]);
      var m = d.getChildByName("mask");
      var f = d.getChildByName("mul");
      for (var v = 0; v < h.length; ++v) {
        var y = h[v];
        m.children[v].active = y == i.reward_bei;
        p = "X" + y;
        y != i.reward_bei && (p += "H");
        f.children[v].getComponent(cc.Sprite).spriteFrame = n.paoFrame.getSpriteFrame(p);
      }
      var S = i.map;
      $SJNW_config.SJNW_config.w;
      $SJNW_config.SJNW_config.h;
      for (var C = 0; C < S.length; ++C) {
        var _ = S[C];
        var N = a.getChildByName("card").getChildByName("card").getChildByName("line" + (C + 1));
        for (var b = 0; b < _.length - 1; b++) {
          N.children[$SJNW_config.SJNW_config.h - b - 1].getComponent(cc.Sprite).spriteFrame = n.cardFrame.getSpriteFrame($SJNW_config.SJNW_config.item_frame[_[b]]);
        }
      }
      var B = i.reward;
      var A = a.getChildByName("noreward");
      var w = Object.keys(B);
      A.active = w.length <= 0;
      a.getChildByName("goldmul").getComponent(cc.Label).string = "奖金乘数 x" + i.reward_bei;
      var W = a.getChildByName("detail");
      for (var T = 0; T < W.childrenCount; ++T) {
        W.children[T].active = false;
      }
      var k = 0;
      var I = 0;
      var x = function (e) {
        var t = Number(w[e]);
        var o = B[t];
        var r = W.children[k];
        r || ((r = cc.instantiate(W.children[0])).parent = W);
        r.active = true;
        r.name = "" + k;
        r.zIndex = w.length - k;
        r.y = -r.height * k - 20 - 3 * k;
        k == w.length - 1 && (I = Math.abs(r.y - r.height));
        var l = r.getChildByName("card");
        var a = 20 - t;
        var c = a.toString();
        a < 10 && (c = "0" + a);
        l.children[0].active = false;
        l.children[1].active = false;
        l.children[2].active = false;
        if (Number(t) != n.freeType + 30) {
          l.children[0].active = true;
          l.children[1].active = true;
          l.children[0].getComponent(cc.Sprite).spriteFrame = n.mapFrame.getSpriteFrame(c);
          l.children[1].getComponent(cc.Sprite).spriteFrame = n.mapFrame.getSpriteFrame("map" + a);
          r.getChildByName("title").active = false;
          r.getChildByName("tip").active = true;
          r.getChildByName("title").getComponent(cc.Label).string = {
            3: "三星连珠",
            4: "四星连珠",
            5: "五星连珠"
          }[o.lian];
          var s = r.getChildByName("box");
          s.off("click");
          s.on("click", function () {
            s.active = false;
          });
          s.active = false;
          s.getChildByName("rule1").getComponent(cc.Label).string = i.bet + " x " + i.bei + " x " + o.double + " x " + i.reward_bei;
          var d = r.getChildByName("gold");
          var u = i.bet * i.bei * o.double * i.reward_bei;
          d.getComponent(cc.Label).string = "" + Math.floor(u / n.goldRate).toFixed(2);
          r.getChildByName("gold1").getComponent(cc.Label).string = Math.floor(u / i.reward_bei / n.goldRate).toFixed(2) + " x " + i.reward_bei;
          r.off("click");
          r.on("click", function () {
            var e = r.getChildByName("box");
            if (e.active) {
              e.active = false;
            } else {
              for (var t = 0; t < W.childrenCount; ++t) {
                W.children[t].getChildByName("box").active = false;
              }
              e.active = true;
            }
          });
        } else {
          l.children[2].active = true;
          r.getChildByName("box").off("click");
          r.off("click");
          r.getChildByName("tip").active = false;
          r.getChildByName("title").active = true;
          r.getChildByName("title1").getComponent(cc.Label).string = "";
          r.getChildByName("gold1").getComponent(cc.Label).string = "奖金选项";
          r.getChildByName("title").getComponent(cc.Label).string = "x" + o.lian;
          r.getChildByName("gold").getComponent(cc.Label).string = o.tiao + " 次免费旋转";
        }
        k++;
      };
      for (var J = 0; J < w.length; ++J) {
        x(J);
      }
      W.height = I;
    };
    var n = this;
    for (o = 0; o < this.pageCount; ++o) {
      i(o);
    }
    this.recordPage.node.off("scrolling");
    this.recordPage.node.on("scrolling", function () {
      var t = e.recordPage.getPages()[e.pageIndex].getChildByName("list").getComponent(cc.ScrollView).content.getChildByName("detail");
      for (var o = 0; o < t.childrenCount; ++o) {
        t.children[o].getChildByName("box").active = false;
      }
      e.pageIndex = e.recordPage.getCurrentPageIndex();
      e.enablePageBtn();
      e.updateTopInfo();
    });
    this.enablePageBtn();
    this.updateTopInfo();
  };
  _ctor.prototype.updateTopInfo = function () {
    var e = this.detailData[this.pageIndex];
    if (e) {
      var t = cc.find("top/title/arrow", this.bg);
      t.children[0].color = this.themeColor;
      t.active = this.freeTotal > 0;
      t.angle = -90;
      var o = cc.find("top/title/name", this.bg);
      o.color = this.themeColor;
      if (e.isfree) {
        o.getComponent(cc.Label).string = "免费旋转: " + e.big_round + "/" + this.freeTotal + " ";
      } else {
        o.getComponent(cc.Label).string = "普通旋转 ";
      }
      cc.find("top/time", this.bg).getComponent(cc.Label).string = e.time + " (GMT+8:00)";
    }
  };
  _ctor.prototype.enablePageBtn = function () {
    this.rightBtn.active = this.pageCount > 1 && this.pageIndex < this.pageCount - 1;
    this.leftBtn.active = this.pageCount > 1 && this.pageIndex > 0;
  };
  _ctor.prototype.closeClick = function () {
    this.close();
  };
  _ctor.prototype.leftClick = function () {
    this.pageIndex--;
    this.pageIndex < 0 && (this.pageIndex = 0);
    this.enablePageBtn();
    this.recordPage.scrollToPage(this.pageIndex, .4);
  };
  _ctor.prototype.rightClick = function () {
    this.pageIndex++;
    this.pageIndex > this.pageCount && (this.pageIndex = this.pageCount);
    this.enablePageBtn();
    this.recordPage.scrollToPage(this.pageIndex, .4);
  };
  _ctor.prototype.dealData = function (e) {
    var t = [];
    var o = e.length - 1;
    var i = e[0];
    var n = 0;
    for (var r = 0; r < i.map.length; ++r) {
      var l = r <= 0 ? i.conscore : 0;
      var a = {
        use: l,
        map: i.map[r],
        score: i.score[r],
        disappear: i.disappear[r],
        user_gold: i.cur_gold[r],
        time: i.cur_time[r],
        bet: i.curgrade,
        bei: i.curdouble,
        reward_bei: i.double_arr[r],
        win_double_arr: i.win_double_arr,
        reward: i.logo_info[r],
        round: i.map.length > 1 ? r + 1 : -1,
        isfree: false,
        big_round: 0
      };
      r == i.map.length - 1 && i.getfree > 0 && (a.reward[this.freeType + 30] = {
        tiao: i.getfree,
        lian: i.free_logo
      });
      n += i.score[r] - l;
      t.push(a);
    }
    this.freeListData.push({
      des: "普通旋转",
      get: n,
      page: 0
    });
    if (e[1]) {
      var c = t.length;
      for (var s = 1; s < e.length; ++s) {
        var d = e[s];
        var u = 0;
        for (var h = 0; h < d.map.length; ++h) {
          a = {
            use: 0,
            map: d.map[h],
            score: d.score[h],
            disappear: d.disappear[h],
            user_gold: d.cur_gold[h],
            bet: d.curgrade,
            bei: d.curdouble,
            time: d.cur_time[h],
            reward_bei: d.double_arr[h],
            win_double_arr: d.win_double_arr,
            reward: d.logo_info[h],
            round: d.map.length > 1 ? h + 1 : -1,
            isfree: true,
            big_round: s
          };
          t.push(a);
          u += d.score[h];
          h == d.map.length - 1 && d.getfree > 0 && (a.reward[this.freeType + 30] = {
            tiao: d.getfree,
            lian: d.free_logo
          });
        }
        this.freeListData.push({
          des: "免费旋转:" + s + "/" + o,
          get: u,
          page: c
        });
        c += d.map.length;
      }
    }
    this.freeTotal = o;
    this.pageCount = t.length;
    console.log("整理后的详情数据:", t);
    return t;
  };
  _ctor.prototype.enableFreeList = function () {
    var e = this;
    if (!(this.freeTotal <= 0)) {
      if (this.freeList.active) {
        this.freeList.active = false;
      } else {
        this.freeList.active = true;
        var t = this.freeList.getChildByName("list").getComponent(cc.ScrollView).content;
        for (var o = 0; o < t.childrenCount; ++o) {
          t.children[o].active = false;
        }
        var i = function (o) {
          var i = n.freeListData[o];
          var r = t.children[o];
          r || ((r = cc.instantiate(t.children[0])).parent = t);
          r.active = true;
          var l = o <= 0 ? n.themeColor : cc.color(255, 255, 255);
          r.children[0].getComponent(cc.Label).string = i.des;
          r.children[0].color = l;
          r.children[1].getComponent(cc.Label).string = (i.get / n.goldRate).toFixed(2);
          r.children[1].color = l;
          r.off("click");
          r.on("click", function () {
            e.freeList.active = false;
            e.recordPage.scrollToPage(i.page, .2);
          });
        };
        var n = this;
        for (o = 0; o < this.freeListData.length; ++o) {
          i(o);
        }
      }
    }
  };
  _ctor.prototype.closeFreeList = function () {
    this.freeList.active = false;
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bg", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "topView", undefined);
  cc__decorate([ccp_property(cc.PageView)], _ctor.prototype, "recordPage", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "leftBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rightBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeList", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "mapFrame", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "paoFrame", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.SJNW_BetDetail = exp_SJNW_BetDetail;