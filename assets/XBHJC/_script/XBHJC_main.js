var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.XBHJC_main = undefined;
var a;
var s;
var d;
var $Events = require("Events");
var $GoldRoll = require("GoldRoll");
var $GameBase = require("GameBase");
var $XBHJC_BigWin = require("XBHJC_BigWin");
var $XBHJC_config = require("XBHJC_config");
var $XBHJC_item = require("XBHJC_item");
var $XBHJC_TestServer = require("XBHJC_TestServer");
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
var _ = $XBHJC_config.XBHJC_config.bundleName;
var exp_XBHJC_main = function (e) {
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
    t.nMulNode = null;
    t.fMulNode = null;
    t.freeNodes = [];
    t.nLuLabel = null;
    t.fLuLabel = null;
    t.speedMask = null;
    t.speedNode = null;
    t.freeAni = null;
    t.testServer = new $XBHJC_TestServer.XBHJC_TestServer();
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
    t.checkFree = false;
    t.checkFree2 = false;
    t.rollSpeedIndex = [];
    t.lineCount = 0;
    t.btnState = d.idle;
    t.nMulIndex = 0;
    t.fMulIndex = 0;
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
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.roomInfo = gPlayer.getInfo("roomInfo");
    this.setThemeColor($XBHJC_config.XBHJC_config.theme_color);
  };
  _ctor.prototype.init = function () {
    var e = this.testServer;
    this.testServer.initEvent();
    e.initFirstMap(e.first_map);
    var t = e.first_map;
    this.lineCount = $XBHJC_config.XBHJC_config.h + e.showOther;
    this.createRollView(this.rollNode, t);
    this.createRollView(this.resultNode, t);
    this.setThemeColor($XBHJC_config.XBHJC_config.theme_color);
    this.setGoldColor("roll_stop");
    this.showBtns("opt", false);
    this.setGoldNum(a.get, 0);
    this.nLuLabel.string = e.totalLu[this.resultStep];
    this.fLuLabel.string = e.totalLu[this.resultStep];
    this.freeAni.active = false;
    this.speedMask.active = true;
    this.mulMask.active = false;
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
    for (var o = 0; o < this.freeNodes.length; o++) {
      this.freeNodes[o].active = false;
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
    var i = gAudio.getMusicVolume() > 0;
    this.soundSmallTip.active = !i;
    var n = i ? "Group" : "ic_soundoff";
    gHelper.loadPic("image/common/" + n, this.menuBtns.getChildByName("sound").getChildByName("btn"), _);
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
      gAudio.playMusic("sound/bgm_fs", _);
    } else {
      gAudio.playMusic("sound/bgm_mg", _);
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
      this.goldInfo.getChildByName("bet").y = -45;
      this.goldInfo.getChildByName("reward").y = -45;
      this.goldInfo.getChildByName("gold").y = -45;
      this.setFreeTime(this.freeCount);
      for (var e = 0; e < this.freeNodes.length; e++) {
        this.freeNodes[e].active = true;
      }
      this.midTips.active = false;
      cc.find("bottom_tip/tip/freetip", this.node).active = true;
      this.fMulIndex = this.preData.win_double;
      this.setFMul(this.fMulIndex);
      this.freeAni.active = true;
      this.freeAni.getComponent(sp.Skeleton).setAnimation(0, "animation", true);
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
    var o = $XBHJC_config.XBHJC_config;
    for (var i = 0; i < o.w + 1; ++i) {
      this.rollTopIndex[i] = this.lineCount - 1;
      this.rollStopIndex[i] = false;
      this.rollCircle[i] = 0;
      this.rollOnStop[i] = false;
      this.rollMoveSpeed[i] = 57;
      this.rollTotalCircle[i] = 4;
      this.rollSpeedIndex[i] = false;
      this.rollOnSpeed[i] = false;
      var n = e.getChildByName(i.toString());
      if (i == o.w) {
        this.rollTopIndex[i] = 5;
        for (var r = 0; r < 6; ++r) {
          (c = cc.instantiate(this.rollItem)).parent = n;
          c.x = r * o.gw - 315;
          c.y = 0;
          c.name = "" + r;
          (l = c.getComponent($XBHJC_item.XBHJC_item)).setType(t[r][6]);
        }
      } else {
        for (r = 0; r < this.lineCount; ++r) {
          var c;
          (c = cc.instantiate(this.rollItem)).parent = n;
          c.x = 0;
          c.y = r * o.gh + o.gh / 2;
          c.zIndex = this.lineCount - r - 1;
          c.name = "" + r;
          var l = c.getComponent($XBHJC_item.XBHJC_item);
          if (r < t[i].length) {
            l.setType(t[i][r]);
          } else {
            l.randomType();
          }
          l.cardType == $XBHJC_config.XBHJC_config.item_type.free && (c.zIndex = 99 - r);
        }
      }
    }
  };
  _ctor.prototype.initItemInfoView = function () {
    for (var e = 0; e < this.itemInfoView.childrenCount; ++e) {
      var t = this.itemInfoView.children[e];
      t.active = false;
      t.opacity = 0;
      var o = cc.instantiate(this.rollItem);
      o.name = "card";
      o.parent = t;
    }
  };
  _ctor.prototype.mouseOnRoll = function () {
    var e = this.rollBtn.node.getChildByName("mouse_on");
    var t = this.btnState == d.idle;
    e.active = t;
    t && e.getComponent(sp.Skeleton).setAnimation(0, "butt_tz_loop", true);
  };
  _ctor.prototype.mouseLeaveRoll = function () {
    this.rollBtn.node.getChildByName("mouse_on").active = false;
  };
  _ctor.prototype.mouseOnAuto = function () {
    var e = this.autoBtn.node.getChildByName("mouse_on");
    var t = this.autoCount > 0;
    e.active = t;
    t && e.getComponent(sp.Skeleton).setAnimation(0, "butt_zd_loop", true);
  };
  _ctor.prototype.mouseLeaveAuto = function () {
    this.autoBtn.node.getChildByName("mouse_on").active = false;
  };
  _ctor.prototype.dealSpeedRollIndex = function () {
    if (!this.isSpeed || this.isFree) {
      var e = this.testServer.curResult.map[this.resultStep];
      this.checkFree2 = false;
      var t = 0;
      var o = e.length;
      for (c = 1; c < e.length - 1; ++c) {
        (i = e[c])[i.length - 1] == $XBHJC_config.XBHJC_config.item_type.free && t++;
      }
      if (t >= 3) {
        o = 0;
      } else {
        for (c = 0; c < e.length; ++c) {
          var i = e[c];
          var n = false;
          for (var r = 0; r < i.length - 1; ++r) {
            if (i[r] % 100 == $XBHJC_config.XBHJC_config.item_type.free && ++t >= 3) {
              o = c + 1;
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
        n = c >= o;
        this.rollSpeedIndex[c] = n;
        n && (this.checkFree2 = true);
      }
    } else {
      for (var c = 0; c < $XBHJC_config.XBHJC_config.w; ++c) {
        this.rollSpeedIndex[c] = false;
      }
      this.checkFree2 = false;
    }
  };
  _ctor.prototype.rollBegin = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var e;
      var t;
      var o;
      var i = this;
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
              gAudio.playSound("sound/spinBtn", _);
              t = this.testServer;
              o = this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string;
              this.curBet = Number(o) * t.goldRate;
              console.log("dddddd:::-------:::", this.myGold, typeof this.myGold, this.curBet, typeof this.curBet);
              if (Number(this.myGold) < Number(this.curBet) && !this.isFree) {
                return this.showTips("钱包余额不足", "bag"), this.curGameState = s.ready, this.btnState = d.idle, this.rollBtn.interactable = true, this.autoCount > 0 && this.autoStopClick(), [2];
              } else {
                return [4, t.newResult(this.curBet, function () {
                  i.curGameState = s.roll;
                  if (!i.isFree) {
                    i.myGold -= i.curBet;
                    i.setGoldNum(a.bag, i.myGold);
                  }
                  var e = i.isSpeed && !i.isFree ? 0 : .1;
                  for (var t = 0; t < $XBHJC_config.XBHJC_config.w + 1; ++t) {
                    i.rollTopIndex[t] = i.lineCount - 1;
                    i.rollStopIndex[t] = false;
                    i.rollCircle[t] = i.isSpeed && !i.isFree ? i.rollTotalCircle[t] - 1 : 0;
                    i.rollOnStop[t] = false;
                    i.rollMoveSpeed[t] = i.isSpeed && !i.isFree ? 65 : 57;
                    i.rollSpeedIndex[t] = false;
                    i.rollOnSpeed[t] = false;
                    if (t == $XBHJC_config.XBHJC_config.w) {
                      i.rollTopIndex[t] = 5;
                      var o = i.rollNode.children[t];
                      var n = 0 + (l = 0);
                      var r = cc.delayTime(n);
                      var c = cc.callFunc(function () {
                        i.rollIndex++;
                        i.rollIndex == $XBHJC_config.XBHJC_config.w + 1 && (i.allOnRoll = true);
                      });
                      o.stopAllActions();
                      o.runAction(cc.sequence(r, c));
                    } else {
                      o = i.rollNode.children[t];
                      var l = t * e;
                      var u = function (e) {
                        var t = o.getChildByName(e.toString());
                        var n = cc.delayTime(l);
                        var r = cc.moveBy(0, cc.v2(0, 0)).easing(cc.easeOut(1));
                        var c = cc.callFunc(function () {
                          t.getComponent($XBHJC_item.XBHJC_item).setBlur(!(i.isSpeed && !i.isFree));
                          t.stopAllActions();
                        });
                        var a = cc.sequence(n, r, c);
                        t.stopAllActions();
                        t.runAction(a);
                      };
                      for (var h = 0; h < o.childrenCount; ++h) {
                        u(h);
                      }
                      n = l + 0;
                      r = cc.delayTime(n);
                      c = cc.callFunc(function () {
                        i.rollIndex++;
                        i.rollIndex == $XBHJC_config.XBHJC_config.w && (i.allOnRoll = true);
                      });
                      o.stopAllActions();
                      o.runAction(cc.sequence(r, c));
                    }
                  }
                  i.rollNode.active = true;
                  i.rollIndex = 0;
                  i.resultStep = 0;
                  i.dealSpeedRollIndex();
                  i.enableResultNode(false);
                  i.resetLuLabel();
                  i.btnState = d.roll;
                  i.isAutoRoll || i.playBtnStartAnim();
                  var p = function () {
                    i.winCount.active = false;
                    i.winGoldAnim.active = false;
                    if (i.isFree) {
                      cc.find("bottom_tip/tip/freetip", i.node).active = true;
                    } else {
                      i.midTips.active = true;
                      i.randomTipShowIndex();
                      i.playMidTips();
                    }
                  };
                  if (!i.midTips.active || i.isFree) {
                    var g = i.winGoldAnim.getChildByName("bg");
                    if (i.winGoldAnim.active && g.active) {
                      var v = cc.fadeTo(.3, 0);
                      var y = cc.callFunc(function () {
                        g.active = false;
                        p();
                      });
                      g.stopAllActions();
                      g.runAction(cc.sequence(v, y));
                    } else {
                      p();
                    }
                  }
                  i.isFree || i.setGoldNum(a.get, 0);
                  i.mulMask.active && i.screenMulFade();
                  i.preSpeed = i.isSpeed && !i.isFree;
                  gAudio.playSound("sound/rolling", _, true);
                }, function () {
                  i.curGameState = s.ready;
                })];
              }
            }
          case 1:
            if (!n.sent()) {
              if (this.isFree) {
                setTimeout(function () {
                  i.setFreeTime(i.freeCount);
                  i.rollBegin();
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
    for (var e = 0; e < $XBHJC_config.XBHJC_config.w + 1; ++e) {
      var t = this.rollNode.children[e];
      if (e == $XBHJC_config.XBHJC_config.w) {
        for (var o = 0; o < 6; ++o) {
          (i = t.getChildByName(o.toString())).x = o * $XBHJC_config.XBHJC_config.gw - 315;
          i.stopAllActions();
          i.getComponent($XBHJC_item.XBHJC_item).setBlur(false);
        }
      } else {
        for (o = 0; o < this.lineCount; ++o) {
          var i;
          (i = t.getChildByName(o.toString())).y = o * $XBHJC_config.XBHJC_config.gh + $XBHJC_config.XBHJC_config.gh / 2;
          i.zIndex = this.lineCount - o - 1;
          i.stopAllActions();
          i.getComponent($XBHJC_item.XBHJC_item).setBlur(false);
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
    var o = this.nLuLabel.string;
    var i = "..." == o ? 0 : Number(o);
    if (this.isFree || !this.isSpeed) {
      e.play(i, this.testServer.totalLu[this.resultStep], .5, true);
      t.play(i, this.testServer.totalLu[this.resultStep], .5, true);
    } else {
      this.isSpeed && (this.nLuLabel.string = this.testServer.totalLu[this.resultStep]);
    }
  };
  _ctor.prototype.resetLuLabel = function () {
    this.nLuLabel.string = "...";
    this.fLuLabel.string = "...";
  };
  _ctor.prototype.addTopMul = function () {
    ++this.nMulIndex;
    this.fMulIndex += 2;
  };
  _ctor.prototype.setFMul = function (e) {
    cc.find("New Node/num", this.fMulNode).getComponent(cc.Label).string = "x" + e;
  };
  _ctor.prototype.playNMulAni = function (e) {
    var t = this;
    var o = cc.find("New Node/num", this.nMulNode);
    var i = cc.find("New Node/num2", this.nMulNode);
    i.getComponent(cc.Label).string = "x" + (e + 1);
    var n = cc.moveTo(.2, cc.v2(0, -145));
    var r = cc.callFunc(function () {
      var e = cc.find("mult/mulani", t.node);
      e.active = true;
      t.playAnimClip(e, false);
      var o = cc.delayTime(.8);
      var i = cc.callFunc(function () {
        e.active = false;
      });
      e.runAction(cc.sequence(o, i));
    });
    var c = cc.callFunc(function () {
      o.getComponent(cc.Label).string = "x" + (e + 1);
      o.y = -45;
      i.y = 50;
    });
    o.runAction(cc.sequence(n, r, c));
    var l = cc.moveTo(.2, cc.v2(0, -45));
    i.runAction(l);
  };
  _ctor.prototype.playFMulAni = function (e) {
    var t = this;
    var o = cc.find("New Node/num", this.fMulNode);
    var i = cc.find("New Node/num2", this.fMulNode);
    i.getComponent(cc.Label).string = "x" + e;
    var n = cc.moveTo(.2, cc.v2(0, -265));
    var r = cc.callFunc(function () {
      var o = cc.find("bottom_bg/free/fmult/num3", t.node).getComponent(cc.Label);
      o.node.active = true;
      o.node.opacity = 255;
      o.string = "x" + e;
      var i = cc.scaleTo(.15, 1.1);
      var n = cc.scaleTo(.5, 1.3);
      var r = cc.fadeTo(.5, 0);
      var c = cc.callFunc(function () {
        o.node.active = false;
      });
      o.node.runAction(cc.sequence(i, cc.spawn(n, r), c));
      var l = cc.find("bottom_bg/free/fmult/light", t.node);
      l.active = true;
      l.opacity = 0;
      var a = cc.fadeTo(.15, 255);
      var s = cc.fadeTo(.5, 0);
      l.runAction(cc.sequence(a, s));
    });
    o.runAction(cc.sequence(n, r));
    var c = cc.moveTo(.2, cc.v2(0, -80));
    var l = cc.scaleTo(.15, 1.1);
    var a = cc.scaleTo(.15, 1);
    var s = cc.callFunc(function () {
      o.getComponent(cc.Label).string = "x" + e;
      o.y = -80;
      i.y = 80;
    });
    i.runAction(cc.sequence(c, l, a, s));
  };
  _ctor.prototype.resetNMul = function () {
    var e = this;
    if (0 != this.nMulIndex) {
      var t = cc.find("New Node/num", this.nMulNode);
      var o = cc.find("New Node/num2", this.nMulNode);
      t.getComponent(cc.Label).string = "x1";
      t.y = -145;
      o.getComponent(cc.Label).string = "x" + (this.nMulIndex + 1);
      o.y = -45;
      var i = cc.fadeTo(.2, 0);
      var n = cc.callFunc(function () {
        e.nMulIndex = 0;
        o.y = 50;
        o.opacity = 255;
      });
      o.runAction(cc.sequence(i, n));
      var r = cc.moveTo(.2, cc.v2(0, -45));
      t.runAction(r);
    }
  };
  _ctor.prototype.resetFMul = function () {
    var e = this;
    if (0 != this.fMulIndex) {
      var t = cc.find("New Node/num", this.fMulNode);
      var o = cc.find("New Node/num2", this.fMulNode);
      t.getComponent(cc.Label).string = "x1";
      t.y = -265;
      o.getComponent(cc.Label).string = "x" + (this.nMulIndex + 2);
      o.y = -80;
      var i = cc.fadeTo(.2, 0);
      var n = cc.callFunc(function () {
        e.nMulIndex = 0;
        o.y = 80;
        o.opacity = 255;
      });
      o.runAction(cc.sequence(i, n));
      var r = cc.moveTo(.2, cc.v2(0, -80));
      t.runAction(r);
    }
  };
  _ctor.prototype.updateBtnState = function () {
    var e = d;
    var t = this.rollBtn.node.getChildByName("arrow");
    var o = this.rollBtn.node.getChildByName("arrow_gray");
    var i = this.rollBtn.node.getChildByName("arrow_blur");
    t.active = o.active = i.active = false;
    var n = 0;
    if (this.btnState == e.idle) {
      n = 1.5;
      t.active = true;
      this.setOptBtnEnable(true);
      this.setGoldColor("roll_stop");
    } else if (this.btnState == e.roll) {
      n = 18;
      i.active = true;
      this.setOptBtnEnable(false);
      this.setGoldColor("roll_begin");
    } else if (this.btnState == e.gray) {
      o.active = true;
      this.rollBtn.interactable = false;
      this.setOptBtnEnable(false);
      this.setGoldColor("roll_begin");
    }
    this.screenBtn.node.active = this.btnState == e.roll;
    t.angle -= n;
    o.angle -= n;
    i.angle -= n;
  };
  _ctor.prototype.playBtnStartAnim = function () {
    this.rollBtn.node.getChildByName("click").getComponent(sp.Skeleton).setAnimation(0, "butt_tz_click", false);
  };
  _ctor.prototype.itemStopAction = function (e) {
    var t = this;
    if (!this.rollOnStop[e]) {
      var o = this.rollSpeedIndex[e];
      this.rollOnStop[e] = true;
      if (this.preSpeed) {
        e == $XBHJC_config.XBHJC_config.w - 1 && gAudio.playSound("sound/spinStopQuick", _);
      } else {
        gAudio.playSound("sound/spinStop1", _);
      }
      var i = false;
      if (e < $XBHJC_config.XBHJC_config.w - 1) {
        var n = e + 1;
        this.rollSpeedIndex[n] && (i = true);
      }
      if (i) {
        gAudio.playSound("sound/fastspin", _);
        n = e + 1;
        this.enableSpeedAnim(n, true);
        this.rollOnSpeed[n] = true;
        this.rollCircle[n] -= 8;
        this.rollStopIndex[n] = false;
        var r = this.rollTopIndex[n];
        this.offSpeed = .33;
        this.rollMoveSpeed[n] = 65 - r * ($XBHJC_config.XBHJC_config.gh / 65) * this.offSpeed;
        var c = this.rollNode.children[n];
        for (var l = 0; l < c.childrenCount; ++l) {
          c.getChildByName(l.toString()).getComponent($XBHJC_item.XBHJC_item).setBlur(false);
        }
      }
      var a = this.rollNode.children[e];
      if (e == $XBHJC_config.XBHJC_config.w) {
        var s = function (o) {
          var i = a.getChildByName(o.toString());
          var n = i.getComponent($XBHJC_item.XBHJC_item);
          var r = o * $XBHJC_config.XBHJC_config.gw - 315;
          i.x = r;
          var c = function () {
            i.getComponent($XBHJC_item.XBHJC_item).setBlur(false);
            if (o > 0 && o < t.lineCount - 1) {
              if (n.cardType == $XBHJC_config.XBHJC_config.item_type.free) {
                gAudio.playSound("sound/symScatter", _);
                if (t.checkFree2) {
                  i.active = false;
                  var r = t.resultNode.children[e].getChildByName(o.toString());
                  r.active = true;
                  (c = r.getComponent($XBHJC_item.XBHJC_item)).setType(n.cardType);
                  c.playWildDownAnim(1);
                } else {
                  var c;
                  (c = i.getComponent($XBHJC_item.XBHJC_item)).playWildDownAnim(2);
                }
              } else {
                n.cardType == $XBHJC_config.XBHJC_config.item_type.baida && gAudio.playSound("sound/symWild", _);
              }
            }
          };
          if (d.preSpeed) {
            c();
          } else {
            var l = [cc.moveTo(.1, cc.v2(i.x + 10, i.y)), cc.callFunc(function () {
              i.getComponent($XBHJC_item.XBHJC_item).setBlur(false);
            }), cc.moveTo(.1, cc.v2(r, i.y)), cc.callFunc(function () {
              c();
            })];
            i.runAction(cc.sequence(l));
          }
        };
        var d = this;
        for (var u = 0; u < 6; ++u) {
          s(u);
        }
      } else {
        var h = function (i) {
          var n = a.getChildByName(i.toString());
          var r = n.getComponent($XBHJC_item.XBHJC_item);
          if (r.cardType == $XBHJC_config.XBHJC_config.item_type.free) {
            n.zIndex = 99 - i;
          } else {
            n.zIndex = p.lineCount - i - 1;
          }
          var c = i * $XBHJC_config.XBHJC_config.gh + $XBHJC_config.XBHJC_config.gh / 2;
          n.y = c;
          var l = function () {
            var c = e == $XBHJC_config.XBHJC_config.w - 1;
            n.getComponent($XBHJC_item.XBHJC_item).setBlur(false);
            if (i > 0 && i < t.lineCount - 1) {
              if (r.cardType == $XBHJC_config.XBHJC_config.item_type.free) {
                gAudio.playSound("sound/symScatter", _);
                if (t.checkFree2) {
                  n.active = false;
                  var l = t.resultNode.children[e].getChildByName(i.toString());
                  l.active = true;
                  (a = l.getComponent($XBHJC_item.XBHJC_item)).setType(r.cardType);
                  a.playWildDownAnim(1);
                } else {
                  var a;
                  (a = n.getComponent($XBHJC_item.XBHJC_item)).playWildDownAnim(2);
                }
              } else {
                r.cardType == $XBHJC_config.XBHJC_config.item_type.baida && gAudio.playSound("sound/symWild", _);
              }
            }
            if (i == t.lineCount - 1) {
              if (o) {
                t.enableSpeedAnim(e, false);
                t.rollOnSpeed[e] = false;
              }
              c && t.rollEnd();
            }
          };
          if (p.preSpeed) {
            l();
          } else {
            var s = [cc.moveTo(.1, cc.v2(n.x, n.y + 10)), cc.callFunc(function () {
              n.getComponent($XBHJC_item.XBHJC_item).setBlur(false);
            }), cc.moveTo(.1, cc.v2(n.x, c)), cc.callFunc(function () {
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
  _ctor.prototype.enableSpeedMask = function (e, t) {
    var o = this;
    var i = function (e) {
      var i = o.speedMask.children[e];
      i.stopAllActions();
      if (t) {
        i.active = true;
        i.opacity = 0;
        var n = cc.fadeTo(.25, 160);
        i.runAction(n);
      } else if (i.active) {
        n = cc.fadeTo(.35, 0);
        var r = cc.callFunc(function () {
          i.active = false;
        });
        i.runAction(cc.sequence(n, r));
      }
    };
    if (-1 != e) {
      i(e);
    } else {
      for (var n = 0; n < this.speedMask.childrenCount; ++n) {
        i(n);
      }
    }
  };
  _ctor.prototype.enableSpeedAnim = function (e, t) {
    var o = this.speedNode.children[e];
    o.active = true;
    if (t) {
      o.runAction(cc.fadeTo(.1, 255));
      for (var i = 0; i < $XBHJC_config.XBHJC_config.w + 1; ++i) {
        if (i == e) {
          this.enableSpeedMask(i, false);
        } else {
          this.enableSpeedMask(i, true);
        }
      }
      var n = cc.find("bottom_tip/tip/getfreeNode", this.node);
      n.active = true;
      this.playAnimClip(n.getChildByName("getfree"), true);
      o.getChildByName("ani").getComponent(sp.Skeleton).setAnimation(0, "animation", true);
    } else {
      o.runAction(cc.fadeTo(.1, 0));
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
    if (this.curGameState == s.roll) {
      var e;
      var t = undefined;
      var o = {};
      var i = this.getOnSpeedIndex();
      if (!this.rollOnStop[6]) {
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
            l = $XBHJC_config.XBHJC_config.gh / 2 - 20;
            if (e.y < l) {
              if (this.rollStopIndex[a] && 0 == c) {
                if (a <= i) {
                  this.itemStopAction(a);
                  break;
                }
                o[a] = e;
              } else {
                o[a] = e;
              }
            }
          }
        }
      }
      for (var d in o) {
        a = Number(d);
        n = this.rollNode.children[a];
        var u = this.rollTopIndex[a];
        var h = n.getChildByName(u.toString());
        (e = o[a]).y = h.y + $XBHJC_config.XBHJC_config.gh;
        var p = e.getComponent($XBHJC_item.XBHJC_item);
        if (++u > n.childrenCount - 1) {
          u = 0;
          if (!this.rollStopIndex[a]) {
            this.rollCircle[a]++;
            this.rollCircle[a] >= this.rollTotalCircle[a] && (this.rollStopIndex[a] = true);
          }
        }
        this.rollTopIndex[a] = u;
        if (this.rollStopIndex[a] && u >= 0 && u < $XBHJC_config.XBHJC_config.h + this.testServer.showOther) {
          var g = this.testServer.resultMap[this.resultStep][a][u];
          if (a > this.rollIndex - 1) {
            p.randomType();
          } else {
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
        (e = t).x = h.x + $XBHJC_config.XBHJC_config.gw;
        p = e.getComponent($XBHJC_item.XBHJC_item);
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
    gAudio.playMusic("sound/bgm_fs", _);
    this.freeView.active = true;
    this.freeView.opacity = 0;
    var o = cc.fadeTo(.5, 255);
    var i = this.freeView.getChildByName("sure");
    i.active = false;
    var n = this.freeView.getChildByName("btn_anim");
    n.active = false;
    this.freeView.getChildByName("bg_anim").getComponent(sp.Skeleton).setAnimation(0, "mianfei-start", false);
    var r = cc.callFunc(function () {
      n.active = true;
      i.active = true;
      n.getComponent(sp.Skeleton).setAnimation(0, "mfks_but_start", false);
      t.freeBottomCount.active = true;
      t.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = e.toString();
      t.freeBottomCount.getChildByName("count").active = true;
      t.freeBottomCount.getChildByName("remaining_fs").active = true;
      t.freeBottomCount.getChildByName("last_fs").active = false;
      t.rollBtn.node.active = false;
      t.autoBtn.node.active = false;
      t.optBtns.active = false;
      t.goldInfo.getChildByName("bet").y = -45;
      t.goldInfo.getChildByName("reward").y = -45;
      t.goldInfo.getChildByName("gold").y = -45;
      t.fMulIndex = 2;
      cc.find("New Node/num", t.fMulNode).getComponent(cc.Label).string = "x2";
      cc.find("bottom_tip/tip/getfreeNode", t.node).active = false;
      for (var o = 0; o < t.freeNodes.length; o++) {
        t.freeNodes[o].active = true;
      }
      t.freeAni.active = true;
      t.freeAni.getComponent(sp.Skeleton).setAnimation(0, "animation", true);
    });
    var c = cc.delayTime(8);
    var l = cc.callFunc(function () {
      t.freeSureBtnCall();
    });
    var a = cc.sequence(o, r, c, l);
    this.freeView.stopAllActions();
    this.freeView.runAction(a);
    this.freeView.getChildByName("count").getComponent(cc.Label).string = e.toString();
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
    gAudio.playMusic("sound/bgm_mg", _);
    this.freeResult.active = true;
    this.freeResult.opacity = 0;
    if (e > 0) {
      gAudio.playSound("sound/bgm_totalwin_main", _);
      gAudio.pauseMusic();
      var o = cc.fadeTo(.3, 255);
      var i = this.freeResult.getChildByName("sure");
      i.active = false;
      var n = this.freeResult.getChildByName("midNode");
      n.scale = 0;
      var r = this.freeResult.getChildByName("btn_anim");
      r.active = false;
      var c = this.freeResult.getChildByName("bg_anim").getComponent(sp.Skeleton);
      c.setAnimation(0, "mianfei-start", false);
      c.setCompleteListener(function () {
        c.setCompleteListener(null);
        c.setAnimation(0, "mianfei-loop", true);
      });
      var l = cc.callFunc(function () {
        var e = cc.scaleTo(.3, 1);
        n.runAction(e);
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
        t.freeAni.active = false;
        t.resetFMul();
      });
      var a = cc.sequence(o, l);
      this.freeResult.stopAllActions();
      this.freeResult.runAction(a);
      var u = n.getChildByName("count");
      u.getComponent(cc.Label).string = "0.00";
      var p = u.getComponent($GoldRoll.GoldRoll);
      p.play(0, e / this.testServer.goldRate, 4);
      p.endCall = function () {
        gAudio.stopSound("sound/bgm_totalwin_main");
        gAudio.playSound("sound/bgm_totalwin_end", _);
        t.freeResult.getChildByName("lightAni").getComponent(sp.Skeleton).setAnimation(0, "ty-boom", false);
        r.active = true;
        i.active = true;
        r.getComponent(sp.Skeleton).setAnimation(0, "mfjs_but_start", false);
        var o = cc.scaleTo(.2, 1.2);
        var n = cc.scaleTo(.2, 1);
        u.runAction(cc.sequence(o, n));
        var l = cc.delayTime(8);
        var a = cc.callFunc(function () {
          gAudio.stopSound("sound/bgm_totalwin_end");
          gAudio.resumeMusic();
          t.resultSureBtnCall(e);
          c.setAnimation(0, "mianfei-die", false);
        });
        i.stopAllActions();
        i.runAction(cc.sequence(l, a));
      };
    } else {
      this.resetFMul();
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
      this.freeAni.active = false;
      this.resultSureBtnCall(e);
    }
  };
  _ctor.prototype.freeSureBtnCall = function () {
    var e = this;
    if (!this.onFreeFade) {
      gAudio.playSound("sound/uiStart", _);
      this.onFreeFade = true;
      this.freeView.getChildByName("btn_anim").active = false;
      var t = cc.fadeTo(.5, 0);
      var o = cc.callFunc(function () {
        e.freeView.active = false;
        e.onFreeFade = false;
        e.firstFree = false;
        e.freeCount--;
        e.setFreeTime(e.freeCount);
        e.curGameState = s.ready;
        e.rollBegin();
      });
      this.freeView.stopAllActions();
      this.freeView.runAction(cc.sequence(t, o));
    }
  };
  _ctor.prototype.resultSureBtnCall = function (e) {
    var t = this;
    if (!this.onResultFade) {
      gAudio.stopSound("sound/bgm_totalwin_end");
      gAudio.resumeMusic();
      gAudio.playSound("sound/uiStart", _);
      this.onResultFade = true;
      this.freeResult.getChildByName("btn_anim").active = false;
      var o = cc.fadeTo(e > 0 ? .5 : 0, 0);
      var i = cc.callFunc(function () {
        t.freeResult.active = false;
        t.onResultFade = false;
        t.firstFree = false;
        t.isFree = false;
        t.freeCount = 0;
        t.freeTotalCount = 0;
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
      this.freeResult.runAction(cc.sequence(o, i));
    }
  };
  _ctor.prototype.freeResultBtnCall = function () {
    var e = this;
    if (!this.onFreeResult) {
      gAudio.stopSound("sound/bgm_totalwin_main");
      gAudio.playSound("sound/bgm_totalwin_end", _);
      this.onFreeResult = true;
      this.freeResult.getChildByName("lightAni").getComponent(sp.Skeleton).setAnimation(0, "ty-boom", false);
      var t = this.freeResult.getChildByName("sure");
      var o = this.freeResult.getChildByName("btn_anim");
      var i = this.freeResult.getChildByName("midNode").getChildByName("count");
      var n = i.getComponent($GoldRoll.GoldRoll);
      n.getComponent($GoldRoll.GoldRoll).pause();
      n.getComponent(cc.Label).string = this.freeTotalGet.toFixed(2);
      var r = this.freeResult.getChildByName("bg_anim").getComponent(sp.Skeleton);
      o.active = true;
      t.active = true;
      gAudio.playSound("sound/bgm_totalwin_end", _);
      o.active = true;
      t.active = true;
      o.getComponent(sp.Skeleton).setAnimation(0, "mfjs_but_start", false);
      var c = cc.scaleTo(.2, 1.2);
      var l = cc.scaleTo(.2, 1);
      i.runAction(cc.sequence(c, l));
      var a = cc.delayTime(8);
      var s = cc.callFunc(function () {
        gAudio.stopSound("sound/bgm_totalwin_end");
        gAudio.resumeMusic();
        e.resultSureBtnCall(e.freeTotalGet);
        r.setAnimation(0, "mianfei-die", false);
      });
      t.stopAllActions();
      t.runAction(cc.sequence(a, s));
    }
  };
  _ctor.prototype.setResult = function () {
    for (var e = 0; e < $XBHJC_config.XBHJC_config.w + 1; e++) {
      var t = this.rollNode.children[e];
      var o = this.resultNode.children[e];
      for (var i = 1; i < t.childrenCount - 1; i++) {
        (d = t.getChildByName(i.toString()).getComponent($XBHJC_item.XBHJC_item)).setShowAni(true);
        o.getChildByName(i.toString()).getComponent($XBHJC_item.XBHJC_item).setShowAni(true);
      }
    }
    var n = this.testServer;
    var r = n.resultMap[this.resultStep];
    for (e = 0; e < $XBHJC_config.XBHJC_config.w + 1; ++e) {
      var c = this.rollNode.children[e];
      var l = this.resultNode.children[e];
      if (e == $XBHJC_config.XBHJC_config.w) {
        for (i = 0; i < 6; ++i) {
          var a = c.getChildByName(i.toString());
          var s = r[i][6];
          (d = a.getComponent($XBHJC_item.XBHJC_item)).setType(s);
          a.x = i * $XBHJC_config.XBHJC_config.gw - 315;
          a.y = 0;
          (u = l.getChildByName(i.toString())).getComponent($XBHJC_item.XBHJC_item).setType(s);
          u.x = i * $XBHJC_config.XBHJC_config.gw - 315;
          u.y = 0;
        }
      } else {
        for (i = 0; i < $XBHJC_config.XBHJC_config.h + n.showOther; ++i) {
          var d;
          var u;
          a = c.getChildByName(i.toString());
          s = r[e][i];
          (d = a.getComponent($XBHJC_item.XBHJC_item)).setType(s);
          a.x = 0;
          a.y = i * $XBHJC_config.XBHJC_config.gh + $XBHJC_config.XBHJC_config.gh / 2;
          (u = l.getChildByName(i.toString())).getComponent($XBHJC_item.XBHJC_item).setType(s);
          u.x = 0;
          u.y = i * $XBHJC_config.XBHJC_config.gh + $XBHJC_config.XBHJC_config.gh / 2;
          if (d.cardType == $XBHJC_config.XBHJC_config.item_type.free) {
            a.zIndex = 99 - i;
            u.zIndex = 99 - i;
          } else {
            a.zIndex = this.lineCount - i - 1;
            u.zIndex = this.lineCount - i - 1;
          }
        }
      }
    }
  };
  _ctor.prototype.setResultNode = function () {
    var e = this.testServer;
    var t = e.resultMap[this.resultStep];
    for (var o = 0; o < $XBHJC_config.XBHJC_config.w + 1; ++o) {
      var i = this.resultNode.children[o];
      if (o == $XBHJC_config.XBHJC_config.w) {
        for (var n = 0; n < 6; ++n) {
          var r = t[n][6];
          (l = (c = i.getChildByName(n.toString())).getComponent($XBHJC_item.XBHJC_item)).setType(r);
        }
      } else {
        for (n = 0; n < $XBHJC_config.XBHJC_config.h + e.showOther; ++n) {
          var c;
          var l;
          r = t[o][n];
          (l = (c = i.getChildByName(n.toString())).getComponent($XBHJC_item.XBHJC_item)).setType(r);
          if (l.cardType == $XBHJC_config.XBHJC_config.item_type.free) {
            c.zIndex = 99 - n;
          } else {
            c.zIndex = this.lineCount - n - 1;
          }
          if (r > 1e3) {
            var a = Math.floor(r / 1e3);
            for (var s = 1; s < a; s++) {
              var d = i.getChildByName((n + s).toString()).getComponent($XBHJC_item.XBHJC_item);
              l.setType(r);
              d.setGold(l.isGold);
              d.setSilver(l.isSilver);
              i.getChildByName((n + s).toString()).zIndex = this.lineCount - n - 1 - s;
            }
            n += a - 1;
          }
        }
      }
    }
  };
  _ctor.prototype.enableResultNode = function (e) {
    for (var t = 0; t < $XBHJC_config.XBHJC_config.w + 1; ++t) {
      var o = this.resultNode.children[t];
      for (var i = 0; i < o.childrenCount; ++i) {
        var n = o.getChildByName(i.toString());
        n.active = e;
        var r = n.getComponent($XBHJC_item.XBHJC_item);
        if (e && r.cardType == $XBHJC_config.XBHJC_config.item_type.free) {
          r.setType($XBHJC_config.XBHJC_config.item_type.free);
          n.zIndex = 99 - i;
        } else {
          n.zIndex = this.lineCount - i - 1;
        }
      }
    }
  };
  _ctor.prototype.enableRollNode = function (e) {
    for (var t = 0; t < $XBHJC_config.XBHJC_config.w + 1; ++t) {
      var o = this.rollNode.children[t];
      for (var i = 0; i < o.childrenCount; ++i) {
        var n = o.getChildByName(i.toString());
        n.active = e;
        var r = n.getComponent($XBHJC_item.XBHJC_item);
        if (e && r.cardType == $XBHJC_config.XBHJC_config.item_type.free) {
          r.setType(r.scrType);
          n.zIndex = 99 - i;
        } else {
          n.zIndex = this.lineCount - i - 1;
        }
      }
    }
  };
  _ctor.prototype.rollEnd = function () {
    var e = this;
    cc.find("bottom_tip/tip/getfreeNode", this.node).active = false;
    gAudio.stopSound("sound/rolling");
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
    var o = cc.callFunc(function () {
      e.checkRemove(e.resultStep, function () {
        cc.log("所有消除完成！");
        e.showResult();
      });
    });
    this.node.runAction(cc.sequence(t, o));
  };
  _ctor.prototype.showFirstFreeHuAnim = function (e) {
    for (var t = 0; t < $XBHJC_config.XBHJC_config.w + 1; ++t) {
      var o = this.rollNode.children[t];
      for (var i = 0; i < o.childrenCount; ++i) {
        var n = o.getChildByName(i.toString()).getComponent($XBHJC_item.XBHJC_item);
        n.cardType == $XBHJC_config.XBHJC_config.item_type.free && n.playWildDownAnim(3);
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
          e.resetNMul();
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
    var o = this.testServer.curResult;
    var i = this.freeCount;
    var n = 0;
    if (this.isFree && o.getfree > this.freeCount) {
      n = o.getfree;
      this.freeTotalCount += n;
      this.freeCount += n;
    }
    if (o.free > 0 && !this.isFree) {
      this.isFree = true;
      this.firstFree || (this.firstFree = true);
      this.freeCount = o.free;
      this.freeTotalCount = o.free;
    }
    var r = this.testServer.getTotalWin(this.resultStep);
    if (r > 0) {
      this.playWinAnimPop(r, function () {
        e.showWinCount("total", r, function () {
          if (n > 0) {
            e.showFirstFreeHuAnim(function () {
              e.showFreeAgain(i, n, function () {
                t();
              });
            });
          } else {
            var o = .2;
            e.winGoldAnim.getChildByName("bg").active && (o = .2);
            e.scheduleOnce(t, o);
          }
        });
      });
    } else if (n > 0) {
      this.showFirstFreeHuAnim(function () {
        e.showFreeAgain(i, n, function () {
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
    this.bigWinView.getComponent($XBHJC_BigWin.XBHJC_BigWin).endListener = t;
    var o = this.testServer.goldRate;
    this.bigWinView.getComponent($XBHJC_BigWin.XBHJC_BigWin).play(e / o, this.curBet / o);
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
    for (var e = 0; e < $XBHJC_config.XBHJC_config.w + 1; e++) {
      var t = this.rollNode.children[e];
      var o = this.resultNode.children[e];
      for (var i = 1; i < t.childrenCount - 1; i++) {
        (n = t.getChildByName(i.toString()).getComponent($XBHJC_item.XBHJC_item)).setShowAni(true);
        (l = o.getChildByName(i.toString()).getComponent($XBHJC_item.XBHJC_item)).setShowAni(true);
      }
    }
    for (e = 0; e < $XBHJC_config.XBHJC_config.w + 1; e++) {
      t = this.rollNode.children[e];
      o = this.resultNode.children[e];
      for (i = 1; i < t.childrenCount - 1; i++) {
        var n;
        if ((n = t.getChildByName(i.toString()).getComponent($XBHJC_item.XBHJC_item)).scrType > 1e3) {
          var r = Math.floor(n.scrType / 1e3);
          for (var c = 1; c < r; c++) {
            var l;
            (l = t.getChildByName((i + c).toString()).getComponent($XBHJC_item.XBHJC_item)).setShowAni(false);
            l.setGold(n.isGold);
            l.setSilver(n.isSilver);
            var a = o.getChildByName((i + c).toString()).getComponent($XBHJC_item.XBHJC_item);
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
    for (var o = 0; o < e.length; ++o) {
      var i = e[o];
      for (var n = 0; n < i.length; ++n) {
        i[n] % 100 == $XBHJC_config.XBHJC_config.item_type.free && t++;
      }
    }
    this.checkFree = !this.isFree && 3 == t;
  };
  _ctor.prototype.checkRemove = function (e, t) {
    var o = this;
    var i = this.testServer;
    this.setLuLabel();
    var n = i.removeMap[e];
    if (!n) {
      return t();
    }
    this.setItems();
    this.dealReadyFree();
    var r;
    var c;
    var l;
    var s = this.isSpeed && !this.isFree;
    this.enableRewardMask(true);
    var d = [];
    var u = [];
    var h = [];
    var p = [];
    for (var g = 0; g < $XBHJC_config.XBHJC_config.w + 1; ++g) {
      var v = 0;
      u.push({
        line: g,
        height: 0
      });
      for (var y = 0; y < this.lineCount - 1; ++y) {
        var C = n[g][y];
        if (Boolean(C >= 0)) {
          C <= 11 && p.push(C);
          var B = this.rollNode.children[g].getChildByName(y.toString());
          var b = B.getComponent($XBHJC_item.XBHJC_item);
          var S = this.resultNode.children[g].getChildByName(y.toString());
          var A = S.getComponent($XBHJC_item.XBHJC_item);
          B.active = false;
          S.active = true;
          S.zIndex = this.lineCount - y - 1;
          A.setType(b.scrType);
          A.setGold(b.isGold);
          A.setSilver(b.isSilver);
          var N = {
            result: A,
            roll: b,
            x: g,
            y: y,
            sort: v,
            isTop: 6 == g,
            curSort: y - v
          };
          d.push(N);
          if (!(b.isGold || b.isSilver)) {
            v++;
            y > u[g].height && (u[g].height = y);
          }
        }
      }
      h.push(v);
    }
    p = Array.from(new Set(p));
    u.sort(function (e, t) {
      return t.line - e.line;
    });
    r = function () {
      var e = cc.delayTime(0);
      var t = cc.callFunc(function () {
        gAudio.playSound("sound/symShrink", _);
        var e = .3;
        var t = function (t) {
          var i = d[t].result;
          var n = d[t].roll;
          var r = d[t].sort;
          var l = d[t].curSort;
          var a = d[t].isTop;
          var s = o.testServer.resultMap[o.resultStep + 1];
          var u = d[t].x;
          var p = d[t].y;
          n.node.active = true;
          if (n.isGold || n.isSilver) {
            if (n.isSilver) {
              e = 2;
              f = 0;
              f = a ? s[p][u] : s[u][l];
              n.setType(f);
              n.playChangeGoldAnim();
            } else if (n.isGold) {
              f = 0;
              f = a ? s[p][u] : s[u][l];
              n.setType(f);
            }
          } else if (a) {
            var g = (5 + r) * $XBHJC_config.XBHJC_config.gw - 315;
            n.node.x = g;
            (f = s[5 - h[u] + r][u]) % 100 == $XBHJC_config.XBHJC_config.item_type.free && (n.node.zIndex = 99 - r);
            n.reset();
            n.setType(f);
          } else {
            var f;
            var v = (o.lineCount - 1 + r) * $XBHJC_config.XBHJC_config.gh + $XBHJC_config.XBHJC_config.gh / 2;
            n.node.y = v;
            (f = s[u][o.lineCount - 1 - h[u] + r]) % 100 == $XBHJC_config.XBHJC_config.item_type.free && (n.node.zIndex = 99 - r);
            n.reset();
            n.setType(f);
          }
          if (t == d.length - 1) {
            var y = cc.delayTime(e);
            var C = cc.callFunc(function () {
              c();
            });
            n.node.runAction(cc.sequence(y, C));
          }
          i.playRewardAnim(2, function () {
            i.node.active = false;
          });
        };
        for (var i = 0; i < d.length; ++i) {
          t(i);
        }
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(e, t));
    };
    c = function () {
      o.addTopMul();
      gAudio.playSound("sound/multiplierUp", _);
      if (o.isFree) {
        var e = o.fMulIndex;
        o.playFMulAni(e);
      } else {
        e = o.nMulIndex;
        o.playNMulAni(e);
      }
      var t = cc.delayTime(.3);
      var i = cc.callFunc(function () {
        l();
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(t, i));
    };
    var w = 0;
    l = function () {
      var e = [];
      var i = [];
      var r = 0;
      for (var c = 0; c < $XBHJC_config.XBHJC_config.w + 1; ++c) {
        var l = [];
        var a = [];
        var d = 0;
        for (var h = 0; h < o.lineCount; ++h) {
          var p = n[c][h];
          var g = Boolean(p >= 0);
          l.push(d);
          if (g) {
            var v = o.resultNode.children[c].getChildByName(h.toString());
            var y = v.getComponent($XBHJC_item.XBHJC_item).isGold;
            var C = v.getComponent($XBHJC_item.XBHJC_item).isSilver;
            if (!(y || C)) {
              a.push({
                x: c,
                y: h
              });
              d++;
            }
          }
        }
        d > r && (r = d);
        e.push(l);
        i.push(d);
        for (var B = 0; B < a.length; ++B) {
          var _ = a[B];
          if (o.checkFree) {
            e[_.x][_.y] = 0;
          } else {
            e[_.x][_.y] = d;
          }
        }
      }
      for (c = 0; c < i.length; c++) {
        i[c] > 0 && w++;
      }
      var b = 0;
      var S = s ? .03 : .07;
      var A = s ? .07 : .1;
      var N = s ? .07 : .1;
      var H = s ? .07 : .1;
      var J = s ? .07 : .1;
      var X = function (t) {
        var r = u[t];
        var c = e[r.line];
        var l = o.rollNode.children[r.line];
        if (i[r.line] > 0) {
          var a = cc.delayTime(b * S);
          var s = cc.callFunc(function () {
            var e = function (e) {
              var t = l.getChildByName(e.toString());
              var i = c[e];
              if (i > 0) {
                if (6 == r.line) {
                  if (e < 5) {
                    var a = i * A;
                    var s = i * $XBHJC_config.XBHJC_config.gw;
                    var d = [cc.moveBy(a, -s, 0).easing(cc.easeIn(1)), cc.moveBy(N, 20, 0), cc.moveBy(H, -20, 0), cc.callFunc(function () {})];
                    var u = n[r.line][e];
                    var h = Boolean(u);
                    var p = (y = o.resultNode.children[r.line].getChildByName(e.toString())).getComponent($XBHJC_item.XBHJC_item).isGold;
                    var g = y.getComponent($XBHJC_item.XBHJC_item).isSilver;
                    if (h && !p && !g) {
                      var v = cc.delayTime(J);
                      d.unshift(v);
                    }
                    t.runAction(cc.sequence(d));
                  }
                } else if (e < 6) {
                  var y;
                  var C = t.getComponent($XBHJC_item.XBHJC_item);
                  a = i * A;
                  s = i * $XBHJC_config.XBHJC_config.gh;
                  d = [cc.moveBy(a, 0, -s).easing(cc.easeIn(1)), cc.callFunc(function () {
                    C.playDownAni();
                  }), cc.moveBy(N, 0, 20), cc.moveBy(H, 0, -20), cc.callFunc(function () {})];
                  u = n[r.line][e];
                  h = Boolean(u >= 0);
                  p = (y = o.resultNode.children[r.line].getChildByName(e.toString())).getComponent($XBHJC_item.XBHJC_item).isGold;
                  g = y.getComponent($XBHJC_item.XBHJC_item).isSilver;
                  if (!(!h || p || g)) {
                    v = cc.delayTime(J);
                    d.unshift(v);
                  }
                  t.runAction(cc.sequence(d));
                }
              }
            };
            for (var t = 0; t < c.length; ++t) {
              e(t);
            }
          });
          var d = cc.sequence(a, s);
          l.runAction(d);
          b++;
        }
      };
      for (c = 0; c < u.length; ++c) {
        X(c);
      }
      var x = b * S + r * H + N + H + J;
      var F = cc.delayTime(x);
      var I = cc.callFunc(function () {
        if (o.checkFree) {
          T();
        } else {
          o.resultStep++;
          o.resetRoll();
          o.setResult();
          o.checkRemove(o.resultStep, t);
        }
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(F, I));
    };
    (function (e) {
      var t = function (t) {
        var i = d[t].result;
        var n = cc.delayTime(0 * t);
        var r = cc.callFunc(function () {
          i.playRewardAnim(1, function () {
            if (t == d.length - 1) {
              o.enableRewardMask(false);
              e && e();
            }
          });
        });
        var c = cc.sequence(n, r);
        i.node.runAction(c);
      };
      for (var i = 0; i < d.length; ++i) {
        t(i);
      }
      var n = o.testServer.curWin[o.resultStep];
      o.myGold += n;
      o.setGoldNum(a.bag, o.myGold, true);
      o.showWinCount("cur", o.testServer.curWin[o.resultStep]);
      if (o.isFree) {
        o.freeTotalGet += o.testServer.curWin[o.resultStep];
        o.setGoldNum(a.get, o.freeTotalGet, true);
      } else {
        o.setGoldNum(a.get, o.testServer.getTotalWin(o.resultStep), true);
      }
    })(r);
    var T = function () {
      o.setResultNode();
      o.checkFree = false;
      o.winCount.active = false;
      o.winGoldAnim.active = false;
      o.rewardMask.active = true;
      o.rewardMask.opacity = 0;
      var e = cc.fadeTo(.1, 160);
      o.rewardMask.runAction(e);
      var t = cc.find("bottom_tip/tip/getfreeNode", o.node);
      t.active = true;
      o.playAnimClip(t.getChildByName("getfree"), true);
      gAudio.playSound("sound/heartbeatNoise", _);
      var i = [];
      for (var n = 0; n < $XBHJC_config.XBHJC_config.w + 1; ++n) {
        var r = o.rollNode.children[n];
        for (var c = 1; c < r.childrenCount - 1; ++c) {
          var l = r.getChildByName(c.toString());
          if (l.getComponent($XBHJC_item.XBHJC_item).cardType == $XBHJC_config.XBHJC_config.item_type.free) {
            if (6 == n) {
              if (l.x >= -315 + $XBHJC_config.XBHJC_config.gw - 1 && l.x <= 4 * $XBHJC_config.XBHJC_config.gw - 315 - 1) {
                var a = {
                  roll: l,
                  result: o.resultNode.children[n].getChildByName(c.toString())
                };
                i.push(a);
              }
            } else if (l.y >= $XBHJC_config.XBHJC_config.gh + $XBHJC_config.XBHJC_config.gh / 2 && l.y <= 5 * $XBHJC_config.XBHJC_config.gh + $XBHJC_config.XBHJC_config.gh / 2) {
              a = {
                roll: l,
                result: o.resultNode.children[n].getChildByName(c.toString())
              };
              i.push(a);
            }
          }
        }
      }
      var s = function (e) {
        var t = i[e].roll;
        var o = i[e].result;
        var n = t.getComponent($XBHJC_item.XBHJC_item);
        var r = o.getComponent($XBHJC_item.XBHJC_item);
        o.active = true;
        o.x = t.x;
        o.y = t.y;
        r.setType(n.scrType);
        r.playWildDownAnim(4);
        for (var c = 0; c < 3; c++) {
          var l = cc.delayTime(.6 * c);
          var a = cc.callFunc(function () {
            var e = cc.scaleTo(.15, 1.2);
            var t = cc.scaleTo(.15, 1).easing(cc.easeBackOut());
            o.runAction(cc.sequence(e, t));
            gAudio.playSound("sound/heartbeat", _);
          });
          o.runAction(cc.sequence(l, a));
        }
      };
      for (n = 0; n < i.length; n++) {
        s(n);
      }
      var d = cc.delayTime(3);
      var u = cc.fadeTo(.1, 0);
      var h = cc.callFunc(function () {
        o.enableResultNode(false);
        o.rewardMask.active = false;
        for (var e = 0; e < i.length; e++) {
          var t = i[e].roll;
          t.getComponent($XBHJC_item.XBHJC_item);
          for (var n = 0; n < w; n++) {
            var r = cc.delayTime(.5 * n);
            var c = cc.scaleTo(.15, 1.2);
            var l = cc.scaleTo(.15, 1).easing(cc.easeBackOut());
            var a = cc.callFunc(function () {
              gAudio.playSound("sound/heartbeatSlowdrop", _);
            });
            t.runAction(cc.sequence(r, c, l, a));
          }
        }
        H();
      });
      o.rewardMask.runAction(cc.sequence(d, u, h));
    };
    var H = function () {
      var e = [];
      var i = [];
      var r = 0;
      for (var c = 0; c < $XBHJC_config.XBHJC_config.w + 1; ++c) {
        var l = [];
        var a = [];
        var s = 0;
        for (var d = 0; d < o.lineCount; ++d) {
          var h = n[c][d];
          var p = Boolean(h >= 0);
          l.push(0);
          if (p) {
            var g = o.resultNode.children[c].getChildByName(d.toString());
            var v = g.getComponent($XBHJC_item.XBHJC_item).isGold;
            var y = g.getComponent($XBHJC_item.XBHJC_item).isSilver;
            if (!(v || y)) {
              a.push({
                x: c,
                y: d
              });
              s++;
            }
          }
        }
        s > r && (r = s);
        e.push(l);
        i.push(s);
        for (var C = 0; C < a.length; ++C) {
          var B = a[C];
          e[B.x][B.y] = s;
        }
      }
      var _ = 0;
      u.sort(function (e, t) {
        return e.line - t.line;
      });
      var b = u.pop();
      u.unshift(b);
      var S = function (t) {
        var r = u[t];
        var c = e[r.line];
        var l = o.rollNode.children[r.line];
        if (i[r.line] > 0) {
          var a = cc.delayTime(.5 * _);
          var s = cc.callFunc(function () {
            var e = function (e) {
              var t = l.getChildByName(e.toString());
              var i = c[e];
              if (i > 0) {
                if (6 == r.line) {
                  if (e < 5) {
                    var a = .1 * i;
                    var s = i * $XBHJC_config.XBHJC_config.gw;
                    var d = [cc.moveBy(a, -s, 0).easing(cc.easeIn(1)), cc.moveBy(.1, 20, 0), cc.moveBy(.1, -20, 0), cc.callFunc(function () {})];
                    var u = n[r.line][e];
                    var h = Boolean(u);
                    var p = (y = o.resultNode.children[r.line].getChildByName(e.toString())).getComponent($XBHJC_item.XBHJC_item).isGold;
                    var g = y.getComponent($XBHJC_item.XBHJC_item).isSilver;
                    if (h && !p && !g) {
                      var v = cc.delayTime(.1);
                      d.unshift(v);
                    }
                    t.runAction(cc.sequence(d));
                  }
                } else if (e < 6) {
                  var y;
                  var C = t.getComponent($XBHJC_item.XBHJC_item);
                  a = .1 * i;
                  s = i * $XBHJC_config.XBHJC_config.gh;
                  d = [cc.moveBy(a, 0, -s).easing(cc.easeIn(1)), cc.callFunc(function () {
                    C.playDownAni();
                  }), cc.moveBy(.1, 0, 20), cc.moveBy(.1, 0, -20), cc.callFunc(function () {})];
                  u = n[r.line][e];
                  h = Boolean(u >= 0);
                  p = (y = o.resultNode.children[r.line].getChildByName(e.toString())).getComponent($XBHJC_item.XBHJC_item).isGold;
                  g = y.getComponent($XBHJC_item.XBHJC_item).isSilver;
                  if (!(!h || p || g)) {
                    v = cc.delayTime(.1);
                    d.unshift(v);
                  }
                  t.runAction(cc.sequence(d));
                }
              }
            };
            for (var t = 0; t < c.length; ++t) {
              e(t);
            }
          });
          var d = cc.sequence(a, s);
          l.runAction(d);
          _++;
        }
      };
      for (c = 0; c < u.length; ++c) {
        S(c);
      }
      var A = 0.30000000000000004 + .5 * _;
      var N = cc.delayTime(A);
      var w = cc.callFunc(function () {
        cc.find("bottom_tip/tip/getfreeNode", o.node).active = false;
        o.resultStep++;
        o.resetRoll();
        o.setResult();
        o.checkRemove(o.resultStep, t);
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(N, w));
    };
  };
  _ctor.prototype.playMidTips = function () {
    var e;
    var t = this;
    for (var o = 0; o < this.midTips.childrenCount; ++o) {
      var i = this.midTips.children[o];
      i.active = false;
      i.stopAllActions();
      if (this.tipShowIndexArr[this.midTipShowIndex] == o) {
        i.active = true;
        e = i;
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
      e.x = 30;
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
    var o = this;
    this.testServer;
    switch (t) {
      case "start":
        this.resetNMul();
        this.rollBegin();
        break;
      case "speed":
        gAudio.playSound("sound/menu_icon_press");
        this.isSpeed = !this.isSpeed;
        var i = this.isSpeed ? "已开启" : "已关闭";
        this.showTips("极速旋转" + i, "speed");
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
          color: $XBHJC_config.XBHJC_config.theme_color,
          sure: function (e) {
            o.autoCount = e;
            o.readyAuto();
          },
          close: function () {
            o.autoCount = 0;
            o.isAutoRoll = false;
            o.enableAutoBtnAnim(false);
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
          color: $XBHJC_config.XBHJC_config.theme_color
        });
        break;
      case "show_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("menu");
        break;
      case "quit":
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.quit_game, $XBHJC_config.XBHJC_config.theme_color);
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
          color: $XBHJC_config.XBHJC_config.theme_color,
          sure: function (e) {
            o.curBet = e.total;
            o.setGoldNum(a.bet, e.total);
            o.goldScaleAnim(o.goldInfo.getChildByName("bet").getChildByName("num"));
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
        gHelper.loadPic("image/common/" + d, this.menuBtns.getChildByName("sound").getChildByName("btn"), _);
        break;
      case "odds":
        gAudio.playSound("sound/menu_icon_press");
        var u = [];
        for (var h = 1; h <= 3; ++h) {
          u.push("image/setting2/peifu/" + h);
        }
        gUI.showLayer(gConfig.layer.odds, {
          pics: u,
          color: $XBHJC_config.XBHJC_config.theme_color,
          game: _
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
          color: $XBHJC_config.XBHJC_config.theme_color,
          game: _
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
          color: $XBHJC_config.XBHJC_config.theme_color,
          freeType: $XBHJC_config.XBHJC_config.item_type.free,
          mulConfig: $XBHJC_config.XBHJC_config.item_mul,
          custom: function (e) {
            gUI.showLayer("prefab/XBHJC_BetDetail", {
              goldRate: o.testServer.goldRate,
              mulConfig: $XBHJC_config.XBHJC_config.item_mul,
              freeType: $XBHJC_config.XBHJC_config.item_type.free,
              color: e.color,
              detailId: e.detailId,
              order: e.order
            }, _);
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
      var o = cc.callFunc(function () {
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
      this.autoBtn.node.runAction(cc.sequence(t, o));
    }
  };
  _ctor.prototype.showBtns = function (e, t) {
    var o = this;
    undefined === t && (t = true);
    if (!this.onBtnAction) {
      var i = "opt" == e;
      this.rollBtn.node.active = i;
      this.soundSmallTip.active = i && gAudio.getMusicVolume() <= 0;
      if (!t) {
        this.optBtns.active = i;
        return void (this.menuBtns.active = !i);
      }
      this.onBtnAction = true;
      this.optBtns.active = true;
      this.menuBtns.active = true;
      this.btnAction(i ? "show" : "fade", this.optBtns);
      this.btnAction(i ? "fade" : "show", this.menuBtns, function () {
        o.onBtnAction = false;
      });
    }
  };
  _ctor.prototype.btnAction = function (e, t, o) {
    var i = function (i) {
      var n = t.children[i];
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
        i == t.childrenCount - 1 && o && o();
      });
      var h = cc.sequence(d, u);
      n.runAction(h);
    };
    for (var n = 0; n < t.childrenCount; ++n) {
      i(n);
    }
  };
  _ctor.prototype.setGoldColor = function (e) {
    var t = "roll_stop" == e ? cc.color(132, 235, 249) : cc.color(255, 255, 255);
    for (var o = 0; o < this.goldInfo.childrenCount; ++o) {
      this.goldInfo.children[o].getChildByName("num").color = t;
    }
  };
  _ctor.prototype.setGoldNum = function (e, t, o) {
    undefined === o && (o = false);
    t /= this.testServer.goldRate;
    var i = "";
    if (e == a.bag) {
      i = "gold";
    } else if (e == a.bet) {
      i = "bet";
    } else {
      e == a.get && (i = "reward");
    }
    var n = this.goldInfo.getChildByName(i).getChildByName("num").getComponent(cc.Label);
    if (o) {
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
    var o = {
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
    var i = o.sub;
    var n = this.optBtns.getChildByName("sub");
    var r = n.getChildByName("btn").getComponent(cc.Button);
    r.node.color = i.color;
    r.normalColor = i.normal;
    r.pressedColor = i.press;
    r.hoverColor = i.hover;
    r.disabledColor = i.disable;
    for (var c = 0; c < r.node.childrenCount; ++c) {
      r.node.children[c].color = i.color;
    }
    i = o.add;
    (r = (n = this.optBtns.getChildByName("add")).getChildByName("btn").getComponent(cc.Button)).node.color = i.color;
    r.normalColor = i.normal;
    r.pressedColor = i.press;
    r.hoverColor = i.hover;
    r.disabledColor = i.disable;
    for (c = 0; c < r.node.childrenCount; ++c) {
      r.node.children[c].color = i.color;
    }
    i = o.menu;
    (r = (n = this.optBtns.getChildByName("menu")).getChildByName("btn").getComponent(cc.Button)).node.color = i.color;
    r.normalColor = i.normal;
    r.pressedColor = i.press;
    r.hoverColor = i.hover;
    r.disabledColor = i.disable;
    for (c = 0; c < r.node.childrenCount; ++c) {
      r.node.children[c].color = i.color;
    }
    i = o.auto;
    (r = (n = this.optBtns.getChildByName("auto")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (c = 0; c < r.node.childrenCount; ++c) {
      r.node.children[c].color = e;
    }
    i = o.speed;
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
  _ctor.prototype.showWinCount = function (e, t, o) {
    var i = this;
    t = (t / this.testServer.goldRate).toFixed(2);
    this.midTips.active = false;
    this.winCount.active = true;
    var n = this.winCount.getChildByName("cur_win");
    var r = this.winCount.getChildByName("total_win");
    cc.find("bottom_tip/tip/freetip", this.node).active = false;
    if (0 == this.resultStep) {
      n.active = "cur" == e;
    } else {
      n.active = false;
    }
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
    var a = this.testServer.getTotalWin(this.resultStep);
    var s = 3 * this.curBet;
    if ("cur" == e) {
      if (0 == this.resultStep && a >= s) {
        l.getComponent(sp.Skeleton).setAnimation(0, "pmd_v1-v2", false);
      } else if (this.resultStep > 0 && this.testServer.getTotalWin(this.resultStep - 1) < s && a >= s) {
        l.getComponent(sp.Skeleton).setAnimation(0, "pmd_v1-v2", false);
      } else if (a >= s) {
        l.getComponent(sp.Skeleton).setAnimation(0, "pmd_v2", false);
      } else {
        l.getComponent(sp.Skeleton).setAnimation(0, "pmd_v1", false);
      }
      gAudio.playSound("sound/prizeWinHighlight", _);
      if (this.resultStep > 0) {
        var d = cc.delayTime(.3);
        var u = cc.callFunc(function () {
          n.active = true;
          if (a >= s) {
            gAudio.playSound("sound/prizeMultiplierMedwin", _);
          } else {
            gAudio.playSound("sound/prizeMultiplierSmallwin", _);
          }
        });
        l.runAction(cc.sequence(d, u));
      }
      if (t > 0 && (this.fMulIndex >= 2 || this.nMulIndex >= 1)) {
        var p = cc.find("bottom_tip/tip/free", this.node);
        p.active = true;
        cc.find("bottom_tip/tip/free/num", this.node).getComponent(cc.Label).string = "x" + (this.isFree && !this.firstFree ? this.fMulIndex : this.nMulIndex + 1);
        p.opacity = 180;
        p.scale = 0;
        var g = cc.scaleTo(.3, 1.3);
        var m = cc.fadeTo(.3, 0);
        var f = cc.scaleTo(.3, 1.5);
        u = cc.callFunc(function () {
          p.active = false;
        });
        p.runAction(cc.sequence(g, cc.spawn(m, f), u));
      }
      if (t > 0 && !this.isFree) {
        var v = cc.find("mult/New Node/light", this.node);
        v.active = true;
        v.opacity = 0;
        var y = cc.fadeTo(.1, 255);
        u = cc.callFunc(function () {
          i.playAnimClip(v, true);
        });
        var C = cc.delayTime(.5);
        var B = cc.fadeTo(.1, 0);
        var b = cc.callFunc(function () {
          v.active = false;
        });
        v.runAction(cc.sequence(y, u, C, B, b));
        var S = cc.find("mult/New Node", this.node);
        g = cc.scaleTo(.25, 1.1);
        f = cc.scaleTo(.25, 1);
        S.runAction(cc.sequence(g, f));
      }
    }
    if ("total" == e) {
      l.getComponent(sp.Skeleton).setAnimation(0, "com_guang_loop", true);
      if (a >= 3 * this.curBet && a <= 5 * this.curBet) {
        var A = this.winGoldAnim.getChildByName("bg2");
        A.active = true;
        A.opacity = 0;
        A.runAction(cc.fadeTo(.2, 255));
        var N = this.winCount.getChildByName("count").getComponent($GoldRoll.GoldRoll);
        N.play(0, t, 1);
        N.endCall = function () {
          r.active = true;
          gAudio.stopSound("sound/infobarTotalwinMedMain");
          gAudio.playSound("sound/infobarTotalwinMedEnd", _);
          o && o();
        };
        gAudio.playSound("sound/infobarTotalwinMedMain", _);
      } else {
        if (a > 5 * this.curBet) {
          var w = this.winGoldAnim.getChildByName("bg3");
          w.active = true;
          w.opacity = 0;
          w.runAction(cc.fadeTo(.2, 255));
        }
        r.active = true;
        gAudio.playSound("sound/prizeInfobarTotalwin", _);
        o && o();
      }
    }
  };
  _ctor.prototype.setOptBtnEnable = function (e) {
    var t = ["sub", "add", "auto", "menu"];
    for (var o = 0; o < t.length; ++o) {
      var i = this.optBtns.getChildByName(t[o]).getChildByName("btn");
      i.getComponent(cc.Button).interactable != e && (i.getComponent(cc.Button).interactable = e);
      this.curBet <= this.testServer.betCount[0] && "sub" == t[o] && (i.getComponent(cc.Button).interactable = false);
      this.curBet >= this.testServer.betCount[this.testServer.betCount.length - 1] && "add" == t[o] && (i.getComponent(cc.Button).interactable = false);
      "auto" == t[o] && (this.optBtns.getChildByName(t[o]).getChildByName("btn").opacity = e ? 255 : 38.25);
      var n = i.getChildByName("max");
      n && (n.active = !i.getComponent(cc.Button).interactable);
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
    var o = cc.delayTime(.3);
    var i = cc.callFunc(function () {
      e.enableAutoBtnAnim(true);
      e.isAutoRoll = true;
      e.autoCount--;
      e.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = e.autoCount.toString();
      e.rollBegin();
    });
    this.autoBtn.node.stopAllActions();
    this.autoBtn.node.runAction(cc.sequence(t, o, i));
  };
  _ctor.prototype.goldScaleAnim = function (e) {
    e.stopAllActions();
    var t = cc.scaleTo(.1, 1.3);
    var o = cc.scaleTo(.1, .85);
    var i = cc.scaleTo(.1, 1).easing(cc.easeBackOut());
    e.runAction(cc.sequence(t, o, i));
  };
  _ctor.prototype.setSpeedBtnState = function () {
    var e = this.optBtns.getChildByName("speed").getChildByName("btn");
    var t = this.isSpeed ? "image/common/speed" : "image/common/txt_turbo_off";
    gHelper.loadPic(t, e, _);
    t = this.isSpeed ? "image/common/turbo_shadow" : "image/common/speed_off";
    gHelper.loadPic(t, e.children[0], _);
    var o = this.optBtns.getChildByName("speed").getChildByName("anim");
    o.active = false;
    o.color = $XBHJC_config.XBHJC_config.theme_color;
    if (this.isSpeed) {
      o.active = true;
      var i = o.getComponent(sp.Skeleton);
      i.setAnimation(0, "com_but_jisu_star", false);
      i.setCompleteListener(function () {
        i.setCompleteListener(null);
        i.setAnimation(0, "com_but_jisu_loop", true);
      });
    }
  };
  _ctor.prototype.enableAutoBtnAnim = function (e) {
    var t = this.optBtns.getChildByName("auto").getChildByName("anim");
    t.active = e;
    t.color = $XBHJC_config.XBHJC_config.theme_color;
    t.getComponent(sp.Skeleton).setAnimation(0, "com_but_zidong", true);
  };
  _ctor.prototype.showTips = function (e, t) {
    var o = this;
    undefined === t && (t = "");
    var i = Boolean(t);
    var n = this.popTip.children[0];
    i && (e = " " + e);
    n.getChildByName("des").getComponent(cc.Label).string = e;
    var r = n.getChildByName("icon");
    r.active = i;
    if ("bag" == t) {
      gHelper.loadPic("image/common/ic_wallet_open 1", r, _);
    } else if ("speed" == t) {
      var c = this.isSpeed ? "shandian" : "speed_off";
      gHelper.loadPic("image/common/" + c, r, _);
    }
    this.popTip.active = true;
    this.popTip.scale = 1.1;
    this.popTip.opacity = 255;
    var l = cc.scaleTo(.1, 1.25);
    var a = cc.scaleTo(.1, 1);
    var s = cc.delayTime(2);
    var d = cc.fadeTo(1, 0);
    var u = cc.callFunc(function () {
      o.popTip.active = false;
    });
    this.popTip.stopAllActions();
    this.popTip.runAction(cc.sequence(l, a, s, d, u));
  };
  _ctor.prototype.screenStopClick = function (e) {
    this.curGameState == s.roll && (this.needQuickStop = true);
    var t = e.getLocationX();
    var o = e.getLocationY();
    var i = this.node.convertToNodeSpaceAR(cc.v2(t, o));
    this.pointAni.active = true;
    this.pointAni.opacity = 255;
    this.pointAni.x = i.x;
    this.pointAni.y = i.y;
    this.pointAni.getComponent(sp.Skeleton).setAnimation(0, "animation", false);
  };
  _ctor.prototype.screenMulClick = function (e) {
    if (this.curGameState == s.ready && !this.isAutoRoll && !this.isFree) {
      var t = e.getLocationX();
      var o = e.getLocationY();
      var i = this.rollNode.convertToWorldSpaceAR(cc.v2(0, 0));
      var n = (cc.winSize.width - $XBHJC_config.XBHJC_config.gw * $XBHJC_config.XBHJC_config.w) / 2;
      if (!(o < i.y + $XBHJC_config.XBHJC_config.gh || o > i.y + $XBHJC_config.XBHJC_config.gh * ($XBHJC_config.XBHJC_config.h + 2) || t < n || t > cc.winSize.width - n)) {
        gAudio.playSound("sound/slider_effect");
        var r = Math.floor((t - n) / $XBHJC_config.XBHJC_config.gw);
        var c = r <= 2 ? "right" : "left";
        var l = Math.floor((o - i.y) / $XBHJC_config.XBHJC_config.gh);
        var a = this.rollNode.children[r].getChildByName("" + l).getComponent($XBHJC_item.XBHJC_item);
        var d = a.cardType;
        var u = "info_";
        d != $XBHJC_config.XBHJC_config.item_type.free && d != $XBHJC_config.XBHJC_config.item_type.baida || (u = "hu_");
        u += c;
        var h = 0;
        var p = 1;
        var g = d;
        var v = a.isGold;
        var y = a.isSilver;
        for (var C = 1; C < this.rollNode.children[r].childrenCount - 1; C++) {
          if ((b = this.rollNode.children[r].getChildByName(C.toString()).getComponent($XBHJC_item.XBHJC_item)).scrType > 1e3) {
            var B = Math.floor(b.scrType / 1e3);
            if (l >= C && l <= C + B - 1) {
              p = B;
              g = b.scrType;
              v = b.isGold;
              y = b.isSilver;
              h = C;
            }
          }
        }
        var _ = this.mulMask;
        for (C = 0; C < this.itemInfoView.childrenCount; ++C) {
          var b;
          "bg" != (b = this.itemInfoView.children[C]).name && (b.active = false);
        }
        if (!_.active) {
          _.active = true;
          _.opacity = 0;
          var S = cc.fadeTo(.15, 110);
          _.stopAllActions();
          _.runAction(S);
        }
        var A = this.itemInfoView.getChildByName(u);
        A.active = true;
        if (d != $XBHJC_config.XBHJC_config.item_type.free && d != $XBHJC_config.XBHJC_config.item_type.baida) {
          var N = Object.keys($XBHJC_config.XBHJC_config.item_mul[d]);
          for (C = 0; C < N.length; ++C) {
            var w = N[C];
            A.getChildByName("count" + (N.length - C)).getComponent(cc.Label).string = w;
            A.getChildByName("mul" + (N.length - C)).getComponent(cc.Label).string = $XBHJC_config.XBHJC_config.item_mul[d][Number(w)];
          }
        } else {
          var T = A.children[0];
          var H = d == $XBHJC_config.XBHJC_config.item_type.free ? "4个或更多夺宝符号将触发免费旋转模式。" : "百搭符号可替代除夺宝符号外的所有符号。";
          T.getComponent(cc.Label).string = H;
        }
        var J = A.getChildByName("card").getComponent($XBHJC_item.XBHJC_item);
        var X = "right" == c ? $XBHJC_config.XBHJC_config.gw / 2 + 15 : -$XBHJC_config.XBHJC_config.gw / 2 - 15;
        J.node.x = X;
        J.node.y = [0, -49.5, -106, -157][p - 1];
        J.reset();
        J.setType(g);
        J.setGold(v);
        J.setSilver(y);
        X = "right" == c ? -15 : $XBHJC_config.XBHJC_config.gw + 15;
        var x;
        var F = r * $XBHJC_config.XBHJC_config.gw + n + X;
        x = p > 1 ? (h + p / 2) * $XBHJC_config.XBHJC_config.gh + i.y : (l + 1) * $XBHJC_config.XBHJC_config.gh + i.y - $XBHJC_config.XBHJC_config.gh / 2;
        var I = this.itemInfoView.convertToNodeSpaceAR(cc.v2(F, x));
        A.x = I.x;
        A.y = I.y + 5;
        A.height = [126, 226, 328, 432][p - 1];
        var k = cc.fadeTo(.15, 255);
        A.opacity = 0;
        A.stopAllActions();
        A.runAction(k);
      }
    }
  };
  _ctor.prototype.screenMulFade = function () {
    var e = this;
    var t = function (e) {
      var t = o.itemInfoView.children[e];
      var i = cc.fadeTo(.1, 0);
      var n = cc.callFunc(function () {
        t.active = false;
      });
      var r = cc.sequence(i, n);
      t.stopAllActions();
      t.runAction(r);
    };
    var o = this;
    for (var i = 0; i < this.itemInfoView.childrenCount; ++i) {
      t(i);
    }
    var n = cc.fadeTo(.1, 0);
    var r = cc.callFunc(function () {
      e.mulMask.active = false;
    });
    this.mulMask.runAction(cc.sequence(n, r));
  };
  _ctor.prototype.showFreeAgain = function (e, t, o) {
    this.freeAgain.active = true;
    this.freeAgain.opacity = 0;
    gAudio.playSound("sound/freeagain", _);
    this.freeAgain.runAction(cc.fadeTo(.1, 255));
    var i = this.freeAgain.getChildByName("count");
    i.active = false;
    var n = this.freeAgain.getChildByName("bg").getComponent(sp.Skeleton);
    n.setAnimation(0, "start", false);
    n.setCompleteListener(function () {
      n.setCompleteListener(null);
      n.setAnimation(0, "loop", true);
      i.getComponent(cc.Label).string = t;
    });
    var r = this.freeAgain.getChildByName("anim1");
    r.active = false;
    var c = this.freeBottomCount.getChildByName("count");
    var l = 0;
    for (var a = 0; a < t; a++) {
      var s = .5 + .2 * (a + 1);
      l += s;
      var d = cc.delayTime(s);
      var u = cc.moveTo(.1, cc.v2(c.x, c.y - 10));
      var h = cc.moveTo(.1, cc.v2(c.x, c.y));
      var p = cc.callFunc(function () {
        var o = c.getComponent(cc.Label).string;
        if (Number(o) < e + t) {
          c.getComponent(cc.Label).string = "" + (Number(o) + 1);
          r.active = true;
          r.getComponent(sp.Skeleton).setAnimation(0, "shuzi", false);
          r.getComponent(sp.Skeleton).setCompleteListener(function () {
            r.getComponent(sp.Skeleton).setCompleteListener(null);
            r.active = false;
          });
          gAudio.playSound("sound/freeagainnum", _);
        }
      });
      c.runAction(cc.sequence(d, cc.spawn(cc.sequence(u, h), p)));
    }
    var g = cc.delayTime(.5 + l + .3);
    var m = cc.callFunc(function () {
      o && o();
    });
    this.freeAgain.stopAllActions();
    this.freeAgain.runAction(cc.sequence(g, m));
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
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "nMulNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "fMulNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeNodes", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "nLuLabel", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "fLuLabel", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeAni", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($GameBase.GameBase);
exports.XBHJC_main = exp_XBHJC_main;