var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BetDetail = undefined;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
var exp_BetDetail = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.bg = null;
    t.topView = null;
    t.recordPage = null;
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
    t.newItem = null;
    t.newMap = null;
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
    this.newItem = e.newItem;
    this.newMap = e.newMap;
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
    var n = cc.winSize;
    var i = this.node.getChildByName("bg");
    i.x = n.width;
    var o = cc.moveBy(.15, cc.v2(-n.width, 0));
    var r = cc.callFunc(function () {
      t.recordPage.node.active = true;
      t.topView.active = true;
      e && e();
    });
    i.runAction(cc.sequence(o, r));
  };
  _ctor.prototype.hide = function (e) {
    var t = cc.winSize;
    var n = this.node.getChildByName("bg");
    var i = cc.moveBy(.15, cc.v2(t.width, 0));
    var o = cc.callFunc(function () {
      e && e();
    });
    n.runAction(cc.sequence(i, o));
  };
  _ctor.prototype.initPage = function () {
    var e = this;
    var t = this.recordPage.content;
    for (var n = 0; n < t.childrenCount; ++n) {
      t.children[n].active = false;
    }
    this.pageIndex = 0;
    var i = function (e) {
      var n = o.detailData[e];
      var i = t.children[e];
      if (!i) {
        i = cc.instantiate(t.children[0]);
        o.recordPage.addPage(i);
      }
      i.active = true;
      var r = i.getChildByName("title");
      r.getChildByName("danhao").getComponent(cc.Label).string = o.order;
      r.getChildByName("bet").getComponent(cc.Label).string = "" + n.use;
      r.getChildByName("yinli").getComponent(cc.Label).string = "" + Math.floor(n.score - n.use);
      r.getChildByName("yue").getComponent(cc.Label).string = "" + n.user_gold;
      r.getChildByName("des1").color = o.themeColor;
      r.getChildByName("des2").color = o.themeColor;
      r.getChildByName("des3").color = o.themeColor;
      r.getChildByName("des4").color = o.themeColor;
      var a = i.getChildByName("list").getComponent(cc.ScrollView).content;
      a.off("click");
      a.on("click", function () {
        var e = a.getChildByName("detail");
        for (var t = 0; t < e.childrenCount; ++t) {
          e.children[t].getChildByName("box").active = false;
        }
      });
      var s = a.getChildByName("top");
      s.children[1].active = s.children[0].active = n.round > 0;
      s.children[0].getComponent(cc.Label).string = "第" + n.round + "回合";
      s.children[0].color = o.themeColor;
      s.children[2].getComponent(cc.Label).string = "投注大小 " + n.bet;
      s.children[4].getComponent(cc.Label).string = "投注倍数 " + n.bei;
      a.getChildByName("card").removeAllChildren();
      var c = o.newMap(n);
      c.parent = a.getChildByName("card");
      c.x = 0;
      c.y = 0;
      a.getChildByName("card").width = c.width;
      a.getChildByName("card").height = c.height;
      var l = n.reward;
      var h = a.getChildByName("noreward");
      var u = Object.keys(l);
      h.active = u.length <= 0;
      a.getChildByName("goldmul").getComponent(cc.Label).string = "奖金乘数 x" + n.reward_bei;
      var f = a.getChildByName("detail");
      for (var p = 0; p < f.childrenCount; ++p) {
        f.children[p].active = false;
      }
      var d = 0;
      var g = 0;
      var y = function (e) {
        var t = Number(u[e]);
        var i = l[t];
        var r = f.children[d];
        r || ((r = cc.instantiate(f.children[0])).parent = f);
        r.active = true;
        r.name = "" + d;
        r.zIndex = u.length - d;
        r.y = -r.height * d - 20 - 3 * d;
        d == u.length - 1 && (g = Math.abs(r.y - r.height));
        r.getChildByName("card").removeAllChildren();
        var a = o.newItem(t);
        a.parent = r.getChildByName("card");
        a.x = 0;
        a.y = 0;
        if (t != o.freeType) {
          r.getChildByName("tip").active = true;
          r.getChildByName("title").getComponent(cc.Label).string = {
            3: "三星连珠",
            4: "四星连珠",
            5: "五星连珠"
          }[i.lian];
          r.getChildByName("title1").getComponent(cc.Label).string = i.tiao + "条中奖路";
          var s = r.getChildByName("box");
          s.off("click");
          s.on("click", function () {
            s.active = false;
          });
          s.active = false;
          s.getChildByName("rule1").getComponent(cc.Label).string = n.bet + " x " + n.bei + " x " + i.double + " x " + i.tiao + " x " + n.reward_bei;
          var c = r.getChildByName("gold");
          var h = n.bet * n.bei * i.double * i.tiao * n.reward_bei;
          c.getComponent(cc.Label).string = "" + Math.floor(h / o.goldRate);
          r.getChildByName("gold1").getComponent(cc.Label).string = Math.floor(h / n.reward_bei / o.goldRate) + " x " + n.reward_bei;
          r.off("click");
          r.on("click", function () {
            var e = r.getChildByName("box");
            if (e.active) {
              e.active = false;
            } else {
              for (var t = 0; t < f.childrenCount; ++t) {
                f.children[t].getChildByName("box").active = false;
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
        d++;
      };
      for (var v = 0; v < u.length; ++v) {
        y(v);
      }
      f.height = g;
    };
    var o = this;
    for (n = 0; n < this.pageCount; ++n) {
      i(n);
    }
    this.recordPage.node.off("scrolling");
    this.recordPage.node.on("scrolling", function () {
      var t = e.recordPage.getPages()[e.pageIndex].getChildByName("list").getComponent(cc.ScrollView).content.getChildByName("detail");
      for (var n = 0; n < t.childrenCount; ++n) {
        t.children[n].getChildByName("box").active = false;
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
      var n = cc.find("top/title/name", this.bg);
      n.color = this.themeColor;
      if (e.isfree) {
        n.getComponent(cc.Label).string = "免费旋转: " + e.big_round + "/" + this.freeTotal + " ";
      } else {
        n.getComponent(cc.Label).string = "普通旋转 ";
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
    var n = e.length - 1;
    var i = e[0];
    var o = 0;
    for (var r = 0; r < i.map.length; ++r) {
      var a = r <= 0 ? i.conscore : 0;
      var s = {
        use: a,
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
      r == i.map.length - 1 && i.getfree > 0 && (s.reward[this.freeType] = {
        tiao: i.getfree,
        lian: i.free_logo
      });
      o += i.score[r] - a;
      t.push(s);
    }
    this.freeListData.push({
      des: "普通旋转",
      get: o,
      page: 0
    });
    if (e[1]) {
      var c = t.length;
      for (var l = 1; l < e.length; ++l) {
        var h = e[l];
        var u = 0;
        for (var f = 0; f < h.map.length; ++f) {
          s = {
            use: 0,
            map: h.map[f],
            score: h.score[f],
            disappear: h.disappear[f],
            user_gold: h.cur_gold[f],
            bet: h.curgrade,
            bei: h.curdouble,
            time: h.cur_time[f],
            reward_bei: h.double_arr[f],
            reward: h.logo_info[f],
            round: h.map.length > 1 ? f + 1 : -1,
            isfree: true,
            big_round: l
          };
          t.push(s);
          u += h.score[f];
          f == h.map.length - 1 && h.getfree > 0 && (s.reward[this.freeType] = {
            tiao: h.getfree,
            lian: h.free_logo
          });
        }
        this.freeListData.push({
          des: "免费旋转:" + l + "/" + n,
          get: u,
          page: c
        });
        c += h.map.length;
      }
    }
    this.freeTotal = n;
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
        for (var n = 0; n < t.childrenCount; ++n) {
          t.children[n].active = false;
        }
        var i = function (n) {
          var i = o.freeListData[n];
          var r = t.children[n];
          r || ((r = cc.instantiate(t.children[0])).parent = t);
          r.active = true;
          var a = n <= 0 ? o.themeColor : cc.color(255, 255, 255);
          r.children[0].getComponent(cc.Label).string = i.des;
          r.children[0].color = a;
          r.children[1].getComponent(cc.Label).string = (i.get / o.goldRate).toFixed(2);
          r.children[1].color = a;
          r.off("click");
          r.on("click", function () {
            e.freeList.active = false;
            e.recordPage.scrollToPage(i.page, .2);
          });
        };
        var o = this;
        for (n = 0; n < this.freeListData.length; ++n) {
          i(n);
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
exports.BetDetail = exp_BetDetail;