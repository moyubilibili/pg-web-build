var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.ZCM_main = undefined;
var a;
var s;
var d;
var $Events = require("Events");
var $GoldRoll = require("GoldRoll");
var $GameBase = require("GameBase");
var $ZCM_BigWin = require("ZCM_BigWin");
var $ZCM_config = require("ZCM_config");
var $ZCM_item = require("ZCM_item");
var $ZCM_TestServer = require("ZCM_TestServer");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
(function (e) {
  e[e.bag = 1] = "bag";
  e[e.bet = 2] = "bet";
  e[e.get = 3] = "get";
})(a || (a = {}));
(function (e) {
  e[e.ready = 1] = "ready";
  e[e.roll = 2] = "roll";
  e[e.remove = 3] = "remove";
  e[e.result = 4] = "result";
  e[e.wait = 5] = "wait";
})(s || (s = {}));
(function (e) {
  e[e.idle = 1] = "idle";
  e[e.roll = 2] = "roll";
  e[e.gray = 3] = "gray";
})(d || (d = {}));
var S = $ZCM_config.ZCM_config.bundleName;
var exp_ZCM_main = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.rollNode = null;
    t.resultNode = null;
    t.goldInfo = null;
    t.menuBtns = null;
    t.optBtns = null;
    t.rollItem = null;
    t.rollBtn = null;
    t.rewardMask = null;
    t.freeView = null;
    t.freeResult = null;
    t.winGoldAnim = null;
    t.freeBottomCount = null;
    t.midTips = null;
    t.winCount = null;
    t.autoBtn = null;
    t.betSelectPrefab = null;
    t.soundSmallTip = null;
    t.popTip = null;
    t.screenBtn = null;
    t.bigWinPrefab = null;
    t.itemInfoView = null;
    t.mulMask = null;
    t.freeAgain = null;
    t.pointAni = null;
    t.freeNodes = [];
    t.nLuLabel = null;
    t.fLuLabel = null;
    t.topsp = null;
    t.bottomsp = null;
    t.speedMask = null;
    t.speedNode = null;
    t.rayNode = null;
    t.mulAniNode = null;
    t.mulAniNode2 = null;
    t.curMulLabel = null;
    t.mulLabel = null;
    t.mulBg = null;
    t.mulLight = null;
    t.mulInfoBg = [];
    t.testServer = new $ZCM_TestServer.ZCM_TestServer();
    t.curGameState = s.ready;
    t.rollIndex = 0;
    t.onBtnAction = false;
    t.resultStep = 0;
    t.rollTopIndex = [];
    t.rollStopIndex = [];
    t.rollCircle = [];
    t.rollOnStop = [];
    t.rollMoveSpeed = [];
    t.rollTotalCircle = [];
    t.rollOnSpeed = [];
    t.rollSpeedIndex = [];
    t.checkFree = false;
    t.checkFree2 = false;
    t.lineCount = 0;
    t.btnState = d.idle;
    t.nMulIndex = 0;
    t.onFreeFade = false;
    t.onResultFade = false;
    t.onFreeResult = false;
    t.freeTotalCount = 0;
    t.freeCount = 0;
    t.firstFree = false;
    t.isFree = false;
    t.midTipShowIndex = 0;
    t.tipShowIndexArr = [];
    t.curBet = 0;
    t.curLevel = 1;
    t.autoCount = 0;
    t.isAutoRoll = false;
    t.isAutoFade = false;
    t.myGold = 0;
    t.offSpeed = .3;
    t.isSpeed = false;
    t.preSpeed = false;
    t.needQuickStop = false;
    t.allOnRoll = false;
    t.bigWinView = null;
    t.preData = null;
    t.roomInfo = null;
    t.freeTotalGet = 0;
    t.curAddNeko = [];
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.roomInfo = gPlayer.getInfo("roomInfo");
    this.setThemeColor($ZCM_config.ZCM_config.theme_color);
  };
  _ctor.prototype.init = function () {
    var e = this.testServer;
    this.testServer.initEvent();
    e.initFirstMap(e.first_map);
    var t = e.first_map;
    this.lineCount = $ZCM_config.ZCM_config.h + e.showOther;
    this.createRollView(this.rollNode, t);
    this.createRollView(this.resultNode, t);
    this.setThemeColor($ZCM_config.ZCM_config.theme_color);
    this.setGoldColor("roll_stop");
    this.showBtns("opt", false);
    this.setGoldNum(a.get, 0);
    this.nLuLabel.string = e.totalLu[this.resultStep];
    this.fLuLabel.string = e.totalLu[this.resultStep];
    this.mulLight.node.active = false;
    this.curMulLabel.node.active = false;
    this.mulLabel.node.active = false;
    this.mulAniNode2.active = false;
    this.mulMask.active = false;
    this.speedMask.active = true;
    this.rollNode.active = true;
    this.rollBtn.node.active = true;
    this.onBtnAction = false;
    this.rewardMask.active = false;
    this.resultNode.active = true;
    this.freeView.active = false;
    this.checkFree = false;
    this.checkFree2 = false;
    this.enableResultNode(false);
    this.freeResult.active = false;
    for (var i = 0; i < this.freeNodes.length; i++) {
      this.freeNodes[i].active = false;
    }
    this.pointAni.active = false;
    this.midTips.active = true;
    this.winCount.active = false;
    this.winGoldAnim.active = false;
    this.autoBtn.node.active = false;
    this.popTip.active = false;
    this.freeAgain.active = false;
    this.randomTipShowIndex();
    this.playMidTips();
    this.bigWinView = cc.instantiate(this.bigWinPrefab);
    this.bigWinView.parent = this.node;
    this.bigWinView.active = false;
    var o = gAudio.getMusicVolume() > 0;
    this.soundSmallTip.active = !o;
    var n = o ? "Group" : "ic_soundoff";
    gHelper.loadPic("image/common/" + n, this.menuBtns.getChildByName("sound").getChildByName("btn"), S);
    this.initItemInfoView();
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnRoll, this);
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveRoll, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnAuto, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveAuto, this);
  };
  _ctor.prototype.start = function () {
    gEvent.on($Events.GameEvent.UPD_USER, this.updateUserInfo, this);
    this.preData = gPlayer.getInfo("roomInfo");
    if (this.preData && this.preData.free) {
      gAudio.playMusic("sound/bgm_fs", S);
    } else {
      gAudio.playMusic("sound/bgm_mg", S);
    }
    this.testServer;
    this.preData && this.preData.map && this.preData.map.length;
    this.init();
    if (this.preData && this.preData.free) {
      this.isFree = true;
      this.freeCount = this.preData.free;
      this.freeTotalCount = this.preData.all_free;
      this.freeBottomCount.active = true;
      this.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = this.preData.free.toString();
      this.freeBottomCount.getChildByName("count").active = true;
      this.freeBottomCount.getChildByName("remaining_fs").active = true;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      this.rollBtn.node.active = false;
      this.autoBtn.node.active = false;
      this.optBtns.active = false;
      this.goldInfo.getChildByName("bet").y = -30;
      this.goldInfo.getChildByName("reward").y = -30;
      this.goldInfo.getChildByName("gold").y = -30;
      this.setFreeTime(this.freeCount);
      for (var e = 0; e < this.freeNodes.length; e++) {
        this.freeNodes[e].active = true;
      }
      this.midTips.active = false;
      cc.find("bottom_tip/tip/freetip", this.node).active = true;
      this.nMulIndex = this.preData.win_double;
      this.setNMul(this.nMulIndex);
      this.topsp.setAnimation(0, "mfzjm_dingbu_hua", true);
      this.bottomsp.setAnimation(0, "mf-xz-dl", true);
      this.rayNode.active = false;
      this.mulBg.node.active = true;
      this.mulBg.setAnimation(0, "beishu-loop", true);
      this.playFreeMidTips();
    } else {
      this.topsp.setAnimation(0, "zjm_dingbu_hua", true);
      this.bottomsp.setAnimation(0, "zjm-yuansu", true);
      this.rayNode.active = true;
      this.mulBg.node.active = false;
    }
    this.initBetPanel();
  };
  _ctor.prototype.updateUserInfo = function (e) {
    this.myGold = e.gold;
    this.setGoldNum(a.bag, this.myGold);
  };
  _ctor.prototype.initBetPanel = function () {
    var e = this;
    this.curGameState = s.wait;
    this.testServer.betPanel(function (t) {
      console.log("房间信息:", t);
      e.curGameState = s.ready;
      e.curBet = e.roomInfo.curdouble * e.roomInfo.curgrade * e.roomInfo.base_arr[0];
      e.setGoldNum(a.bet, e.curBet);
      e.myGold = e.roomInfo.gold;
      e.setGoldNum(a.bag, e.myGold);
      if (e.isFree) {
        e.freeTotalGet = e.roomInfo.all_score;
        e.setGoldNum(a.get, e.roomInfo.all_score);
        setTimeout(function () {
          e.freeCount--;
          e.setFreeTime(e.freeCount);
          e.rollBegin();
        }, 1e3);
      } else {
        e.setGoldNum(a.get, 0);
      }
    });
  };
  _ctor.prototype.createRollView = function (e, t) {
    var i = $ZCM_config.ZCM_config;
    for (var o = 0; o < i.w + 1; ++o) {
      this.rollTopIndex[o] = this.lineCount - 1;
      this.rollStopIndex[o] = false;
      this.rollCircle[o] = 0;
      this.rollOnStop[o] = false;
      this.rollMoveSpeed[o] = 57;
      this.rollTotalCircle[o] = 4;
      this.rollSpeedIndex[o] = false;
      this.rollOnSpeed[o] = false;
      var n = e.getChildByName(o.toString());
      if (o == i.w) {
        this.rollTopIndex[o] = 5;
        for (var r = 0; r < 6; ++r) {
          (c = cc.instantiate(this.rollItem)).parent = n;
          c.x = r * i.gw - 315;
          c.y = 0;
          c.name = "" + r;
          (l = c.getComponent($ZCM_item.ZCM_item)).setType(t[r][6]);
          r > 0 && r < 5 && l.cardType == $ZCM_config.ZCM_config.item_type.free && l.playWildBgAnim();
        }
      } else {
        for (r = 0; r < this.lineCount; ++r) {
          var c;
          (c = cc.instantiate(this.rollItem)).parent = n;
          c.x = 0;
          c.y = r * i.gh + i.gh / 2;
          c.zIndex = this.lineCount - r - 1;
          c.name = "" + r;
          var l = c.getComponent($ZCM_item.ZCM_item);
          if (r < t[o].length) {
            l.setType(t[o][r]);
          } else {
            l.randomType();
          }
          if (r > 0 && r < this.lineCount - 1 && l.cardType == $ZCM_config.ZCM_config.item_type.free) {
            c.zIndex = 99 - r;
            l.playWildBgAnim();
          }
        }
      }
    }
  };
  _ctor.prototype.dealSpeedRollIndex = function () {
    if (!this.isSpeed || this.isFree) {
      var e = this.testServer.curResult.map[this.resultStep];
      this.checkFree2 = false;
      var t = 0;
      var i = e.length;
      for (c = 1; c < e.length - 1; ++c) {
        (o = e[c])[o.length - 1] == $ZCM_config.ZCM_config.item_type.free && t++;
      }
      if (t >= 3) {
        i = 0;
      } else {
        for (c = 0; c < e.length; ++c) {
          var o = e[c];
          var n = false;
          for (var r = 0; r < o.length - 1; ++r) {
            if (o[r] % 100 == $ZCM_config.ZCM_config.item_type.free && ++t >= 3) {
              i = c + 1;
              n = true;
              break;
            }
          }
          if (n) {
            break;
          }
        }
      }
      for (c = 0; c < e.length; ++c) {
        n = c >= i;
        this.rollSpeedIndex[c] = n;
        n && (this.checkFree2 = true);
      }
    } else {
      for (var c = 0; c < $ZCM_config.ZCM_config.w; ++c) {
        this.rollSpeedIndex[c] = false;
      }
      this.checkFree2 = false;
    }
  };
  _ctor.prototype.initItemInfoView = function () {
    for (var e = 0; e < this.itemInfoView.childrenCount; ++e) {
      var t = this.itemInfoView.children[e];
      t.active = false;
      t.opacity = 0;
      var i = cc.instantiate(this.rollItem);
      i.name = "card";
      i.parent = t;
    }
  };
  _ctor.prototype.mouseOnRoll = function () {
    var e = this.rollBtn.node.getChildByName("mouse_on");
    var t = this.btnState == d.idle;
    e.active = t;
    t && e.getComponent(sp.Skeleton).setAnimation(0, "xuanfu-idle", true);
  };
  _ctor.prototype.mouseLeaveRoll = function () {
    this.rollBtn.node.getChildByName("mouse_on").active = false;
  };
  _ctor.prototype.mouseOnAuto = function () {
    var e = this.autoBtn.node.getChildByName("mouse_on");
    var t = this.autoCount > 0;
    e.active = t;
    t && e.getComponent(sp.Skeleton).setAnimation(0, "zidong-xuanfu", true);
  };
  _ctor.prototype.mouseLeaveAuto = function () {
    this.autoBtn.node.getChildByName("mouse_on").active = false;
  };
  _ctor.prototype.rollBegin = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var e;
      var t;
      var i;
      var o = this;
      return cc__generator(this, function (n) {
        switch (n.label) {
          case 0:
            if ((e = this.curGameState) == s.roll) {
              this.needQuickStop = true;
              return [2];
            } else if (e != s.ready) {
              return [2];
            } else {
              this.curGameState = s.wait;
              if (this.isSpeed) {
                gAudio.playSound("sound/fsWonRemainingIncrease", S);
              } else {
                gAudio.playSound("sound/spinBtn", S);
              }
              t = this.testServer;
              i = this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string;
              this.curBet = Number(i) * t.goldRate;
              console.log("dddddd:::-------:::", this.myGold, typeof this.myGold, this.curBet, typeof this.curBet);
              if (Number(this.myGold) < Number(this.curBet) && !this.isFree) {
                return this.showTips("钱包余额不足", "bag"), this.curGameState = s.ready, this.btnState = d.idle, this.rollBtn.interactable = true, this.autoCount > 0 && this.autoStopClick(), [2];
              } else {
                return [4, t.newResult(this.curBet, function () {
                  o.curGameState = s.roll;
                  if (!o.isFree) {
                    o.myGold -= o.curBet;
                    o.setGoldNum(a.bag, o.myGold);
                  }
                  var e = o.isSpeed && !o.isFree ? 0 : .1;
                  var t = o.isSpeed && !o.isFree ? .12 : 0;
                  var i = o.isSpeed && !o.isFree ? 30 : 0;
                  var n = function (n) {
                    o.rollTopIndex[n] = o.lineCount - 1;
                    o.rollStopIndex[n] = false;
                    o.rollCircle[n] = o.isSpeed && !o.isFree ? o.rollTotalCircle[n] - 1 : 0;
                    o.rollOnStop[n] = false;
                    o.rollMoveSpeed[n] = o.isSpeed && !o.isFree ? 90 : 57;
                    o.rollSpeedIndex[n] = false;
                    o.rollOnSpeed[n] = false;
                    if (n == $ZCM_config.ZCM_config.w) {
                      o.rollTopIndex[n] = 5;
                      var r = o.rollNode.children[n];
                      var c = o.resultNode.children[n];
                      var l = 0;
                      var a = function (e) {
                        var o = r.getChildByName(e.toString());
                        var n = cc.delayTime(l);
                        var a = cc.moveBy(t, cc.v2(i, 0)).easing(cc.easeOut(1));
                        var s = cc.callFunc(function () {
                          o.getComponent($ZCM_item.ZCM_item).hideWildBgAnim();
                          c.getChildByName(e.toString()).getComponent($ZCM_item.ZCM_item).hideWildBgAnim();
                          o.stopAllActions();
                        });
                        var d = cc.sequence(n, a, s);
                        o.stopAllActions();
                        o.runAction(d);
                      };
                      for (var s = 0; s < r.childrenCount; ++s) {
                        a(s);
                      }
                      var d = l + t;
                      var u = cc.delayTime(d);
                      var h = cc.callFunc(function () {
                        o.rollIndex++;
                        o.rollIndex == $ZCM_config.ZCM_config.w + 1 && (o.allOnRoll = true);
                      });
                      r.stopAllActions();
                      r.runAction(cc.sequence(u, h));
                    } else {
                      r = o.rollNode.children[n];
                      var p = o.resultNode.children[n];
                      l = n * e;
                      var g = function (e) {
                        var o = r.getChildByName(e.toString());
                        var n = cc.delayTime(l);
                        var c = cc.moveBy(t, cc.v2(0, i)).easing(cc.easeOut(1));
                        var a = cc.callFunc(function () {
                          o.getComponent($ZCM_item.ZCM_item).hideWildBgAnim();
                          p.getChildByName(e.toString()).getComponent($ZCM_item.ZCM_item).hideWildBgAnim();
                          o.stopAllActions();
                        });
                        var s = cc.sequence(n, c, a);
                        o.stopAllActions();
                        o.runAction(s);
                      };
                      for (s = 0; s < r.childrenCount; ++s) {
                        g(s);
                      }
                      d = l + t;
                      u = cc.delayTime(d);
                      h = cc.callFunc(function () {
                        o.rollIndex++;
                        o.rollIndex == $ZCM_config.ZCM_config.w + 1 && (o.allOnRoll = true);
                      });
                      r.stopAllActions();
                      r.runAction(cc.sequence(u, h));
                    }
                  };
                  for (var r = 0; r < $ZCM_config.ZCM_config.w + 1; ++r) {
                    n(r);
                  }
                  o.rollNode.active = true;
                  o.rollIndex = 0;
                  o.resultStep = 0;
                  o.enableResultNode(false);
                  o.dealSpeedRollIndex();
                  o.resetLuLabel();
                  o.btnState = d.roll;
                  o.isAutoRoll || o.playBtnStartAnim();
                  var c = function (e) {
                    o.winCount.active = false;
                    o.winGoldAnim.active = false;
                    if (o.isFree) {
                      cc.find("bottom_tip/tip/freetip", o.node).active = true;
                      e && o.playFreeMidTips();
                    } else {
                      o.midTips.active = true;
                      o.randomTipShowIndex();
                      o.playMidTips();
                    }
                  };
                  if (!o.midTips.active || o.isFree) {
                    var l = o.winGoldAnim.getChildByName("bg");
                    if (o.winGoldAnim.active && l.active) {
                      var u = cc.fadeTo(.3, 0);
                      var h = cc.callFunc(function () {
                        l.active = false;
                        c(true);
                      });
                      l.stopAllActions();
                      l.runAction(cc.sequence(u, h));
                    } else {
                      c(false);
                    }
                  }
                  o.isFree || o.setGoldNum(a.get, 0);
                  o.mulMask.active && o.screenMulFade();
                  o.preSpeed = o.isSpeed && !o.isFree;
                }, function () {
                  o.curGameState = s.ready;
                })];
              }
            }
          case 1:
            if (!n.sent()) {
              if (this.isFree) {
                setTimeout(function () {
                  o.setFreeTime(o.freeCount);
                  o.rollBegin();
                }, 1e3);
              } else {
                this.curGameState = s.ready;
                this.btnState = d.idle;
                this.rollBtn.node.active = true;
                this.rollBtn.interactable = true;
                this.autoStopClick();
              }
            }
            return [2];
        }
      });
    });
  };
  _ctor.prototype.resetRoll = function () {
    for (var e = 0; e < $ZCM_config.ZCM_config.w + 1; ++e) {
      var t = this.rollNode.children[e];
      if (e == $ZCM_config.ZCM_config.w) {
        for (var i = 0; i < 6; ++i) {
          (o = t.getChildByName(i.toString())).x = i * $ZCM_config.ZCM_config.gw - 315;
          o.stopAllActions();
        }
      } else {
        for (i = 0; i < this.lineCount; ++i) {
          var o;
          (o = t.getChildByName(i.toString())).y = i * $ZCM_config.ZCM_config.gh + $ZCM_config.ZCM_config.gh / 2;
          o.zIndex = this.lineCount - i - 1;
          o.stopAllActions();
        }
      }
    }
  };
  _ctor.prototype.quickStop = function () {
    if (!(this.isSpeed && !this.isFree)) {
      gAudio.playSound("sound/spinStopQuick");
      this.resetRoll();
      this.setResult();
      this.rollEnd();
    }
  };
  _ctor.prototype.setLuLabel = function () {
    var e = this.nLuLabel.node.getComponent($GoldRoll.GoldRoll);
    var t = this.fLuLabel.node.getComponent($GoldRoll.GoldRoll);
    var i = this.nLuLabel.string;
    var o = "..." == i ? 0 : Number(i);
    if (this.isFree || !this.isSpeed) {
      e.play(o, this.testServer.totalLu[this.resultStep], .5, true);
      t.play(o, this.testServer.totalLu[this.resultStep], .5, true);
    } else {
      this.isSpeed && (this.nLuLabel.string = this.testServer.totalLu[this.resultStep]);
    }
  };
  _ctor.prototype.resetLuLabel = function () {
    this.nLuLabel.string = "...";
    this.fLuLabel.string = "...";
  };
  _ctor.prototype.setNMul = function (e) {
    var t = e > 0;
    this.mulLabel.string = "x" + e;
    this.mulLabel.node.active = t;
    if (!t) {
      this.mulLabel.node.stopAllActions();
      this.mulLabel.node.runAction(cc.fadeTo(.1, 0));
    }
  };
  _ctor.prototype.updateBtnState = function () {
    var e = d;
    var t = this.rollBtn.node.getChildByName("arrow");
    var i = this.rollBtn.node.getChildByName("arrow_gray");
    var o = this.rollBtn.node.getChildByName("arrow_blur");
    t.active = i.active = o.active = false;
    var n = 0;
    if (this.btnState == e.idle) {
      n = 1.5;
      t.active = true;
      this.setOptBtnEnable(true);
      this.setGoldColor("roll_stop");
    } else if (this.btnState == e.roll) {
      n = 18;
      o.active = true;
      this.setOptBtnEnable(false);
      this.setGoldColor("roll_begin");
    } else if (this.btnState == e.gray) {
      i.active = true;
      this.rollBtn.interactable = false;
      this.setOptBtnEnable(false);
      this.setGoldColor("roll_begin");
    }
    this.screenBtn.node.active = this.btnState == e.roll;
    t.angle -= n;
    i.angle -= n;
    o.angle -= n;
  };
  _ctor.prototype.playBtnStartAnim = function () {
    this.rollBtn.node.getChildByName("click").getComponent(sp.Skeleton).setAnimation(0, "dianji", false);
  };
  _ctor.prototype.itemStopAction = function (e) {
    var t = this;
    if (!this.rollOnStop[e]) {
      var i = this.rollSpeedIndex[e];
      this.rollOnStop[e] = true;
      if (this.preSpeed) {
        e == $ZCM_config.ZCM_config.w - 1 && gAudio.playSound("sound/spinStopQuick", S);
      } else {
        gAudio.playSound("sound/spinStop", S);
        if (i) {
          if (e < $ZCM_config.ZCM_config.w - 1) {
            gAudio.playSound("sound/fsSpin", S);
          } else {
            gAudio.playSound("sound/fastspinEnd", S);
          }
        } else {
          gAudio.playSound("sound/spinStop", S);
        }
      }
      var o = false;
      if (e < $ZCM_config.ZCM_config.w - 1) {
        var n = e + 1;
        this.rollSpeedIndex[n] && (o = true);
      }
      if (o) {
        gAudio.playSound("sound/fastspinStart", S);
        n = e + 1;
        this.enableSpeedAnim(n, true);
        this.rollOnSpeed[n] = true;
        this.rollCircle[n] -= 8;
        this.rollStopIndex[n] = false;
        var r = this.rollTopIndex[n];
        this.offSpeed = .33;
        this.rollMoveSpeed[n] = 65 - r * ($ZCM_config.ZCM_config.gh / 65) * this.offSpeed;
        var c = this.rollNode.children[n];
        for (var l = 0; l < c.childrenCount; ++l) {
          ;
        }
      }
      var a = this.rollNode.children[e];
      if (e == $ZCM_config.ZCM_config.w) {
        var s = function (i) {
          var o = a.getChildByName(i.toString());
          var n = o.getComponent($ZCM_item.ZCM_item);
          var r = i * $ZCM_config.ZCM_config.gw - 315;
          o.x = r;
          var c = function () {
            if (i > 0 && i < t.lineCount - 1) {
              if (n.cardType == $ZCM_config.ZCM_config.item_type.free) {
                gAudio.playSound("sound/symScatter", S);
                if (t.checkFree2) {
                  o.active = false;
                  var r = t.resultNode.children[e].getChildByName(i.toString());
                  r.active = true;
                  (c = r.getComponent($ZCM_item.ZCM_item)).setType(n.cardType);
                  c.playWildDownAnim(1);
                } else {
                  var c;
                  (c = o.getComponent($ZCM_item.ZCM_item)).playWildDownAnim(2);
                }
              } else if (n.cardType == $ZCM_config.ZCM_config.item_type.baida) {
                gAudio.playSound("sound/symWild", S);
              } else {
                n.cardType == $ZCM_config.ZCM_config.item_type.cat && o.getComponent($ZCM_item.ZCM_item).playCatAni();
              }
            }
          };
          if (d.preSpeed) {
            c();
          } else {
            o.x = r - 10;
            cc.moveTo(.1, cc.v2(o.x + 4, o.y));
            cc.callFunc(function () {});
            var l = [cc.moveTo(.1, cc.v2(r, o.y)), cc.callFunc(function () {
              c();
            })];
            o.runAction(cc.sequence(l));
          }
        };
        var d = this;
        for (var u = 0; u < 6; ++u) {
          s(u);
        }
      } else {
        var h = function (o) {
          var n = a.getChildByName(o.toString());
          var r = n.getComponent($ZCM_item.ZCM_item);
          if (r.cardType == $ZCM_config.ZCM_config.item_type.free) {
            n.zIndex = 99 - o;
          } else {
            n.zIndex = p.lineCount - o - 1;
          }
          var c = o * $ZCM_config.ZCM_config.gh + $ZCM_config.ZCM_config.gh / 2;
          n.y = c;
          var l = function () {
            var c = e == $ZCM_config.ZCM_config.w - 1;
            if (o > 0 && o < t.lineCount - 1) {
              if (r.cardType == $ZCM_config.ZCM_config.item_type.free) {
                gAudio.playSound("sound/symScatter", S);
                if (t.checkFree2) {
                  if (c) {
                    (l = n.getComponent($ZCM_item.ZCM_item)).playWildDownAnim(2);
                  } else {
                    n.active = false;
                    var l;
                    var a = t.resultNode.children[e].getChildByName(o.toString());
                    a.active = true;
                    (l = a.getComponent($ZCM_item.ZCM_item)).setType(r.cardType);
                    l.playWildDownAnim(1);
                  }
                } else {
                  (l = n.getComponent($ZCM_item.ZCM_item)).playWildDownAnim(2);
                }
              } else if (r.cardType == $ZCM_config.ZCM_config.item_type.baida) {
                gAudio.playSound("sound/symWild", S);
              } else {
                r.cardType == $ZCM_config.ZCM_config.item_type.cat && n.getComponent($ZCM_item.ZCM_item).playCatAni();
              }
            }
            if (o == t.lineCount - 1) {
              if (i) {
                t.enableSpeedAnim(e, false);
                t.rollOnSpeed[e] = false;
              }
              c && t.rollEnd();
            }
          };
          if (p.preSpeed) {
            l();
          } else {
            n.y = c - 10;
            cc.moveTo(.1, cc.v2(n.x, n.y + 4));
            cc.callFunc(function () {});
            var s = [cc.moveTo(.1, cc.v2(n.x, c)), cc.callFunc(function () {
              l();
            })];
            n.runAction(cc.sequence(s));
          }
        };
        var p = this;
        for (u = 0; u < this.lineCount; ++u) {
          h(u);
        }
      }
    }
  };
  _ctor.prototype.enableSpeedAnim = function (e, t) {
    var i = this.speedNode.children[e].getComponent(sp.Skeleton);
    i.node.active = true;
    if (t) {
      i.setAnimation(0, "js-start", false);
      i.setCompleteListener(function () {
        i.setCompleteListener(null);
        i.setAnimation(0, "js-loop", true);
      });
      for (var o = 0; o < $ZCM_config.ZCM_config.w + 1; ++o) {
        if (o == e) {
          this.enableSpeedMask(o, false);
        } else {
          this.enableSpeedMask(o, true);
        }
      }
      var n = cc.find("bottom_tip/tip/getfreeNode", this.node);
      n.active = true;
      this.playAnimClip(n.getChildByName("getfree"), true);
    } else {
      i.setAnimation(0, "js-end", false);
      i.setCompleteListener(function () {
        i.node.active = false;
      });
    }
  };
  _ctor.prototype.getOnSpeedIndex = function () {
    var e = this.rollOnSpeed.length;
    for (var t = 0; t < this.rollOnSpeed.length; ++t) {
      this.rollOnSpeed[t] && (e = t);
    }
    return e;
  };
  _ctor.prototype.update = function () {
    if (this.curGameState == s.roll && (!this.isSpeed || this.allOnRoll)) {
      var e;
      var t = undefined;
      var i = {};
      var o = this.getOnSpeedIndex();
      if (!this.rollOnStop[6] && this.rollIndex >= 1) {
        var n = this.rollNode.children[6];
        var r = this.rollMoveSpeed[6];
        for (var c = 0; c < n.childrenCount; ++c) {
          (e = n.getChildByName(c.toString())).x -= r;
          var l = -335;
          if (e.x < l) {
            if (this.rollStopIndex[6] && 0 == c) {
              if (c <= this.rollIndex) {
                this.itemStopAction(6);
                break;
              }
              t = e;
            } else {
              t = e;
            }
          }
        }
      }
      for (var a = 0; a < this.rollIndex - 1; ++a) {
        n = this.rollNode.children[a];
        r = this.rollMoveSpeed[a];
        if (!this.rollOnStop[a]) {
          for (c = 0; c < n.childrenCount; ++c) {
            (e = n.getChildByName(c.toString())).y -= r;
            l = $ZCM_config.ZCM_config.gh / 2 - 20;
            if (e.y < l) {
              if (this.rollStopIndex[a] && 0 == c) {
                if (a <= o) {
                  this.itemStopAction(a);
                  break;
                }
                i[a] = e;
              } else {
                i[a] = e;
              }
            }
          }
        }
      }
      for (var d in i) {
        a = Number(d);
        n = this.rollNode.children[a];
        var u = this.rollTopIndex[a];
        var h = n.getChildByName(u.toString());
        (e = i[a]).y = h.y + $ZCM_config.ZCM_config.gh;
        var p = e.getComponent($ZCM_item.ZCM_item);
        if (++u > n.childrenCount - 1) {
          u = 0;
          if (!this.rollStopIndex[a]) {
            this.rollCircle[a]++;
            this.rollCircle[a] >= this.rollTotalCircle[a] && (this.rollStopIndex[a] = true);
          }
        }
        this.rollTopIndex[a] = u;
        if (this.rollStopIndex[a] && u >= 0 && u < $ZCM_config.ZCM_config.h + this.testServer.showOther) {
          var g = this.testServer.resultMap[this.resultStep][a][u];
          if (a > this.rollIndex - 1) {
            p.randomType();
          } else {
            p.reset();
            p.setType(g);
          }
        } else {
          p.randomType();
        }
      }
      if (t) {
        n = this.rollNode.children[6];
        u = this.rollTopIndex[6];
        h = n.getChildByName(u.toString());
        (e = t).x = h.x + $ZCM_config.ZCM_config.gw;
        p = e.getComponent($ZCM_item.ZCM_item);
        if (++u > n.childrenCount - 1) {
          u = 0;
          if (!this.rollStopIndex[6]) {
            this.rollCircle[6]++;
            this.rollCircle[6] >= this.rollTotalCircle[6] && (this.rollStopIndex[6] = true);
          }
        }
        this.rollTopIndex[6] = u;
        if (this.rollStopIndex[6] && u >= 0 && u < 6) {
          g = this.testServer.resultMap[this.resultStep][u][6];
          p.reset();
          p.setType(g);
        } else {
          p.randomType();
        }
      }
      for (a = 0; a < this.rollOnSpeed.length; ++a) {
        if (this.rollOnSpeed[a]) {
          this.rollMoveSpeed[a] -= this.offSpeed;
          this.rollMoveSpeed[a] < 6 && (this.rollMoveSpeed[a] = 6);
        }
      }
    }
    this.updateBtnState();
    this.checkQuickStop();
  };
  _ctor.prototype.checkQuickStop = function () {
    this.needQuickStop && this.allOnRoll && this.curGameState == s.roll && this.quickStop();
  };
  _ctor.prototype.showFreeView = function (e) {
    var t = this;
    gAudio.playMusic("sound/bgm_fs", S);
    gAudio.playSound("sound/fsIntro", S);
    this.freeView.active = true;
    this.freeView.opacity = 255;
    var i = cc.fadeTo(.5, 255);
    var o = this.freeView.getChildByName("bg");
    o.active = true;
    o.opacity = 0;
    var n = this.freeView.getChildByName("freature_loading");
    n.active = true;
    n.opacity = 0;
    var r = cc.fadeTo(.5, 255);
    n.runAction(r);
    var c = this.freeView.getChildByName("sure");
    c.active = false;
    var l = this.freeView.getChildByName("btn_anim");
    l.active = false;
    var a = this.freeView.getChildByName("bg_anim");
    a.active = true;
    var s = a.getComponent(sp.Skeleton);
    s.setAnimation(0, "mianfei-start", false);
    s.setCompleteListener(function () {
      s.setCompleteListener(null);
      t.freeSureBtnCall();
    });
    var d = cc.callFunc(function () {
      l.active = true;
      c.active = true;
      var i = l.getComponent(sp.Skeleton);
      i.setAnimation(0, "button-start", false);
      t.freeBottomCount.active = true;
      t.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = e.toString();
      t.freeBottomCount.getChildByName("count").active = true;
      t.freeBottomCount.getChildByName("remaining_fs").active = true;
      t.freeBottomCount.getChildByName("last_fs").active = false;
      t.rollBtn.node.active = false;
      t.autoBtn.node.active = false;
      t.optBtns.active = false;
      t.goldInfo.getChildByName("bet").y = -30;
      t.goldInfo.getChildByName("reward").y = -30;
      t.goldInfo.getChildByName("gold").y = -30;
      t.nMulIndex = 2;
      t.setNMul(t.nMulIndex);
      for (var o = 0; o < t.freeNodes.length; o++) {
        t.freeNodes[o].active = true;
      }
      t.rayNode.active = false;
      t.topsp.setAnimation(0, "mfzjm_dingbu_hua", true);
      t.bottomsp.setAnimation(0, "mf-xz-dl", true);
      t.mulBg.node.active = true;
      t.mulBg.setAnimation(0, "beishu-loop", true);
      c.on(cc.Node.EventType.MOUSE_ENTER, function () {
        i.setAnimation(0, "button-loop", false);
      }, t);
      cc.find("bottom_tip/tip/getfreeNode", t.node).active = false;
    });
    var u = cc.sequence(i, d);
    o.stopAllActions();
    o.runAction(u);
    o.getChildByName("count").getComponent(cc.Label).string = e.toString();
  };
  _ctor.prototype.setFreeTime = function (e) {
    this.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = e.toString();
    if (e >= 1) {
      this.freeBottomCount.getChildByName("count").active = true;
      this.freeBottomCount.getChildByName("remaining_fs").active = true;
      this.freeBottomCount.getChildByName("last_fs").active = false;
    } else {
      this.freeBottomCount.getChildByName("count").active = false;
      this.freeBottomCount.getChildByName("remaining_fs").active = false;
      this.freeBottomCount.getChildByName("last_fs").active = true;
    }
  };
  _ctor.prototype.showFreeResult = function (e) {
    var t = this;
    gAudio.playMusic("sound/bgm_mg", S);
    this.freeResult.active = true;
    this.freeResult.opacity = 0;
    if (e > 0) {
      gAudio.playSound("sound/bgm_totalwin_main", S);
      gAudio.pauseMusic();
      var i = cc.fadeTo(.2, 255);
      var o = this.freeResult.getChildByName("sure");
      o.active = false;
      var n = this.freeResult.getChildByName("midNode");
      n.opacity = 0;
      n.getChildByName("num").getComponent(cc.Label).string = "" + this.freeTotalCount;
      var r = this.freeResult.getChildByName("btn_anim");
      r.active = false;
      var c = this.freeResult.getChildByName("bg_anim");
      c.active = false;
      var l = cc.callFunc(function () {
        var e = cc.fadeTo(.2, 255);
        n.runAction(e);
        c.active = true;
        var i = c.getComponent(sp.Skeleton);
        i.setAnimation(0, "mianfei-jiesuan-start", false);
        i.setCompleteListener(function () {
          i.setCompleteListener(null);
          i.setAnimation(0, "mianfei-jiesuan-loop", true);
        });
        t.freeBottomCount.active = false;
        t.freeBottomCount.getChildByName("count").active = false;
        t.freeBottomCount.getChildByName("remaining_fs").active = false;
        t.freeBottomCount.getChildByName("last_fs").active = false;
        t.rollBtn.node.active = true;
        t.isAutoRoll && (t.autoBtn.node.active = true);
        t.curGameState = s.ready;
        t.rollBtn.interactable = true;
        t.btnState = d.idle;
        t.setOptBtnEnable(true);
        t.optBtns.active = true;
        t.goldInfo.getChildByName("bet").y = 195;
        t.goldInfo.getChildByName("reward").y = 195;
        t.goldInfo.getChildByName("gold").y = 195;
        for (var o = 0; o < t.freeNodes.length; o++) {
          t.freeNodes[o].active = false;
        }
        t.rayNode.active = true;
        t.topsp.setAnimation(0, "zjm_dingbu_hua", true);
        t.bottomsp.setAnimation(0, "zjm-yuansu", true);
        t.mulBg.node.active = false;
      });
      var a = cc.sequence(i, l);
      this.freeResult.stopAllActions();
      this.freeResult.runAction(a);
      var u = n.getChildByName("count");
      u.getComponent(cc.Label).string = "0.00";
      var p = u.getComponent($GoldRoll.GoldRoll);
      p.play(0, e / this.testServer.goldRate, 4);
      p.endCall = function () {
        gAudio.stopSound("sound/bgm_totalwin_main");
        gAudio.playSound("sound/bgm_totalwin_end", S);
        c.getComponent(sp.Skeleton).setAnimation(0, "mianfei-jiesuan-end", false);
        r.active = true;
        o.active = true;
        var i = r.getComponent(sp.Skeleton);
        i.setAnimation(0, "button-start", false);
        var n = cc.scaleTo(.2, 1.2);
        var l = cc.scaleTo(.2, 1);
        u.runAction(cc.sequence(n, l));
        var a = cc.delayTime(8);
        var s = cc.callFunc(function () {
          gAudio.stopSound("sound/bgm_totalwin_end");
          gAudio.resumeMusic();
          t.resultSureBtnCall(e);
        });
        o.stopAllActions();
        o.runAction(cc.sequence(a, s));
        o.on(cc.Node.EventType.MOUSE_ENTER, function () {
          i.setAnimation(0, "button-loop", false);
        }, t);
      };
      this.nMulIndex = 0;
      this.setNMul(this.nMulIndex);
    } else {
      this.nMulIndex = 0;
      this.setNMul(this.nMulIndex);
      this.freeBottomCount.active = false;
      this.freeBottomCount.getChildByName("count").active = false;
      this.freeBottomCount.getChildByName("remaining_fs").active = false;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      this.rollBtn.node.active = true;
      this.isAutoRoll && (this.autoBtn.node.active = true);
      this.curGameState = s.ready;
      this.rollBtn.interactable = true;
      this.btnState = d.idle;
      this.setOptBtnEnable(true);
      this.optBtns.active = true;
      this.goldInfo.getChildByName("bet").y = 195;
      this.goldInfo.getChildByName("reward").y = 195;
      this.goldInfo.getChildByName("gold").y = 195;
      for (var g = 0; g < this.freeNodes.length; g++) {
        this.freeNodes[g].active = false;
      }
      this.mulBg.node.active = false;
      this.rayNode.active = true;
      this.nMulIndex = 0;
      this.setNMul(this.nMulIndex);
      this.resultSureBtnCall(e);
    }
  };
  _ctor.prototype.freeSureBtnCall = function () {
    var e = this;
    if (!this.onFreeFade) {
      gAudio.playSound("sound/uiStart", S);
      this.onFreeFade = true;
      var t = this.freeView.getChildByName("btn_anim");
      t.getComponent(sp.Skeleton).setAnimation(0, "button-dianji", false);
      var i = cc.fadeTo(.5, 0);
      var o = cc.callFunc(function () {
        e.freeView.active = false;
        e.onFreeFade = false;
        e.firstFree = false;
        t.active = false;
        e.freeCount--;
        e.setFreeTime(e.freeCount);
        e.curGameState = s.ready;
        e.rollBegin();
      });
      this.freeView.stopAllActions();
      this.freeView.runAction(cc.sequence(i, o));
    }
  };
  _ctor.prototype.resultSureBtnCall = function (e) {
    var t = this;
    if (!this.onResultFade) {
      gAudio.stopSound("sound/bgm_totalwin_end");
      gAudio.resumeMusic();
      gAudio.playSound("sound/uiCollect", S);
      this.onResultFade = true;
      var i = this.freeResult.getChildByName("btn_anim");
      i.getComponent(sp.Skeleton).setAnimation(0, "button-dianji", false);
      var o = cc.fadeTo(e > 0 ? .5 : 0, 0);
      var n = cc.callFunc(function () {
        t.freeResult.active = false;
        t.onResultFade = false;
        t.firstFree = false;
        t.isFree = false;
        t.freeCount = 0;
        t.freeTotalCount = 0;
        i.active = false;
        t.onFreeResult = false;
        if (t.autoCount > 0) {
          t.enableAutoBtnAnim(true);
          t.isAutoRoll = true;
          t.autoCount--;
          t.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = t.autoCount.toString();
          t.rollBegin();
        }
      });
      this.freeResult.stopAllActions();
      this.freeResult.runAction(cc.sequence(o, n));
    }
  };
  _ctor.prototype.freeResultBtnCall = function () {
    var e = this;
    if (!this.onFreeResult) {
      gAudio.stopSound("sound/bgm_totalwin_main");
      gAudio.playSound("sound/bgm_totalwin_end", S);
      this.onFreeResult = true;
      var t = this.freeResult.getChildByName("sure");
      var i = this.freeResult.getChildByName("btn_anim");
      var o = this.freeResult.getChildByName("midNode").getChildByName("count");
      var n = o.getComponent($GoldRoll.GoldRoll);
      n.getComponent($GoldRoll.GoldRoll).pause();
      n.getComponent(cc.Label).string = this.freeTotalGet.toFixed(2);
      var r = this.freeResult.getChildByName("bg_anim");
      r.active = true;
      r.getComponent(sp.Skeleton).setAnimation(0, "mianfei-jiesuan-end", false);
      i.active = true;
      t.active = true;
      var c = i.getComponent(sp.Skeleton);
      c.setAnimation(0, "button-start", false);
      var l = cc.scaleTo(.2, 1.2);
      var a = cc.scaleTo(.2, 1);
      o.runAction(cc.sequence(l, a));
      var s = cc.delayTime(8);
      var d = cc.callFunc(function () {
        gAudio.stopSound("sound/bgm_totalwin_end");
        gAudio.resumeMusic();
        e.resultSureBtnCall(e.freeTotalGet);
      });
      t.stopAllActions();
      t.runAction(cc.sequence(s, d));
      t.on(cc.Node.EventType.MOUSE_ENTER, function () {
        c.setAnimation(0, "button-loop", false);
      }, this);
    }
  };
  _ctor.prototype.setResult = function (e) {
    undefined === e && (e = false);
    for (var t = 0; t < $ZCM_config.ZCM_config.w + 1; t++) {
      var i = this.rollNode.children[t];
      var o = this.resultNode.children[t];
      for (var n = 1; n < i.childrenCount - 1; n++) {
        (h = i.getChildByName(n.toString()).getComponent($ZCM_item.ZCM_item)).setShowAni(true);
        o.getChildByName(n.toString()).getComponent($ZCM_item.ZCM_item).setShowAni(true);
      }
    }
    var r = this.testServer;
    var c = r.resultMap[this.resultStep];
    for (t = 0; t < $ZCM_config.ZCM_config.w + 1; ++t) {
      var l = this.rollNode.children[t];
      var a = this.resultNode.children[t];
      if (t == $ZCM_config.ZCM_config.w) {
        for (n = 0; n < 6; ++n) {
          var s = l.getChildByName(n.toString());
          var d = c[n][6];
          (h = s.getComponent($ZCM_item.ZCM_item)).setType(d);
          s.x = n * $ZCM_config.ZCM_config.gw - 315;
          s.y = 0;
          (p = (g = a.getChildByName(n.toString())).getComponent($ZCM_item.ZCM_item)).setType(d);
          g.x = n * $ZCM_config.ZCM_config.gw - 315;
          g.y = 0;
          if (h.cardType == $ZCM_config.ZCM_config.item_type.free) {
            h.playWildBgAnim();
            p.playWildBgAnim();
          }
        }
      } else {
        for (n = 0; n < $ZCM_config.ZCM_config.h + r.showOther; ++n) {
          s = l.getChildByName(n.toString());
          d = c[t][n];
          (h = s.getComponent($ZCM_item.ZCM_item)).setType(d);
          s.x = 0;
          s.y = n * $ZCM_config.ZCM_config.gh + $ZCM_config.ZCM_config.gh / 2;
          (p = (g = a.getChildByName(n.toString())).getComponent($ZCM_item.ZCM_item)).setType(d);
          g.x = 0;
          g.y = n * $ZCM_config.ZCM_config.gh + $ZCM_config.ZCM_config.gh / 2;
          if (h.cardType == $ZCM_config.ZCM_config.item_type.free) {
            s.zIndex = 99 - n;
            g.zIndex = 99 - n;
            h.playWildBgAnim();
            p.playWildBgAnim();
          } else if (h.cardType == $ZCM_config.ZCM_config.item_type.baida) {
            if (h.index > 1) {
              for (var u = 1; u < h.index; u++) {
                l.getChildByName((n + u).toString()).zIndex = 0;
                a.getChildByName((n + u).toString()).zIndex = 0;
              }
            }
          } else {
            s.zIndex = this.lineCount - n - 1;
            g.zIndex = this.lineCount - n - 1;
          }
        }
      }
    }
    if (e) {
      for (t = 0; t < $ZCM_config.ZCM_config.w + 1; ++t) {
        l = this.rollNode.children[t];
        a = this.resultNode.children[t];
        if (t == $ZCM_config.ZCM_config.w) {
          for (n = 0; n < 6; ++n) {
            var h = (s = l.getChildByName(n.toString())).getComponent($ZCM_item.ZCM_item);
            var p = (g = a.getChildByName(n.toString())).getComponent($ZCM_item.ZCM_item);
            h.hideMul();
            p.hideMul();
            for (u = 0; u < this.curAddNeko.length; u++) {
              if ((v = this.curAddNeko[u]).y == t && v.x == n) {
                h.showMul();
                p.showMul();
              }
            }
          }
        } else {
          for (n = 0; n < $ZCM_config.ZCM_config.h + r.showOther; ++n) {
            var g;
            h = (s = l.getChildByName(n.toString())).getComponent($ZCM_item.ZCM_item);
            p = (g = a.getChildByName(n.toString())).getComponent($ZCM_item.ZCM_item);
            h.hideMul();
            p.hideMul();
            for (u = 0; u < this.curAddNeko.length; u++) {
              var v;
              if ((v = this.curAddNeko[u]).x == t && v.y == n) {
                h.showMul();
                p.showMul();
              }
            }
          }
        }
      }
      this.curAddNeko = [];
    }
  };
  _ctor.prototype.setResultNode = function () {
    var e = this.testServer;
    var t = e.resultMap[this.resultStep];
    for (var i = 0; i < $ZCM_config.ZCM_config.w + 1; ++i) {
      var o = this.resultNode.children[i];
      if (i == $ZCM_config.ZCM_config.w) {
        for (var n = 0; n < 6; ++n) {
          var r = t[n][6];
          (l = (c = o.getChildByName(n.toString())).getComponent($ZCM_item.ZCM_item)).setType(r);
          l.cardType == $ZCM_config.ZCM_config.item_type.free && l.playWildBgAnim();
        }
      } else {
        for (n = 0; n < $ZCM_config.ZCM_config.h + e.showOther; ++n) {
          var c;
          var l;
          r = t[i][n];
          (l = (c = o.getChildByName(n.toString())).getComponent($ZCM_item.ZCM_item)).setType(r);
          if (l.cardType == $ZCM_config.ZCM_config.item_type.free) {
            c.zIndex = 99 - n;
            l.playWildBgAnim();
          } else {
            c.zIndex = this.lineCount - n - 1;
          }
          if (r > 1e3) {
            var a = Math.floor(r / 1e3);
            for (var s = 1; s < a; s++) {
              var d = o.getChildByName((n + s).toString()).getComponent($ZCM_item.ZCM_item);
              l.setType(r);
              d.setGold(l.isGold);
              d.setSilver(l.isSilver);
              o.getChildByName((n + s).toString()).zIndex = this.lineCount - n - 1 - s;
            }
            n += a - 1;
          }
        }
      }
    }
  };
  _ctor.prototype.enableResultNode = function (e) {
    for (var t = 0; t < $ZCM_config.ZCM_config.w + 1; ++t) {
      var i = this.resultNode.children[t];
      for (var o = 0; o < i.childrenCount; ++o) {
        var n = i.getChildByName(o.toString());
        n.active = e;
        var r = n.getComponent($ZCM_item.ZCM_item);
        if (r.cardType == $ZCM_config.ZCM_config.item_type.free) {
          r.setType($ZCM_config.ZCM_config.item_type.free);
          n.zIndex = 99 - o;
        } else {
          n.zIndex = this.lineCount - o - 1;
        }
      }
    }
  };
  _ctor.prototype.enableRollNode = function (e) {
    for (var t = 0; t < $ZCM_config.ZCM_config.w + 1; ++t) {
      var i = this.rollNode.children[t];
      for (var o = 0; o < i.childrenCount; ++o) {
        var n = i.getChildByName(o.toString());
        n.active = e;
        var r = n.getComponent($ZCM_item.ZCM_item);
        if (e && r.cardType == $ZCM_config.ZCM_config.item_type.free) {
          r.setType(r.scrType);
          r.playWildBgAnim();
          n.zIndex = 99 - o;
        } else {
          n.zIndex = this.lineCount - o - 1;
        }
      }
    }
  };
  _ctor.prototype.enableSpeedMask = function (e, t) {
    var i = this;
    var o = function (e) {
      var o = i.speedMask.children[e];
      o.stopAllActions();
      if (t) {
        o.active = true;
        o.opacity = 0;
        var n = cc.fadeTo(.25, 160);
        o.runAction(n);
      } else if (o.active) {
        n = cc.fadeTo(.35, 0);
        var r = cc.callFunc(function () {
          o.active = false;
        });
        o.runAction(cc.sequence(n, r));
      }
    };
    if (-1 != e) {
      o(e);
    } else {
      for (var n = 0; n < this.speedMask.childrenCount; ++n) {
        o(n);
      }
    }
  };
  _ctor.prototype.rollEnd = function () {
    var e = this;
    cc.find("bottom_tip/tip/getfreeNode", this.node).active = false;
    console.log("所有转动完成");
    this.enableResultNode(false);
    this.enableRollNode(true);
    this.enableSpeedMask(-1, false);
    this.curGameState = s.remove;
    this.allOnRoll = false;
    this.needQuickStop = false;
    this.node.stopAllActions();
    this.btnState = d.gray;
    var t = cc.delayTime(this.testServer.removeMap.length > 0 ? .2 : 0);
    var i = cc.callFunc(function () {
      e.checkRemove(e.resultStep, function () {
        if (e.isFree && 0 == e.testServer.getTotalWin(e.resultStep)) {
          e.checkNeko(function () {
            e.showResult();
          });
        } else {
          e.showResult();
        }
      });
    });
    this.node.runAction(cc.sequence(t, i));
  };
  _ctor.prototype.checkNeko = function (e) {
    var t = this;
    this.setItems();
    var i = [];
    for (var o = 0; o < $ZCM_config.ZCM_config.w + 1; o++) {
      var n = this.rollNode.children[o];
      for (var r = 1; r < n.childrenCount - 1; r++) {
        var c = n.getChildByName(r.toString());
        var l = n.getChildByName(r.toString()).getComponent($ZCM_item.ZCM_item);
        l.cardType == $ZCM_config.ZCM_config.item_type.cat && l.showani && l.mul.active && i.push(c);
      }
    }
    if (0 == i.length) {
      e && e();
    } else if (i.length > 0) {
      var a = function (o) {
        var n = i[o];
        var r = n.getComponent($ZCM_item.ZCM_item);
        var c = cc.instantiate(s.mulAniNode2);
        var l = n.convertToWorldSpaceAR(cc.v2(8.7, -30));
        var a = s.node.convertToNodeSpaceAR(l);
        var d = s.mulLabel.node.convertToWorldSpaceAR(cc.v2(0, 0));
        var u = s.node.convertToNodeSpaceAR(d);
        c.active = true;
        c.parent = s.node;
        c.x = a.x;
        c.y = a.y;
        c.zIndex = 1111;
        var h = c.getComponent(sp.Skeleton);
        var p = cc.delayTime(.2 * o);
        var g = cc.callFunc(function () {
          gAudio.playSound("sound/symMultiSpawn", S);
          r.hideMul();
          h.setAnimation(0, "start", false);
          h.setCompleteListener(function () {
            h.setCompleteListener(null);
            h.setAnimation(0, "loop", true);
            gAudio.playSound("sound/symMultiFly", S);
            var n = cc.moveTo(.5, u).easing(cc.easeOut(1));
            var r = cc.callFunc(function () {
              gAudio.playSound("sound/symMultiReach", S);
              h.setAnimation(0, "die", false);
              h.setCompleteListener(function () {
                c.destroy();
              });
              t.mulBg.node.active = true;
              t.mulBg.setAnimation(0, "beishu-zengjia", false);
              t.nMulIndex += 2;
              t.mulLabel.node.active = true;
              t.mulLabel.node.opacity = 255;
              t.mulLabel.string = "x" + t.nMulIndex;
              var n = cc.scaleTo(.15, 1.1);
              var r = cc.scaleTo(.15, 1).easing(cc.easeBackOut());
              t.mulLabel.node.runAction(cc.sequence(n, r));
              if (o == i.length - 1) {
                var l = cc.delayTime(.5);
                var a = cc.callFunc(function () {
                  t.mulBg.node.active = false;
                  e && e();
                });
                t.node.stopAllActions();
                t.node.runAction(cc.sequence(l, a));
              }
            });
            c.runAction(cc.sequence(n, r));
          });
        });
        var m = cc.delayTime(.5);
        var v = cc.callFunc(function () {
          h.setAnimation(0, "loop", true);
          gAudio.playSound("sound/symMultiFly", S);
        });
        var y = cc.moveTo(.5, u).easing(cc.easeOut(1));
        var C = cc.callFunc(function () {
          gAudio.playSound("sound/symMultiReach", S);
          h.setAnimation(0, "die", false);
          h.setCompleteListener(function () {
            c.destroy();
          });
          t.mulBg.node.active = true;
          t.mulBg.setAnimation(0, "beishu-zengjia", false);
          t.nMulIndex += 2;
          t.mulLabel.node.active = true;
          t.mulLabel.node.opacity = 255;
          t.mulLabel.string = "x" + t.nMulIndex;
          var n = cc.scaleTo(.15, 1.1);
          var r = cc.scaleTo(.15, 1).easing(cc.easeBackOut());
          t.mulLabel.node.runAction(cc.sequence(n, r));
          if (o == i.length - 1) {
            var l = cc.delayTime(.5);
            var a = cc.callFunc(function () {
              t.mulBg.node.active = false;
              e && e();
            });
            t.node.stopAllActions();
            t.node.runAction(cc.sequence(l, a));
          }
        });
        c.runAction(cc.sequence(p, g, m, v, y, C));
      };
      var s = this;
      for (o = 0; o < i.length; o++) {
        a(o);
      }
    }
  };
  _ctor.prototype.showFirstFreeHuAnim = function (e) {
    gAudio.playSound("sound/scatterWinHighlight", S);
    for (var t = 0; t < $ZCM_config.ZCM_config.w + 1; ++t) {
      var i = this.rollNode.children[t];
      for (var o = 0; o < i.childrenCount; ++o) {
        var n = i.getChildByName(o.toString()).getComponent($ZCM_item.ZCM_item);
        n.cardType == $ZCM_config.ZCM_config.item_type.free && n.playWildDownAnim(3);
      }
    }
    this.scheduleOnce(function () {
      e();
    }, 1.5);
  };
  _ctor.prototype.showResult = function () {
    var e = this;
    this.curGameState = s.result;
    var t = function () {
      e.curLevel = 1;
      e.testServer.clear();
      if (e.firstFree) {
        console.log("------：：第一次中免费");
        e.showFirstFreeHuAnim(function () {
          e.freeTotalGet = 0;
          e.setGoldNum(a.get, e.freeTotalGet, false);
          e.showFreeView(e.freeCount);
        });
      } else if (e.isFree) {
        if (e.freeCount > 0) {
          console.log("------：：免费继续");
          e.curGameState = s.ready;
          e.freeCount--;
          e.setFreeTime(e.freeCount);
          e.rollBegin();
        } else {
          console.log("------：：免费结算");
          e.scheduleOnce(function () {
            e.showFreeResult(e.freeTotalGet);
          }, .5);
        }
      } else {
        e.curGameState = s.ready;
        if (e.autoCount > 0) {
          console.log("------：：自动");
          e.nMulIndex = 0;
          e.setNMul(e.nMulIndex);
          e.autoCount--;
          e.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = e.autoCount.toString();
          e.rollBegin();
        } else {
          console.log("------：：自动11");
          e.btnState = d.idle;
          e.rollBtn.interactable = true;
          e.rollBtn.node.active = true;
          if (e.autoBtn.node.active) {
            e.isAutoRoll = false;
            e.autoStopClick();
          }
        }
      }
    };
    this.myGold = this.testServer.curResult.user_gold;
    this.setGoldNum(a.bag, this.testServer.curResult.user_gold);
    var i = this.testServer.curResult;
    var o = this.freeCount;
    var n = 0;
    if (this.isFree && i.getfree > this.freeCount) {
      n = i.getfree;
      this.freeTotalCount += n;
      this.freeCount += n;
    }
    if (i.free > 0 && !this.isFree) {
      this.isFree = true;
      this.firstFree || (this.firstFree = true);
      this.freeCount = i.free;
      this.freeTotalCount = i.free;
    }
    var r = this.testServer.getTotalWin(this.resultStep);
    if (r > 0) {
      this.playWinAnimPop(r, function () {
        e.showWinCount("total", r, true, function () {
          if (n > 0) {
            e.showFirstFreeHuAnim(function () {
              e.showFreeAgain(o, n, function () {
                t();
              });
            });
          } else {
            var i = .2;
            e.winGoldAnim.getChildByName("bg").active && (i = .2);
            e.scheduleOnce(t, i);
          }
        });
      });
    } else if (n > 0) {
      this.showFirstFreeHuAnim(function () {
        e.showFreeAgain(o, n, function () {
          t();
        });
      });
    } else {
      var c = .2;
      this.isSpeed && !this.isFree && (c = .2);
      this.scheduleOnce(t, c);
    }
  };
  _ctor.prototype.playWinAnimPop = function (e, t) {
    this.bigWinView.getComponent($ZCM_BigWin.ZCM_BigWin).endListener = t;
    var i = this.testServer.goldRate;
    this.bigWinView.getComponent($ZCM_BigWin.ZCM_BigWin).play(e / i, this.curBet / i);
  };
  _ctor.prototype.enableRewardMask = function (e) {
    this.rewardMask.stopAllActions();
    this.rewardMask.active = true;
    if (e) {
      this.rewardMask.opacity = 0;
      var t = cc.fadeTo(this.isSpeed && !this.isFree ? .12 : .25, 160);
      this.rewardMask.runAction(t);
    } else {
      this.rewardMask.opacity = 160;
      t = cc.fadeTo(this.isSpeed && !this.isFree ? .12 : .25, 0);
      this.rewardMask.runAction(t);
    }
  };
  _ctor.prototype.setItems = function () {
    for (var e = 0; e < $ZCM_config.ZCM_config.w + 1; e++) {
      var t = this.rollNode.children[e];
      var i = this.resultNode.children[e];
      for (var o = 1; o < t.childrenCount - 1; o++) {
        (n = t.getChildByName(o.toString()).getComponent($ZCM_item.ZCM_item)).setShowAni(true);
        (l = i.getChildByName(o.toString()).getComponent($ZCM_item.ZCM_item)).setShowAni(true);
      }
    }
    for (e = 0; e < $ZCM_config.ZCM_config.w + 1; e++) {
      t = this.rollNode.children[e];
      i = this.resultNode.children[e];
      for (o = 1; o < t.childrenCount - 1; o++) {
        var n;
        if ((n = t.getChildByName(o.toString()).getComponent($ZCM_item.ZCM_item)).scrType > 1e3) {
          var r = Math.floor(n.scrType / 1e3);
          for (var c = 1; c < r; c++) {
            var l;
            (l = t.getChildByName((o + c).toString()).getComponent($ZCM_item.ZCM_item)).setShowAni(false);
            l.setGold(n.isGold);
            l.setSilver(n.isSilver);
            var a = i.getChildByName((o + c).toString()).getComponent($ZCM_item.ZCM_item);
            a.setShowAni(false);
            a.setGold(n.isGold);
            a.setSilver(n.isSilver);
          }
        }
      }
    }
  };
  _ctor.prototype.dealReadyFree = function () {
    var e = this.testServer.curResult.map[this.resultStep];
    this.checkFree = false;
    var t = 0;
    for (var i = 0; i < e.length; ++i) {
      var o = e[i];
      for (var n = 0; n < o.length; ++n) {
        o[n] % 100 == $ZCM_config.ZCM_config.item_type.free && t++;
      }
    }
    this.checkFree = !this.isFree && 3 == t;
  };
  _ctor.prototype.checkRemove = function (e, t) {
    var i = this;
    var o = this.testServer;
    this.setLuLabel();
    var n = o.removeMap[e];
    if (!n) {
      return t();
    }
    this.setItems();
    this.dealReadyFree();
    var r = this.isSpeed && !this.isFree;
    this.enableRewardMask(true);
    var c = [];
    var l = [];
    var s = [];
    var d = [];
    for (var u = 0; u < $ZCM_config.ZCM_config.w + 1; ++u) {
      var h = 0;
      l.push({
        line: u,
        height: 0
      });
      for (var p = 0; p < this.lineCount - 1; ++p) {
        var g = n[u][p];
        if (Boolean(g >= 0)) {
          g <= 11 && d.push(g);
          var v = (x = (w = this.rollNode.children[u]).getChildByName(p.toString())).getComponent($ZCM_item.ZCM_item);
          var y = this.resultNode.children[u].getChildByName(p.toString());
          var C = y.getComponent($ZCM_item.ZCM_item);
          x.active = false;
          y.active = true;
          y.zIndex = this.lineCount - p - 1;
          if (!C.showani) {
            C.hideAll();
            v.hideAll();
          }
          C.setType(v.scrType);
          C.setGold(v.isGold);
          C.setSilver(v.isSilver);
          var _ = {
            result: C,
            roll: v,
            x: u,
            y: p,
            sort: h,
            isTop: 6 == u,
            curSort: p - h
          };
          c.push(_);
          if (!(v.isGold || v.isSilver)) {
            h++;
            p > l[u].height && (l[u].height = p);
          }
        }
      }
      s.push(h);
    }
    d = Array.from(new Set(d));
    l.sort(function (e, t) {
      return t.line - e.line;
    });
    var A;
    var b;
    var B;
    var M;
    var N = [];
    for (u = 0; u < $ZCM_config.ZCM_config.w + 1; u++) {
      var w = this.rollNode.children[u];
      var T = this.resultNode.children[u];
      var Z = 0;
      for (p = 1; p < w.childrenCount - 1; p++) {
        var x = w.getChildByName(p.toString());
        var F = T.getChildByName(p.toString());
        if ((v = w.getChildByName(p.toString()).getComponent($ZCM_item.ZCM_item)).cardType == $ZCM_config.ZCM_config.item_type.cat && v.showani && v.mul.active) {
          _ = {
            result: F,
            roll: x,
            x: u,
            y: p,
            sort: Z
          };
          N.push(_);
          Z++;
        }
      }
    }
    A = function () {
      if (0 == N.length && 0 == i.nMulIndex) {
        i.enableRewardMask(false);
        b();
      } else if (N.length > 0) {
        var e = function (e) {
          var t = N[e];
          var o = t.roll.getComponent($ZCM_item.ZCM_item);
          var n = t.result.getComponent($ZCM_item.ZCM_item);
          o.hideMul();
          n.hideMul();
          var r = cc.instantiate(i.mulAniNode2);
          var c = t.roll.convertToWorldSpaceAR(cc.v2(8.7, -30));
          var l = i.node.convertToNodeSpaceAR(c);
          var a = i.mulAniNode.convertToWorldSpaceAR(cc.v2(0, 0));
          var s = i.node.convertToNodeSpaceAR(a);
          r.active = true;
          r.parent = i.node;
          r.x = l.x;
          r.y = l.y;
          r.zIndex = 1111;
          var d = r.getComponent(sp.Skeleton);
          d.setAnimation(0, "tishi", false);
          var u = cc.delayTime(.2 * e);
          var h = cc.callFunc(function () {
            gAudio.playSound("sound/symMultiSpawn", S);
            if (i.nMulIndex > 0 && i.mulLabel.node.active && 0 == e) {
              var t = cc.scaleTo(.2, 1.4).easing(cc.easeIn(1));
              var o = cc.moveTo(.2, cc.v2(0, 500)).easing(cc.easeIn(1));
              var n = cc.delayTime(.6);
              var r = cc.callFunc(function () {
                i.mulLabel.node.active = false;
                i.mulLabel.node.scale = 1;
                i.mulLabel.node.y = 29;
              });
              i.mulLabel.node.stopAllActions();
              i.mulLabel.node.runAction(cc.sequence(t, o, n, r));
            }
            d.setAnimation(0, "start", false);
          });
          var p = cc.delayTime(.5);
          var g = cc.callFunc(function () {
            d.setAnimation(0, "loop", true);
            gAudio.playSound("sound/symMultiFly", S);
          });
          var m = cc.moveTo(.5, s).easing(cc.easeOut(1));
          var v = cc.callFunc(function () {
            gAudio.playSound("sound/symMultiReach", S);
            d.setAnimation(0, "die", false);
            d.setCompleteListener(function () {
              r.destroy();
            });
            i.mulAniNode.active = true;
            var t = i.mulAniNode.getComponent(sp.Skeleton);
            t.setAnimation(0, "zj_1", false);
            i.nMulIndex += 2;
            i.curMulLabel.node.active = true;
            i.curMulLabel.node.opacity = 255;
            i.curMulLabel.string = "x" + i.nMulIndex;
            if (e == N.length - 1) {
              var o = cc.delayTime(.2);
              var n = cc.callFunc(function () {
                i.showWinCount("cur", i.testServer.curWin[i.resultStep] / i.nMulIndex, false);
              });
              var c = cc.delayTime(.6);
              var l = cc.callFunc(function () {
                var e = cc.fadeTo(.3, 0);
                var o = cc.callFunc(function () {
                  i.showWinCount("cur", i.testServer.curWin[i.resultStep], true);
                  i.enableRewardMask(false);
                  b();
                });
                var n = cc.fadeTo(.3, 255);
                var r = cc.delayTime(.3);
                var c = cc.callFunc(function () {
                  i.curMulLabel.node.active = false;
                  i.mulLabel.node.opacity = 255;
                  i.mulLabel.node.active = true;
                  i.mulLabel.string = "x" + i.nMulIndex;
                });
                i.curMulLabel.node.runAction(cc.sequence(e, o, n, r, c));
                t.setAnimation(0, "zj_2", false);
              });
              i.node.stopAllActions();
              i.node.runAction(cc.sequence(o, n, c, l));
            }
          });
          r.runAction(cc.sequence(u, h, p, g, m, v));
        };
        for (var t = 0; t < N.length; t++) {
          e(t);
        }
      } else if (i.nMulIndex > 0) {
        i.showWinCount("cur", i.testServer.curWin[i.resultStep] / i.nMulIndex, false);
        var o = cc.delayTime(.7);
        var n = cc.scaleTo(.3, 1.2).easing(cc.easeOut(1));
        var r = cc.moveTo(.3, cc.v2(0, 175)).easing(cc.easeOut(1));
        var c = cc.callFunc(function () {
          i.showWinCount("cur", i.testServer.curWin[i.resultStep], true);
        });
        var l = cc.scaleTo(.3, 1).easing(cc.easeOut(1));
        var a = cc.moveTo(.3, cc.v2(0, 29)).easing(cc.easeOut(1));
        var s = cc.callFunc(function () {
          i.enableRewardMask(false);
          b();
        });
        i.mulLabel.node.stopAllActions();
        i.mulLabel.node.runAction(cc.sequence(o, cc.spawn(n, r), c, cc.spawn(l, a), s));
      }
    };
    b = function () {
      var e = cc.delayTime(0);
      var t = cc.callFunc(function () {
        gAudio.playSound("sound/symShrink", S);
        var e = .6;
        var t = 0;
        var o = function (o) {
          var n = c[o].result;
          var r = c[o].roll;
          var l = c[o].sort;
          var a = c[o].curSort;
          var d = c[o].isTop;
          var u = i.testServer.resultMap[i.resultStep + 1];
          var h = c[o].x;
          var p = c[o].y;
          r.node.active = true;
          if (r.isGold || r.isSilver) {
            if (r.isSilver) {
              e = 2;
              v = 0;
              if (d) {
                if ((v = u[p][h]) % 100 == $ZCM_config.ZCM_config.item_type.cat) {
                  f = {
                    x: p,
                    y: h
                  };
                  i.curAddNeko.push(f);
                }
              } else if ((v = u[h][a]) % 100 == $ZCM_config.ZCM_config.item_type.cat) {
                f = {
                  x: h,
                  y: a
                };
                i.curAddNeko.push(f);
              }
              r.setType(v);
              r.playChangeGoldAnim();
            } else if (r.isGold) {
              e = .5;
              v = 0;
              v = d ? u[p][h] : u[h][a];
              r.setType(v);
              r.playChangeWildAnim();
              gAudio.playSound("sound/symWild", S);
            }
          } else if (d) {
            var g = (5 + l) * $ZCM_config.ZCM_config.gw - 315;
            r.node.x = g;
            (v = u[5 - s[h] + l][h]) % 100 == $ZCM_config.ZCM_config.item_type.free && (r.node.zIndex = 99 - l);
            r.reset();
            r.setType(v);
            if (v % 100 == $ZCM_config.ZCM_config.item_type.cat) {
              var f = {
                x: 5 - s[h] + l,
                y: h
              };
              i.curAddNeko.push(f);
            }
          } else {
            var v;
            var y = (i.lineCount - 1 + l) * $ZCM_config.ZCM_config.gh + $ZCM_config.ZCM_config.gh / 2;
            r.node.y = y;
            (v = u[h][i.lineCount - 1 - s[h] + l]) % 100 == $ZCM_config.ZCM_config.item_type.free && (r.node.zIndex = 99 - l);
            r.reset();
            r.setType(v);
            if (v % 100 == $ZCM_config.ZCM_config.item_type.cat) {
              f = {
                x: h,
                y: i.lineCount - 1 - s[h] + l
              };
              i.curAddNeko.push(f);
            }
          }
          e > t && (t = e);
          if (o == c.length - 1) {
            var C = cc.delayTime(t);
            var _ = cc.callFunc(function () {
              B();
            });
            r.node.runAction(cc.sequence(C, _));
          }
          n.playRewardAnim(2, function () {
            n.node.active = false;
          });
        };
        for (var n = 0; n < c.length; ++n) {
          o(n);
        }
      });
      i.node.stopAllActions();
      i.node.runAction(cc.sequence(e, t));
    };
    B = function () {
      gAudio.playSound("sound/multiplierUp", S);
      var e = cc.delayTime(0);
      var t = cc.callFunc(function () {
        M();
      });
      i.node.stopAllActions();
      i.node.runAction(cc.sequence(e, t));
    };
    var I = 0;
    M = function () {
      var e = [];
      var o = [];
      var c = 0;
      for (var a = 0; a < $ZCM_config.ZCM_config.w + 1; ++a) {
        var s = [];
        var d = [];
        var u = 0;
        for (var h = 0; h < i.lineCount; ++h) {
          var p = n[a][h];
          var g = Boolean(p >= 0);
          s.push(u);
          if (g) {
            var v = i.resultNode.children[a].getChildByName(h.toString());
            var y = v.getComponent($ZCM_item.ZCM_item).isGold;
            var C = v.getComponent($ZCM_item.ZCM_item).isSilver;
            if (!(y || C)) {
              d.push({
                x: a,
                y: h
              });
              u++;
            }
          }
        }
        u > c && (c = u);
        e.push(s);
        o.push(u);
        for (var _ = 0; _ < d.length; ++_) {
          var S = d[_];
          if (i.checkFree) {
            e[S.x][S.y] = 0;
          } else {
            e[S.x][S.y] = u;
          }
        }
      }
      for (a = 0; a < o.length; a++) {
        o[a] > 0 && I++;
      }
      var A = 0;
      var b = r ? .03 : .07;
      var B = r ? .07 : .1;
      var M = r ? .07 : .1;
      var N = r ? .07 : .1;
      var w = r ? .07 : .1;
      var T = function (t) {
        var r = l[t];
        var c = e[r.line];
        var a = i.rollNode.children[r.line];
        if (o[r.line] > 0) {
          var s = cc.delayTime(A * b);
          var d = cc.callFunc(function () {
            for (var e = 0; e < c.length; ++e) {
              var t = a.getChildByName(e.toString());
              var o = c[e];
              if (o > 0) {
                if (6 == r.line) {
                  if (e < 5) {
                    var l = o * B;
                    var s = o * $ZCM_config.ZCM_config.gw;
                    var d = [cc.moveBy(l, -s, 0).easing(cc.easeIn(1)), cc.moveBy(M, 10, 0), cc.moveBy(N, -10, 0), cc.callFunc(function () {})];
                    var u = n[r.line][e];
                    var h = Boolean(u);
                    var p = (y = i.resultNode.children[r.line].getChildByName(e.toString())).getComponent($ZCM_item.ZCM_item).isGold;
                    var g = y.getComponent($ZCM_item.ZCM_item).isSilver;
                    if (h && !p && !g) {
                      var v = cc.delayTime(w);
                      d.unshift(v);
                    }
                    t.runAction(cc.sequence(d));
                  }
                } else if (e < 6) {
                  var y;
                  l = o * B;
                  s = o * $ZCM_config.ZCM_config.gh;
                  d = [cc.moveBy(l, 0, -s).easing(cc.easeIn(1)), cc.moveBy(M, 0, 10), cc.moveBy(N, 0, -10), cc.callFunc(function () {})];
                  u = n[r.line][e];
                  h = Boolean(u >= 0);
                  t.getComponent($ZCM_item.ZCM_item);
                  p = (y = i.resultNode.children[r.line].getChildByName(e.toString())).getComponent($ZCM_item.ZCM_item).isGold;
                  g = y.getComponent($ZCM_item.ZCM_item).isSilver;
                  if (!(!h || p || g)) {
                    v = cc.delayTime(w);
                    d.unshift(v);
                  }
                  t.runAction(cc.sequence(d));
                }
              }
            }
          });
          var u = cc.sequence(s, d);
          a.runAction(u);
          A++;
        }
      };
      for (a = 0; a < l.length; ++a) {
        T(a);
      }
      var Z = A * b + c * N + M + N + w;
      var x = cc.delayTime(Z);
      var F = cc.callFunc(function () {
        if (i.checkFree) {
          k();
        } else {
          i.resultStep++;
          i.resetRoll();
          i.setResult(true);
          i.checkRemove(i.resultStep, t);
        }
      });
      i.node.stopAllActions();
      i.node.runAction(cc.sequence(x, F));
    };
    (function (e) {
      var t = function (t) {
        var i = c[t].result;
        var o = .11 * (c[t].isTop ? c[t].y : c[t].x);
        var n = cc.delayTime(o);
        var r = cc.callFunc(function () {
          t < 2 && gAudio.playSound("sound/prizePayoutHighlightStart", S);
          i.playRewardAnim(1, function () {
            t == c.length - 1 && e && e();
          });
        });
        var l = cc.sequence(n, r);
        i.node.runAction(l);
      };
      for (var o = 0; o < c.length; ++o) {
        t(o);
      }
      var n = i.testServer.curWin[i.resultStep];
      i.myGold += n;
      i.setGoldNum(a.bag, i.myGold, true);
      0 == N.length && 0 == i.nMulIndex && i.showWinCount("cur", i.testServer.curWin[i.resultStep], true);
      if (i.isFree) {
        i.freeTotalGet += i.testServer.curWin[i.resultStep];
        i.setGoldNum(a.get, i.freeTotalGet, true);
      } else {
        i.setGoldNum(a.get, i.testServer.getTotalWin(i.resultStep), true);
      }
    })(A);
    var k = function () {
      i.setResultNode();
      i.checkFree = false;
      i.winGoldAnim.active = false;
      i.rewardMask.active = true;
      i.rewardMask.opacity = 0;
      var e = cc.fadeTo(.1, 160);
      i.rewardMask.runAction(e);
      var t = cc.find("bottom_tip/tip/getfreeNode", i.node);
      t.active = true;
      i.playAnimClip(t.getChildByName("getfree"), true);
      gAudio.playSound("sound/heartbeatNoise", S);
      var o = [];
      for (var n = 0; n < $ZCM_config.ZCM_config.w + 1; ++n) {
        var r = i.rollNode.children[n];
        for (var c = 1; c < r.childrenCount - 1; ++c) {
          var l = r.getChildByName(c.toString());
          if (l.getComponent($ZCM_item.ZCM_item).cardType == $ZCM_config.ZCM_config.item_type.free) {
            if (6 == n) {
              if (l.x >= -315 + $ZCM_config.ZCM_config.gw - 10 && l.x <= 4 * $ZCM_config.ZCM_config.gw - 315 + 10) {
                var a = {
                  roll: l,
                  result: i.resultNode.children[n].getChildByName(c.toString())
                };
                o.push(a);
              }
            } else if (l.y >= $ZCM_config.ZCM_config.gh + $ZCM_config.ZCM_config.gh / 2 - 10 && l.y <= 5 * $ZCM_config.ZCM_config.gh + $ZCM_config.ZCM_config.gh / 2 + 10) {
              a = {
                roll: l,
                result: i.resultNode.children[n].getChildByName(c.toString())
              };
              o.push(a);
            }
          }
        }
      }
      var s = function (e) {
        var t = o[e].roll;
        var i = o[e].result;
        var n = t.getComponent($ZCM_item.ZCM_item);
        var r = i.getComponent($ZCM_item.ZCM_item);
        i.active = true;
        i.x = t.x;
        i.y = t.y;
        r.setType(n.scrType);
        r.playWildDownAnim(4);
        for (var c = 0; c < 3; c++) {
          var l = cc.delayTime(.6 * c);
          var a = cc.callFunc(function () {
            var e = cc.scaleTo(.15, 1.2);
            var t = cc.scaleTo(.15, 1).easing(cc.easeBackOut());
            i.runAction(cc.sequence(e, t));
            gAudio.playSound("sound/heartbeat", S);
          });
          i.runAction(cc.sequence(l, a));
        }
      };
      for (n = 0; n < o.length; n++) {
        s(n);
      }
      var d = cc.delayTime(3);
      var u = cc.fadeTo(.1, 0);
      var h = cc.callFunc(function () {
        i.enableResultNode(false);
        i.rewardMask.active = false;
        var e = function (e) {
          var t = o[e].roll;
          var i = t.getComponent($ZCM_item.ZCM_item);
          for (var n = 0; n < I; n++) {
            var r = cc.delayTime(.5 * n);
            var c = cc.scaleTo(.15, 1.2);
            var l = cc.scaleTo(.15, 1).easing(cc.easeBackOut());
            var a = cc.callFunc(function () {
              i.hideAni();
              gAudio.playSound("sound/heartbeatSlowdrop", S);
            });
            t.runAction(cc.sequence(r, c, l, a));
          }
        };
        for (var t = 0; t < o.length; t++) {
          e(t);
        }
        L();
      });
      i.rewardMask.runAction(cc.sequence(d, u, h));
    };
    var L = function () {
      var e = [];
      var o = [];
      var r = 0;
      for (var c = 0; c < $ZCM_config.ZCM_config.w + 1; ++c) {
        var a = [];
        var s = [];
        var d = 0;
        for (var u = 0; u < i.lineCount; ++u) {
          var h = n[c][u];
          var p = Boolean(h >= 0);
          a.push(0);
          if (p) {
            var g = i.resultNode.children[c].getChildByName(u.toString());
            var v = g.getComponent($ZCM_item.ZCM_item).isGold;
            var y = g.getComponent($ZCM_item.ZCM_item).isSilver;
            if (!(v || y)) {
              s.push({
                x: c,
                y: u
              });
              d++;
            }
          }
        }
        d > r && (r = d);
        e.push(a);
        o.push(d);
        for (var C = 0; C < s.length; ++C) {
          var _ = s[C];
          e[_.x][_.y] = d;
        }
      }
      var S = 0;
      l.sort(function (e, t) {
        return e.line - t.line;
      });
      var A = l.pop();
      l.unshift(A);
      var b = function (t) {
        var r = l[t];
        var c = e[r.line];
        var a = i.rollNode.children[r.line];
        if (o[r.line] > 0) {
          var s = cc.delayTime(.45 * S);
          var d = cc.callFunc(function () {
            for (var e = 0; e < c.length; ++e) {
              var t = a.getChildByName(e.toString());
              var o = c[e];
              if (o > 0) {
                if (6 == r.line) {
                  if (e < 5) {
                    var l = .1 * o;
                    var s = o * $ZCM_config.ZCM_config.gw;
                    var d = [cc.moveBy(l, -s, 0).easing(cc.easeIn(1)), cc.moveBy(.1, 20, 0), cc.moveBy(.1, -20, 0), cc.callFunc(function () {})];
                    var u = n[r.line][e];
                    var h = Boolean(u);
                    var p = (y = i.resultNode.children[r.line].getChildByName(e.toString())).getComponent($ZCM_item.ZCM_item).isGold;
                    var g = y.getComponent($ZCM_item.ZCM_item).isSilver;
                    if (h && !p && !g) {
                      var v = cc.delayTime(.1);
                      d.unshift(v);
                    }
                    t.runAction(cc.sequence(d));
                  }
                } else if (e < 6) {
                  var y;
                  l = .1 * o;
                  s = o * $ZCM_config.ZCM_config.gh;
                  d = [cc.moveBy(l, 0, -s).easing(cc.easeIn(1)), cc.moveBy(.1, 0, 20), cc.moveBy(.1, 0, -20), cc.callFunc(function () {})];
                  u = n[r.line][e];
                  h = Boolean(u >= 0);
                  t.getComponent($ZCM_item.ZCM_item);
                  p = (y = i.resultNode.children[r.line].getChildByName(e.toString())).getComponent($ZCM_item.ZCM_item).isGold;
                  g = y.getComponent($ZCM_item.ZCM_item).isSilver;
                  if (!(!h || p || g)) {
                    v = cc.delayTime(.1);
                    d.unshift(v);
                  }
                  t.runAction(cc.sequence(d));
                }
              }
            }
          });
          var u = cc.sequence(s, d);
          a.runAction(u);
          S++;
        }
      };
      for (c = 0; c < l.length; ++c) {
        b(c);
      }
      var B = 0.30000000000000004 + .45 * S;
      var M = cc.delayTime(B);
      var N = cc.callFunc(function () {
        cc.find("bottom_tip/tip/getfreeNode", i.node).active = false;
        i.resultStep++;
        i.resetRoll();
        i.setResult(true);
        i.checkRemove(i.resultStep, t);
      });
      i.node.stopAllActions();
      i.node.runAction(cc.sequence(M, N));
    };
  };
  _ctor.prototype.playMidTips = function () {
    var e;
    var t = this;
    for (var i = 0; i < this.midTips.childrenCount; ++i) {
      var o = this.midTips.children[i];
      o.active = false;
      o.stopAllActions();
      if (this.tipShowIndexArr[this.midTipShowIndex] == i) {
        o.active = true;
        e = o;
      }
    }
    var n = e.getBoundingBox().width;
    var r = e.parent.getBoundingBox().width;
    if (n < r) {
      e.anchorX = .5;
      e.x = r / 2;
      this.scheduleOnce(function () {
        t.midTipShowIndex++;
        if (t.midTipShowIndex >= t.midTips.childrenCount) {
          t.midTipShowIndex = 0;
          t.randomTipShowIndex();
        }
        t.playMidTips();
      }, 5.5);
    } else {
      e.anchorX = 0;
      e.x = 18;
      var c = cc.delayTime(2);
      var l = cc.moveTo(n / r * 6, cc.v2(-n - 20, 0));
      var a = cc.callFunc(function () {
        t.midTipShowIndex++;
        if (t.midTipShowIndex >= t.midTips.childrenCount) {
          t.midTipShowIndex = 0;
          t.randomTipShowIndex();
        }
        t.playMidTips();
      });
      e.runAction(cc.sequence(c, l, a));
    }
  };
  _ctor.prototype.playFreeMidTips = function () {
    var e = this;
    var t = cc.find("bottom_tip/tip/freetip", this.node).children[0];
    t.active = true;
    t.stopAllActions();
    var i = t.getBoundingBox().width;
    var o = t.parent.getBoundingBox().width;
    t.anchorX = 0;
    t.x = 18;
    var n = cc.delayTime(1);
    var r = cc.moveTo(i / o * 6, cc.v2(-i - 20, 0));
    var c = cc.callFunc(function () {
      e.playFreeMidTips();
    });
    t.runAction(cc.sequence(n, r, c));
  };
  _ctor.prototype.randomTipShowIndex = function () {
    if (this.tipShowIndexArr.length <= 0) {
      for (var e = 0; e < this.midTips.childrenCount; ++e) {
        this.tipShowIndexArr.push(e);
      }
    }
    this.tipShowIndexArr.sort(function () {
      return Math.random() - .5;
    });
  };
  _ctor.prototype.bottomClick = function (e, t) {
    var i = this;
    this.testServer;
    switch (t) {
      case "start":
        this.nMulIndex = 0;
        this.setNMul(this.nMulIndex);
        this.rollBegin();
        break;
      case "speed":
        gAudio.playSound("sound/menu_icon_press");
        this.isSpeed = !this.isSpeed;
        var o = this.isSpeed ? "已开启" : "已关闭";
        this.showTips("极速旋转" + o, "speed");
        this.setSpeedBtnState();
        break;
      case "sub_bet":
        this.curBet = this.testServer.getNextBet(this.curBet, false);
        this.setGoldNum(a.bet, this.curBet);
        this.goldScaleAnim(this.goldInfo.getChildByName("bet").getChildByName("num"));
        this.testServer.curBetStage <= 0 && this.showTips("最小投注");
        break;
      case "add_bet":
        this.curBet = this.testServer.getNextBet(this.curBet, true);
        this.setGoldNum(a.bet, this.curBet);
        this.goldScaleAnim(this.goldInfo.getChildByName("bet").getChildByName("num"));
        this.testServer.curBetStage >= this.testServer.betCount.length - 1 && this.showTips("最大投注");
        break;
      case "auto":
        if (this.isAutoRoll || this.isFree) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        this.autoCount = 0;
        gUI.showLayer(gConfig.layer.auto, {
          color: $ZCM_config.ZCM_config.theme_color,
          sure: function (e) {
            i.autoCount = e;
            i.readyAuto();
          },
          close: function () {
            i.autoCount = 0;
            i.isAutoRoll = false;
            i.enableAutoBtnAnim(false);
          },
          gold: this.goldInfo.getChildByName("gold").getChildByName("num").getComponent(cc.Label).string,
          bet: this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string,
          reward: this.goldInfo.getChildByName("reward").getChildByName("num").getComponent(cc.Label).string
        });
        break;
      case "yue_open":
        if (this.isFree || this.isAutoRoll) {
          break;
        }
        if (this.curGameState == s.roll) {
          break;
        }
        gAudio.playSound("sound/slider_effect");
        gUI.showLayer(gConfig.layer.balance, {
          gold: (this.myGold / this.testServer.goldRate).toFixed(2),
          color: $ZCM_config.ZCM_config.theme_color
        });
        break;
      case "show_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("menu");
        break;
      case "quit":
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.quit_game, $ZCM_config.ZCM_config.theme_color);
        break;
      case "betsel_open":
        if (this.isFree || this.isAutoRoll) {
          break;
        }
        if (this.curGameState == s.roll) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.bet_custom, {
          betCount: this.testServer.panelInfo.betMoney,
          betMul: this.testServer.panelInfo.multiple,
          betBase: this.testServer.panelInfo.baseMultiple,
          bagGold: Number(cc.find("gold/num", this.goldInfo).getComponent(cc.Label).string),
          betGold: Number(cc.find("bet/num", this.goldInfo).getComponent(cc.Label).string),
          rewardGold: Number(cc.find("reward/num", this.goldInfo).getComponent(cc.Label).string),
          rate: this.testServer.goldRate,
          curBet: this.curBet,
          color: $ZCM_config.ZCM_config.theme_color,
          sure: function (e) {
            i.curBet = e.total;
            i.setGoldNum(a.bet, e.total);
            i.goldScaleAnim(i.goldInfo.getChildByName("bet").getChildByName("num"));
          }
        });
        break;
      case "sound":
        gAudio.playSound("sound/menu_icon_press");
        var n = gAudio.getMusicVolume();
        var r = gAudio.getSoundVolume();
        var c = Boolean(n);
        var l = Boolean(r);
        gAudio.setMusicVolume(c ? 0 : 1);
        gAudio.setSoundVolume(l ? 0 : 1);
        var d = gAudio.getMusicVolume() > 0 ? "Group" : "ic_soundoff";
        gHelper.loadPic("image/common/" + d, this.menuBtns.getChildByName("sound").getChildByName("btn"), S);
        break;
      case "odds":
        gAudio.playSound("sound/menu_icon_press");
        var u = [];
        for (var h = 1; h <= 3; ++h) {
          u.push("image/setting2/peifu/" + h);
        }
        gUI.showLayer(gConfig.layer.odds, {
          pics: u,
          color: $ZCM_config.ZCM_config.theme_color,
          game: S
        });
        break;
      case "rule":
        gAudio.playSound("sound/menu_icon_press");
        var p = [];
        for (h = 1; h <= 3; ++h) {
          p.push("image/setting2/rule/" + h);
        }
        gUI.showLayer(gConfig.layer.rule, {
          pics: p,
          color: $ZCM_config.ZCM_config.theme_color,
          game: S
        });
        break;
      case "record":
        if (this.isFree || this.isAutoRoll) {
          break;
        }
        if (this.curGameState == s.roll) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.bet_record, {
          rate: this.testServer.goldRate,
          color: $ZCM_config.ZCM_config.theme_color,
          freeType: $ZCM_config.ZCM_config.item_type.free,
          mulConfig: $ZCM_config.ZCM_config.item_mul,
          custom: function (e) {
            gUI.showLayer("prefab/ZCM_BetDetail", {
              goldRate: i.testServer.goldRate,
              mulConfig: $ZCM_config.ZCM_config.item_mul,
              freeType: $ZCM_config.ZCM_config.item_type.free,
              color: e.color,
              detailId: e.detailId,
              order: e.order
            }, S);
          }
        });
        break;
      case "close_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("opt");
    }
  };
  _ctor.prototype.autoStopClick = function () {
    var e = this;
    if (!this.isAutoFade) {
      var t = cc.fadeTo(0, 0);
      var i = cc.callFunc(function () {
        e.isAutoRoll = false;
        e.autoCount = 0;
        e.autoBtn.node.active = false;
        e.isAutoFade = false;
        e.rollBtn.node.active = true;
        e.rollBtn.interactable = true;
        e.curGameState == s.ready && (e.btnState = d.idle);
      });
      this.enableAutoBtnAnim(false);
      this.isAutoFade = true;
      this.autoBtn.node.stopAllActions();
      this.autoBtn.node.runAction(cc.sequence(t, i));
    }
  };
  _ctor.prototype.showBtns = function (e, t) {
    var i = this;
    undefined === t && (t = true);
    if (!this.onBtnAction) {
      var o = "opt" == e;
      this.rollBtn.node.active = o;
      this.soundSmallTip.active = o && gAudio.getMusicVolume() <= 0;
      if (!t) {
        this.optBtns.active = o;
        return void (this.menuBtns.active = !o);
      }
      this.onBtnAction = true;
      this.optBtns.active = true;
      this.menuBtns.active = true;
      this.btnAction(o ? "show" : "fade", this.optBtns);
      this.btnAction(o ? "fade" : "show", this.menuBtns, function () {
        i.onBtnAction = false;
      });
    }
  };
  _ctor.prototype.btnAction = function (e, t, i) {
    var o = function (o) {
      var n = t.children[o];
      n.active = true;
      var r = n.pre_y;
      isNaN(Number(r)) && (r = n.pre_y = n.y);
      var c = "show" == e;
      var l = c ? -150 : 150;
      n.y = c ? r + l : r;
      n.opacity = c ? 0 : 255;
      var a = cc.moveTo(.17, cc.v2(n.x, n.y - l));
      var s = cc.fadeTo(.17, c ? 255 : 0);
      var d = cc.spawn(a, s);
      var u = cc.callFunc(function () {
        n.active = c;
        o == t.childrenCount - 1 && i && i();
      });
      var h = cc.sequence(d, u);
      n.runAction(h);
    };
    for (var n = 0; n < t.childrenCount; ++n) {
      o(n);
    }
  };
  _ctor.prototype.setGoldColor = function (e) {
    var t = "roll_stop" == e ? cc.color(132, 235, 249) : cc.color(255, 255, 255);
    for (var i = 0; i < this.goldInfo.childrenCount; ++i) {
      this.goldInfo.children[i].getChildByName("num").color = t;
    }
  };
  _ctor.prototype.setGoldNum = function (e, t, i) {
    undefined === i && (i = false);
    t /= this.testServer.goldRate;
    var o = "";
    if (e == a.bag) {
      o = "gold";
    } else if (e == a.bet) {
      o = "bet";
    } else {
      e == a.get && (o = "reward");
    }
    var n = this.goldInfo.getChildByName(o).getChildByName("num").getComponent(cc.Label);
    if (i) {
      var r = n.node.getComponent($GoldRoll.GoldRoll);
      if (r) {
        r.play(n.string, t, .5);
      } else {
        n.string = Number(t).toFixed(2);
      }
    } else {
      n.string = Number(t).toFixed(2);
    }
  };
  _ctor.prototype.setThemeColor = function (e) {
    for (var t = 0; t < this.goldInfo.childrenCount; ++t) {
      this.goldInfo.children[t].getChildByName("icon").color = e;
    }
    var i = {
      sub: {
        color: e,
        normal: e,
        press: cc.color(e.r, e.g, e.b, 127.5),
        hover: e,
        disable: cc.color(e.r, e.g, e.b, 76.5)
      },
      add: {
        color: e,
        normal: e,
        press: cc.color(e.r, e.g, e.b, 127.5),
        hover: e,
        disable: cc.color(e.r, e.g, e.b, 76.5)
      },
      menu: {
        color: cc.color(255, 255, 255),
        normal: cc.color(255, 255, 255),
        press: cc.color(255, 255, 255, 127.5),
        hover: cc.color(255, 255, 255),
        disable: cc.color(255, 255, 255, 76.5)
      }
    };
    var o = i.sub;
    var n = this.optBtns.getChildByName("sub");
    var r = n.getChildByName("btn").getComponent(cc.Button);
    r.node.color = o.color;
    r.normalColor = o.normal;
    r.pressedColor = o.press;
    r.hoverColor = o.hover;
    r.disabledColor = o.disable;
    for (var c = 0; c < r.node.childrenCount; ++c) {
      r.node.children[c].color = o.color;
    }
    o = i.add;
    (r = (n = this.optBtns.getChildByName("add")).getChildByName("btn").getComponent(cc.Button)).node.color = o.color;
    r.normalColor = o.normal;
    r.pressedColor = o.press;
    r.hoverColor = o.hover;
    r.disabledColor = o.disable;
    for (c = 0; c < r.node.childrenCount; ++c) {
      r.node.children[c].color = o.color;
    }
    o = i.menu;
    (r = (n = this.optBtns.getChildByName("menu")).getChildByName("btn").getComponent(cc.Button)).node.color = o.color;
    r.normalColor = o.normal;
    r.pressedColor = o.press;
    r.hoverColor = o.hover;
    r.disabledColor = o.disable;
    for (c = 0; c < r.node.childrenCount; ++c) {
      r.node.children[c].color = o.color;
    }
    o = i.auto;
    (r = (n = this.optBtns.getChildByName("auto")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (c = 0; c < r.node.childrenCount; ++c) {
      r.node.children[c].color = e;
    }
    o = i.speed;
    (r = (n = this.optBtns.getChildByName("speed")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (c = 0; c < r.node.childrenCount; ++c) {
      r.node.children[c].color = e;
    }
    var l = {
      quit: {
        color: e,
        normal: e,
        press: cc.color(e.r, e.g, e.b, 127.5),
        hover: e,
        disable: cc.color(e.r, e.g, e.b, 127.5)
      },
      sound: {
        color: e,
        normal: e,
        press: cc.color(e.r, e.g, e.b, 127.5),
        hover: e,
        disable: cc.color(e.r, e.g, e.b, 127.5)
      },
      peilv: {
        color: e,
        normal: e,
        press: cc.color(e.r, e.g, e.b, 127.5),
        hover: e,
        disable: cc.color(e.r, e.g, e.b, 127.5)
      },
      rule: {
        color: e,
        normal: e,
        press: cc.color(e.r, e.g, e.b, 127.5),
        hover: e,
        disable: cc.color(e.r, e.g, e.b, 127.5)
      },
      record: {
        color: e,
        normal: e,
        press: cc.color(e.r, e.g, e.b, 127.5),
        hover: e,
        disable: cc.color(e.r, e.g, e.b, 127.5)
      },
      close: {
        color: cc.color(255, 255, 255),
        normal: cc.color(255, 255, 255),
        press: cc.color(255, 255, 255, 76.5),
        hover: cc.color(255, 255, 255),
        disable: cc.color(255, 255, 255, 76.5)
      }
    };
    for (var a in l) {
      var s = l[a];
      var d = this.menuBtns.getChildByName(a).getChildByName("btn").getComponent(cc.Button);
      d.node.color = s.color;
      d.normalColor = s.normal;
      d.pressedColor = s.press;
      d.hoverColor = s.hover;
      d.disabledColor = s.disable;
    }
  };
  _ctor.prototype.showWinCount = function (e, t, i, o) {
    t = (t / this.testServer.goldRate).toFixed(2);
    this.midTips.active = false;
    this.winCount.active = true;
    var n = this.winCount.getChildByName("cur_win");
    var r = this.winCount.getChildByName("total_win");
    cc.find("bottom_tip/tip/freetip", this.node).active = false;
    n.active = !!i && "cur" == e;
    r.active = false;
    this.winCount.getChildByName("count").getComponent(cc.Label).string = "" + t;
    this.winGoldAnim.active = true;
    this.winGoldAnim.opacity = 255;
    for (var c = 0; c < this.winGoldAnim.childrenCount; c++) {
      this.winGoldAnim.children[c].active = false;
    }
    var l = this.winGoldAnim.getChildByName("bg");
    l.opacity = 255;
    l.active = true;
    var a = this.winGoldAnim.getChildByName("light");
    var s = this.testServer.getTotalWin(this.resultStep);
    var d = 3 * this.curBet;
    if ("cur" == e && (0 == this.resultStep && s >= d ? l.getComponent(sp.Skeleton).setAnimation(0, "v1-v2", false) : this.resultStep > 0 && this.testServer.getTotalWin(this.resultStep - 1) < d && s >= d ? l.getComponent(sp.Skeleton).setAnimation(0, "v1-v2", false) : s >= d ? l.getComponent(sp.Skeleton).setAnimation(0, "v2-v3", false) : l.getComponent(sp.Skeleton).setAnimation(0, "v1", false), gAudio.playSound("sound/prizePayoutHighlight", S), s >= d ? gAudio.playSound("sound/prizeWinMultiplied", S) : gAudio.playSound("sound/prizeSmallwin", S), i && t > 0 && this.nMulIndex > 0)) {
      var u = cc.find("bottom_tip/tip/free", this.node);
      u.active = true;
      var p = cc.find("bottom_tip/tip/free/num", this.node).getComponent(cc.Label);
      p.string = "x" + this.nMulIndex;
      p.node.opacity = 0;
      p.node.scale = 1;
      var g = u.getChildByName("New Sprite").getComponent(sp.Skeleton);
      g.setAnimation(0, "zj_2", false);
      g.setCompleteListener(function () {
        g.setCompleteListener(null);
      });
      var m = cc.delayTime(.2);
      var f = cc.fadeTo(.1, 200);
      var v = cc.scaleTo(.7, 1.8).easing(cc.easeOut(1));
      var y = cc.fadeTo(.7, 0);
      var C = cc.callFunc(function () {
        u.active = false;
      });
      p.node.stopAllActions();
      p.node.runAction(cc.sequence(m, f, cc.spawn(v, y), C));
    }
    if ("total" == e) {
      a.active = true;
      a.getComponent(sp.Skeleton).setAnimation(0, "tongyong", true);
      if (s >= 3 * this.curBet && s <= 5 * this.curBet) {
        var _ = this.winGoldAnim.getChildByName("bg2");
        _.active = true;
        _.opacity = 0;
        _.runAction(cc.fadeTo(.2, 255));
        var A = this.winCount.getChildByName("count").getComponent($GoldRoll.GoldRoll);
        A.play(0, t, 1);
        A.endCall = function () {
          r.active = true;
          gAudio.stopSound("sound/prizeInfobarTotalwinMedMain");
          gAudio.playSound("sound/prizeInfobarTotalwinMedEnd", S);
          o && o();
        };
        gAudio.playSound("sound/prizeInfobarTotalwinMedMain", S);
      } else {
        if (s > 5 * this.curBet) {
          var b = this.winGoldAnim.getChildByName("bg3");
          b.active = true;
          b.opacity = 0;
          b.runAction(cc.fadeTo(.2, 255));
        }
        o && o();
        r.active = true;
        gAudio.playSound("sound/prizeInfobarTotalwin", S);
      }
    }
  };
  _ctor.prototype.setOptBtnEnable = function (e) {
    var t = ["sub", "add", "auto", "menu"];
    for (var i = 0; i < t.length; ++i) {
      var o = this.optBtns.getChildByName(t[i]).getChildByName("btn");
      o.getComponent(cc.Button).interactable != e && (o.getComponent(cc.Button).interactable = e);
      this.curBet <= this.testServer.betCount[0] && "sub" == t[i] && (o.getComponent(cc.Button).interactable = false);
      this.curBet >= this.testServer.betCount[this.testServer.betCount.length - 1] && "add" == t[i] && (o.getComponent(cc.Button).interactable = false);
      "auto" == t[i] && (this.optBtns.getChildByName(t[i]).getChildByName("btn").opacity = e ? 255 : 38.25);
      var n = o.getChildByName("max");
      n && (n.active = !o.getComponent(cc.Button).interactable);
    }
  };
  _ctor.prototype.readyAuto = function () {
    var e = this;
    this.setOptBtnEnable(false);
    this.autoBtn.node.active = true;
    this.rollBtn.interactable = false;
    this.autoBtn.node.opacity = 0;
    this.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = this.autoCount.toString();
    var t = cc.fadeTo(.1, 255);
    var i = cc.delayTime(.3);
    var o = cc.callFunc(function () {
      e.enableAutoBtnAnim(true);
      e.isAutoRoll = true;
      e.autoCount--;
      e.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = e.autoCount.toString();
      e.rollBegin();
    });
    this.autoBtn.node.stopAllActions();
    this.autoBtn.node.runAction(cc.sequence(t, i, o));
  };
  _ctor.prototype.goldScaleAnim = function (e) {
    e.stopAllActions();
    var t = cc.scaleTo(.1, 1.3);
    var i = cc.scaleTo(.1, .85);
    var o = cc.scaleTo(.1, 1).easing(cc.easeBackOut());
    e.runAction(cc.sequence(t, i, o));
  };
  _ctor.prototype.setSpeedBtnState = function () {
    var e = this.optBtns.getChildByName("speed").getChildByName("btn");
    var t = this.isSpeed ? "image/common/speed" : "image/common/txt_turbo_off";
    gHelper.loadPic(t, e, S);
    t = this.isSpeed ? "image/common/turbo_shadow" : "image/common/speed_off";
    gHelper.loadPic(t, e.children[0], S);
    var i = this.optBtns.getChildByName("speed").getChildByName("anim");
    i.active = false;
    i.color = $ZCM_config.ZCM_config.theme_color;
    if (this.isSpeed) {
      i.active = true;
      var o = i.getComponent(sp.Skeleton);
      o.setAnimation(0, "com_but_jisu_star", false);
      o.setCompleteListener(function () {
        o.setCompleteListener(null);
        o.setAnimation(0, "com_but_jisu_loop", true);
      });
    }
  };
  _ctor.prototype.enableAutoBtnAnim = function (e) {
    var t = this.optBtns.getChildByName("auto").getChildByName("anim");
    t.active = e;
    t.color = $ZCM_config.ZCM_config.theme_color;
    t.getComponent(sp.Skeleton).setAnimation(0, "com_but_zidong", true);
  };
  _ctor.prototype.showTips = function (e, t) {
    var i = this;
    undefined === t && (t = "");
    var o = Boolean(t);
    var n = this.popTip.children[0];
    o && (e = " " + e);
    n.getChildByName("des").getComponent(cc.Label).string = e;
    var r = n.getChildByName("icon");
    r.active = o;
    if ("bag" == t) {
      gHelper.loadPic("image/common/ic_wallet_open 1", r, S);
    } else if ("speed" == t) {
      var c = this.isSpeed ? "shandian" : "speed_off";
      gHelper.loadPic("image/common/" + c, r, S);
    }
    this.popTip.active = true;
    this.popTip.scale = 1.1;
    this.popTip.opacity = 255;
    var l = cc.scaleTo(.1, 1.25);
    var a = cc.scaleTo(.1, 1);
    var s = cc.delayTime(2);
    var d = cc.fadeTo(1, 0);
    var u = cc.callFunc(function () {
      i.popTip.active = false;
    });
    this.popTip.stopAllActions();
    this.popTip.runAction(cc.sequence(l, a, s, d, u));
  };
  _ctor.prototype.screenStopClick = function (e) {
    this.curGameState == s.roll && (this.needQuickStop = true);
    var t = e.getLocationX();
    var i = e.getLocationY();
    var o = this.node.convertToNodeSpaceAR(cc.v2(t, i));
    this.pointAni.active = true;
    this.pointAni.opacity = 255;
    this.pointAni.x = o.x;
    this.pointAni.y = o.y;
    this.pointAni.getComponent(sp.Skeleton).setAnimation(0, "animation", false);
  };
  _ctor.prototype.screenMulClick = function (e) {
    if (this.curGameState == s.ready && !this.isAutoRoll && !this.isFree) {
      var t = e.getLocationX();
      var i = e.getLocationY();
      var o = this.rollNode.convertToWorldSpaceAR(cc.v2(0, 0));
      var n = (cc.winSize.width - $ZCM_config.ZCM_config.gw * $ZCM_config.ZCM_config.w) / 2;
      if (!(i < o.y + $ZCM_config.ZCM_config.gh || i > o.y + $ZCM_config.ZCM_config.gh * ($ZCM_config.ZCM_config.h + 2) || t < n || t > cc.winSize.width - n)) {
        gAudio.playSound("sound/slider_effect");
        var r = Math.floor((t - n) / $ZCM_config.ZCM_config.gw);
        var c = r <= 2 ? "right" : "left";
        var l = Math.floor((i - o.y) / $ZCM_config.ZCM_config.gh);
        var a = this.rollNode.children[r].getChildByName("" + l).getComponent($ZCM_item.ZCM_item);
        var d = a.cardType;
        var u = "info_";
        d != $ZCM_config.ZCM_config.item_type.free && d != $ZCM_config.ZCM_config.item_type.baida || (u = "hu_");
        u += c;
        var h = 0;
        var p = 1;
        var g = d;
        var v = a.isGold;
        var y = a.isSilver;
        for (var C = 1; C < this.rollNode.children[r].childrenCount - 1; C++) {
          if ((A = this.rollNode.children[r].getChildByName(C.toString()).getComponent($ZCM_item.ZCM_item)).scrType > 1e3) {
            var _ = Math.floor(A.scrType / 1e3);
            if (l >= C && l <= C + _ - 1) {
              p = _;
              g = A.scrType;
              v = A.isGold;
              y = A.isSilver;
              h = C;
            }
          }
        }
        var S = this.mulMask;
        for (C = 0; C < this.itemInfoView.childrenCount; ++C) {
          var A;
          "bg" != (A = this.itemInfoView.children[C]).name && (A.active = false);
        }
        if (!S.active) {
          S.active = true;
          S.opacity = 0;
          var b = cc.fadeTo(.15, 110);
          S.stopAllActions();
          S.runAction(b);
        }
        var B = this.itemInfoView.getChildByName(u);
        B.active = true;
        if (d != $ZCM_config.ZCM_config.item_type.free && d != $ZCM_config.ZCM_config.item_type.baida) {
          var M = Object.keys($ZCM_config.ZCM_config.item_mul[d]);
          for (C = 0; C < M.length; ++C) {
            var N = M[C];
            B.getChildByName("count" + (M.length - C)).getComponent(cc.Label).string = N;
            B.getChildByName("mul" + (M.length - C)).getComponent(cc.Label).string = $ZCM_config.ZCM_config.item_mul[d][Number(N)];
          }
        } else {
          var w = B.children[0];
          var T = d == $ZCM_config.ZCM_config.item_type.free ? "4个夺宝符号可触发免费旋转。" : "百搭符号可替代除夺宝符号外的所有符号。";
          w.getComponent(cc.Label).string = T;
        }
        var Z = B.getChildByName("card").getComponent($ZCM_item.ZCM_item);
        var x = "right" == c ? $ZCM_config.ZCM_config.gw / 2 + 15 : -$ZCM_config.ZCM_config.gw / 2 - 15;
        Z.node.x = x;
        Z.node.y = [0, -53, -107, -158][p - 1];
        Z.reset();
        Z.setType(g);
        Z.setGold(v);
        Z.setSilver(y);
        Z.playWinAni();
        x = "right" == c ? -15 : $ZCM_config.ZCM_config.gw + 15;
        var F;
        var I = r * $ZCM_config.ZCM_config.gw + n + x;
        F = p > 1 ? (h + p / 2) * $ZCM_config.ZCM_config.gh + o.y : (l + 1) * $ZCM_config.ZCM_config.gh + o.y - $ZCM_config.ZCM_config.gh / 2;
        var k = this.itemInfoView.convertToNodeSpaceAR(cc.v2(I, F));
        B.x = k.x;
        B.y = k.y;
        if (d == $ZCM_config.ZCM_config.item_type.free || d == $ZCM_config.ZCM_config.item_type.baida) {
          B.height = [141, 282][p - 1];
        } else {
          B.getComponent(cc.Sprite).spriteFrame = this.mulInfoBg[p - 1];
        }
        var L = cc.fadeTo(.15, 255);
        B.opacity = 0;
        B.stopAllActions();
        B.runAction(L);
      }
    }
  };
  _ctor.prototype.screenMulFade = function () {
    var e = this;
    var t = function (e) {
      var t = i.itemInfoView.children[e];
      var o = cc.fadeTo(.1, 0);
      var n = cc.callFunc(function () {
        t.active = false;
      });
      var r = cc.sequence(o, n);
      t.stopAllActions();
      t.runAction(r);
    };
    var i = this;
    for (var o = 0; o < this.itemInfoView.childrenCount; ++o) {
      t(o);
    }
    var n = cc.fadeTo(.1, 0);
    var r = cc.callFunc(function () {
      e.mulMask.active = false;
    });
    this.mulMask.runAction(cc.sequence(n, r));
  };
  _ctor.prototype.showFreeAgain = function (e, t, i) {
    this.freeAgain.active = true;
    this.freeAgain.opacity = 0;
    gAudio.playSound("sound/freeagain", S);
    this.freeAgain.runAction(cc.fadeTo(.1, 255));
    var o = this.freeAgain.getChildByName("anim1");
    o.active = false;
    var n = this.freeBottomCount.getChildByName("count");
    var r = 0;
    for (var c = 0; c < t; c++) {
      var l = .2 * (c + 1);
      r += l;
      var a = cc.delayTime(l);
      var s = cc.moveTo(.1, cc.v2(n.x, n.y - 10));
      var d = cc.moveTo(.1, cc.v2(n.x, n.y));
      var u = cc.callFunc(function () {
        var i = n.getComponent(cc.Label).string;
        if (Number(i) < e + t) {
          n.getComponent(cc.Label).string = "" + (Number(i) + 1);
          o.active = true;
          o.getComponent(sp.Skeleton).setAnimation(0, "animation", false);
          o.getComponent(sp.Skeleton).setCompleteListener(function () {
            o.getComponent(sp.Skeleton).setCompleteListener(null);
            o.active = false;
          });
          gAudio.playSound("sound/freeagainnum", S);
        }
      });
      n.runAction(cc.sequence(a, cc.spawn(cc.sequence(s, d), u)));
    }
    var h = cc.delayTime(r + .3);
    var p = cc.callFunc(function () {
      i && i();
    });
    this.freeAgain.stopAllActions();
    this.freeAgain.runAction(cc.sequence(h, p));
  };
  _ctor.prototype.playAnimClip = function (e, t) {
    e.getComponent(cc.Animation).play().wrapMode = t ? cc.WrapMode.Loop : cc.WrapMode.Normal;
  };
  _ctor.prototype.newRecordMap = function () {};
  _ctor.prototype.newRecordItem = function () {};
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rollNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "resultNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "goldInfo", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "menuBtns", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "optBtns", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "rollItem", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "rollBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rewardMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeResult", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winGoldAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeBottomCount", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "midTips", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winCount", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "autoBtn", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "betSelectPrefab", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "soundSmallTip", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "popTip", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "screenBtn", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "bigWinPrefab", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "itemInfoView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "mulMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeAgain", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "pointAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeNodes", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "nLuLabel", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "fLuLabel", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "topsp", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "bottomsp", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rayNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "mulAniNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "mulAniNode2", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "curMulLabel", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "mulLabel", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "mulBg", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "mulLight", undefined);
  cc__decorate([ccp_property(cc.SpriteFrame)], _ctor.prototype, "mulInfoBg", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($GameBase.GameBase);
exports.ZCM_main = exp_ZCM_main;