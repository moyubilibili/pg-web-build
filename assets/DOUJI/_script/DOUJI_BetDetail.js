var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DOUJI_BetDetail = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_DOUJI_BetDetail = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.bg = null;
    t.topView = null;
    t.recordPage = null;
    t.leftBtn = null;
    t.rightBtn = null;
    t.freeList = null;
    t.newItem = null;
    t.newMap = null;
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
    this.newItem = e.newItem;
    this.newMap = e.newMap;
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
      e.node.active = false;
      e.node.destroy();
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
      var r = i.getChildByName("title");
      r.getChildByName("danhao").getComponent(cc.Label).string = n.order;
      r.getChildByName("bet").getComponent(cc.Label).string = "" + o.use.toFixed(2);
      r.getChildByName("yinli").getComponent(cc.Label).string = "" + (o.score - o.use).toFixed(2);
      r.getChildByName("yue").getComponent(cc.Label).string = "" + o.user_gold.toFixed(2);
      r.getChildByName("des1").color = n.themeColor;
      r.getChildByName("des2").color = n.themeColor;
      r.getChildByName("des3").color = n.themeColor;
      r.getChildByName("des4").color = n.themeColor;
      var c = i.getChildByName("list").getComponent(cc.ScrollView).content;
      c.off("click");
      c.on("click", function () {
        var e = c.getChildByName("detail");
        for (var t = 0; t < e.childrenCount; ++t) {
          e.children[t].getChildByName("box").active = false;
        }
      });
      var a = c.getChildByName("top");
      a.children[1].active = a.children[0].active = o.round > 0;
      a.children[0].getComponent(cc.Label).string = "第" + o.round + "回合";
      a.children[0].color = n.themeColor;
      a.children[2].getComponent(cc.Label).string = "投注大小 " + o.bet;
      a.children[4].getComponent(cc.Label).string = "投注倍数 " + o.bei;
      c.getChildByName("card").removeAllChildren();
      var l = n.newMap(o);
      l.parent = c.getChildByName("card");
      l.x = 0;
      l.y = 0;
      c.getChildByName("card").width = l.width;
      c.getChildByName("card").height = l.height;
      var s = o.reward;
      var d = c.getChildByName("noreward");
      var u = Object.keys(s);
      d.active = u.length <= 0;
      c.getChildByName("goldmul").getComponent(cc.Label).string = "奖金倍数 x" + o.reward_bei;
      var p = c.getChildByName("detail");
      for (var h = 0; h < p.childrenCount; ++h) {
        p.children[h].active = false;
      }
      var g = 0;
      var m = 0;
      var f = function (e) {
        var t = Number(u[e]);
        var i = s[t];
        var r = p.children[g];
        r || ((r = cc.instantiate(p.children[0])).parent = p);
        r.active = true;
        r.name = "" + g;
        r.zIndex = s.length - g;
        r.y = -r.height * g - 20 - 3 * g;
        g == s.length - 1 && (m = Math.abs(r.y - r.height));
        r.getChildByName("card").removeAllChildren();
        var c = n.newItem(t);
        c.parent = r.getChildByName("card");
        c.x = 0;
        c.y = 0;
        if (t != n.freeType) {
          r.getChildByName("tip").active = true;
          r.getChildByName("title").getComponent(cc.Label).string = {
            3: "三星连珠",
            4: "四星连珠",
            5: "五星连珠",
            6: "六星连珠",
            7: "七星连珠"
          }[i.lian];
          r.getChildByName("title1").getComponent(cc.Label).string = i.tiao + "条中奖路";
          var a = r.getChildByName("box");
          a.off("click");
          a.on("click", function () {
            a.active = false;
          });
          a.active = false;
          a.getChildByName("rule1").getComponent(cc.Label).string = o.bet.toFixed(2) + " x " + o.bei + " x " + i.double + " x " + i.tiao + " x " + o.reward_bei;
          var l = r.getChildByName("gold");
          var d = o.bet * o.bei * i.double * i.tiao * o.reward_bei;
          l.getComponent(cc.Label).string = "" + Math.floor(d / n.goldRate);
          r.getChildByName("gold1").getComponent(cc.Label).string = Math.floor(d / o.reward_bei / n.goldRate) + " x " + o.reward_bei;
          r.off("click");
          r.on("click", function () {
            var e = r.getChildByName("box");
            if (e.active) {
              e.active = false;
            } else {
              for (var t = 0; t < p.childrenCount; ++t) {
                p.children[t].getChildByName("box").active = false;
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
        }
        g++;
      };
      for (var y = 0; y < u.length; ++y) {
        f(y);
      }
      p.height = m;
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
      var c = r <= 0 ? i.conscore : 0;
      var a = {
        use: c,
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
      r == i.map.length - 1 && i.getfree > 0 && (a.reward[this.freeType] = {
        tiao: i.getfree,
        lian: i.free_logo
      });
      n += i.score[r] - c;
      t.push(a);
    }
    this.freeListData.push({
      des: "普通旋转",
      get: n,
      page: 0
    });
    if (e[1]) {
      var l = t.length;
      for (var s = 1; s < e.length; ++s) {
        var d = e[s];
        var u = 0;
        for (var p = 0; p < d.map.length; ++p) {
          a = {
            use: 0,
            map: d.map[p],
            score: d.score[p],
            disappear: d.disappear[p],
            user_gold: d.cur_gold[p],
            bet: d.curgrade,
            bei: d.curdouble,
            time: d.cur_time[p],
            reward_bei: d.double_arr[p],
            reward: d.logo_info[p],
            round: d.map.length > 1 ? p + 1 : -1,
            isfree: true,
            big_round: s
          };
          t.push(a);
          u += d.score[p];
          p == d.map.length - 1 && d.getfree > 0 && (a.reward[this.freeType] = {
            tiao: d.getfree,
            lian: d.free_logo
          });
        }
        this.freeListData.push({
          des: "免费旋转:" + s + "/" + o,
          get: u,
          page: l
        });
        l += d.map.length;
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
          var c = o <= 0 ? n.themeColor : cc.color(255, 255, 255);
          r.children[0].getComponent(cc.Label).string = i.des;
          r.children[0].color = c;
          r.children[1].getComponent(cc.Label).string = (i.get / n.goldRate).toFixed(2);
          r.children[1].color = c;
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
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.DOUJI_BetDetail = exp_DOUJI_BetDetail;