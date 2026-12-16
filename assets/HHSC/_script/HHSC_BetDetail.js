var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.HHSC_BetDetail = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var $HHSC_config = require("HHSC_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_HHSC_BetDetail = function (e) {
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
    var r = cc.callFunc(function () {
      t.recordPage.node.active = true;
      t.topView.active = true;
      e && e();
    });
    o.runAction(cc.sequence(n, r));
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
    var o = function (e) {
      var i = n.detailData[e];
      var o = t.children[e];
      if (!o) {
        o = cc.instantiate(t.children[0]);
        n.recordPage.addPage(o);
      }
      o.active = true;
      var r = o.getChildByName("title");
      r.getChildByName("danhao").getComponent(cc.Label).string = n.order;
      r.getChildByName("bet").getComponent(cc.Label).string = "" + i.use.toFixed(2);
      r.getChildByName("yinli").getComponent(cc.Label).string = "" + (i.score - i.use).toFixed(2);
      r.getChildByName("yue").getComponent(cc.Label).string = "" + i.user_gold.toFixed(2);
      r.getChildByName("des1").color = n.themeColor;
      r.getChildByName("des2").color = n.themeColor;
      r.getChildByName("des3").color = n.themeColor;
      r.getChildByName("des4").color = n.themeColor;
      var c = o.getChildByName("list").getComponent(cc.ScrollView).content;
      c.off("click");
      c.on("click", function () {
        var e = c.getChildByName("detail");
        for (var t = 0; t < e.childrenCount; ++t) {
          e.children[t].getChildByName("box").active = false;
        }
      });
      var l = c.getChildByName("top");
      l.children[0].active = false;
      l.children[1].active = false;
      l.children[2].getComponent(cc.Label).string = "投注大小 " + i.bet;
      l.children[4].getComponent(cc.Label).string = "投注倍数 " + i.bei;
      n.initMap(c.getChildByName("card"), i);
      var a = i.line;
      var s = i.reward;
      var u = c.getChildByName("noreward");
      var d = Object.keys(a);
      var p = Object.keys(s);
      d.sort(function (e, t) {
        return t.localeCompare(e);
      });
      p.sort(function (e, t) {
        return t.localeCompare(e);
      });
      u.active = d.length <= 0;
      c.getChildByName("fuNiu").active = d.length <= 0 && i.isfu;
      c.getChildByName("goldmul").active = i.isall;
      var h = c.getChildByName("detail");
      for (var g = 0; g < h.childrenCount; ++g) {
        h.children[g].active = false;
      }
      var m = 0;
      var f = 0;
      var v = function (e) {
        var t = d[e];
        var o = a[t];
        var r = s[t];
        var c = 5 - Number(t);
        var l = h.children[m];
        l || ((l = cc.instantiate(h.children[0])).parent = h);
        l.active = true;
        l.name = "" + m;
        l.zIndex = d.length - m;
        l.y = -l.height * m - 20 - 3 * m;
        m == d.length - 1 && (f = Math.abs(l.y - l.height));
        l.getChildByName("card").getChildByName("color").getComponent(cc.Sprite).spriteFrame = n.lineFrame.getSpriteFrame(c.toString());
        l.getChildByName("tip").active = true;
        l.getChildByName("title").active = false;
        var u = l.getChildByName("box");
        u.off("click");
        u.on("click", function () {
          u.active = false;
        });
        u.active = false;
        var p = u.getChildByName("rule1");
        var g = u.getChildByName("rule");
        var v = l.getChildByName("gold");
        var y = l.getChildByName("gold1");
        y.active = i.isall;
        if (i.isall) {
          g.getComponent(cc.Label).string = "投注大小 x 投注倍数 x 符号赔付值 x 奖金倍数";
          p.getComponent(cc.Label).string = i.bet + " x " + i.bei + " x " + r.double + " x 10";
          y.getComponent(cc.Label).string = (o / 10 / n.goldRate).toFixed(2) + " x 10";
          v.y = -29;
        } else {
          g.getComponent(cc.Label).string = "投注大小 x 投注倍数 x 符号赔付值 ";
          p.getComponent(cc.Label).string = i.bet + " x " + i.bei + " x " + r.double;
          v.y = -48;
        }
        l.getChildByName("line").getComponent(cc.Label).string = "" + c.toString().padStart(2, "0");
        v.getComponent(cc.Label).string = "" + (o / n.goldRate).toFixed(2);
        l.off("click");
        l.on("click", function () {
          var e = l.getChildByName("box");
          if (e.active) {
            e.active = false;
          } else {
            for (var t = 0; t < h.childrenCount; ++t) {
              h.children[t].getChildByName("box").active = false;
            }
            e.active = true;
          }
        });
        m++;
      };
      for (var y = 0; y < d.length; y++) {
        v(y);
      }
      h.height = f;
    };
    var n = this;
    for (i = 0; i < this.pageCount; ++i) {
      o(i);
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
      if (e.isfu && this.freeTotal > 0) {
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
    var r = o.conscore;
    var c = {
      use: r,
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
    n += o.win - r;
    t.push(c);
    this.freeListData.push({
      des: "普通旋转",
      get: n,
      page: 0
    });
    if (e[1]) {
      var l = t.length;
      for (var a = 1; a < e.length; ++a) {
        var s = e[a];
        var u = 0;
        var d = {
          use: 0,
          map: s.map,
          score: s.win,
          user_gold: s.user_gold,
          bet: s.curgrade,
          bei: s.curdouble,
          time: s.cur_time,
          line: s.line,
          reward: s.logo_info,
          isfu: c.isfu,
          isall: c.isall,
          big_round: a
        };
        t.push(d);
        u += s.win;
        this.freeListData.push({
          des: "重新旋转:" + a + "/" + i,
          get: u,
          page: l
        });
        l += s.map.length;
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
          var r = t.children[i];
          r || ((r = cc.instantiate(t.children[0])).parent = t);
          r.active = true;
          var c = i <= 0 ? n.themeColor : cc.color(255, 255, 255);
          r.children[0].getComponent(cc.Label).string = o.des;
          r.children[0].color = c;
          r.children[1].getComponent(cc.Label).string = (o.get / n.goldRate).toFixed(2);
          r.children[1].color = c;
          r.off("click");
          r.on("click", function () {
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
    var o = Object.keys(t.line);
    var n = $HHSC_config.HHSC_config.line;
    for (var r = 0; r < t.map.length; ++r) {
      for (var c = 0; c < t.map[r].length; ++c) {
        var l = t.map[r][c];
        var s = i.getChildByName("line" + (r + 1)).getChildByName(c.toString());
        var u = s.getChildByName("card");
        var d = s.getChildByName("bg");
        var p = s.getChildByName("bg2");
        d.active = false;
        p.active = false;
        for (var h = 0; h < o.length; h++) {
          if (c == n[n.length - Number(o[h]) - 1][r] - 1) {
            d.active = true;
            p.active = false;
          }
        }
        var g = $HHSC_config.HHSC_config.item_frame[l];
        u.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(g);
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
exports.HHSC_BetDetail = exp_HHSC_BetDetail;