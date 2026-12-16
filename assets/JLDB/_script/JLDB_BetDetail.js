var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JLDB_BetDetail = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var $JLDB_config = require("JLDB_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_JLDB_BetDetail = function (e) {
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
    t.listNode = null;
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
  _ctor.prototype.show = function () {
    var e = this;
    this.node.active = true;
    this.recordPage.node.active = false;
    this.topView.active = false;
    var t = cc.winSize;
    var o = this.node.getChildByName("bg");
    o.x = t.width;
    var i = cc.moveBy(.15, cc.v2(-t.width, 0));
    var n = cc.callFunc(function () {
      e.initPage();
      e.recordPage.node.active = true;
      e.topView.active = true;
    });
    o.runAction(cc.sequence(i, n));
  };
  _ctor.prototype.hide = function () {
    var e = this;
    var t = cc.winSize;
    var o = this.node.getChildByName("bg");
    var i = cc.moveBy(.15, cc.v2(t.width, 0));
    var n = cc.callFunc(function () {
      e.node.removeFromParent();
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
      var o = n.detailData[e];
      var i = t.children[e];
      if (!i) {
        i = cc.instantiate(t.children[0]);
        n.recordPage.addPage(i);
      }
      i.active = true;
      var l = i.getChildByName("title");
      l.getChildByName("danhao").getComponent(cc.Label).string = n.order;
      l.getChildByName("bet").getComponent(cc.Label).string = "" + o.use.toFixed(2);
      l.getChildByName("yinli").getComponent(cc.Label).string = "" + (o.totalScore - o.use).toFixed(2);
      l.getChildByName("yue").getComponent(cc.Label).string = "" + o.user_gold.toFixed(2);
      l.getChildByName("des1").color = n.themeColor;
      l.getChildByName("des2").color = n.themeColor;
      l.getChildByName("des3").color = n.themeColor;
      l.getChildByName("des4").color = n.themeColor;
      var r = i.getChildByName("list").getComponent(cc.ScrollView).content;
      r.off("click");
      r.on("click", function () {
        var e = r.getChildByName("detail");
        for (var t = 0; t < e.childrenCount; ++t) {
          e.children[t].getChildByName("box").active = false;
        }
      });
      var c = r.getChildByName("top");
      c.children[1].active = c.children[0].active = o.round > 0;
      c.children[0].getComponent(cc.Label).string = "第" + o.round + "回合";
      c.children[0].color = n.themeColor;
      c.children[2].getComponent(cc.Label).string = "投注大小 " + o.bet;
      c.children[4].getComponent(cc.Label).string = "投注倍数 " + o.bei;
      n.initMap(r.getChildByName("card"), o);
      r.getChildByName("card").height = o.isfree > 0 ? 629 : 610;
      var a = o.reward;
      var s = r.getChildByName("noreward");
      var u = Object.keys(a);
      s.active = u.length <= 0;
      var d = r.getChildByName("goldmul");
      d.getComponent(cc.Label).string = "奖金倍数 x" + o.reward_bei;
      d.active = o.reward_bei > 0;
      r.getChildByName("mode").active = o.isfree && 0 == e;
      var h = r.getChildByName("detail");
      for (var p = 0; p < h.childrenCount; ++p) {
        h.children[p].active = false;
      }
      var m = 0;
      var g = 0;
      var f = function (e) {
        var t = Number(u[e]);
        var i = a[t];
        var l = h.children[m];
        l || ((l = cc.instantiate(h.children[0])).parent = h);
        l.active = true;
        l.name = "" + m;
        l.zIndex = u.length - m;
        l.y = -l.height * m - 20 - 3 * m;
        m == u.length - 1 && (g = Math.abs(l.y - l.height));
        l.getChildByName("gold").y = -29;
        var r = Number(t) + 1;
        var c = r.toString();
        r < 10 && (c = "0" + r);
        l.getChildByName("card").getChildByName("color").getComponent(cc.Sprite).spriteFrame = n.lineFrame.getSpriteFrame(r.toString());
        l.getChildByName("id").getComponent(cc.Label).string = c;
        if (i.Type != n.freeType) {
          l.getChildByName("tip").active = true;
          l.getChildByName("title").getComponent(cc.Label).string = {
            3: "三星连珠",
            4: "四星连珠",
            5: "五星连珠"
          }[i.lian];
          l.getChildByName("title").y = -26;
          l.getChildByName("title1").getComponent(cc.Label).string = i.tiao + "条中奖路";
          var s = l.getChildByName("box");
          s.off("click");
          s.on("click", function () {
            s.active = false;
          });
          s.active = false;
          var d = s.getChildByName("rule1");
          var p = s.getChildByName("rule").getComponent(cc.Label);
          var f = l.getChildByName("gold");
          var v = 0;
          if (o.reward_bei > 1) {
            p.string = "投注大小 x 投注倍数 x 符号赔付值 x 奖金倍数";
            d.getComponent(cc.Label).string = (o.bet / n.goldRate).toFixed(2) + " x " + o.bei + " x " + i.double + " x " + o.reward_bei;
            f.y = -29;
            v = o.bet * o.bei * i.double * o.reward_bei;
          } else {
            p.string = "投注大小 x 投注倍数 x 符号赔付值";
            d.getComponent(cc.Label).string = (o.bet / n.goldRate).toFixed(2) + " x " + o.bei + " x " + i.double;
            f.y = -48;
            v = o.bet * o.bei * i.double;
          }
          f.getComponent(cc.Label).string = "" + (v / n.goldRate).toFixed(2);
          var y = l.getChildByName("gold1");
          y.getComponent(cc.Label).string = (v / o.reward_bei / n.goldRate).toFixed(2) + " x " + o.reward_bei;
          y.active = o.reward_bei > 1;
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
        } else {
          l.getChildByName("box").off("click");
          l.off("click");
          l.getChildByName("box").active = false;
          l.getChildByName("tip").active = false;
          l.getChildByName("title1").getComponent(cc.Label).string = "";
          l.getChildByName("gold1").getComponent(cc.Label).string = "";
          l.getChildByName("title").getComponent(cc.Label).string = "x" + i.lian;
          l.getChildByName("gold").getComponent(cc.Label).string = i.tiao + " 次免费旋转";
          l.getChildByName("title").y = -48;
          l.getChildByName("gold").y = -48;
        }
        m++;
      };
      for (var v = 0; v < u.length; ++v) {
        f(v);
      }
      h.height = g;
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
        o.getComponent(cc.Label).string = "财富旋转: " + e.big_round + "/" + this.freeTotal + " ";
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
    var t;
    var o = [];
    var i = e.length;
    var n = e[0];
    var l = 0;
    var r = n.conscore;
    t = 1 == n.map_double.length ? n.map_double[0] : 1;
    var c = {
      use: r,
      map: n.map,
      score: n.score,
      totalScore: n.all_win,
      user_gold: n.user_gold,
      time: n.cur_time,
      bet: n.curgrade,
      bei: n.curdouble,
      line: n.line,
      reward: n.logo_info,
      isfree: n.free,
      map_double: n.map_double,
      reward_bei: t,
      big_round: 1
    };
    l += n.all_win - r;
    o.push(c);
    this.freeListData.push({
      des: "财富模式:1/" + i,
      get: l,
      page: 0
    });
    if (e[1]) {
      var a = o.length;
      for (var s = 1; s < e.length; ++s) {
        var u;
        var d = e[s];
        var h = 0;
        u = 3 == d.map_double.length ? d.map_double[0] + d.map_double[1] + d.map_double[2] : d.map_double[1] + d.map_double[2];
        var p = {
          use: 0,
          map: d.map,
          score: d.score,
          totalScore: d.all_win,
          user_gold: d.user_gold,
          bet: d.curgrade,
          bei: d.curdouble,
          time: d.cur_time,
          line: d.line,
          reward: d.logo_info,
          isfree: c.isfree,
          map_double: d.map_double,
          reward_bei: u,
          big_round: s + 1
        };
        o.push(p);
        h += d.all_win;
        this.freeListData.push({
          des: "财富模式:" + (s + 1) + "/" + i,
          get: h,
          page: a
        });
        a += d.map.length;
      }
    }
    this.freeTotal = i;
    this.pageCount = o.length;
    console.log("整理后的详情数据:", o);
    return o;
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
        this.detailData[this.pageIndex].freeTimes;
        var i = function (o) {
          var i = n.freeListData[o];
          var l = t.children[o];
          l || ((l = cc.instantiate(t.children[0])).parent = t);
          l.active = true;
          var r = o <= 0 ? n.themeColor : cc.color(255, 255, 255);
          l.children[0].getComponent(cc.Label).string = i.des;
          l.children[0].color = r;
          l.children[1].getComponent(cc.Label).string = (i.get / n.goldRate).toFixed(2);
          l.children[1].color = r;
          l.off("click");
          l.on("click", function () {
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
    var o = [-248, -310];
    var i = [-485, -547];
    var n = [-35, -12.5];
    var l = e.getChildByName("mask");
    var r = e.getChildByName("free");
    var c = e.getChildByName("normal");
    var s = e.getChildByName("bg");
    var u = s.getChildByName("free");
    var d = e.getChildByName("roll_node");
    var h = e.getChildByName("result_node");
    h.active = t.totalScore > 0;
    l.active = t.totalScore > 0;
    if (t.isfree > 0) {
      c.active = false;
      r.active = true;
      u.active = true;
      s.y = o[1];
      l.y = o[1];
      d.y = i[1];
      h.y = i[1];
      var p = r.getChildByName("mask").getChildByName("3");
      var m = r.getChildByName("mask").getChildByName("4");
      p.active = 3 == t.map_double.length;
      m.active = 4 == t.map_double.length;
      for (var g = 0; g < t.map_double.length; g++) {
        var f = t.map_double[g];
        if (3 == t.map_double.length) {
          p.getChildByName(g.toString()).getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(f);
          if (t.totalScore > 0) {
            p.getChildByName(g.toString()).y = n[1];
          } else {
            p.getChildByName(g.toString()).y = n[0];
          }
        } else {
          m.getChildByName(g.toString()).getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(f);
          if (t.totalScore > 0 && (1 == g || 2 == g)) {
            m.getChildByName(g.toString()).y = n[1];
          } else {
            m.getChildByName(g.toString()).y = n[0];
          }
        }
      }
    } else {
      c.active = true;
      r.active = false;
      u.active = false;
      s.y = o[0];
      l.y = o[0];
      d.y = i[0];
      h.y = i[0];
      p = c.getChildByName("1");
      m = c.getChildByName("2");
      p.active = 1 == t.map_double.length;
      m.active = 2 == t.map_double.length;
      for (g = 0; g < t.map_double.length; g++) {
        f = t.map_double[g];
        if (1 == t.map_double.length) {
          p.getChildByName(g.toString()).getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(f);
        } else {
          m.getChildByName(g.toString()).getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(f);
        }
      }
    }
    for (g = 0; g < t.map.length; ++g) {
      for (var v = 0; v < t.map[g].length; ++v) {
        var y = t.map[g][v];
        var C = d.getChildByName("line" + (g + 1)).getChildByName(v.toString()).getChildByName("card");
        f = $JLDB_config.JLDB_config.item_frame[y];
        C.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(f);
        (A = (_ = h.getChildByName("line" + (g + 1))).getChildByName(v.toString())).getChildByName("card").getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(f);
        A.active = false;
      }
    }
    var B = Object.keys(t.line);
    for (g = 0; g < B.length; g++) {
      var b = $JLDB_config.JLDB_config.line[Number(B[g])];
      for (var S = 0; S < $JLDB_config.JLDB_config.w; S++) {
        var _ = h.getChildByName("line" + (S + 1));
        for (var N = 0; N < _.childrenCount; N++) {
          if (N == b[S]) {
            var A;
            var L = (A = _.getChildByName(N.toString())).getChildByName("light");
            A.active = true;
            L.active = true;
          }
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
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "listNode", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.JLDB_BetDetail = exp_JLDB_BetDetail;