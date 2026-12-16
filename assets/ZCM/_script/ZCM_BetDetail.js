var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.XBHJC_BetDetail = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var $ZCM_config = require("ZCM_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_XBHJC_BetDetail = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.bg = null;
    t.topView = null;
    t.recordPage = null;
    t.cardFrame = null;
    t.backFrame = null;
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
      l.children[1].active = l.children[0].active = i.round > 0;
      l.children[0].getComponent(cc.Label).string = "第" + i.round + "回合";
      l.children[0].color = n.themeColor;
      l.children[2].getComponent(cc.Label).string = "投注大小 " + i.bet;
      l.children[4].getComponent(cc.Label).string = "投注倍数 " + i.bei;
      n.initMap(c.getChildByName("card"), i);
      var s = i.reward;
      var d = c.getChildByName("noreward");
      var u = Object.keys(s);
      d.active = u.length <= 0;
      var h = c.getChildByName("goldmul");
      h.getComponent(cc.Label).string = "奖金倍数 x" + i.reward_bei;
      h.active = i.reward_bei > 1;
      var p = c.getChildByName("neko");
      p.active = i.isfree ? i.reward_bei > 2 : i.reward_bei > 1;
      p.getChildByName("gold").getComponent(cc.Label).string = "+" + (Math.floor(i.reward_bei / 2) - (i.isfree ? 1 : 0));
      var g = c.getChildByName("detail");
      for (var m = 0; m < g.childrenCount; ++m) {
        g.children[m].active = false;
      }
      var f = 0;
      var v = 0;
      var y = function (e) {
        var t = Number(u[e]);
        var o = s[t];
        var r = g.children[f];
        r || ((r = cc.instantiate(g.children[0])).parent = g);
        r.active = true;
        r.name = "" + f;
        r.zIndex = u.length - f;
        r.y = -r.height * f - 20 - 3 * f;
        f == u.length - 1 && (v = Math.abs(r.y - r.height));
        var c = r.getChildByName("card").getChildByName("color");
        var l = $ZCM_config.ZCM_config.item_frame[t];
        t == n.freeType && (l = "s_scatter_1");
        c.getComponent(cc.Sprite).spriteFrame = n.cardFrame.getSpriteFrame(l);
        if (t != n.freeType) {
          r.getChildByName("tip").active = true;
          r.getChildByName("title").getComponent(cc.Label).string = {
            3: "三星连珠",
            4: "四星连珠",
            5: "五星连珠",
            6: "六星连珠"
          }[o.lian];
          r.getChildByName("title").y = -26;
          r.getChildByName("title1").getComponent(cc.Label).string = o.tiao + "条中奖路";
          var d = r.getChildByName("box");
          d.off("click");
          d.on("click", function () {
            d.active = false;
          });
          d.active = false;
          d.getChildByName("rule1").getComponent(cc.Label).string = i.bet + " x " + i.bei + " x " + o.double + " x " + o.tiao + " x " + i.reward_bei;
          var h = r.getChildByName("gold");
          h.y = -29;
          var p = i.bet * i.bei * o.double * o.tiao * i.reward_bei;
          h.getComponent(cc.Label).string = "" + (p / n.goldRate).toFixed(2);
          r.getChildByName("gold1").getComponent(cc.Label).string = (p / i.reward_bei / n.goldRate).toFixed(2) + " x " + i.reward_bei;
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
          r.getChildByName("box").off("click");
          r.off("click");
          r.getChildByName("tip").active = false;
          r.getChildByName("title1").getComponent(cc.Label).string = "";
          r.getChildByName("gold1").getComponent(cc.Label).string = "";
          r.getChildByName("title").getComponent(cc.Label).string = "x" + o.lian;
          r.getChildByName("gold").getComponent(cc.Label).string = o.tiao + " 次免费旋转";
          r.getChildByName("title").y = -48;
          r.getChildByName("gold").y = -48;
        }
        f++;
      };
      for (var C = 0; C < u.length; ++C) {
        y(C);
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
    for (var r = 0; r < o.map.length; ++r) {
      var c = r <= 0 ? o.conscore : 0;
      var l = {
        use: c,
        map: o.map[r],
        score: o.score[r],
        disappear: o.disappear[r],
        user_gold: o.cur_gold[r],
        time: o.cur_time[r],
        bet: o.curgrade,
        bei: o.curdouble,
        reward_bei: o.double_arr[r],
        reward: o.logo_info[r],
        round: o.map.length > 1 ? r + 1 : -1,
        isfree: false,
        big_round: 0
      };
      r == o.map.length - 1 && o.getfree > 0 && (l.reward[this.freeType] = {
        tiao: o.getfree,
        lian: o.free_logo
      });
      n += o.score[r] - c;
      t.push(l);
    }
    this.freeListData.push({
      des: "普通旋转",
      get: n,
      page: 0
    });
    if (e[1]) {
      var a = t.length;
      for (var s = 1; s < e.length; ++s) {
        var d = e[s];
        var u = 0;
        for (var h = 0; h < d.map.length; ++h) {
          l = {
            use: 0,
            map: d.map[h],
            score: d.score[h],
            disappear: d.disappear[h],
            user_gold: d.cur_gold[h],
            bet: d.curgrade,
            bei: d.curdouble,
            time: d.cur_time[h],
            reward_bei: d.double_arr[h],
            reward: d.logo_info[h],
            round: d.map.length > 1 ? h + 1 : -1,
            isfree: true,
            big_round: s
          };
          t.push(l);
          u += d.score[h];
          h == d.map.length - 1 && d.getfree > 0 && (l.reward[this.freeType] = {
            tiao: d.getfree,
            lian: d.free_logo
          });
        }
        this.freeListData.push({
          des: "免费旋转:" + s + "/" + i,
          get: u,
          page: a
        });
        a += d.map.length;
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
    var i = [];
    var o = [0, 52, 104, 156];
    for (var n = 0; n < t.map.length; ++n) {
      var r = t.map[n];
      i[n] = [];
      var c = 0;
      for (var l = 0; l < r.length; ++l) {
        if ((h = r[l]) > 1e3) {
          i[n][l + c] = h;
          var s = Math.floor(h / 1e3);
          var d = h % 1e3;
          d %= 100;
          for (var u = 1; u < s; u++) {
            i[n][l + c + u] = d;
          }
          c = c + s - 1;
        } else {
          i[n][l + c] = h;
        }
      }
    }
    for (n = 0; n < i.length; ++n) {
      for (l = 0; l < i[n].length; ++l) {
        var h = i[n][l];
        var p = (r = e.getChildByName("line" + (n + 1))).getChildByName(l.toString());
        var g = p.getChildByName("card");
        var m = p.getChildByName("special");
        var f = p.getChildByName("gold");
        var v = p.getChildByName("silver");
        c = 1;
        h > 1e3 && (c = Math.floor(h / 1e3));
        f.active = 2 == Math.floor(h / 100) && !this.isSpecail(h % 100);
        v.active = 1 == Math.floor(h / 100) && !this.isSpecail(h % 100);
        m.active = this.isSpecail(h % 100);
        g.active = !this.isSpecail(h % 100);
        h %= 100;
        if (m.active) {
          var y = $ZCM_config.ZCM_config.item_frame[h];
          m.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(y + c);
          m.y = o[c - 1];
        } else if (g.active) {
          var C = g.getChildByName("color");
          y = $ZCM_config.ZCM_config.item_frame[h];
          h == $ZCM_config.ZCM_config.item_type.cat && c > 1 && (y += "_b");
          C.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(y);
          var _ = $ZCM_config.ZCM_config.item_back[h];
          g.getComponent(cc.Sprite).spriteFrame = this.backFrame.getSpriteFrame(_ + c);
        }
        f.active && (f.getComponent(cc.Sprite).spriteFrame = this.backFrame.getSpriteFrame("s_gold_" + c));
        v.active && (v.getComponent(cc.Sprite).spriteFrame = this.backFrame.getSpriteFrame("s_silver_" + c));
      }
    }
  };
  _ctor.prototype.isSpecail = function (e) {
    var t = $ZCM_config.ZCM_config.item_type;
    var i = [t.baida, t.free];
    var o = false;
    for (var n = 0; n < i.length; ++n) {
      if (e == i[n]) {
        o = true;
        break;
      }
    }
    return o;
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bg", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "topView", undefined);
  cc__decorate([ccp_property(cc.PageView)], _ctor.prototype, "recordPage", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "backFrame", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "leftBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rightBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeList", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.XBHJC_BetDetail = exp_XBHJC_BetDetail;