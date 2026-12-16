var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SBJN_BetDetail = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var $SBJN_config = require("SBJN_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_SBJN_BetDetail = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.bg = null;
    t.topView = null;
    t.recordPage = null;
    t.cardFrame = null;
    t.lineFrame = null;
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
    var i = cc.winSize;
    var o = this.node.getChildByName("bg");
    o.x = i.width;
    var n = cc.moveBy(.15, cc.v2(-i.width, 0));
    var c = cc.callFunc(function () {
      t.recordPage.node.active = true;
      t.topView.active = true;
      e && e();
    });
    o.runAction(cc.sequence(n, c));
  };
  _ctor.prototype.hide = function (e) {
    var t = cc.winSize;
    var i = this.node.getChildByName("bg");
    var o = cc.moveBy(.15, cc.v2(t.width, 0));
    var n = cc.callFunc(function () {
      e && e();
    });
    i.runAction(cc.sequence(o, n));
  };
  _ctor.prototype.initPage = function () {
    var e = this;
    var t = this.recordPage.content;
    for (var i = 0; i < t.childrenCount; ++i) {
      t.children[i].active = false;
    }
    this.pageIndex = 0;
    var o = 0;
    var n = function (e) {
      var i = c.detailData[e];
      var n = t.children[e];
      if (!n) {
        n = cc.instantiate(t.children[0]);
        c.recordPage.addPage(n);
      }
      n.active = true;
      var l = n.getChildByName("title");
      l.getChildByName("danhao").getComponent(cc.Label).string = c.order;
      l.getChildByName("bet").getComponent(cc.Label).string = "" + i.use.toFixed(2);
      l.getChildByName("yinli").getComponent(cc.Label).string = "" + (i.score - i.use).toFixed(2);
      l.getChildByName("yue").getComponent(cc.Label).string = "" + i.user_gold.toFixed(2);
      l.getChildByName("des1").color = c.themeColor;
      l.getChildByName("des2").color = c.themeColor;
      l.getChildByName("des3").color = c.themeColor;
      l.getChildByName("des4").color = c.themeColor;
      var r = n.getChildByName("list").getComponent(cc.ScrollView).content;
      r.off("click");
      r.on("click", function () {
        var e = r.getChildByName("detail");
        for (var t = 0; t < e.childrenCount; ++t) {
          e.children[t].getChildByName("box").active = false;
        }
      });
      var s = r.getChildByName("top");
      s.children[0].active = false;
      s.children[1].active = false;
      o++;
      s.children[2].getComponent(cc.Label).string = "投注大小 " + i.bet;
      s.children[4].getComponent(cc.Label).string = "投注倍数 " + i.bei;
      cc.find("card/bg/special", r).active = i.isfu && o > 1;
      c.initMap(r.getChildByName("card"), i);
      var a = i.line;
      var d = i.reward;
      var u = r.getChildByName("noreward");
      var p = Object.keys(a);
      var h = Object.keys(d);
      p.sort(function (e, t) {
        return t.localeCompare(e);
      });
      h.sort(function (e, t) {
        return t.localeCompare(e);
      });
      u.active = p.length <= 0;
      r.getChildByName("fuNiu").active = p.length <= 0 && i.isfu;
      var m = r.getChildByName("detail");
      for (var g = 0; g < m.childrenCount; ++g) {
        m.children[g].active = false;
      }
      var f = 0;
      var v = 0;
      var y = function (e) {
        var t = p[e];
        var o = a[t];
        var n = d[t];
        var l = 10 - Number(t);
        var r = m.children[f];
        r || ((r = cc.instantiate(m.children[0])).parent = m);
        r.active = true;
        r.name = "" + f;
        r.zIndex = p.length - f;
        r.y = -r.height * f - 20 - 3 * f;
        f == p.length - 1 && (v = Math.abs(r.y - r.height));
        r.getChildByName("card").getChildByName("color").getComponent(cc.Sprite).spriteFrame = c.lineFrame.getSpriteFrame(l.toString());
        if (i.isall) {
          r.getChildByName("box").off("click");
          r.off("click");
          r.getChildByName("tip").active = false;
          r.getChildByName("line").active = false;
          r.getChildByName("card").active = false;
          r.getChildByName("title").active = true;
          r.getChildByName("title").getComponent(cc.Label).string = "x10 奖金倍数";
          u = o;
          r.getChildByName("gold").getComponent(cc.Label).string = "" + (u / c.goldRate).toFixed(2);
        } else {
          r.getChildByName("tip").active = true;
          r.getChildByName("title").active = false;
          var s = r.getChildByName("box");
          s.off("click");
          s.on("click", function () {
            s.active = false;
          });
          s.active = false;
          s.getChildByName("rule1").getComponent(cc.Label).string = i.bet + " x " + i.bei + " x " + n.double;
          r.getChildByName("line").getComponent(cc.Label).string = "" + l.toString().padStart(2, "0");
          var u = o;
          r.getChildByName("gold").getComponent(cc.Label).string = "" + (u / c.goldRate).toFixed(2);
          r.off("click");
          r.on("click", function () {
            var e = r.getChildByName("box");
            if (e.active) {
              e.active = false;
            } else {
              for (var t = 0; t < m.childrenCount; ++t) {
                m.children[t].getChildByName("box").active = false;
              }
              e.active = true;
            }
          });
        }
        f++;
      };
      for (var N = 0; N < p.length; N++) {
        y(N);
      }
      m.height = v;
    };
    var c = this;
    for (i = 0; i < this.pageCount; ++i) {
      n(i);
    }
    this.recordPage.node.off("scrolling");
    this.recordPage.node.on("scrolling", function () {
      var t = e.recordPage.getPages()[e.pageIndex].getChildByName("list").getComponent(cc.ScrollView).content.getChildByName("detail");
      for (var i = 0; i < t.childrenCount; ++i) {
        t.children[i].getChildByName("box").active = false;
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
      var i = cc.find("top/title/name", this.bg);
      i.color = this.themeColor;
      if (e.isfu) {
        i.getComponent(cc.Label).string = "重新旋转: " + e.big_round + "/" + this.freeTotal + " ";
      } else {
        i.getComponent(cc.Label).string = "普通旋转 ";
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
    var i = e.length - 1;
    var o = e[0];
    var n = 0;
    var c = o.conscore;
    var l = {
      use: c,
      map: o.map,
      score: o.win,
      user_gold: o.user_gold,
      time: o.cur_time,
      bet: o.curgrade,
      bei: o.curdouble,
      line: o.line,
      reward: o.logo_info,
      isfu: o.is_fu,
      isall: o.is_all,
      big_round: 0
    };
    n += o.win - c;
    t.push(l);
    this.freeListData.push({
      des: "普通旋转",
      get: n,
      page: 0
    });
    if (e[1]) {
      var r = t.length;
      for (var s = 1; s < e.length; ++s) {
        var a = e[s];
        var d = 0;
        var u = {
          use: 0,
          map: a.map,
          score: a.win,
          user_gold: a.user_gold,
          bet: a.curgrade,
          bei: a.curdouble,
          time: a.cur_time,
          line: a.line,
          reward: a.logo_info,
          isfu: l.isfu,
          isall: l.isall,
          big_round: s
        };
        t.push(u);
        d += a.win;
        this.freeListData.push({
          des: "重新旋转:" + s + "/" + i,
          get: d,
          page: r
        });
        r += a.map.length;
      }
    }
    this.freeTotal = i;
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
        for (var i = 0; i < t.childrenCount; ++i) {
          t.children[i].active = false;
        }
        var o = function (i) {
          var o = n.freeListData[i];
          var c = t.children[i];
          c || ((c = cc.instantiate(t.children[0])).parent = t);
          c.active = true;
          var l = i <= 0 ? n.themeColor : cc.color(255, 255, 255);
          c.children[0].getComponent(cc.Label).string = o.des;
          c.children[0].color = l;
          c.children[1].getComponent(cc.Label).string = (o.get / n.goldRate).toFixed(2);
          c.children[1].color = l;
          c.off("click");
          c.on("click", function () {
            e.freeList.active = false;
            e.recordPage.scrollToPage(o.page, .2);
          });
        };
        var n = this;
        for (i = 0; i < this.freeListData.length; ++i) {
          o(i);
        }
      }
    }
  };
  _ctor.prototype.closeFreeList = function () {
    this.freeList.active = false;
  };
  _ctor.prototype.initMap = function (e, t) {
    var i = e.getChildByName("roll_node");
    for (var o = 0; o < t.map.length; ++o) {
      for (var n = 0; n < t.map[o].length; ++n) {
        var c = t.map[o][n];
        var l = i.getChildByName("line" + (o + 1)).getChildByName(n.toString()).getChildByName("card");
        10 == c && (c = 7);
        var r = $SBJN_config.SBJN_config.item_frame[c];
        l.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(r);
      }
    }
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bg", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "topView", undefined);
  cc__decorate([ccp_property(cc.PageView)], _ctor.prototype, "recordPage", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "lineFrame", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "leftBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rightBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeList", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.SBJN_BetDetail = exp_SBJN_BetDetail;