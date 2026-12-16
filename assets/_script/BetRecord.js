var i;
var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BetRecord = undefined;
var s;
var $Events = require("Events");
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
(function (e) {
  e[e.today = 0] = "today";
  e[e.day7 = 1] = "day7";
  e[e.custom = 2] = "custom";
})(s || (s = {}));
(o = {})[s.today] = "今天";
o[s.day7] = "最近 7 天";
o[s.custom] = "自定";
var p = o;
var exp_BetRecord = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.recordList = null;
    t.noDataTip = null;
    t.optTip = null;
    t.totalCount = null;
    t.totalBet = null;
    t.totalReward = null;
    t.topTimeLabel = null;
    t.bottomTimeLabel = null;
    t.timeSel = null;
    t.timeCustom = null;
    t.detalPrefab = null;
    t.curTimeType = s.today;
    t.curPage = 0;
    t.totalPage = 1;
    t.pageCount = 0;
    t.timeStart = "";
    t.timeEnd = "";
    t.timeData = {};
    t.firstDay = "";
    t.fianlDay = "";
    t.dataList = null;
    t.viewData = null;
    t.detailView = null;
    t.themeColor = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.noDataTip.active = false;
    var e = cc.winSize;
    var t = cc.find("bg2", this.node);
    t.width = e.width;
    t.height = e.height;
    this.dataList = [];
    var n = cc.find("bg2/top", this.node);
    var i = cc.find("bg2/bottom", this.node);
    var o = this.recordList.content.children[0].height;
    var r = Math.ceil((e.height - n.height - i.height) / o) + 1;
    this.pageCount = r;
    this.timeSel.active = false;
    this.timeCustom.active = false;
    this.recordList.node.off("bounce-bottom");
    this.recordList.node.on("bounce-bottom", this.reqRecrod.bind(this));
    this.detailView = cc.instantiate(this.detalPrefab);
    this.detailView.parent = this.node;
    this.detailView.active = false;
  };
  _ctor.prototype.init = function (e) {
    var t = this;
    this.viewData = e;
    this.resetRecrod();
    this.curTimeType = s.today;
    var n = new Date();
    var i = n.getFullYear();
    var o = n.getMonth() + 1;
    var r = n.getDate();
    this.timeStart = i + "/" + o + "/" + r;
    this.timeEnd = this.timeStart;
    this.fianlDay = this.timeEnd;
    this.themeColor = e.color;
    this.setThemeColor(e.color);
    this.dealTime();
    this.setTimeDes();
    gEvent.on($Events.GameEvent.GAME_RECORD, function (e) {
      t.onRecordListData(e.data);
    }, this);
    this.reqRecrod();
  };
  _ctor.prototype.dealTime = function () {
    var e = this.timeStart.split("/");
    var t = e[0];
    var n = e[1];
    var i = e[2];
    var o = Number(t);
    var r = Number(n);
    var a = Number(i);
    var s = {};
    s[o] = {};
    r < 4 && (s[o - 1] = {});
    var c = o;
    var l = r;
    for (var h = 0; h < 4; ++h) {
      if (!s[c][l]) {
        var u = [];
        var f = new Date(c, l, 0).getDate();
        for (var p = 0; p < f; ++p) {
          var d = p + 1;
          if (3 == h) {
            if (d >= a) {
              u.push(d);
              1 == u.length && (this.firstDay = c + "/" + l + "/" + u[0]);
            }
          } else if (l == r) {
            d <= a && u.push(d);
          } else {
            u.push(d);
          }
        }
        s[c][l] = u;
      }
      if (--l <= 0) {
        l = 12;
        c--;
      }
    }
    console.log("日期统计:", s);
    this.timeData = s;
  };
  _ctor.prototype.addListItem = function (e) {
    var t = this;
    var n = this.recordList.content;
    var i = function (i) {
      var r = e[i];
      var a = (o.curPage - 1) * o.pageCount + i;
      var s = n.children[a];
      s || ((s = cc.instantiate(n.children[0])).parent = n);
      s.active = true;
      var c = s.getChildByName("bg");
      var l = a % 2 == 0 ? cc.color(52, 52, 63) : cc.color(48, 48, 60);
      c.color = l;
      c.getChildByName("gold1").getComponent(cc.Label).string = gHelper.addThousand((r.used / o.viewData.rate).toFixed(2));
      var h = r.win;
      c.getChildByName("gold2").getComponent(cc.Label).string = gHelper.addThousand((h / o.viewData.rate).toFixed(2));
      c.getChildByName("gold2").color = h > 0 ? cc.color(255, 255, 255) : cc.color(179, 179, 179);
      c.getChildByName("danhao").children[0].getComponent(cc.Label).string = r.deal_id;
      var u = c.getChildByName("danhao").children[1];
      var f = u.getChildByName("free");
      f.active = r.getfree > 0;
      f.color = o.themeColor;
      var p = u.getChildByName("reward");
      p.active = r.freedistime > 0 || r.distime > 0;
      if (p.active) {
        var d = p.getChildByName("count").getComponent(cc.Label);
        if (f.active) {
          var g = "" + r.freedistime;
          r.distime > 0 && (g = r.distime + "+" + g);
          d.string = g;
        } else {
          d.string = "" + r.distime;
        }
        var y = d.string.split("+").length > 1 ? 10 : 15;
        p.getComponent(cc.Layout).paddingRight = y;
      }
      p.getChildByName("icon").color = o.themeColor;
      u.active = f.active || p.active;
      c.getChildByName("time1").getComponent(cc.Label).string = r.created;
      c.off(cc.Node.EventType.TOUCH_END);
      c.on(cc.Node.EventType.TOUCH_END, function () {
        if (t.viewData.custom) {
          t.viewData.custom({
            color: t.viewData.color,
            detailId: r.id,
            order: r.deal_id
          });
        } else {
          gUI.showLayer(gConfig.layer.bet_detail, {
            color: t.viewData.color,
            newItem: t.viewData.newItem,
            newMap: t.viewData.newMap,
            goldRate: t.viewData.rate,
            freeType: t.viewData.freeType,
            mulConfig: t.viewData.mulConfig,
            detailId: r.id,
            order: r.deal_id
          });
        }
      });
    };
    var o = this;
    for (var r = 0; r < e.length; ++r) {
      i(r);
    }
  };
  _ctor.prototype.onRecordListData = function (e) {
    e.list || (e.list = []);
    this.noDataTip.active = e.list.length <= 0;
    this.totalCount.string = e.all_num + " 条记录";
    this.totalBet.string = gHelper.addThousand((e.all_used / this.viewData.rate).toFixed(2));
    this.totalReward.string = gHelper.addThousand(Math.floor(e.all_win / this.viewData.rate).toFixed(2));
    this.totalPage = e.totalpage;
    console.log("投注记录:", e);
    for (var t = 0; t < e.list.length; ++t) {
      this.dataList.push(e.list[t]);
    }
    this.optTip.string = this.dataList.length < e.total ? "上拉松开加载更多" : "已加载全部记录";
    e.total <= this.pageCount && (this.optTip.string = "");
    this.addListItem(e.list);
  };
  _ctor.prototype.reqRecrod = function () {
    if (!(this.curPage >= this.totalPage)) {
      this.curPage++;
      var e = this.timeStart.toString().replace(/\//g, "-");
      var t = this.timeEnd.toString().replace(/\//g, "-");
      e += " 00:00:00";
      t += " 23:59:59";
      gNetWork.send($Events.GameEvent.GAME_RECORD, {
        gtype: gConfig.getGameConfigByName(gPlayer.getGame()).id,
        page: this.curPage,
        start: e,
        end: t,
        level: 1
      }, true);
    }
  };
  _ctor.prototype.btnClick = function (e, t) {
    if ("close" == t) {
      this.close();
    } else if ("date_open" == t) {
      this.timeSel.active = true;
      var n = this.timeSel.getChildByName("top").getChildByName("times");
      for (var i = 0; i < n.childrenCount; ++i) {
        var o = n.children[i];
        o.children[0].color = i == this.curTimeType ? this.themeColor : cc.color(181, 181, 181);
        o.off("click");
        o.on("click", this.timeRangeClick.bind(this, i));
      }
    } else if ("date_close" == t) {
      this.timeSel.active = false;
    } else {
      "datecus_close" == t && (this.timeCustom.active = false);
    }
  };
  _ctor.prototype.timeRangeClick = function (e) {
    if (e == s.today) {
      this.curTimeType = e;
      this.timeCustom.active = false;
      this.timeSel.active = false;
      this.timeStart = this.fianlDay;
      this.timeEnd = this.fianlDay;
      this.resetRecrod();
      this.setTimeDes();
      this.reqRecrod();
    } else if (e == s.day7) {
      this.curTimeType = e;
      this.timeCustom.active = false;
      this.timeSel.active = false;
      this.timeEnd = this.fianlDay;
      var t = new Date(this.timeEnd);
      t.setDate(t.getDate() - 6);
      var n = t.getFullYear();
      var i = t.getMonth() + 1;
      var o = t.getDate();
      this.timeStart = n + "/" + i + "/" + o;
      this.resetRecrod();
      this.setTimeDes();
      this.reqRecrod();
    } else {
      e == s.custom && this.showTimeCustom();
    }
  };
  _ctor.prototype.resetRecrod = function () {
    var e = this.recordList.content;
    for (var t = 0; t < e.childrenCount; ++t) {
      e.children[t].active = false;
    }
    this.curPage = 0;
    this.totalPage = 1;
    this.dataList = [];
  };
  _ctor.prototype.setCustomBtnTitle = function () {
    var e = this.timeStart.split("/");
    var t = e[0];
    var n = e[1];
    var i = e[2];
    var o = this.timeEnd.split("/");
    var r = o[0];
    var a = o[1];
    var s = o[2];
    cc.find("top/btn1", this.timeCustom).children[0].getComponent(cc.Label).string = t;
    cc.find("top/btn2", this.timeCustom).children[0].getComponent(cc.Label).string = n;
    cc.find("top/btn3", this.timeCustom).children[0].getComponent(cc.Label).string = i;
    cc.find("top/btn4", this.timeCustom).children[0].getComponent(cc.Label).string = r;
    cc.find("top/btn5", this.timeCustom).children[0].getComponent(cc.Label).string = a;
    cc.find("top/btn6", this.timeCustom).children[0].getComponent(cc.Label).string = s;
  };
  _ctor.prototype.setTimeDes = function () {
    var e = "";
    if (this.curTimeType == s.today || this.curTimeType == s.day7) {
      e = p[this.curTimeType];
    } else if (this.curTimeType == s.custom) {
      var t = this.timeStart.split("/");
      t[1] = t[1].padStart(2, "0");
      t[2] = t[2].padStart(2, "0");
      var n = this.timeEnd.split("/");
      n[1] = n[1].padStart(2, "0");
      n[2] = n[2].padStart(2, "0");
      e = t.join("/") + " - " + n.join("/");
    }
    cc.find("bg2/top/time", this.node).getComponent(cc.Label).string = e;
    cc.find("bg2/bottom/time", this.node).getComponent(cc.Label).string = e;
  };
  _ctor.prototype.disableCustomList = function () {
    for (var e = 1; e <= 6; ++e) {
      cc.find("top/list" + e, this.timeCustom).active = false;
    }
  };
  _ctor.prototype.showTimeCustom = function () {
    var e = this;
    this.timeCustom.active = true;
    this.setCustomBtnTitle();
    this.disableCustomList();
    this.refreshCustomList();
    var t = cc.find("top/diban", this.timeCustom);
    t.off("click");
    t.on("click", function () {
      e.disableCustomList();
    });
    var n = function (t) {
      var n = cc.find("top/btn" + t, i.timeCustom);
      n.off("click");
      n.on("click", function () {
        for (var n = 1; n <= 6; ++n) {
          var i = cc.find("top/list" + n, e.timeCustom);
          if (n != t) {
            i.active = false;
          } else {
            var o = !i.active;
            i.active = o;
            o && i.getComponent(cc.ScrollView).scrollToTop();
          }
        }
      });
    };
    var i = this;
    for (var o = 1; o <= 6; ++o) {
      n(o);
    }
    var r = cc.find("top/sure", this.timeCustom);
    r.off("click");
    r.on("click", function () {
      e.disableCustomList();
      e.timeSel.active = false;
      e.timeCustom.active = false;
      e.curTimeType = s.custom;
      e.resetRecrod();
      e.setTimeDes();
      e.reqRecrod();
    });
  };
  _ctor.prototype.refreshCustomList = function () {
    this.initYearList();
    this.initBeginYue();
    this.initEndYue();
    this.initBeginDay();
    this.initEndDay();
  };
  _ctor.prototype.initYearList = function () {
    var e = this;
    var t = cc.find("top/list1", this.timeCustom);
    var n = cc.find("top/list4", this.timeCustom);
    var i = t.getComponent(cc.ScrollView).content;
    var o = n.getComponent(cc.ScrollView).content;
    for (var r = 0; r < i.childrenCount; ++r) {
      i.children[r].active = false;
      o.children[r].active = false;
    }
    var a = Object.keys(this.timeData);
    var s = [];
    for (r = 0; r < a.length; ++r) {
      s.push(Number(a[r]));
    }
    s.sort(function (e, t) {
      return e - t;
    });
    var c = function (r) {
      var a = s[r];
      var c = i.children[r];
      var h = o.children[r];
      if (!(c && h)) {
        (c = cc.instantiate(i.children[0])).parent = i;
        (h = cc.instantiate(o.children[0])).parent = o;
      }
      c.children[1].getComponent(cc.Label).string = a;
      c.children[2].color = l.themeColor;
      c.children[1].color = l.themeColor;
      c.active = true;
      h.children[1].getComponent(cc.Label).string = a;
      h.children[2].color = l.themeColor;
      h.children[1].color = l.themeColor;
      h.active = true;
      var u = cc.color(48, 48, 59);
      c.children[0].color = u;
      h.children[0].color = u;
      var f = c;
      f.off(cc.Node.EventType.MOUSE_ENTER);
      f.on(cc.Node.EventType.MOUSE_ENTER, function () {
        c.children[0].color = cc.color(35, 35, 43);
      });
      f.off(cc.Node.EventType.MOUSE_LEAVE);
      f.on(cc.Node.EventType.MOUSE_LEAVE, function () {
        c.children[0].color = u;
      });
      f.off(cc.Node.EventType.TOUCH_CANCEL);
      f.on(cc.Node.EventType.TOUCH_CANCEL, function () {
        c.children[0].color = u;
      });
      (f = h).off(cc.Node.EventType.MOUSE_ENTER);
      f.on(cc.Node.EventType.MOUSE_ENTER, function () {
        h.children[0].color = cc.color(35, 35, 43);
      });
      f.off(cc.Node.EventType.MOUSE_LEAVE);
      f.on(cc.Node.EventType.MOUSE_LEAVE, function () {
        h.children[0].color = u;
      });
      f.off(cc.Node.EventType.TOUCH_CANCEL);
      f.on(cc.Node.EventType.TOUCH_CANCEL, function () {
        h.children[0].color = u;
      });
      c.off(cc.Node.EventType.TOUCH_END);
      c.on(cc.Node.EventType.TOUCH_END, function () {
        var n = e.timeStart.split("/");
        var i = n[0];
        var o = n[1];
        var r = n[2];
        if (Number(i) != a) {
          var s = a + "/" + o + "/" + r;
          var c = new Date(s);
          var l = new Date(e.firstDay);
          var h = new Date(e.fianlDay);
          if (c.getTime() < l.getTime()) {
            s = e.firstDay;
          } else {
            c.getTime() > h.getTime() && (s = e.fianlDay);
          }
          e.timeStart = s;
          var u = new Date(e.timeStart);
          u.setDate(u.getDate() + 6);
          var f = u.getFullYear();
          var p = u.getMonth() + 1;
          var d = u.getDate();
          if (u.getTime() > h.getTime()) {
            e.timeEnd = e.fianlDay;
          } else {
            e.timeEnd = f + "/" + p + "/" + d;
          }
          e.setCustomBtnTitle();
          e.refreshCustomList();
        }
        t.active = false;
      });
      h.off(cc.Node.EventType.TOUCH_END);
      h.on(cc.Node.EventType.TOUCH_END, function () {
        var t = e.timeEnd.split("/");
        var i = t[0];
        var o = t[1];
        var r = t[2];
        if (Number(i) != a) {
          var s = a + "/" + o + "/" + r;
          var c = new Date(s);
          var l = new Date(e.firstDay);
          var h = new Date(e.fianlDay);
          if (c.getTime() < l.getTime()) {
            s = e.firstDay;
          } else {
            c.getTime() > h.getTime() && (s = e.fianlDay);
          }
          e.timeEnd = s;
          var u = new Date(e.timeEnd);
          u.setDate(u.getDate() - 6);
          var f = u.getFullYear();
          var p = u.getMonth() + 1;
          var d = u.getDate();
          if (u.getTime() < l.getTime()) {
            e.timeStart = e.firstDay;
          } else {
            e.timeStart = f + "/" + p + "/" + d;
          }
          e.setCustomBtnTitle();
          e.refreshCustomList();
        }
        n.active = false;
      });
    };
    var l = this;
    for (r = 0; r < s.length; ++r) {
      c(r);
    }
    t.height = i.children[0].height * s.length;
    n.height = o.children[0].height * s.length;
  };
  _ctor.prototype.initBeginYue = function () {
    var e = this;
    var t = this.timeStart.split("/");
    var n = t[0];
    var i = t[1];
    var o = t[2];
    var r = this.timeData[Number(n)];
    var a = Object.keys(r);
    var s = [];
    for (var c = 0; c < a.length; ++c) {
      s.push(Number(a[c]));
    }
    s.sort(function (e, t) {
      return e - t;
    });
    var l = cc.find("top/list2", this.timeCustom);
    var h = l.getComponent(cc.ScrollView).content;
    for (c = 0; c < h.childrenCount; ++c) {
      h.children[c].active = false;
    }
    var u = function (t) {
      var r = s[t];
      var a = h.children[t];
      a || ((a = cc.instantiate(h.children[0])).parent = h);
      a.children[1].getComponent(cc.Label).string = r;
      a.children[2].color = f.themeColor;
      a.children[1].color = f.themeColor;
      a.active = true;
      var c = cc.color(48, 48, 59);
      a.children[0].color = c;
      a.off(cc.Node.EventType.MOUSE_ENTER);
      a.on(cc.Node.EventType.MOUSE_ENTER, function () {
        a.children[0].color = cc.color(35, 35, 43);
      });
      a.off(cc.Node.EventType.MOUSE_LEAVE);
      a.on(cc.Node.EventType.MOUSE_LEAVE, function () {
        a.children[0].color = c;
      });
      a.off(cc.Node.EventType.TOUCH_CANCEL);
      a.on(cc.Node.EventType.TOUCH_CANCEL, function () {
        a.children[0].color = c;
      });
      a.off(cc.Node.EventType.TOUCH_END);
      a.on(cc.Node.EventType.TOUCH_END, function () {
        if (Number(i) != r) {
          var t = e.timeData[n][r];
          var a = true;
          for (var s = 0; s < t.length; ++s) {
            if (t[s] == o) {
              a = false;
              break;
            }
          }
          var c = n + "/" + r + "/" + o;
          a && (c = n + "/" + r + "/" + t[t.length - 1]);
          e.timeStart = c;
          var h = new Date(e.timeStart);
          h.setDate(h.getDate() + 6);
          var u = h.getFullYear();
          var f = h.getMonth() + 1;
          var p = h.getDate();
          var d = new Date(e.fianlDay);
          if (h.getTime() > d.getTime()) {
            e.timeEnd = e.fianlDay;
          } else {
            e.timeEnd = u + "/" + f + "/" + p;
          }
          e.setCustomBtnTitle();
          e.refreshCustomList();
        }
        l.active = false;
      });
    };
    var f = this;
    for (c = 0; c < s.length; ++c) {
      u(c);
    }
    l.height = s.length * h.children[0].height;
  };
  _ctor.prototype.initEndYue = function () {
    var e = this;
    var t = this.timeEnd.split("/");
    var n = t[0];
    var i = t[1];
    var o = t[2];
    var r = this.timeData[Number(n)];
    var a = Object.keys(r);
    var s = [];
    for (var c = 0; c < a.length; ++c) {
      s.push(Number(a[c]));
    }
    s.sort(function (e, t) {
      return e - t;
    });
    var l = cc.find("top/list5", this.timeCustom);
    var h = l.getComponent(cc.ScrollView).content;
    for (c = 0; c < h.childrenCount; ++c) {
      h.children[c].active = false;
    }
    var u = function (t) {
      var r = s[t];
      var a = h.children[t];
      a || ((a = cc.instantiate(h.children[0])).parent = h);
      a.children[1].getComponent(cc.Label).string = r;
      a.children[2].color = f.themeColor;
      a.children[1].color = f.themeColor;
      a.active = true;
      var c = cc.color(48, 48, 59);
      a.children[0].color = c;
      a.off(cc.Node.EventType.MOUSE_ENTER);
      a.on(cc.Node.EventType.MOUSE_ENTER, function () {
        a.children[0].color = cc.color(35, 35, 43);
      });
      a.off(cc.Node.EventType.MOUSE_LEAVE);
      a.on(cc.Node.EventType.MOUSE_LEAVE, function () {
        a.children[0].color = c;
      });
      a.off(cc.Node.EventType.TOUCH_CANCEL);
      a.on(cc.Node.EventType.TOUCH_CANCEL, function () {
        a.children[0].color = c;
      });
      a.off(cc.Node.EventType.TOUCH_END);
      a.on(cc.Node.EventType.TOUCH_END, function () {
        if (Number(i) != r) {
          var t = e.timeData[n][r];
          var a = true;
          for (var s = 0; s < t.length; ++s) {
            if (t[s] == o) {
              a = false;
              break;
            }
          }
          var c = n + "/" + r + "/" + o;
          a && (c = n + "/" + r + "/" + t[t.length - 1]);
          e.timeEnd = c;
          var h = new Date(e.timeEnd);
          h.setDate(h.getDate() - 6);
          var u = h.getFullYear();
          var f = h.getMonth() + 1;
          var p = h.getDate();
          var d = new Date(e.firstDay);
          if (h.getTime() < d.getTime()) {
            e.timeStart = e.firstDay;
          } else {
            e.timeStart = u + "/" + f + "/" + p;
          }
          e.setCustomBtnTitle();
          e.refreshCustomList();
        }
        l.active = false;
      });
    };
    var f = this;
    for (c = 0; c < s.length; ++c) {
      u(c);
    }
    l.height = s.length * h.children[0].height;
  };
  _ctor.prototype.initBeginDay = function () {
    var e = this;
    var t = this.timeStart.split("/");
    var n = t[0];
    var i = t[1];
    var o = t[2];
    var r = this.timeData[Number(n)][Number(i)];
    var a = cc.find("top/list3", this.timeCustom);
    var s = a.getComponent(cc.ScrollView).content;
    for (var c = 0; c < s.childrenCount; ++c) {
      s.children[c].active = false;
    }
    var l = function (t) {
      var c = r[t];
      var l = s.children[t];
      l || ((l = cc.instantiate(s.children[0])).parent = s);
      l.children[1].getComponent(cc.Label).string = c;
      l.children[1].color = h.themeColor;
      l.children[2].color = h.themeColor;
      l.active = true;
      var u = cc.color(48, 48, 59);
      l.children[0].color = u;
      l.off(cc.Node.EventType.MOUSE_ENTER);
      l.on(cc.Node.EventType.MOUSE_ENTER, function () {
        l.children[0].color = cc.color(35, 35, 43);
      });
      l.off(cc.Node.EventType.MOUSE_LEAVE);
      l.on(cc.Node.EventType.MOUSE_LEAVE, function () {
        l.children[0].color = u;
      });
      l.off(cc.Node.EventType.TOUCH_CANCEL);
      l.on(cc.Node.EventType.TOUCH_CANCEL, function () {
        l.children[0].color = u;
      });
      l.off(cc.Node.EventType.TOUCH_END);
      l.on(cc.Node.EventType.TOUCH_END, function () {
        if (Number(o) != c) {
          e.timeStart = n + "/" + i + "/" + c;
          var t = new Date(e.timeStart);
          t.setDate(t.getDate() + 6);
          var r = t.getFullYear();
          var s = t.getMonth() + 1;
          var l = t.getDate();
          var h = new Date(e.fianlDay);
          if (t.getTime() > h.getTime()) {
            e.timeEnd = e.fianlDay;
          } else {
            e.timeEnd = r + "/" + s + "/" + l;
          }
          e.setCustomBtnTitle();
          e.refreshCustomList();
        }
        a.active = false;
      });
    };
    var h = this;
    for (c = 0; c < r.length; ++c) {
      l(c);
    }
    var u = r.length;
    u > 4 && (u = 4.5);
    a.height = u * s.children[0].height;
  };
  _ctor.prototype.initEndDay = function () {
    var e = this;
    var t = this.timeEnd.split("/");
    var n = t[0];
    var i = t[1];
    var o = t[2];
    var r = this.timeData[Number(n)][Number(i)];
    var a = cc.find("top/list6", this.timeCustom);
    var s = a.getComponent(cc.ScrollView).content;
    for (var c = 0; c < s.childrenCount; ++c) {
      s.children[c].active = false;
    }
    var l = function (t) {
      var c = r[t];
      var l = s.children[t];
      l || ((l = cc.instantiate(s.children[0])).parent = s);
      l.children[1].getComponent(cc.Label).string = c;
      l.children[2].color = h.themeColor;
      l.children[1].color = h.themeColor;
      l.active = true;
      var u = cc.color(48, 48, 59);
      l.children[0].color = u;
      l.off(cc.Node.EventType.MOUSE_ENTER);
      l.on(cc.Node.EventType.MOUSE_ENTER, function () {
        l.children[0].color = cc.color(35, 35, 43);
      });
      l.off(cc.Node.EventType.MOUSE_LEAVE);
      l.on(cc.Node.EventType.MOUSE_LEAVE, function () {
        l.children[0].color = u;
      });
      l.off(cc.Node.EventType.TOUCH_CANCEL);
      l.on(cc.Node.EventType.TOUCH_CANCEL, function () {
        l.children[0].color = u;
      });
      l.off(cc.Node.EventType.TOUCH_END);
      l.on(cc.Node.EventType.TOUCH_END, function () {
        if (Number(o) != c) {
          e.timeEnd = n + "/" + i + "/" + c;
          var t = new Date(e.timeEnd);
          t.setDate(t.getDate() - 6);
          var r = t.getFullYear();
          var s = t.getMonth() + 1;
          var l = t.getDate();
          var h = new Date(e.firstDay);
          if (t.getTime() < h.getTime()) {
            e.timeStart = e.firstDay;
          } else {
            e.timeStart = r + "/" + s + "/" + l;
          }
          e.setCustomBtnTitle();
          e.refreshCustomList();
        }
        a.active = false;
      });
    };
    var h = this;
    for (c = 0; c < r.length; ++c) {
      l(c);
    }
    var u = r.length;
    u > 4 && (u = 4.5);
    a.height = u * s.children[0].height;
  };
  _ctor.prototype.show = function (e) {
    this.node.active = true;
    var t = this.node.getChildByName("bg");
    t.opacity = 0;
    var n = cc.fadeTo(.2, 119);
    t.stopAllActions();
    t.runAction(n);
    var i = this.node.getChildByName("bg2");
    var o = i.getBoundingBox();
    i.y = -o.height;
    var r = cc.moveTo(.2, cc.v2(0, o.height / 2)).easing(cc.easeSineOut());
    var a = cc.callFunc(function () {
      e && e();
    });
    i.stopAllActions();
    i.runAction(cc.sequence(r, a));
  };
  _ctor.prototype.hide = function (e) {
    var t = this;
    var n = this.node.getChildByName("bg2");
    var i = n.getBoundingBox();
    var o = cc.moveTo(.2, cc.v2(0, -i.height)).easing(cc.easeSineOut());
    var r = cc.callFunc(function () {
      var n = t.node.getChildByName("bg");
      n.opacity = 119;
      n.stopAllActions();
      var i = cc.fadeTo(.2, 0);
      var o = cc.callFunc(function () {
        e && e();
      });
      n.runAction(cc.sequence(i, o));
    });
    n.stopAllActions();
    n.runAction(cc.sequence(o, r));
  };
  _ctor.prototype.getTimeSecond = function (e, t) {
    undefined === t && (t = false);
    if (t) {
      return Math.floor(new Date(new Date(e).setHours(0, 0, 0, 0)).getTime() + 864e5 - 1e3);
    } else {
      return Math.floor(new Date(new Date(e).toLocaleDateString()).getTime());
    }
  };
  _ctor.prototype.setThemeColor = function (e) {
    cc.find("bg2/bottom/time", this.node).color = e;
    cc.find("bg2/top/biaoti", this.node).color = e;
    var t = cc.find("time_sel/top/close", this.node).getComponent(cc.Button);
    t.node.color = e;
    t.normalColor = e;
    t.pressedColor = cc.color(e.r, e.g, e.b, .5 * e.a);
    t.hoverColor = e;
    t.disabledColor = e;
    cc.find("time_sel/top/title", this.node).color = e;
    (t = cc.find("time_cus/top/close", this.node).getComponent(cc.Button)).node.color = e;
    t.normalColor = e;
    t.pressedColor = cc.color(e.r, e.g, e.b, .5 * e.a);
    t.hoverColor = e;
    t.disabledColor = e;
    cc.find("time_cus/top/biaoti", this.node).color = e;
    var n = cc.find("time_cus/top/tip", this.node);
    for (var i = 0; i < n.childrenCount; ++i) {
      n.children[i].color = e;
    }
    (t = cc.find("time_cus/top/close", this.node).getComponent(cc.Button)).node.color = e;
    t.normalColor = e;
    t.pressedColor = e;
    t.hoverColor = e;
    t.disabledColor = e;
    (t = cc.find("time_cus/top/sure", this.node).getComponent(cc.Button)).node.color = e;
    t.normalColor = e;
    t.pressedColor = e;
    t.hoverColor = e;
    t.disabledColor = e;
    t.node.children[0].color = e;
    for (i = 1; i <= 6; ++i) {
      (t = cc.find("time_cus/top/btn" + i, this.node).getComponent(cc.Button)).node.color = e;
      t.normalColor = e;
      t.pressedColor = e;
      t.hoverColor = e;
      t.disabledColor = e;
      t.node.children[0].color = e;
    }
  };
  cc__decorate([ccp_property(cc.ScrollView)], _ctor.prototype, "recordList", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "noDataTip", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "optTip", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "totalCount", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "totalBet", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "totalReward", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "topTimeLabel", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "bottomTimeLabel", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "timeSel", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "timeCustom", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "detalPrefab", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.BetRecord = exp_BetRecord;