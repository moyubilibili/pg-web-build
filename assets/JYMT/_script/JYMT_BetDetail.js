var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JYMT_BetDetail = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var $JYMT_config = require("JYMT_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_JYMT_BetDetail = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.bg = null;
    t.topView = null;
    t.recordPage = null;
    t.cardFrame = null;
    t.specialFrame = null;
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
    var o = function (e) {
      var i = n.detailData[e];
      var o = t.children[e];
      if (!o) {
        o = cc.instantiate(t.children[0]);
        n.recordPage.addPage(o);
      }
      o.active = true;
      var c = o.getChildByName("title");
      c.getChildByName("danhao").getComponent(cc.Label).string = n.order;
      c.getChildByName("bet").getComponent(cc.Label).string = "" + i.use.toFixed(2);
      c.getChildByName("yinli").getComponent(cc.Label).string = "" + (i.allwin - i.use).toFixed(2);
      c.getChildByName("yue").getComponent(cc.Label).string = "" + i.user_gold.toFixed(2);
      c.getChildByName("des1").color = n.themeColor;
      c.getChildByName("des2").color = n.themeColor;
      c.getChildByName("des3").color = n.themeColor;
      c.getChildByName("des4").color = n.themeColor;
      var r = o.getChildByName("list").getComponent(cc.ScrollView).content;
      r.off("click");
      r.on("click", function () {
        var e = r.getChildByName("detail");
        for (var t = 0; t < e.childrenCount; ++t) {
          e.children[t].getChildByName("box").active = false;
        }
      });
      var l = r.getChildByName("top");
      l.children[1].active = l.children[0].active = i.round > 0;
      l.children[0].getComponent(cc.Label).string = "第" + i.round + "回合";
      l.children[0].color = n.themeColor;
      l.children[2].getComponent(cc.Label).string = "投注大小 " + i.bet;
      l.children[4].getComponent(cc.Label).string = "投注倍数 " + i.bei;
      cc.find("card/bg/bg2", r).active = i.isfree;
      n.initMap(r.getChildByName("card"), i);
      var s = i.reward;
      var d = r.getChildByName("noreward");
      var u = Object.keys(s);
      d.active = u.length <= 0;
      r.getChildByName("goldmul").active = false;
      var h = r.getChildByName("detail");
      for (var p = 0; p < h.childrenCount; ++p) {
        h.children[p].active = false;
      }
      if (i.isfree) {
        u.sort(n.freeSort);
      } else {
        u.sort(n.customSort);
      }
      var g = 0;
      var f = 0;
      var m = function (e) {
        var t = Number(u[e]);
        var o = s[t];
        var c = h.children[g];
        c || ((c = cc.instantiate(h.children[0])).parent = h);
        c.active = true;
        c.name = "" + g;
        c.zIndex = u.length - g;
        c.y = -c.height * g - 20 - 3 * g;
        g == u.length - 1 && (f = Math.abs(c.y - c.height));
        var r = c.getChildByName("card").getChildByName("color");
        if (20 == t) {
          c.getChildByName("card").getChildByName("bg").active = true;
          var l = $JYMT_config.JYMT_config.item_frame[$JYMT_config.JYMT_config.item_type.duobao];
          var d = "";
          if (o.free) {
            l = $JYMT_config.JYMT_config.item_frame[$JYMT_config.JYMT_config.item_type.free];
            d = "+";
          }
          r.getComponent(cc.Sprite).spriteFrame = n.specialFrame.getSpriteFrame(l);
          r.scale = .4;
          c.getChildByName("card").active = true;
          c.getChildByName("change").active = false;
          c.getChildByName("box").off("click");
          c.off("click");
          c.getChildByName("tip").active = false;
          c.getChildByName("title1").getComponent(cc.Label).string = "";
          c.getChildByName("title").getComponent(cc.Label).string = "x" + o.lian;
          c.getChildByName("gold").getComponent(cc.Label).string = "";
          c.getChildByName("title").y = -48;
          c.getChildByName("title2").y = -48;
          c.getChildByName("title2").getComponent(cc.Label).string = d + (i.getfree + " 次免费旋转");
          c.getChildByName("title3").getComponent(cc.Label).string = "";
        } else if (21 == t) {
          c.getChildByName("card").active = false;
          c.getChildByName("change").active = true;
          l = $JYMT_config.JYMT_config.item_frame[i.free_icon];
          cc.find("change/color", c).getComponent(cc.Sprite).spriteFrame = n.cardFrame.getSpriteFrame(l);
          c.getChildByName("box").off("click");
          c.off("click");
          c.getChildByName("tip").active = false;
          c.getChildByName("title1").getComponent(cc.Label).string = "";
          c.getChildByName("title").getComponent(cc.Label).string = "";
          c.getChildByName("gold").getComponent(cc.Label).string = "";
          c.getChildByName("title2").getComponent(cc.Label).string = "特殊符号";
          if (i.isfree) {
            c.getChildByName("title2").y = -29;
            c.getChildByName("title3").getComponent(cc.Label).string = o.tiao + " 个符号已被转化";
          } else {
            c.getChildByName("title2").y = -48;
            c.getChildByName("title3").getComponent(cc.Label).string = "";
          }
        } else {
          var p = i.score[t];
          c.getChildByName("card").getChildByName("bg").active = t == n.freeType;
          l = $JYMT_config.JYMT_config.item_frame[t];
          if (t == $JYMT_config.JYMT_config.item_type.duobao) {
            r.getComponent(cc.Sprite).spriteFrame = n.specialFrame.getSpriteFrame(l);
            r.scale = .4;
          } else {
            10 == t && (l = "h_pendant");
            r.getComponent(cc.Sprite).spriteFrame = n.cardFrame.getSpriteFrame(l);
            r.scale = .8;
          }
          c.getChildByName("card").active = true;
          c.getChildByName("change").active = false;
          c.getChildByName("tip").active = true;
          c.getChildByName("title").getComponent(cc.Label).string = {
            3: "三星连珠",
            4: "四星连珠",
            5: "五星连珠",
            6: "六星连珠"
          }[o.lian];
          c.getChildByName("title").y = -26;
          c.getChildByName("title1").getComponent(cc.Label).string = o.tiao + "条中奖路";
          c.getChildByName("title2").getComponent(cc.Label).string = "";
          c.getChildByName("title3").getComponent(cc.Label).string = "";
          var m = c.getChildByName("box");
          m.off("click");
          m.on("click", function () {
            m.active = false;
          });
          m.active = false;
          m.getChildByName("rule1").getComponent(cc.Label).string = i.bet + " x " + i.bei + " x " + o.double + " x " + o.tiao;
          var v = p;
          c.getChildByName("gold").getComponent(cc.Label).string = "" + (v / n.goldRate).toFixed(2);
          c.off("click");
          c.on("click", function () {
            var e = c.getChildByName("box");
            if (e.active) {
              e.active = false;
            } else {
              for (var t = 0; t < h.childrenCount; ++t) {
                h.children[t].getChildByName("box").active = false;
              }
              e.active = true;
            }
          });
          if (t == n.freeType) {
            c.getChildByName("title1").getComponent(cc.Label).string = "";
            c.getChildByName("title").getComponent(cc.Label).string = "x" + o.lian;
            c.getChildByName("title").y = -48;
          }
        }
        g++;
      };
      for (var v = 0; v < u.length; ++v) {
        m(v);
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
      if (e.isfree) {
        i.getComponent(cc.Label).string = "免费旋转: " + e.big_round + "/" + this.freeTotal + " ";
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
    for (var c in o.score) {
      n += o.score[c];
    }
    var r = o.conscore;
    var l = {
      use: r,
      map: o.map,
      score: o.score,
      user_gold: o.user_gold,
      time: o.cur_time,
      bet: o.curgrade,
      bei: o.curdouble,
      line: o.logo_line,
      reward: o.logo_info,
      round: -1,
      isfree: false,
      big_round: 0,
      free_icon: o.free_coin,
      getfree: o.getfree,
      allwin: n
    };
    n -= r;
    if (o.getfree > 0) {
      l.reward[20] = {
        tiao: o.getfree,
        lian: o.free_logo,
        free: false
      };
      l.reward[21] = {
        tiao: this.getChangeCount(o.map, o.free_coin),
        change: true
      };
    }
    t.push(l);
    this.freeListData.push({
      des: "普通旋转",
      get: n,
      page: 0
    });
    if (e[1]) {
      var a = t.length;
      for (c = 1; c < e.length; ++c) {
        var s = e[c];
        var d = 0;
        for (var u in s.score) {
          d += s.score[u];
        }
        var h = {
          use: 0,
          map: s.map,
          score: s.score,
          user_gold: s.user_gold,
          bet: s.curgrade,
          bei: s.curdouble,
          time: s.cur_time,
          line: s.logo_line,
          reward: s.logo_info,
          round: -1,
          isfree: true,
          big_round: c,
          free_icon: s.free_coin,
          getfree: s.getfree,
          allwin: d
        };
        t.push(h);
        d -= r;
        h.reward[21] = {
          tiao: this.getChangeCount(s.map, s.free_coin),
          change: true
        };
        s.getfree > 0 && (h.reward[20] = {
          tiao: s.getfree,
          lian: s.free_logo,
          free: true
        });
        this.freeListData.push({
          des: "免费旋转:" + c + "/" + i,
          get: d,
          page: a
        });
        a += s.map.length;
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
          var r = i <= 0 ? n.themeColor : cc.color(255, 255, 255);
          c.children[0].getComponent(cc.Label).string = o.des;
          c.children[0].color = r;
          c.children[1].getComponent(cc.Label).string = (o.get / n.goldRate).toFixed(2);
          c.children[1].color = r;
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
    var i = cc.find("bg/roll_node", e);
    for (var o = 0; o < t.map.length; ++o) {
      for (var n = 0; n < t.map[o].length; ++n) {
        var c = t.map[o][n];
        var r = i.getChildByName("line" + (o + 1)).getChildByName(n.toString());
        var l = r.getChildByName("card");
        var s = r.getChildByName("wild");
        var d = r.getChildByName("duobao");
        l.active = c != $JYMT_config.JYMT_config.item_type.wild && c != $JYMT_config.JYMT_config.item_type.duobao;
        s.active = c == $JYMT_config.JYMT_config.item_type.wild;
        d.active = c == $JYMT_config.JYMT_config.item_type.duobao;
        var u = s.getChildByName("light");
        if (c == $JYMT_config.JYMT_config.item_type.wild) {
          u.active = false;
        } else if (c == $JYMT_config.JYMT_config.item_type.duobao) {
          var h = d.getChildByName("New Sprite").getComponent(cc.Sprite);
          var p = t.isfree ? "s_plusone" : "s_scatter";
          h.spriteFrame = this.specialFrame.getSpriteFrame(p);
        }
        if (l.active) {
          p = $JYMT_config.JYMT_config.item_frame[c];
          10 == c && (p = "h_pendant");
          if (o >= 1 && o <= 4 && c == t.free_icon && t.isfree) {
            s.active = true;
            u.active = true;
          } else {
            l.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(p);
          }
        }
      }
    }
  };
  _ctor.prototype.getChangeCount = function (e, t) {
    var i = 0;
    for (var o = 1; o < e.length - 1; o++) {
      for (var n = 0; n < e[o].length; n++) {
        e[o][n] == t && i++;
      }
    }
    return i;
  };
  _ctor.prototype.customSort = function (e, t) {
    if ("21" === e) {
      return 1;
    } else if ("20" === e) {
      return 1;
    } else if ("1" === e) {
      return 1;
    } else if ("21" === t) {
      return -1;
    } else if ("20" === t) {
      return -1;
    } else if ("1" === t) {
      return -1;
    } else {
      return Number(e) - Number(t);
    }
  };
  _ctor.prototype.freeSort = function (e, t) {
    if ("21" === e) {
      return -1;
    } else if ("20" === e) {
      return 1;
    } else if ("1" === e) {
      return 1;
    } else if ("21" === t) {
      return 1;
    } else if ("20" === t) {
      return -1;
    } else if ("1" === t) {
      return -1;
    } else {
      return Number(e) - Number(t);
    }
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bg", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "topView", undefined);
  cc__decorate([ccp_property(cc.PageView)], _ctor.prototype, "recordPage", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "specialFrame", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "leftBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rightBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeList", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.JYMT_BetDetail = exp_JYMT_BetDetail;