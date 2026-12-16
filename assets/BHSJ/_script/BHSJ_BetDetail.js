var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BHSJ_BetDetail = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var $BHSJ_config = require("BHSJ_config");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_BHSJ_BetDetail = function (e) {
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
      r.getChildByName("card").height = i.isfree ? 800 : 480;
      n.initMap(r.getChildByName("card"), i);
      var s = i.reward;
      i.line;
      var d = i.double;
      var u = r.getChildByName("noreward");
      var h = [];
      var p = true;
      for (var f = 0; f < s.length; f++) {
        h[f] = Object.keys(s[f]);
        h[f].length > 0 && (p = false);
      }
      u.active = p;
      var m = r.getChildByName("goldmul");
      m.active = i.score_double > 1;
      m.getComponent(cc.Label).string = "奖金倍数 x" + i.score_double;
      var g = r.getChildByName("detail");
      for (var y = 0; y < g.childrenCount; ++y) {
        g.children[y].active = false;
      }
      var v = 0;
      var B = 0;
      for (f = 0; f < d.length; f++) {
        if (d[f] > 1) {
          var C = g.children[v];
          C || ((C = cc.instantiate(g.children[0])).parent = g);
          C.active = true;
          C.name = "" + v;
          C.zIndex = h.length - v;
          C.y = -C.height * v - 20 - 3 * v;
          v == h.length - 1 && (B = Math.abs(C.y - C.height));
          d[f];
          C.getChildByName("up").active = i.isfree && 1 == f;
          C.getChildByName("down").active = i.isfree && 0 == f;
          var S = C.getChildByName("card").getChildByName("color");
          var A = $BHSJ_config.BHSJ_config.item_frame[$BHSJ_config.BHSJ_config.item_type.wild];
          S.getComponent(cc.Sprite).spriteFrame = n.cardFrame.getSpriteFrame(A);
          C.getChildByName("box").off("click");
          C.off("click");
          C.getChildByName("tip").active = false;
          C.getChildByName("gold1").getComponent(cc.Label).string = "";
          C.getChildByName("gold").getComponent(cc.Label).string = "";
          C.getChildByName("title").getComponent(cc.Label).string = "百搭奖金翻倍";
          C.getChildByName("title").y = -26;
          C.getChildByName("title1").getComponent(cc.Label).string = "奖金倍数 x" + d[f];
          v++;
          break;
        }
      }
      for (var _ = 0; _ < h.length; _++) {
        var N = function (e) {
          var t = Number(h[_][e]);
          var o = s[_][t];
          var c = d[_];
          var r = g.children[v];
          r || ((r = cc.instantiate(g.children[0])).parent = g);
          r.active = true;
          r.name = "" + v;
          r.zIndex = h.length - v;
          r.y = -r.height * v - 20 - 3 * v;
          v == h.length - 1 && (B = Math.abs(r.y - r.height));
          var l = r.getChildByName("card").getChildByName("color");
          var u = $BHSJ_config.BHSJ_config.item_frame[t];
          l.getComponent(cc.Sprite).spriteFrame = n.cardFrame.getSpriteFrame(u);
          r.getChildByName("up").active = i.isfree && 1 == _;
          r.getChildByName("down").active = i.isfree && 0 == _;
          if (t != n.freeType) {
            r.getChildByName("title").getComponent(cc.Label).string = {
              3: "三星连珠",
              4: "四星连珠",
              5: "五星连珠",
              6: "六星连珠",
              7: "七星连珠"
            }[o.lian];
            r.getChildByName("title").y = -26;
            r.getChildByName("title1").getComponent(cc.Label).string = o.tiao + "条中奖路";
            r.getChildByName("tip").active = true;
            var p = r.getChildByName("box");
            p.off("click");
            p.on("click", function () {
              p.active = false;
            });
            p.active = false;
            var f = p.getChildByName("rule1");
            var m = p.getChildByName("rule");
            if (c > 1 || i.score_double > 1) {
              f.getComponent(cc.Label).string = i.bet + " x " + i.bei + " x " + o.double + " x " + o.tiao + " x " + c * i.score_double;
              m.getComponent(cc.Label).string = "投注大小 x 投注倍数 x 符号赔付值 x 中奖路 x 奖金倍数";
              p.height = 128;
            } else {
              f.getComponent(cc.Label).string = i.bet + " x " + i.bei + " x " + o.double + " x " + o.tiao;
              m.getComponent(cc.Label).string = "投注大小 x 投注倍数 x 符号赔付值 x 中奖路";
              p.height = 90;
            }
            var y = r.getChildByName("gold");
            y.y = c > 1 || i.score_double > 1 ? -29 : -48;
            var C = i.bet * i.bei * o.double * o.tiao * c * i.score_double;
            y.getComponent(cc.Label).string = "" + (C / n.goldRate).toFixed(2);
            var S = r.getChildByName("gold1");
            S.active = c > 1 || i.score_double > 1;
            S.getComponent(cc.Label).string = (C / (c * i.score_double) / n.goldRate).toFixed(2) + " x " + c * i.score_double;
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
            r.getChildByName("up").active = false;
            r.getChildByName("down").active = false;
            r.getChildByName("box").off("click");
            r.off("click");
            r.getChildByName("tip").active = false;
            r.getChildByName("gold1").getComponent(cc.Label).string = "";
            r.getChildByName("title").getComponent(cc.Label).string = "x " + o.lian;
            if (i.isfree) {
              r.getChildByName("gold").getComponent(cc.Label).string = "+" + o.tiao + " 免费旋转";
            } else {
              r.getChildByName("gold").getComponent(cc.Label).string = o.tiao + " 次免费旋转";
            }
            r.getChildByName("gold").y = -48;
            r.getChildByName("title").y = -48;
            r.getChildByName("title1").getComponent(cc.Label).string = "";
          }
          v++;
        };
        for (f = 0; f < h[_].length; ++f) {
          N(f);
        }
      }
      g.height = B;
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
    for (var c = 0; c < o.score.length; c++) {
      for (var r in o.score[c]) {
        n += o.score[c][r];
      }
    }
    var l = o.conscore;
    var a = {
      use: l,
      map: o.map,
      score: o.score,
      user_gold: o.user_gold,
      time: o.cur_time,
      bet: o.curgrade,
      bei: o.curdouble,
      reward: o.logo_info,
      double: o.double_arr,
      score_double: o.score_double,
      line: o.logo_line,
      round: -1,
      isfree: false,
      big_round: 0,
      allwin: n
    };
    o.getfree > 0 && (a.reward[0][this.freeType] = {
      tiao: o.getfree,
      lian: o.free_logo
    });
    n -= l;
    t.push(a);
    this.freeListData.push({
      des: "普通旋转",
      get: n,
      page: 0
    });
    if (e[1]) {
      var s = t.length;
      for (r = 1; r < e.length; ++r) {
        var d = e[r];
        var u = 0;
        for (c = 0; c < d.score.length; c++) {
          for (var h in d.score[c]) {
            u += d.score[c][h];
          }
        }
        var p = {
          use: 0,
          map: d.map,
          score: d.score,
          user_gold: d.user_gold,
          bet: d.curgrade,
          bei: d.curdouble,
          time: d.cur_time,
          reward: d.logo_info,
          double: d.double_arr,
          score_double: d.score_double,
          line: d.logo_line,
          round: -1,
          isfree: true,
          big_round: r,
          allwin: u
        };
        t.push(p);
        u -= l;
        d.getfree > 0 && (p.reward[0][this.freeType] = {
          tiao: d.getfree,
          lian: d.free_logo
        });
        this.freeListData.push({
          des: "免费旋转:" + r + "/" + i,
          get: u,
          page: s
        });
        s += d.map.length;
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
    var i = e.getChildByName("normal");
    var o = e.getChildByName("free");
    o.active = t.isfree;
    i.active = !t.isfree;
    if (t.isfree) {
      for (var n = 0; n < t.map.length; n++) {
        r = o.getChildByName("rollNode" + (n + 1)).getChildByName("roll_node");
        l = t.map[n];
        for (s = 0; s < l.length; ++s) {
          for (d = 0; d < l[s].length; ++d) {
            u = l[s][d];
            (y = (g = r.getChildByName("line" + (s + 1)).getChildByName(d.toString())).getChildByName("light")).active = u == $BHSJ_config.BHSJ_config.item_type.free;
            h = $BHSJ_config.BHSJ_config.item_frame[u];
            g.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(h);
          }
        }
        for (var c in p = t.reward[n]) {
          f = Number(c);
          m = p[c].lian;
          for (s = 0; s < m; s++) {
            for (d = 0; d < l[s].length; d++) {
              f != l[s][d] && l[s][d] != $BHSJ_config.BHSJ_config.item_type.wild || ((y = (g = r.getChildByName("line" + (s + 1)).getChildByName(d.toString())).getChildByName("light")).active = true);
            }
          }
        }
      }
    } else {
      var r = i.getChildByName("roll_node");
      var l = t.map[0];
      for (var s = 0; s < l.length; ++s) {
        for (var d = 0; d < l[s].length; ++d) {
          var u = l[s][d];
          (y = (g = r.getChildByName("line" + (s + 1)).getChildByName(d.toString())).getChildByName("light")).active = false;
          var h = $BHSJ_config.BHSJ_config.item_frame[u];
          g.getComponent(cc.Sprite).spriteFrame = this.cardFrame.getSpriteFrame(h);
        }
      }
      var p = t.reward[0];
      for (var c in p) {
        var f;
        var m = (f = Number(c)) == $BHSJ_config.BHSJ_config.item_type.free ? l.length : p[c].lian;
        for (s = 0; s < m; s++) {
          for (d = 0; d < l[s].length; d++) {
            var g;
            var y = (g = r.getChildByName("line" + (s + 1)).getChildByName(d.toString())).getChildByName("light");
            if (f == $BHSJ_config.BHSJ_config.item_type.free) {
              f == l[s][d] && (y.active = true);
            } else {
              f != l[s][d] && l[s][d] != $BHSJ_config.BHSJ_config.item_type.wild || (y.active = true);
            }
          }
        }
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
exports.BHSJ_BetDetail = exp_BHSJ_BetDetail;