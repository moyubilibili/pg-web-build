var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.WLDD_BetDetail = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var $WLDD_config = require("WLDD_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_WLDD_BetDetail = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.bg = null;
    t.topView = null;
    t.recordPage = null;
    t.cardFrame = null;
    t.leftBtn = null;
    t.rightBtn = null;
    t.freeList = null;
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
    var i = function (e) {
      var o = n.detailData[e];
      var i = t.children[e];
      if (!i) {
        i = cc.instantiate(t.children[0]);
        n.recordPage.addPage(i);
      }
      i.active = true;
      var r = i.getChildByName("title");
      r.getChildByName("danhao").getComponent(cc.Label).string = n.order;
      r.getChildByName("bet").getComponent(cc.Label).string = "" + o.use.toFixed(2);
      r.getChildByName("yinli").getComponent(cc.Label).string = "" + (o.score - o.use).toFixed(2);
      r.getChildByName("yue").getComponent(cc.Label).string = "" + o.user_gold.toFixed(2);
      r.getChildByName("des1").color = n.themeColor;
      r.getChildByName("des2").color = n.themeColor;
      r.getChildByName("des3").color = n.themeColor;
      r.getChildByName("des4").color = n.themeColor;
      var l = i.getChildByName("list").getComponent(cc.ScrollView).content;
      l.off("click");
      l.on("click", function () {
        var e = l.getChildByName("detail");
        for (var t = 0; t < e.childrenCount; ++t) {
          e.children[t].getChildByName("box").active = false;
        }
      });
      var c = l.getChildByName("top");
      c.children[1].active = c.children[0].active = o.round > 0;
      c.children[0].getComponent(cc.Label).string = "第" + o.round + "回合";
      c.children[0].color = n.themeColor;
      c.children[2].getComponent(cc.Label).string = "投注大小 " + o.bet;
      c.children[4].getComponent(cc.Label).string = "投注倍数 " + o.bei;
      cc.find("card/wheel/free", l).active = o.isfree;
      cc.find("card/bg/free", l).active = o.isfree;
      n.initMap(l.getChildByName("card"), o);
      var s = o.reward;
      var u = l.getChildByName("noreward");
      var d = Object.keys(s);
      u.active = d.length <= 0;
      l.getChildByName("goldmul").getComponent(cc.Label).string = "奖金倍数 x" + o.reward_bei;
      var h = l.getChildByName("detail");
      for (var p = 0; p < h.childrenCount; ++p) {
        h.children[p].active = false;
      }
      var g = 0;
      var m = 0;
      var f = function (e) {
        var t = Number(d[e]);
        var i = s[t];
        var r = h.children[g];
        r || ((r = cc.instantiate(h.children[0])).parent = h);
        r.active = true;
        r.name = "" + g;
        r.zIndex = d.length - g;
        r.y = -r.height * g - 20 - 3 * g;
        g == d.length - 1 && (m = Math.abs(r.y - r.height));
        var l = r.getChildByName("card").getChildByName("color");
        var c = $WLDD_config.WLDD_config.item_frame[t];
        l.getComponent(cc.Sprite).spriteFrame = n.cardFrame.getSpriteFrame(c);
        if (t != n.freeType) {
          r.getChildByName("tip").active = true;
          r.getChildByName("title").getComponent(cc.Label).string = {
            3: "三星连珠",
            4: "四星连珠",
            5: "五星连珠"
          }[i.lian];
          r.getChildByName("title").y = -26;
          r.getChildByName("title1").getComponent(cc.Label).string = i.tiao + "条中奖路";
          var u = r.getChildByName("box");
          u.off("click");
          u.on("click", function () {
            u.active = false;
          });
          u.active = false;
          u.getChildByName("rule1").getComponent(cc.Label).string = o.bet + " x " + o.bei + " x " + i.double + " x " + i.tiao + " x " + o.reward_bei;
          var p = r.getChildByName("gold");
          p.y = -29;
          var f = o.bet * o.bei * i.double * i.tiao * o.reward_bei;
          p.getComponent(cc.Label).string = "" + (f / n.goldRate).toFixed(2);
          r.getChildByName("gold1").getComponent(cc.Label).string = (f / o.reward_bei / n.goldRate).toFixed(2) + " x " + o.reward_bei;
          r.off("click");
          r.on("click", function () {
            var e = r.getChildByName("box");
            if (e.active) {
              e.active = false;
            } else {
              for (var t = 0; t < h.childrenCount; ++t) {
                h.children[t].getChildByName("box").active = false;
              }
              e.active = true;
            }
          });
        } else {
          r.getChildByName("box").off("click");
          r.off("click");
          r.getChildByName("tip").active = false;
          r.getChildByName("title1").getComponent(cc.Label).string = "";
          r.getChildByName("gold1").getComponent(cc.Label).string = "";
          r.getChildByName("title").getComponent(cc.Label).string = "x" + i.lian;
          r.getChildByName("gold").getComponent(cc.Label).string = i.tiao + " 次免费旋转";
          r.getChildByName("title").y = -48;
          r.getChildByName("gold").y = -48;
        }
        g++;
      };
      for (var v = 0; v < d.length; ++v) {
        f(v);
      }
      h.height = m;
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
      var c = {
        use: l,
        map: i.map[r],
        score: i.score[r],
        disappear: i.disappear[r],
        user_gold: i.cur_gold[r],
        time: i.cur_time[r],
        bet: i.curgrade,
        bei: i.curdouble,
        reward_bei: i.double_arr[r],
        reward: i.logo_info[r],
        round: i.map.length > 1 ? r + 1 : -1,
        isfree: false,
        big_round: 0
      };
      r == i.map.length - 1 && i.getfree > 0 && (c.reward[this.freeType] = {
        tiao: i.getfree,
        lian: i.free_logo
      });
      n += i.score[r] - l;
      t.push(c);
    }
    this.freeListData.push({
      des: "普通旋转",
      get: n,
      page: 0
    });
    if (e[1]) {
      var a = t.length;
      for (var s = 1; s < e.length; ++s) {
        var u = e[s];
        var d = 0;
        for (var h = 0; h < u.map.length; ++h) {
          c = {
            use: 0,
            map: u.map[h],
            score: u.score[h],
            disappear: u.disappear[h],
            user_gold: u.cur_gold[h],
            bet: u.curgrade,
            bei: u.curdouble,
            time: u.cur_time[h],
            reward_bei: u.double_arr[h],
            reward: u.logo_info[h],
            round: u.map.length > 1 ? h + 1 : -1,
            isfree: true,
            big_round: s
          };
          t.push(c);
          d += u.score[h];
          h == u.map.length - 1 && u.getfree > 0 && (c.reward[this.freeType] = {
            tiao: u.getfree,
            lian: u.free_logo
          });
        }
        this.freeListData.push({
          des: "免费旋转:" + s + "/" + o,
          get: d,
          page: a
        });
        a += u.map.length;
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
  _ctor.prototype.initMap = function (e, t) {
    var o = e.getChildByName("roll_node");
    var i = t.reward_bei;
    cc.find("wheel/mid", e).getComponent(cc.Label).string = "x" + i;
    cc.find("wheel/right", e).getComponent(cc.Label).string = "x" + (i + 1);
    cc.find("wheel/left", e).getComponent(cc.Label).string = i - 1 == 0 ? "∞" : "x" + (i - 1);
    for (var n = 0; n < t.map.length; ++n) {
      for (var r = 0; r < t.map[n].length - 1; ++r) {
        var l = t.map[n][r];
        var c = o.getChildByName("line" + (n + 1)).getChildByName(r.toString()).getChildByName("card");
        var s = false;
        if (l > 100) {
          l %= 100;
          s = true;
        }
        var u = $WLDD_config.WLDD_config.item_frame[l];
        s && (u += "2");
        c.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(u);
      }
    }
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bg", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "topView", undefined);
  cc__decorate([ccp_property(cc.PageView)], _ctor.prototype, "recordPage", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "leftBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rightBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeList", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.WLDD_BetDetail = exp_WLDD_BetDetail;