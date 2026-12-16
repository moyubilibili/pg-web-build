var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BJNTT_BetDetail = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var $BJNTT_config = require("BJNTT_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_BJNTT_BetDetail = function (e) {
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
      var l = o.getChildByName("list").getComponent(cc.ScrollView).content;
      l.off("click");
      l.on("click", function () {
        var e = l.getChildByName("detail");
        for (var t = 0; t < e.childrenCount; ++t) {
          e.children[t].getChildByName("box").active = false;
        }
      });
      var r = l.getChildByName("top");
      r.children[1].active = r.children[0].active = i.round > 0;
      r.children[0].getComponent(cc.Label).string = "第" + i.round + "回合";
      r.children[0].color = n.themeColor;
      r.children[2].getComponent(cc.Label).string = "投注大小 " + i.bet;
      r.children[4].getComponent(cc.Label).string = "投注倍数 " + i.bei;
      cc.find("card/bg/bg2", l).active = i.isfree;
      n.initMap(l.getChildByName("card"), i);
      var a = i.line;
      var s = i.score;
      var d = l.getChildByName("noreward");
      var u = Object.keys(a);
      var h = Object.keys(s);
      u.sort(function (e, t) {
        return t.localeCompare(e);
      });
      h.sort(function (e, t) {
        return t.localeCompare(e);
      });
      d.active = u.length <= 0;
      var p = l.getChildByName("goldmul");
      p.active = i.double > 1;
      p.getComponent(cc.Label).string = "比基尼奖金倍数 x" + i.double;
      var g = l.getChildByName("detail");
      for (var m = 0; m < g.childrenCount; ++m) {
        g.children[m].active = false;
      }
      var f = 0;
      var v = 0;
      var y = function (e) {
        var t = u[e];
        var o = a[t];
        var c = s[t];
        var l = 25 - Number(t);
        var r = g.children[f];
        r || ((r = cc.instantiate(g.children[0])).parent = g);
        r.active = true;
        r.name = "" + f;
        r.zIndex = u.length - f;
        r.y = -r.height * f - 20 - 3 * f;
        f == u.length - 1 && (v = Math.abs(r.y - r.height));
        var d = r.getChildByName("line");
        var h = r.getChildByName("card").getChildByName("color");
        if (Number(t) != n.freeType + 30) {
          r.getChildByName("card").getChildByName("duobao").active = false;
          var p = c / i.bet / i.bei;
          h.active = true;
          h.getComponent(cc.Sprite).spriteFrame = n.lineFrame.getSpriteFrame(l.toString());
          r.getChildByName("tip").active = true;
          r.getChildByName("title").getComponent(cc.Label).string = "";
          d.active = true;
          d.getComponent(cc.Label).string = "" + l.toString().padStart(2, "0");
          var m = r.getChildByName("box");
          m.off("click");
          m.on("click", function () {
            m.active = false;
          });
          m.active = false;
          var y = m.getChildByName("rule1");
          var B = m.getChildByName("rule");
          if (i.double > 1) {
            y.getComponent(cc.Label).string = i.bet + " x " + i.bei + " x " + p + " x " + i.double;
            B.getComponent(cc.Label).string = "投注大小 x 投注倍数 x 符号赔付值 x 奖金倍数";
          } else {
            y.getComponent(cc.Label).string = i.bet + " x " + i.bei + " x " + p;
            B.getComponent(cc.Label).string = "投注大小 x 投注倍数 x 符号赔付值";
          }
          var N = r.getChildByName("gold");
          N.y = i.double > 1 ? -29 : -48;
          N.getComponent(cc.Label).string = "" + (c * i.double / n.goldRate).toFixed(2);
          var T = r.getChildByName("gold1");
          T.active = i.double > 1;
          T.getComponent(cc.Label).string = (c / n.goldRate).toFixed(2) + " x " + i.double;
          r.off("click");
          r.on("click", function () {
            var e = r.getChildByName("box");
            if (e.active) {
              e.active = false;
            } else {
              for (var t = 0; t < g.childrenCount; ++t) {
                g.children[t].getChildByName("box").active = false;
              }
              e.active = true;
            }
          });
        } else {
          h.active = false;
          r.getChildByName("card").getChildByName("duobao").active = true;
          r.getChildByName("box").off("click");
          r.off("click");
          d.active = false;
          r.getChildByName("tip").active = false;
          r.getChildByName("gold1").getComponent(cc.Label).string = "";
          r.getChildByName("title").getComponent(cc.Label).string = "x " + o.lian;
          r.getChildByName("gold").getComponent(cc.Label).string = o.tiao + " 次免费旋转";
          r.getChildByName("gold").y = -48;
        }
        f++;
      };
      for (var B = 0; B < u.length; ++B) {
        y(B);
      }
      g.height = v;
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
    var c = o.conscore;
    var l = {
      use: c,
      map: o.map,
      score: o.score,
      user_gold: o.user_gold,
      time: o.cur_time,
      bet: o.curgrade,
      bei: o.curdouble,
      line: o.line,
      double: o.map_double,
      round: -1,
      isfree: false,
      big_round: 0,
      allwin: o.all_win
    };
    o.getfree > 0 && (l.line[this.freeType + 30] = {
      tiao: o.getfree,
      lian: o.free_logo
    });
    for (var r in o.score) {
      n += o.score[r];
    }
    n -= c;
    t.push(l);
    this.freeListData.push({
      des: "普通旋转",
      get: n,
      page: 0
    });
    if (e[1]) {
      var a = t.length;
      for (r = 1; r < e.length; ++r) {
        var s = e[r];
        var d = 0;
        var u = {
          use: 0,
          map: s.map,
          score: s.score,
          user_gold: s.user_gold,
          bet: s.curgrade,
          bei: s.curdouble,
          time: s.cur_time,
          line: s.line,
          double: s.map_double,
          round: -1,
          isfree: true,
          big_round: r,
          allwin: s.all_win
        };
        t.push(u);
        for (var h in s.score) {
          d += s.score[h];
        }
        d -= c;
        s.getfree > 0 && (u.line[this.freeType] = {
          tiao: s.getfree,
          lian: s.free_logo
        });
        this.freeListData.push({
          des: "免费旋转:" + r + "/" + i,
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
    var o = cc.find("mul", e);
    var n = cc.find("mul2", e);
    o.active = !t.isfree;
    n.active = t.isfree;
    var c = t.isfree ? n : o;
    var l = [0, 0, 0, 0, 0];
    var r = [0, 0, 0, 0, 0];
    for (var s = 0; s < t.map.length; ++s) {
      for (var d = 0; d < t.map[s].length; ++d) {
        if (t.map[s][d] == $BJNTT_config.BJNTT_config.item_type.wild) {
          l[s]++;
          r[s] = d;
        }
      }
    }
    var u = [];
    for (s = 0; s < l.length; s++) {
      var h = {
        count: 0,
        index: 0
      };
      h.count = l[s];
      h.index = r[s];
      u.push(h);
    }
    for (s = 0; s < c.childrenCount; s++) {
      var p = c.getChildByName("mul" + (s + 1));
      var g = p.getChildByName("bg");
      var m = p.getChildByName("num2");
      if (4 == u[s].count) {
        p.y = -110;
        g.opacity = 255;
        m.active = true;
      } else {
        p.y = -140;
        g.opacity = 160;
        m.active = false;
      }
    }
    for (s = 0; s < t.map.length; ++s) {
      for (d = 0; d < t.map[s].length; ++d) {
        var f = t.map[s][d];
        var v = (b = i.getChildByName("line" + (s + 1))).getChildByName(d.toString());
        var y = v.getChildByName("card");
        var B = v.getChildByName("baida");
        var N = v.getChildByName("text");
        y.active = f != $BJNTT_config.BJNTT_config.item_type.wild;
        N.active = f == $BJNTT_config.BJNTT_config.item_type.wild;
        B.active = f == $BJNTT_config.BJNTT_config.item_type.wild;
        v.active = true;
        if (f == $BJNTT_config.BJNTT_config.item_type.wild) {
          B.y = -78;
        } else {
          var T = $BJNTT_config.BJNTT_config.item_frame[f];
          y.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(T);
        }
      }
    }
    for (s = 0; s < u.length; s++) {
      var C = u[s];
      var b = i.getChildByName("line" + (s + 1));
      switch (C.count) {
        case 1:
          C.index < 2 && (b.getChildByName("0").getChildByName("baida").y = -435);
          break;
        case 2:
          if (C.index < 2) {
            b.getChildByName("0").getChildByName("baida").y = -317;
            b.getChildByName("1").active = false;
          }
          break;
        case 3:
          if (C.index < 3) {
            b.getChildByName("0").getChildByName("baida").y = -197;
            b.getChildByName("1").active = false;
            b.getChildByName("2").active = false;
          }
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
exports.BJNTT_BetDetail = exp_BJNTT_BetDetail;