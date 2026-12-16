var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BetCustom = exports.ListType = undefined;
var a;
var $LayerBase = require("LayerBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
(function (e) {
  e[e.betCount = 0] = "betCount";
  e[e.betMul = 1] = "betMul";
  e[e.betBase = 2] = "betBase";
  e[e.total = 3] = "total";
  e[e.none = 4] = "none";
})(a = exports.ListType || (exports.ListType = {}));
var exp_BetCustom = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.countList = null;
    t.mulList = null;
    t.baseList = null;
    t.totalList = null;
    t.bagLabel = null;
    t.betLabel = null;
    t.rewardLabel = null;
    t._betCount = null;
    t._betMul = null;
    t._betBase = null;
    t._sumCount = null;
    t._countSel = 0;
    t._mulSel = 0;
    t._baseSel = 0;
    t._sumSel = 0;
    t._rate = 1;
    t.total = 0;
    t.listArr = [];
    t.allSumMap = {};
    t.onEnded = false;
    t.endType = a.none;
    t.refreshTotalTime = {
      cur: 0,
      max: .5
    };
    t.viewData = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {};
  _ctor.prototype.init = function (e) {
    var t = this;
    this.viewData = e;
    this.rate = e.rate;
    this.sumCount = this.dealTotalBet(e);
    this.betCount = e.betCount;
    this.betMul = e.betMul;
    this.betBase = e.betBase;
    this.bagGold = e.bagGold;
    this.betGold = e.betGold;
    this.rewardGold = e.rewardGold;
    this.setThemeColor(e.color);
    this.initListEvent();
    this.scheduleOnce(function () {
      t.refreshAllList(e.curBet);
    }, .1);
  };
  _ctor.prototype.initListEvent = function () {
    var e = [this.countList, this.mulList, this.baseList, this.totalList];
    this.listArr = e;
    for (var t = 0; t < e.length; ++t) {
      var n = e[t];
      n.node.on(cc.Node.EventType.TOUCH_START, this.listTouchBegin.bind(this, t));
      n.node.on(cc.Node.EventType.TOUCH_MOVE, this.listTouchMove.bind(this, t));
      n.node.on(cc.Node.EventType.TOUCH_CANCEL, this.listTouchCancel.bind(this, t));
      n.node.on(cc.Node.EventType.TOUCH_END, this.listTouchEnd.bind(this, t));
      n.node.on(cc.Node.EventType.MOUSE_WHEEL, this.mouseWheel.bind(this, t));
    }
  };
  _ctor.prototype.refreshAllList = function (e) {
    var t = this.getSumIndex(e);
    this._sumSel = t;
    this.total = e;
    var n = this.totalList.content.children[0].height;
    this.totalList.scrollToOffset(cc.v2(0, t * n), .3);
    var i = this.allSumMap[e][0];
    var o = this.getBteCountIndex(i.base);
    var r = this.getBetMulIndex(i.mul);
    var a = this.getBetBaseIndex(i.baseMul);
    this._countSel = o;
    this._mulSel = r;
    this._baseSel = a;
    n = this.countList.content.children[0].height;
    this.countList.scrollToOffset(cc.v2(0, o * n), .3);
    n = this.mulList.content.children[0].height;
    this.mulList.scrollToOffset(cc.v2(0, r * n), .3);
    n = this.baseList.content.children[0].height;
    this.baseList.scrollToOffset(cc.v2(0, a * n), .3);
  };
  _ctor.prototype.listTouchBegin = function (e) {
    if (!this.isOnly(e)) {
      this.onEnded = false;
      this.refreshTotalTime.cur = 0;
      this.enableOptBtn(false);
    }
  };
  _ctor.prototype.listTouchMove = function (e) {
    this.isOnly(e) || this.listTouchBegin(e);
  };
  _ctor.prototype.listTouchEnd = function (e) {
    if (!this.isOnly(e)) {
      var t = this.listArr[e];
      var n = t.getContentPosition().y;
      var i = t.content.children[0].height;
      var o = Math.round(n / i);
      t.scrollToOffset(cc.v2(0, o * i), .3);
      this.onEnded = true;
      this.endType = e;
      this[["_countSel", "_mulSel", "_baseSel", "_sumSel"][e]] = o;
    }
  };
  _ctor.prototype.mouseWheel = function (e) {
    this.listTouchMove(e);
    this.listTouchEnd(e);
  };
  _ctor.prototype.listTouchCancel = function (e) {
    this.isOnly(e) || this.listTouchEnd(e);
  };
  _ctor.prototype.isOnly = function (e) {
    return this[["_betCount", "_betMul", "_betBase", "_sumCount"][e]].length <= 5;
  };
  _ctor.prototype.dealTotalBet = function (e) {
    var t = {};
    for (var n = 0; n < e.betCount.length; ++n) {
      for (var i = 0; i < e.betMul.length; ++i) {
        for (var o = 0; o < e.betBase.length; ++o) {
          var r = e.betCount[n];
          var a = e.betMul[i];
          var s = e.betBase[o];
          var c = Number((r * a * s).toFixed(2));
          t[c] || (t[c] = []);
          t[c].push({
            base: r,
            mul: a,
            baseMul: s
          });
        }
      }
    }
    this.allSumMap = t;
    var l = Object.keys(this.allSumMap);
    var h = [];
    for (n = 0; n < l.length; ++n) {
      var u = Number(l[n]);
      h.push((u / this._rate).toFixed(2));
    }
    h.sort(function (e, t) {
      return Number(e) - Number(t);
    });
    return h;
  };
  _ctor.prototype.update = function (e) {
    if (this.onEnded) {
      var t = this.refreshTotalTime.cur;
      if ((t += e) > this.refreshTotalTime.max) {
        if (this.endType == a.betCount || this.endType == a.betMul || this.endType == a.betBase) {
          var n = this.getSumCount();
          var i = this.getSumIndex(n);
          this._sumSel = i;
          this.total = n;
          var o = this.totalList.content.children[0].height;
          this.totalList.scrollToOffset(cc.v2(0, i * o), .3);
        } else if (this.endType == a.total) {
          n = Number(this._sumCount[this._sumSel + 2]) * this._rate;
          this.total = n;
          var r = this.allSumMap[n][0];
          var s = this.getBteCountIndex(r.base);
          var c = this.getBetMulIndex(r.mul);
          var l = this.getBetBaseIndex(r.baseMul);
          this._countSel = s;
          this._mulSel = c;
          this._baseSel = l;
          o = this.countList.content.children[0].height;
          this.countList.scrollToOffset(cc.v2(0, s * o), .3);
          o = this.mulList.content.children[0].height;
          this.mulList.scrollToOffset(cc.v2(0, c * o), .3);
          o = this.baseList.content.children[0].height;
          this.baseList.scrollToOffset(cc.v2(0, l * o), .3);
        }
        this.enableOptBtn(true);
        this.onEnded = false;
      }
      this.refreshTotalTime.cur = t;
    }
  };
  _ctor.prototype.getSumCount = function () {
    var e = Number(this._betCount[this._countSel + 2]) * this._rate;
    var t = Number(this._betMul[this._mulSel + 2]);
    var n = Number(this._betBase[this._baseSel + 2]);
    return Number((e * t * n).toFixed(2));
  };
  _ctor.prototype.getSumIndex = function (e) {
    for (var t = 2; t < this._sumCount.length - 2; ++t) {
      if (Number(this._sumCount[t]) * this._rate == e) {
        return t - 2;
      }
    }
    return -1;
  };
  _ctor.prototype.getBteCountIndex = function (e) {
    for (var t = 2; t < this._betCount.length - 2; ++t) {
      if (Number(this._betCount[t]) * this._rate == e) {
        return t - 2;
      }
    }
    return -1;
  };
  _ctor.prototype.getBetMulIndex = function (e) {
    for (var t = 2; t < this._betMul.length - 2; ++t) {
      if (Number(this._betMul[t]) == e) {
        return t - 2;
      }
    }
    return -1;
  };
  _ctor.prototype.getBetBaseIndex = function (e) {
    for (var t = 2; t < this._betBase.length - 2; ++t) {
      if (Number(this._betBase[t]) == e) {
        return t - 2;
      }
    }
    return -1;
  };
  Object.defineProperty(_ctor.prototype, "bagGold", {
    set: function (e) {
      this.bagLabel.string = e;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "betGold", {
    set: function (e) {
      this.betLabel.string = e;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "rewardGold", {
    set: function (e) {
      this.rewardLabel.string = e;
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "rate", {
    set: function (e) {
      this._rate = e;
      this.betCount = this._betCount;
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.setThemeColor = function (e) {
    var t = ["gold", "bet", "reward"];
    for (var n = 0; n < t.length; ++n) {
      cc.find("bg2/box/bottom/gold/" + t[n] + "/icon", this.node).color = e;
    }
    var i = this.totalList.content;
    for (n = 0; n < i.childrenCount; ++n) {
      i.children[n].children[0].color = e;
    }
    cc.find("bg2/box/top1/total", this.node).color = e;
    var o = cc.find("bg2/box/bottom/roll", this.node).getComponent(cc.Button);
    o.node.color = e;
    o.normalColor = e;
    o.pressedColor = e;
    o.hoverColor = e;
    o.disabledColor = e;
    var r = cc.find("bg2/box/bottom/max", this.node).getComponent(cc.Button);
    r.node.color = e;
    r.normalColor = e;
    r.pressedColor = e;
    r.hoverColor = e;
    r.disabledColor = e;
    r.node.children[0].color = e;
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
    var r = cc.moveTo(.2, cc.v2(0, -146)).easing(cc.easeSineOut());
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
  _ctor.prototype.btnClick = function (e, t) {
    var n = this;
    if ("sure" == t) {
      this.close(function () {
        if (n.viewData.sure) {
          var e = {
            betCount: n._betCount[n._countSel + 2],
            betMul: n._betMul[n._mulSel + 2],
            betBase: n._betBase[n._baseSel + 2],
            total: n.total,
            countSel: n._countSel,
            mulSel: n._mulSel,
            baseSel: n._baseSel
          };
          console.log("自定义投注:", e);
          n.viewData.sure(e);
        }
      });
    } else if ("max" == t) {
      this.countList.scrollToBottom(.3);
      this.mulList.scrollToBottom(.3);
      this.baseList.scrollToBottom(.3);
      this.totalList.scrollToBottom(.3);
      this._countSel = this._betCount.length - 4 - 1;
      this._mulSel = this._betMul.length - 4 - 1;
      this._baseSel = this._betBase.length - 4 - 1;
      this._sumSel = this._sumCount.length - 4 - 1;
      this.total = this.getSumCount();
      this.enableOptBtn(true);
      this.viewData.max && this.viewData.max();
    } else {
      "close" == t && this.close();
    }
  };
  Object.defineProperty(_ctor.prototype, "betCount", {
    set: function (e) {
      if (e) {
        e = JSON.parse(JSON.stringify(e));
        var t = [];
        for (var n = 0; n < e.length; ++n) {
          var i = Number(e[n]);
          i = !isNaN(i) && i > 0 ? (e[n] / this._rate).toFixed(2) : e[n];
          t.push(i);
        }
        e = t;
        this._betCount = this.dealCount(e);
        this.resetList(this.countList);
        this.updateList(this.countList, e);
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "betMul", {
    set: function (e) {
      if (e) {
        e = JSON.parse(JSON.stringify(e));
        this._betMul = this.dealCount(e);
        this.resetList(this.mulList);
        this.updateList(this.mulList, e);
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "betBase", {
    set: function (e) {
      if (e) {
        e = JSON.parse(JSON.stringify(e));
        this._betBase = this.dealCount(e);
        this.resetList(this.baseList);
        this.updateList(this.baseList, e);
      }
    },
    enumerable: false,
    configurable: true
  });
  Object.defineProperty(_ctor.prototype, "sumCount", {
    set: function (e) {
      if (e) {
        e = JSON.parse(JSON.stringify(e));
        this._sumCount = this.dealCount(e);
        this.resetList(this.totalList);
        this.updateList(this.totalList, e);
      }
    },
    enumerable: false,
    configurable: true
  });
  _ctor.prototype.dealCount = function (e) {
    var t = e.length > 1 ? "-" : " ";
    e.push(t);
    e.push(" ");
    e.unshift(t);
    e.unshift(" ");
    return e;
  };
  _ctor.prototype.updateList = function (e, t) {
    var n = e.content;
    for (var i = 0; i < t.length; ++i) {
      var o = t[i];
      var r = n.children[i];
      r || ((r = cc.instantiate(n.children[0])).parent = n);
      r.active = true;
      r.children[0].getComponent(cc.Label).string = o;
    }
  };
  _ctor.prototype.resetList = function (e) {
    var t = e.content;
    for (var n = 0; n < t.childrenCount; ++n) {
      t.children[n].active = false;
    }
  };
  _ctor.prototype.enableOptBtn = function (e) {
    var t = cc.find("bg2/box/bottom/roll", this.node);
    t.getComponent(cc.Button).interactable = e;
    t.opacity = e ? 255 : 127.5;
    var n = cc.find("bg2/box/bottom/max", this.node);
    var i = e && this._sumSel < this._sumCount.length - 5;
    n.getComponent(cc.Button).interactable = i;
    n.opacity = i ? 255 : 127.5;
    cc.find("bg2/box/top/close", this.node).getComponent(cc.Button).interactable = e;
  };
  cc__decorate([ccp_property(cc.ScrollView)], _ctor.prototype, "countList", undefined);
  cc__decorate([ccp_property(cc.ScrollView)], _ctor.prototype, "mulList", undefined);
  cc__decorate([ccp_property(cc.ScrollView)], _ctor.prototype, "baseList", undefined);
  cc__decorate([ccp_property(cc.ScrollView)], _ctor.prototype, "totalList", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "bagLabel", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "betLabel", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "rewardLabel", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($LayerBase.LayerBase);
exports.BetCustom = exp_BetCustom;