var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.YZJR_BetDetail = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var $YZJR_config = require("YZJR_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_YZJR_BetDetail = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.bg = null;
    t.topView = null;
    t.recordPage = null;
    t.cardFrame = null;
    t.backFrame = null;
    t.lcardFrame = null;
    t.leftBtn = null;
    t.rightBtn = null;
    t.freeList = null;
    t.jiubei = [];
    t.listNode = null;
    t.verifyNode = null;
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
    t.freeAgain = false;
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
    var a = cc.callFunc(function () {
      t.recordPage.node.active = true;
      t.topView.active = true;
      e && e();
    });
    o.runAction(cc.sequence(n, a));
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
    cc.find("bg/top/close", this.node).getComponent(cc.Button).normalColor = this.themeColor;
    var o = function (e) {
      var i = n.detailData[e];
      var o = t.children[e];
      if (!o) {
        o = cc.instantiate(t.children[0]);
        n.recordPage.addPage(o);
      }
      o.active = true;
      var a = o.getChildByName("title");
      a.getChildByName("danhao").getComponent(cc.Label).string = n.order;
      a.getChildByName("bet").getComponent(cc.Label).string = i.use.toFixed(2);
      a.getChildByName("yinli").getComponent(cc.Label).string = "" + (i.score - i.use).toFixed(2);
      a.getChildByName("yue").getComponent(cc.Label).string = "" + i.user_gold.toFixed(2);
      a.getChildByName("des1").color = n.themeColor;
      a.getChildByName("des2").color = n.themeColor;
      a.getChildByName("des3").color = n.themeColor;
      a.getChildByName("des4").color = n.themeColor;
      var r = o.getChildByName("list").getComponent(cc.ScrollView).content;
      r.off("click");
      r.on("click", function () {
        var e = r.getChildByName("detail");
        for (var t = 0; t < e.childrenCount; ++t) {
          e.children[t].getChildByName("box").active = false;
        }
      });
      var c = r.getChildByName("top");
      c.children[1].active = c.children[0].active = i.round > 1;
      c.children[0].getComponent(cc.Label).string = "第" + (i.round + 1) + "回合";
      c.children[0].color = n.themeColor;
      c.children[2].getComponent(cc.Label).string = "投注大小 " + i.bet;
      c.children[4].getComponent(cc.Label).string = "投注倍数 " + i.bei;
      n.initMap(r.getChildByName("card"), i);
      var l = i.reward;
      var u = r.getChildByName("noreward");
      var d = Object.keys(l);
      u.active = d.length <= 0;
      var h = r.getChildByName("goldmul");
      h.getComponent(cc.Label).string = "奖金倍数 x" + i.reward_bei;
      h.active = i.reward_bei > 1;
      var p = r.getChildByName("goldmul2");
      p.getComponent(cc.Label).string = "奖金倍数 x" + i.reward_bei;
      p.active = false;
      var m = r.getChildByName("detail");
      for (var g = 0; g < m.childrenCount; ++g) {
        m.children[g].active = false;
      }
      var f = 0;
      var v = 0;
      var y = function (e) {
        var t = Number(d[e]);
        var o = l[t];
        var a = m.children[f];
        a || ((a = cc.instantiate(m.children[0])).parent = m);
        a.active = true;
        a.name = "" + f;
        a.zIndex = d.length - f;
        a.y = -a.height * f - 20 - 3 * f;
        f == d.length - 1 && (v = Math.abs(a.y - a.height));
        var r = a.getChildByName("card").getChildByName("color");
        var c = $YZJR_config.YZJR_config.item_frame[t];
        r.getComponent(cc.Sprite).spriteFrame = n.lcardFrame.getSpriteFrame(c);
        if (Number(t) != n.freeType) {
          a.getChildByName("tip").active = true;
          a.getChildByName("title").y = -26;
          a.getChildByName("gold").y = -26;
          a.getChildByName("title").getComponent(cc.Label).string = {
            3: "三星连珠",
            4: "四星连珠",
            5: "五星连珠",
            6: "六星连珠",
            7: "七星连珠"
          }[o.lian];
          a.getChildByName("title1").getComponent(cc.Label).string = o.tiao + "条中奖路";
          var u = a.getChildByName("box");
          u.off("click");
          u.on("click", function () {
            u.active = false;
          });
          u.active = false;
          var h = u.getChildByName("rule1");
          var p = u.getChildByName("rule").getComponent(cc.Label);
          if (i.reward_bei > 1) {
            p.string = "投注大小 x 投注倍数 x 符号赔付值 x 中奖路 x 奖金倍数";
            h.getComponent(cc.Label).string = i.bet + " x " + i.bei + " x " + o.double + " x " + o.tiao + " x " + i.reward_bei;
            u.height = 138;
            h.y = -38;
          } else {
            p.string = "投注大小 x 投注倍数 x 符号赔付值 x 中奖路";
            h.getComponent(cc.Label).string = i.bet + " x " + i.bei + " x " + o.double + " x " + o.tiao;
            u.height = 86;
            h.y = -15;
          }
          var g = a.getChildByName("gold");
          var y = i.bet * i.bei * o.double * o.tiao * i.reward_bei;
          g.getComponent(cc.Label).string = "" + (y / n.goldRate).toFixed(2);
          var C = a.getChildByName("gold1");
          C.getComponent(cc.Label).string = (y / i.reward_bei / n.goldRate).toFixed(2) + " x " + i.reward_bei;
          if (i.reward_bei > 1) {
            C.active = true;
            g.y = -26;
          } else {
            C.active = false;
            g.y = -48;
          }
          a.off("click");
          a.on("click", function () {
            var e = a.getChildByName("box");
            if (e.active) {
              e.active = false;
            } else {
              for (var t = 0; t < m.childrenCount; ++t) {
                m.children[t].getChildByName("box").active = false;
              }
              e.active = true;
            }
          });
        } else {
          a.getChildByName("box").off("click");
          a.off("click");
          a.getChildByName("tip").active = false;
          a.getChildByName("title1").getComponent(cc.Label).string = "";
          a.getChildByName("gold1").getComponent(cc.Label).string = "";
          a.getChildByName("title").getComponent(cc.Label).string = "x" + o.lian;
          a.getChildByName("gold").getComponent(cc.Label).string = n.freeAgain ? "+" + o.tiao + " 次免费旋转" : o.tiao + " 次免费旋转";
          a.getChildByName("title").y = -48;
          a.getChildByName("gold").y = -48;
          n.freeAgain = true;
        }
        f++;
      };
      for (var C = 0; C < d.length; ++C) {
        y(C);
      }
      m.height = v;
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
    for (var a = 0; a < o.map.length; ++a) {
      var r = a <= 0 ? o.conscore : 0;
      var c = {
        use: r,
        map: o.map[a],
        score: o.score[a],
        disappear: o.disappear[a],
        user_gold: o.cur_gold[a],
        time: o.cur_time[a],
        bet: o.curgrade,
        bei: o.curdouble,
        double_map: o.double_map[a],
        reward_bei: o.double_arr[a],
        reward: o.logo_info[a],
        round: o.map.length > 1 ? a + 1 : -1,
        isfree: false,
        big_round: 0
      };
      a == o.map.length - 1 && o.getfree > 0 && (c.reward[this.freeType] = {
        tiao: o.getfree,
        lian: o.free_logo
      });
      n += o.score[a] - r;
      t.push(c);
    }
    this.freeListData.push({
      des: "普通旋转",
      get: n,
      page: 0
    });
    if (e[1]) {
      var s = t.length;
      for (var l = 1; l < e.length; ++l) {
        var u = e[l];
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
            double_map: u.double_map[h],
            reward_bei: u.double_arr[h],
            reward: u.logo_info[h],
            round: u.map.length > 1 ? h + 1 : -1,
            isfree: true,
            big_round: l
          };
          t.push(c);
          d += u.score[h];
          h == u.map.length - 1 && u.getfree > 0 && (c.reward[this.freeType] = {
            tiao: u.getfree,
            lian: u.free_logo
          });
        }
        this.freeListData.push({
          des: "免费旋转:" + l + "/" + i,
          get: d,
          page: s
        });
        s += u.map.length;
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
          var a = t.children[i];
          a || ((a = cc.instantiate(t.children[0])).parent = t);
          a.active = true;
          var r = i <= 0 ? n.themeColor : cc.color(255, 255, 255);
          a.children[0].getComponent(cc.Label).string = o.des;
          a.children[0].color = r;
          a.children[1].getComponent(cc.Label).string = (o.get / n.goldRate).toFixed(2);
          a.children[1].color = r;
          a.off("click");
          a.on("click", function () {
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
    var i = [0, 57, 117, 175];
    var o = e.getChildByName("map");
    var n = e.getChildByName("mul");
    var a = t.double_map;
    var r = t.map;
    var c = t.disappear;
    var l = [];
    for (var u = 0; u < r.length; ++u) {
      var d = r[u];
      l[u] = [];
      var h = 0;
      for (var p = 0; p < d.length; ++p) {
        if ((N = d[p]) > 1e3) {
          l[u][p + h] = N;
          var m = Math.floor(N / 1e3);
          var g = N % 1e3;
          g %= 100;
          for (var f = 1; f < m; f++) {
            l[u][p + h + f] = g;
          }
          h = h + m - 1;
        } else {
          l[u][p + h] = N;
        }
      }
    }
    for (u = 0; u < l.length; u++) {
      var v = l[u];
      for (p = 0; p < v.length; p++) {
        var y = 1;
        (N = v[p]) > 1e3 && (y = Math.floor(N / 1e3));
        if (y > 1) {
          g = N % 100;
          for (f = 1; f < y; f++) {
            l[u][p + f] = g;
          }
          p += y - 1;
        }
      }
    }
    var C = [];
    var _ = 0;
    for (u = 0; u < c.length; ++u) {
      var b = Math.floor(c[u] / 10);
      var S = c[u] % 10;
      if (b >= 1 && b <= 5) {
        d = r[b];
        var B = 0;
        for (f = 0; f < d.length; f++) {
          var N = d[f];
          y = 0 == Math.floor(N / 1e3) ? 1 : Math.floor(N / 1e3);
          if (S == f) {
            for (var A = 0; A < y; A++) {
              C[_] = 10 * b + B + A;
              _++;
            }
          }
          B += y;
        }
      } else {
        C[_] = c[u];
        _++;
      }
    }
    var R = this.newWinCard();
    for (p = 0; p < C.length; ++p) {
      b = Math.floor(C[p] / 10);
      S = C[p] % 10;
      R[b][S + 1] = l[b][S + 1];
    }
    var w = [false, false, false, false, false];
    for (u = 1; u < $YZJR_config.YZJR_config.w - 1; u++) {
      for (p = 0; p < $YZJR_config.YZJR_config.h; p++) {
        R[u][p] % 100 == $YZJR_config.YZJR_config.item_type.baida && (w[u - 1] = true);
      }
    }
    if (a) {
      a[4] = a[3] + 2;
    } else {
      a = [2, 2, 2, 2, 4];
    }
    for (u = 0; u < a.length; u++) {
      var T = (A = n.getChildByName("mul" + (u + 1))).getChildByName("mul");
      var J = A.getChildByName("mul2");
      T.getComponent(cc.Label).string = "x" + a[u];
      J.getComponent(cc.Label).string = "x" + a[u];
      T.active = !w[u];
      J.active = w[u];
      if (a[u] > 2) {
        if (w[u]) {
          A.getComponent(cc.Sprite).spriteFrame = this.jiubei[3];
        } else {
          A.getComponent(cc.Sprite).spriteFrame = this.jiubei[2];
        }
      } else if (w[u]) {
        A.getComponent(cc.Sprite).spriteFrame = this.jiubei[1];
      } else {
        A.getComponent(cc.Sprite).spriteFrame = this.jiubei[0];
      }
    }
    for (u = 0; u < $YZJR_config.YZJR_config.w; u++) {
      d = o.getChildByName("line" + (u + 1));
      for (p = 0; p < $YZJR_config.YZJR_config.h; p++) {
        var x = d.getChildByName(p.toString());
        var k = x.getChildByName("bg");
        var Y = x.getChildByName("color").getComponent(cc.Sprite);
        y = 1;
        var F = false;
        if ((N = l[u][p]) > 1e3) {
          F = true;
          y = Math.floor(N / 1e3);
        }
        k.active = N % 100 > $YZJR_config.YZJR_config.item_type.baida;
        if (N % 100 > $YZJR_config.YZJR_config.item_type.baida) {
          if (F) {
            var Z = "back_gold_" + y;
            k.getComponent(cc.Sprite).spriteFrame = this.backFrame.getSpriteFrame(Z);
          } else {
            Z = (Z = $YZJR_config.YZJR_config.item_back[N % 100]) + "_" + y;
            k.getComponent(cc.Sprite).spriteFrame = this.backFrame.getSpriteFrame(Z);
          }
        }
        var I = $YZJR_config.YZJR_config.item_frame[N % 100];
        (N % 100 >= $YZJR_config.YZJR_config.item_type.J1 || N % 100 == $YZJR_config.YZJR_config.item_type.baida) && (I += "_" + y);
        Y.spriteFrame = this.cardFrame.getSpriteFrame(I);
        Y.node.y = i[y - 1];
      }
    }
  };
  _ctor.prototype.newWinCard = function () {
    return [[-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1], [-1, -1, -1, -1, -1, -1]];
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bg", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "topView", undefined);
  cc__decorate([ccp_property(cc.PageView)], _ctor.prototype, "recordPage", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "backFrame", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "lcardFrame", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "leftBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rightBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeList", undefined);
  cc__decorate([ccp_property(cc.SpriteFrame)], _ctor.prototype, "jiubei", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "listNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "verifyNode", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.YZJR_BetDetail = exp_YZJR_BetDetail;