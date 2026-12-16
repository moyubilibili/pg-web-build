var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.JLDB_main = undefined;
var a;
var s;
var u;
var $Events = require("Events");
var $GoldRoll = require("GoldRoll");
var $JLDB_BigWin = require("JLDB_BigWin");
var $JLDB_config = require("JLDB_config");
var $JLDB_item = require("JLDB_item");
var $JLDB_TestServer = require("JLDB_TestServer");
var $GameBase = require("GameBase");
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
})(u || (u = {}));
var b = $JLDB_config.JLDB_config.bundleName;
var exp_JLDB_main = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.rollNode = null;
    t.resultNode = null;
    t.mulRollNode = null;
    t.freeMulRollNode = null;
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
    t.pointAni = null;
    t.betDetail = null;
    t.normalLong = null;
    t.freeLongB = null;
    t.freeLongF = null;
    t.mulsFrame = null;
    t.midNode = null;
    t.normalMulNode = null;
    t.freeMulNode = null;
    t.freeNodes = [];
    t.lineIdNode = null;
    t.tempMulNode = null;
    t.freeTempMulNode = null;
    t.winMulNode = null;
    t.freeWinMulNode = null;
    t.coinNode = null;
    t.normalReelSp1 = null;
    t.normalReelSp2 = null;
    t.normalReelK = [];
    t.ballbg = null;
    t.ball = null;
    t.ball2 = null;
    t.balllizi = null;
    t.ballAni = null;
    t.ballAni2 = null;
    t.banqiu = null;
    t.ballkuang = null;
    t.dengAni = null;
    t.freemask = null;
    t.testServer = new $JLDB_TestServer.JLDB_TestServer();
    t.curGameState = s.ready;
    t.rollIndex = 0;
    t.onBtnAction = false;
    t.resultStep = 0;
    t.rollTopIndex = [];
    t.rollStopIndex = [];
    t.rollCircle = [];
    t.rollOnStop = [];
    t.rollOnSpeed = [];
    t.rollMoveSpeed = [];
    t.rollTotalCircle = [];
    t.mulRollTopIndex = 0;
    t.mulRollStopIndex = false;
    t.mulRollOnStop = false;
    t.mulRollMoveSpeed = 0;
    t.freeMulRollTopIndex = 0;
    t.freeMulRollStopIndex = false;
    t.freeMulRollOnStop = false;
    t.rollSpeedIndex = [];
    t.checkFree = false;
    t.lineCount = 0;
    t.btnState = u.idle;
    t.nMulIndex = 0;
    t.onFreeFade = false;
    t.onResultFade = false;
    t.onFreeResult = false;
    t.freeCount = 0;
    t.isFree = false;
    t.midTipShowIndex = 0;
    t.tipShowIndexArr = [];
    t.curBet = 0;
    t.autoCount = 0;
    t.isAutoRoll = false;
    t.isAutoFade = false;
    t.myGold = 0;
    t.offSpeed = .3;
    t.soundIndex = 1;
    t.soundDelay = 8;
    t.curSoundDelay = 4;
    t.isSpeed = false;
    t.preSpeed = false;
    t.needQuickStop = false;
    t.allOnRoll = false;
    t.bigWinView = null;
    t.freeTotalGet = 0;
    t.preData = null;
    t.preDataNomal = null;
    t.continousClick = false;
    t.soundMulSwitch = false;
    t.isReview = 0;
    t.betCountScale = {};
    t.BigPrize = true;
    t.isShowLine = false;
    t.curLine = 0;
    t.freelongState = "idle";
    t.longState = "idle";
    t.longIdleTime = {
      max: 30,
      cur: 0
    };
    t.isBuyShow = false;
    t.buyTime = {
      max: 5,
      cur: 0
    };
    t.freeWinCount = 0;
    t.isJinLong = false;
    t.curMul = 0;
    t.isSpinClick = false;
    t.hypeState = false;
    t.roomInfo = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.roomInfo = gPlayer.getInfo("roomInfo");
    this.setThemeColor($JLDB_config.JLDB_config.theme_color);
  };
  _ctor.prototype.init = function () {
    var e = this;
    var t = this.testServer;
    this.testServer.initEvent();
    var o = t.first_map;
    this.lineCount = $JLDB_config.JLDB_config.h + t.showOther;
    this.createRollView(this.rollNode, o);
    this.createResultView(this.resultNode, o);
    this.setThemeColor($JLDB_config.JLDB_config.theme_color);
    this.setGoldColor("roll_stop");
    this.showBtns("opt", false);
    this.setGoldNum(a.get, 0);
    this.itemInfoView.active = true;
    this.rollNode.active = true;
    this.rollBtn.node.active = true;
    this.onBtnAction = false;
    this.rewardMask.active = false;
    this.resultNode.active = true;
    this.freeView.active = false;
    this.checkFree = false;
    this.enableResultNode(false);
    this.freeResult.active = false;
    this.dengAni.node.active = false;
    this.ballAni2.node.active = false;
    this.ballAni.node.active = false;
    this.banqiu.node.active = false;
    this.freemask.active = false;
    this.ball2.node.active = false;
    this.freeWinMulNode.active = false;
    this.freeTempMulNode.active = false;
    this.coinNode.active = false;
    this.tempMulNode.active = false;
    this.winMulNode.active = false;
    this.freeMulNode.active = false;
    this.setNormalLongAnim("idle", true);
    this.setFreeLongAnim("");
    this.pointAni.active = false;
    this.midTips.active = true;
    this.winCount.active = false;
    this.winGoldAnim.active = false;
    this.autoBtn.node.active = false;
    this.popTip.active = false;
    this.randomTipShowIndex();
    this.playMidTips();
    this.bigWinView = cc.instantiate(this.bigWinPrefab);
    this.bigWinView.parent = this.node;
    this.bigWinView.active = false;
    var i = gAudio.getMusicVolume() > 0;
    this.soundSmallTip.active = !i;
    var n = i ? "Group" : "ic_soundoff";
    gHelper.loadPic("image/common/" + n, this.menuBtns.getChildByName("sound").getChildByName("btn"), b);
    this.initItemInfoView();
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnRoll, this);
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveRoll, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnAuto, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveAuto, this);
    this.normalReelSp1.node.active = true;
    this.normalReelSp2.node.active = true;
    var l = cc.delayTime(2);
    var r = cc.callFunc(function () {
      e.normalReelSp1.setAnimation(0, "shua-xin-z", false);
    });
    this.normalReelSp1.node.runAction(cc.repeatForever(cc.sequence(l, r)));
    var c = cc.delayTime(2);
    var s = cc.callFunc(function () {
      e.normalReelSp2.setAnimation(0, "shua-xin-y", false);
    });
    this.normalReelSp2.node.runAction(cc.repeatForever(cc.sequence(c, s)));
  };
  _ctor.prototype.start = function () {
    gEvent.on($Events.GameEvent.UPD_USER, this.updateUserInfo, this);
    this.preData = gPlayer.getInfo("roomInfo");
    if (this.preData && this.preData.free) {
      this.testServer.initFirstMapNormal(this.preData.map);
      gAudio.playMusic("sound/bgm_fs_loop", b);
    } else {
      this.testServer.initFirstMapNormal(this.preData.map);
      gAudio.playMusic("sound/bgm_mg_intro", b);
      this.scheduleOnce(function () {
        gAudio.playMusic("sound/bgm_mg_loop", b);
      }, 6);
    }
    this.init();
    if (this.preData.free) {
      this.btnState = u.gray;
      this.isFree = true;
      this.freeCount = this.preData.free;
      this.freeBottomCount.active = true;
      this.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = this.freeCount.toString();
      this.freeBottomCount.getChildByName("count").active = true;
      this.freeBottomCount.getChildByName("remaining_fs").active = true;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      for (var e = 0; e < this.freeNodes.length; e++) {
        this.freeNodes[e].active = true;
      }
      this.freeMulNode.getChildByName("bg0").active = true;
      this.rollBtn.node.active = false;
      this.autoBtn.node.active = false;
      this.optBtns.active = false;
      this.freeMulNode.active = true;
      this.normalMulNode.active = false;
      this.setNormalLongAnim("");
      this.setFreeLongAnim("idle", true);
      this.midNode.y = 27;
      this.midNode.scale = .9;
      this.setFreeTime(this.freeCount);
    } else {
      this.midNode.y = 307;
      this.midNode.scale = 1;
      for (e = 0; e < this.freeNodes.length; e++) {
        this.freeNodes[e].active = false;
      }
      this.ballbg.node.active = true;
      this.ball.node.active = true;
      this.balllizi.node.active = false;
      this.ballbg.setAnimation(0, "discoball-loop-bg", true);
      this.ball.setAnimation(0, "discoball-loop", true);
    }
    this.initBetPanel();
  };
  _ctor.prototype.updateUserInfo = function (e) {
    console.log("更新玩家信息", e);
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
    var o = $JLDB_config.JLDB_config;
    for (var i = 0; i < o.w; ++i) {
      this.rollTopIndex[i] = this.lineCount - 1;
      this.rollStopIndex[i] = false;
      this.rollCircle[i] = 0;
      this.rollOnStop[i] = false;
      this.rollMoveSpeed[i] = 57;
      this.rollTotalCircle[i] = 3;
      this.rollSpeedIndex[i] = false;
      this.rollOnSpeed[i] = false;
      var n = e.getChildByName(i.toString());
      for (var l = 0; l < this.lineCount; ++l) {
        var r = cc.instantiate(this.rollItem);
        r.parent = n;
        r.x = 0;
        r.y = l * o.gh - o.gh / 2;
        r.zIndex = this.lineCount - l - 1;
        r.name = "" + l;
        var c = r.getComponent($JLDB_item.JLDB_item);
        if (l < t[i].length) {
          c.setType(t[i][l]);
        } else {
          c.randomType();
        }
        if (l > 0 && l < this.lineCount - 1 && c.cardType == $JLDB_config.JLDB_config.item_type.baida) {
          r.zIndex = 99 - l;
          c.playWildDownAnim(2);
        }
        0 != l && l != this.lineCount - 1 || (r.active = false);
      }
    }
  };
  _ctor.prototype.createResultView = function (e, t) {
    var o = $JLDB_config.JLDB_config;
    var i = [-218, 0, 216];
    for (var n = 0; n < o.w * this.lineCount; ++n) {
      var l = cc.instantiate(this.rollItem);
      l.parent = e;
      var r = Math.floor(n / this.lineCount);
      var c = n % this.lineCount;
      l.x = i[r];
      l.y = c * o.gh - o.gh / 2;
      l.name = "" + n;
      var a = l.getComponent($JLDB_item.JLDB_item);
      if (t[r][c]) {
        a.setType(t[r][c]);
      } else {
        a.randomType();
      }
    }
  };
  _ctor.prototype.initItemInfoView = function () {
    for (var e = 0; e < this.itemInfoView.childrenCount; ++e) {
      var t = this.itemInfoView.children[e];
      t.active = false;
      t.opacity = 0;
      if ("bg" != t.name) {
        var o = cc.instantiate(this.rollItem);
        o.name = "card";
        o.parent = t;
      }
    }
  };
  _ctor.prototype.mouseOnRoll = function () {
    var e = this.rollBtn.node.getChildByName("mouse_on");
    var t = this.btnState == u.idle;
    e.active = t;
    t && e.getComponent(sp.Skeleton).setAnimation(0, "start-button-loop", true);
  };
  _ctor.prototype.mouseLeaveRoll = function () {
    this.rollBtn.node.getChildByName("mouse_on").active = false;
  };
  _ctor.prototype.mouseOnAuto = function () {
    var e = this.autoBtn.node.getChildByName("mouse_on");
    var t = this.autoCount > 0;
    e.active = t;
    t && e.getComponent(sp.Skeleton).setAnimation(0, "zidong-loop", true);
  };
  _ctor.prototype.mouseLeaveAuto = function () {
    this.autoBtn.node.getChildByName("mouse_on").active = false;
  };
  _ctor.prototype.rollBegin = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var e;
      var t;
      var o;
      var i;
      var n;
      var l = this;
      return cc__generator(this, function (r) {
        switch (r.label) {
          case 0:
            if (this.isJinLong) {
              return [2];
            } else {
              e = this.curGameState;
              if (this.isSpinClick) {
                return [2];
              } else {
                if (e != s.roll || this.needQuickStop) {
                  if (e != s.ready) {
                    return [2];
                  } else {
                    return this.isSpinClick = true, this.curGameState = s.wait, this.BigPrize = false, gAudio.playSound("sound/spinBtn", b), t = this.testServer, o = this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string, this.curBet = Number(o) * t.goldRate, console.log("请求转动:::", this.myGold, typeof this.myGold, this.curBet, typeof this.curBet), Number(this.myGold) < Number(this.curBet) && !this.isFree ? (this.showTips("钱包余额不足", "bag"), this.curGameState = s.ready, this.btnState = u.idle, this.rollBtn.interactable = true, this.autoCount > 0 && this.autoStopClick(), [2]) : (i = function () {
                      l.isSpinClick = false;
                      if (l.isSpeed && !l.isFree) {
                        gAudio.playSound("sound/fsSpin", b);
                      } else {
                        gAudio.playSound("sound/spinReelStart", b);
                      }
                      l.curGameState = s.roll;
                      if (!l.isFree) {
                        l.myGold -= l.curBet;
                        l.setGoldNum(a.bag, l.myGold);
                      }
                      var e = l.isSpeed && !l.isFree ? 0 : .15;
                      l.freeMulRollTopIndex = 4;
                      l.freeMulRollStopIndex = false;
                      l.freeMulRollOnStop = false;
                      l.mulRollTopIndex = 2;
                      l.mulRollStopIndex = false;
                      l.mulRollOnStop = false;
                      l.mulRollMoveSpeed = l.isSpeed && !l.isFree ? 30 : 20;
                      for (var t = 0; t < l.mulRollNode.childrenCount; t++) {
                        var o = l.mulRollNode.getChildByName(t.toString());
                        var i = cc.moveBy(.12, cc.v2(-40, 0)).easing(cc.easeOut(1));
                        o.stopAllActions();
                        o.runAction(i);
                      }
                      for (t = 0; t < l.freeMulRollNode.childrenCount; t++) {
                        o = l.freeMulRollNode.getChildByName(t.toString());
                        i = cc.moveBy(.12, cc.v2(-40, 0)).easing(cc.easeOut(1));
                        o.stopAllActions();
                        o.runAction(i);
                      }
                      for (t = 0; t < $JLDB_config.JLDB_config.w; ++t) {
                        l.rollTopIndex[t] = l.lineCount - 1;
                        l.rollStopIndex[t] = false;
                        l.rollCircle[t] = l.isSpeed && !l.isFree ? l.rollTotalCircle[t] - 1 : 0;
                        l.rollOnStop[t] = false;
                        l.rollSpeedIndex[t] = false;
                        l.rollOnSpeed[t] = false;
                        l.rollMoveSpeed[t] = l.isSpeed && !l.isFree ? 60 : 40;
                        var n = l.rollNode.getChildByName(t.toString());
                        var r = t * e;
                        var c = function (e) {
                          var t = n.getChildByName(e.toString());
                          var o = cc.delayTime(r);
                          var i = cc.moveBy(.12, cc.v2(0, 40)).easing(cc.easeOut(1));
                          var l = cc.callFunc(function () {
                            t.getComponent($JLDB_item.JLDB_item).setBlur(true);
                            t.stopAllActions();
                          });
                          var c = cc.sequence(o, i, l);
                          t.stopAllActions();
                          t.runAction(c);
                        };
                        for (var d = 0; d < n.childrenCount; ++d) {
                          c(d);
                        }
                        var h = r + .12;
                        var p = cc.delayTime(h);
                        var f = cc.callFunc(function () {
                          l.rollIndex++;
                          l.rollIndex == $JLDB_config.JLDB_config.w && (l.allOnRoll = true);
                        });
                        n.stopAllActions();
                        n.runAction(cc.sequence(p, f));
                      }
                      l.mulRollNode.opacity = 255;
                      for (t = 0; t < l.freeMulRollNode.childrenCount; t++) {
                        l.freeMulRollNode.children[t].opacity = 255;
                      }
                      l.isShowLine = false;
                      l.resultNode.stopAllActions();
                      l.rollNode.active = true;
                      l.rollIndex = 0;
                      l.resultStep = 0;
                      l.curMul = 0;
                      l.enableRollNode(true, true);
                      l.enableResultNode(false);
                      l.hideLine();
                      if (l.rewardMask.active) {
                        var v = cc.fadeTo(.1, 0);
                        f = cc.callFunc(function () {
                          l.rewardMask.active = false;
                        });
                        l.rewardMask.runAction(cc.sequence(v, f));
                      }
                      l.btnState = u.roll;
                      if (l.isAutoRoll) {
                        l.playAutoStartAnim();
                      } else {
                        l.playBtnStartAnim();
                      }
                      var y = function () {
                        l.winCount.active = false;
                        l.winGoldAnim.active = false;
                        l.midTips.active = true;
                        l.randomTipShowIndex();
                        l.playMidTips();
                        l.soundMulSwitch = !l.soundMulSwitch;
                      };
                      if (!l.midTips.active) {
                        var C = l.winGoldAnim.getChildByName("bg");
                        if (l.winGoldAnim.active && C.active) {
                          cc.find("bottom_tip/tip/bg", l.node).active = true;
                          cc.find("bottom_tip/tip/left", l.node).active = true;
                          cc.find("bottom_tip/tip/right", l.node).active = true;
                          v = cc.fadeTo(.05, 0);
                          var B = cc.callFunc(function () {
                            C.active = false;
                            y();
                          });
                          C.stopAllActions();
                          C.runAction(cc.sequence(v, B));
                        } else {
                          y();
                        }
                      }
                      l.isFree || l.setGoldNum(a.get, 0);
                      l.itemInfoView.getChildByName("bg").active && l.screenMulFade();
                      l.continousClick = false;
                      l.preSpeed = l.isSpeed && !l.isFree;
                      if (l.isFree) {
                        ;
                      } else {
                        var S = function (e) {
                          l.normalReelK[e].node.active = true;
                          l.normalReelK[e].node.opacity = 0;
                          var t = (l.preSpeed ? .1 : .2) * e;
                          var o = cc.delayTime(t);
                          var i = cc.callFunc(function () {
                            l.normalReelK[e].node.opacity = 255;
                            l.normalReelK[e].setAnimation(0, "shua-xin", false);
                            l.normalReelK[e].setCompleteListener(function () {
                              l.normalReelK[e].setCompleteListener(null);
                              l.normalReelK[e].node.active = false;
                            });
                          });
                          l.normalReelK[e].node.runAction(cc.sequence(o, i));
                        };
                        for (t = 0; t < l.normalReelK.length; t++) {
                          S(t);
                        }
                      }
                      gAudio.playSound("sound/spinActiveLoop", b, true);
                      if (!l.isFree) {
                        l.isFree = l.testServer.curResult.free > 0;
                        l.isFree || gHelper.random(0, 100) < 3 && (l.isJinLong = true);
                        if (l.isFree) {
                          l.freeCount = 8;
                          l.isJinLong = true;
                          l.playJinLong(function () {});
                        } else {
                          l.isJinLong && l.playJinLong(function () {});
                        }
                      }
                    }, n = function () {
                      l.isSpinClick = false;
                      l.curGameState = s.ready;
                    }, [4, t.newResult(this.curBet, i, n)]);
                  }
                } else {
                  return this.checkQuickStop(), [2];
                }
              }
            }
          case 1:
            if (!r.sent()) {
              if (this.isFree) {
                setTimeout(function () {
                  l.setFreeTime(l.freeCount);
                  l.rollBegin();
                }, 1e3);
              } else {
                this.curGameState = s.ready;
                this.btnState = u.idle;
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
  _ctor.prototype.playJinLong = function (e) {
    var t = this;
    var o = gHelper.random(0, 1);
    gAudio.playSound("sound/" + ["voxTeaseStartA", "voxTeaseStartB"][o], b);
    gAudio.playSound("sound/teaseStart", b);
    this.balllizi.node.active = false;
    var i = this.node.getChildByName("bg");
    var n = cc.scaleTo(1.3, .9).easing(cc.easeOut(1));
    i.runAction(n);
    var l = cc.scaleTo(1.3, .9).easing(cc.easeOut(1));
    this.midNode.runAction(l);
    var r = cc.fadeTo(.65, 0);
    this.mulRollNode.runAction(r);
    if (this.ballAni.node.active) {
      var c = cc.moveTo(2.5, -45, -32).easing(cc.easeIn(1));
      this.ballAni.node.runAction(c);
    }
    this.ballAni2.node.scale = 1;
    this.dengAni.node.active = true;
    this.dengAni.setAnimation(0, "cf_dg", true);
    this.dengAni.node.opacity = 255;
    if (this.isFree) {
      this.playNormalLongAnim(["tease_start", "tease_win_idle"]);
      this.ballbg.node.active = false;
      this.ball.node.active = false;
      this.ball2.node.active = true;
      this.ballkuang.node.active = false;
      var a;
      a = this.ball.node.scale > 1.15 ? "discoball-bian2" : "discoball-bian";
      this.ball2.setAnimation(0, a, false);
      this.ball2.setCompleteListener(function () {
        t.ball2.setCompleteListener(null);
        t.ball2.node.active = false;
        t.normalMulNode.active = false;
      });
      this.ball.node.scale = 1;
      this.scheduleOnce(function () {
        t.ballAni.node.stopAllActions();
        t.ballAni.node.active = false;
      }, .3);
      this.scheduleOnce(function () {
        t.showFreeView(e);
      }, 2.5);
    } else {
      this.playNormalLongAnim(["tease_exit", "idle"]);
      this.ball.node.active = false;
      this.ball2.node.active = true;
      this.ballkuang.node.active = false;
      var s;
      var u = this.ball.node.scale > 1;
      s = this.ball.node.scale > 1.15 ? "discoball-bian-shibai2" : "discoball-bian-shibai";
      this.ball2.setAnimation(0, s, false);
      this.ball2.setCompleteListener(function () {
        t.ball2.setCompleteListener(null);
        t.ball2.node.active = false;
        t.ball.node.active = true;
        if (u) {
          t.ballkuang.node.active = true;
          t.ballkuang.setAnimation(0, "discoball-loop-waikuang", true);
        }
      });
      this.ball.node.scale = 1;
      this.ballbg.node.active = false;
      this.scheduleOnce(function () {
        gAudio.playSound("sound/teaseFail", b);
        t.dengAni.node.active = false;
        var o = cc.scaleTo(.5, 1).easing(cc.easeOut(1));
        i.runAction(o);
        var n = cc.scaleTo(.5, 1).easing(cc.easeOut(1));
        t.midNode.runAction(n);
        if (t.ballAni.node.active) {
          var l = cc.moveTo(.35, -155, -139).easing(cc.easeIn(1));
          t.ballAni.node.runAction(l);
        }
        var r = cc.delayTime(.8);
        var c = cc.fadeTo(.5, 255);
        var a = cc.callFunc(function () {
          t.ballbg.node.active = true;
          t.isJinLong = false;
          e && e();
        });
        t.mulRollNode.runAction(cc.sequence(r, c, a));
      }, 2.2);
    }
  };
  _ctor.prototype.resetRoll = function () {
    for (var e = 0; e < $JLDB_config.JLDB_config.w; ++e) {
      var t = this.rollNode.children[e];
      for (var o = 0; o < this.lineCount; ++o) {
        var i = t.getChildByName(o.toString());
        i.y = o * $JLDB_config.JLDB_config.gh - $JLDB_config.JLDB_config.gh / 2;
        i.zIndex = this.lineCount - o - 1;
        i.stopAllActions();
        i.getComponent($JLDB_item.JLDB_item).setBlur(false);
      }
    }
  };
  _ctor.prototype.quickStop = function () {
    if (!(this.isSpeed && !this.isFree || this.isFree)) {
      gAudio.playSound("sound/spinStopQuick");
      this.resetRoll();
      this.setResult();
      this.setMulResult();
      this.setFreeMulResult();
      this.rollEnd();
    }
  };
  _ctor.prototype.updateBtnState = function () {
    var e = u;
    var t = this.rollBtn.node.getChildByName("arrow");
    var o = this.rollBtn.node.getChildByName("arrow_gray");
    var i = this.rollBtn.node.getChildByName("arrow_blur");
    var n = this.rollBtn.node.getChildByName("arrow_blur_gray");
    t.active = o.active = i.active = n.active = false;
    var l = 0;
    if (this.btnState == e.idle) {
      l = 1.5;
      t.active = true;
      this.setOptBtnEnable(true);
      this.setGoldColor("roll_stop");
    } else if (this.btnState == e.roll) {
      l = 18;
      i.active = true;
      if (this.continousClick) {
        i.active = false;
        n.active = true;
      }
      this.setOptBtnEnable(false);
      this.setGoldColor("roll_begin");
    } else if (this.btnState == e.gray) {
      o.active = true;
      this.rollBtn.interactable = false;
      this.setOptBtnEnable(false);
      this.setGoldColor("roll_begin");
    }
    this.screenBtn.node.active = this.btnState == e.roll;
    t.angle -= l;
    o.angle -= l;
    i.angle -= l;
    n.angle -= l;
  };
  _ctor.prototype.playBtnStartAnim = function () {
    var e = this.rollBtn.node.getChildByName("click");
    e.active = true;
    var t = e.getComponent(sp.Skeleton);
    t.setAnimation(0, "start-button-boom", false);
    t.setCompleteListener(function () {
      t.setCompleteListener(null);
      e.active = false;
    });
  };
  _ctor.prototype.playAutoStartAnim = function () {};
  _ctor.prototype.itemStopAction = function (e) {
    var t = this;
    if (!this.rollOnStop[e]) {
      var o = this.rollSpeedIndex[e];
      this.rollOnStop[e] = true;
      if (this.preSpeed) {
        e == $JLDB_config.JLDB_config.w - 1 && gAudio.playSound("sound/spinStopQuick", b);
      } else if (o) {
        e < $JLDB_config.JLDB_config.w - 1 && gAudio.playSound("sound/spinStop", b);
      } else {
        gAudio.playSound("sound/spinStop", b);
      }
      var i = o ? .2 : .1;
      var n = this.rollNode.children[e];
      var l = function (l) {
        var c = n.getChildByName(l.toString());
        c.zIndex = r.lineCount - l - 1;
        var a = c.getComponent($JLDB_item.JLDB_item);
        var s = l * $JLDB_config.JLDB_config.gh - $JLDB_config.JLDB_config.gh / 2;
        o || (c.y = s);
        0 != l && l != r.lineCount - 1 || (c.active = false);
        var u = function () {
          var o = e == $JLDB_config.JLDB_config.w - 1;
          c.getComponent($JLDB_item.JLDB_item).setBlur(false);
          if (a.cardType == $JLDB_config.JLDB_config.item_type.baida && l > 0 && l < t.lineCount - 1) {
            gAudio.playSound("sound/wildSpawn", b);
            c.getComponent($JLDB_item.JLDB_item).playWildDownAnim(1);
          }
          l == t.lineCount - 2 && o && t.rollEnd();
        };
        if (r.preSpeed) {
          u();
        } else {
          var d = cc.moveTo(.1, cc.v2(c.x, c.y + 10));
          var h = cc.callFunc(function () {
            c.getComponent($JLDB_item.JLDB_item).setBlur(false);
          });
          var p = cc.moveTo(i, cc.v2(c.x, s));
          var f = cc.callFunc(function () {
            u();
          });
          var v = [d, h, p, f];
          o && (v = [p, f]);
          c.runAction(cc.sequence(v));
        }
      };
      var r = this;
      for (var c = 0; c < this.lineCount; ++c) {
        l(c);
      }
    }
  };
  _ctor.prototype.getOnSpeedIndex = function () {
    var e = this.rollOnSpeed.length;
    for (var t = 0; t < this.rollOnSpeed.length; ++t) {
      this.rollOnSpeed[t] && (e = t);
    }
    return e;
  };
  _ctor.prototype.update = function (e) {
    if (this.curGameState == s.roll) {
      var t = {};
      var o = this.getOnSpeedIndex();
      for (var i = 0; i < this.rollIndex; ++i) {
        var n = this.rollNode.children[i];
        var l = this.rollMoveSpeed[i];
        if (!this.rollOnStop[i]) {
          for (var r = 0; r < n.childrenCount; ++r) {
            (C = n.getChildByName(r.toString())).active = true;
            C.y -= l;
            var c = -$JLDB_config.JLDB_config.gh / 2 - 60;
            if (C.y < c) {
              if (this.rollStopIndex[i] && 0 == r) {
                if (i <= o) {
                  if (!(this.mulRollStopIndex || 1 != i)) {
                    this.mulRollStopIndex = true;
                    this.mulItemStopAction();
                  }
                  if (!(this.freeMulRollStopIndex || 1 != i)) {
                    this.freeMulRollStopIndex = true;
                    this.freeMulItemStopAction();
                  }
                  this.itemStopAction(i);
                  break;
                }
                t[i] = C;
              } else {
                t[i] = C;
              }
            }
          }
        }
      }
      for (var a in t) {
        i = Number(a);
        n = this.rollNode.children[i];
        var u = this.rollTopIndex[i];
        var d = n.getChildByName(u.toString());
        (C = t[i]).y = d.y + $JLDB_config.JLDB_config.gh;
        C.zIndex = d.zIndex - 1;
        var h = C.getComponent($JLDB_item.JLDB_item);
        if (++u > n.childrenCount - 1) {
          u = 0;
          if (!this.rollStopIndex[i]) {
            this.rollCircle[i]++;
            if (this.rollCircle[i] >= this.rollTotalCircle[i]) {
              this.rollStopIndex[i] = true;
              this.isJinLong && (this.rollStopIndex[i] = false);
            }
          }
        }
        this.rollTopIndex[i] = u;
        if (this.rollStopIndex[i] && u >= 0 && u < $JLDB_config.JLDB_config.h + this.testServer.showOther) {
          var p = this.testServer.resultMap[i][u];
          if (i > o) {
            h.randomType();
          } else {
            h.setType(p);
          }
        } else {
          h.randomType();
        }
      }
      for (i = 0; i < this.rollOnSpeed.length; ++i) {
        if (this.rollOnSpeed[i]) {
          this.rollMoveSpeed[i] -= this.offSpeed;
          this.rollMoveSpeed[i] < 6 && (this.rollMoveSpeed[i] = 6);
        }
      }
      var f = null;
      if (!this.mulRollOnStop) {
        for (i = 0; i < this.mulRollNode.childrenCount; i++) {
          (C = this.mulRollNode.getChildByName(i.toString())).x -= this.mulRollMoveSpeed;
          C.x < -195 && (this.mulRollStopIndex || (f = C));
        }
      }
      if (f && (u = this.mulRollTopIndex, (C = f).x = 152, ++u > this.mulRollNode.childrenCount - 1 && (u = 0), this.mulRollTopIndex = u, !this.mulRollStopIndex)) {
        var v = [2, 5, 10];
        var y = gHelper.random(0, 2);
        C.getComponent(cc.Sprite).spriteFrame = this.mulsFrame.getSpriteFrame(v[y].toString());
      }
      var C;
      var B = null;
      if (!this.freeMulRollOnStop) {
        for (i = 0; i < this.freeMulRollNode.childrenCount; i++) {
          (C = this.freeMulRollNode.getChildByName(i.toString())).x -= this.mulRollMoveSpeed;
          C.x < -290 && (this.freeMulRollStopIndex || (B = C));
        }
      }
      if (B) {
        u = this.freeMulRollTopIndex;
        (C = B).x = 250;
        ++u > this.freeMulRollNode.childrenCount - 1 && (u = 0);
        this.freeMulRollTopIndex = u;
        if (!this.freeMulRollStopIndex) {
          v = [2, 5, 10];
          y = gHelper.random(0, 2);
          C.getComponent(cc.Sprite).spriteFrame = this.mulsFrame.getSpriteFrame(v[y].toString());
        }
      }
    }
    this.updateBtnState();
    this.updateLongIdle(e);
  };
  _ctor.prototype.mulItemStopAction = function () {
    if (!this.mulRollOnStop) {
      this.mulRollOnStop = true;
      var e = [-152, 0, 152];
      var t = this.testServer.curResult.map_double;
      var o = 2 == t.length ? 76 : 0;
      for (var i = 0; i < this.mulRollNode.childrenCount; ++i) {
        var n = this.mulRollNode.getChildByName(i.toString());
        var l = e[i] + o;
        n.x = l;
        if (1 == t.length && 1 == i) {
          n.getComponent(cc.Sprite).spriteFrame = this.mulsFrame.getSpriteFrame(t[0].toString());
        } else if (2 == t.length) {
          if (0 == i) {
            n.getComponent(cc.Sprite).spriteFrame = this.mulsFrame.getSpriteFrame(t[0].toString());
          } else {
            1 == i && (n.getComponent(cc.Sprite).spriteFrame = this.mulsFrame.getSpriteFrame(t[1].toString()));
          }
        }
        var r = [cc.moveTo(.1, cc.v2(n.x - 10, n.y)), cc.moveTo(.1, cc.v2(n.x, n.y))];
        n.runAction(cc.sequence(r));
      }
    }
  };
  _ctor.prototype.freeMulItemStopAction = function () {
    if (!this.freeMulRollOnStop) {
      this.freeMulRollOnStop = true;
      var e = [-250, -125, 0, 125, 250];
      var t = this.testServer.curResult.map_double;
      var o = 4 == t.length ? 60 : 0;
      for (var i = 0; i < this.freeMulRollNode.childrenCount; ++i) {
        var n = this.freeMulRollNode.getChildByName(i.toString());
        var l = e[i] + o;
        n.x = l;
        if (3 == t.length && i > 0 && i < 4) {
          n.getComponent(cc.Sprite).spriteFrame = this.mulsFrame.getSpriteFrame(t[i - 1].toString());
        } else {
          4 == t.length && i < 4 && (n.getComponent(cc.Sprite).spriteFrame = this.mulsFrame.getSpriteFrame(t[i].toString()));
        }
        var r = [cc.moveTo(.1, cc.v2(n.x - 10, n.y)), cc.moveTo(.1, cc.v2(n.x, n.y))];
        n.runAction(cc.sequence(r));
      }
    }
  };
  _ctor.prototype.checkQuickStop = function () {
    if (!this.needQuickStop && this.allOnRoll) {
      this.needQuickStop = true;
      this.curGameState == s.roll && this.quickStop();
    }
  };
  _ctor.prototype.showFreeView = function (e) {
    var t = this;
    gAudio.playMusic("sound/bgm_fs_loop", b);
    gAudio.playSound("sound/bgmFsIntro", b);
    this.freeView.active = true;
    this.freeView.opacity = 255;
    this.freemask.active = true;
    this.freemask.opacity = 0;
    this.freemask.runAction(cc.fadeTo(.2, 255));
    var o = this.freeView.getChildByName("mid");
    o.opacity = 0;
    o.scale = 0;
    var i = cc.fadeTo(.2, 255);
    var n = cc.scaleTo(.2, 1);
    o.runAction(cc.spawn(i, n));
    var l = cc.delayTime(.2);
    var r = cc.callFunc(function () {
      t.freeBottomCount.active = true;
      t.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = t.freeCount.toString();
      t.freeBottomCount.getChildByName("count").active = true;
      t.freeBottomCount.getChildByName("remaining_fs").active = true;
      t.freeBottomCount.getChildByName("last_fs").active = false;
      t.hypeState = false;
      t.rollBtn.node.active = false;
      t.autoBtn.node.active = false;
      t.optBtns.active = false;
      t.autoCount <= 0 && (t.isAutoRoll = false);
      for (var e = 0; e < t.freeNodes.length; e++) {
        t.freeNodes[e].active = true;
      }
      t.normalMulNode.x = 0;
      t.normalMulNode.y = 0;
    });
    var c = cc.delayTime(2);
    var a = cc.callFunc(function () {
      var e = cc.moveTo(.2, 0, 27);
      t.midNode.runAction(e);
      var i = cc.fadeTo(.2, 0);
      o.runAction(i);
      var n = cc.fadeTo(.2, 0);
      var l = cc.callFunc(function () {
        t.dengAni.node.active = false;
      });
      t.dengAni.node.runAction(cc.sequence(n, l));
    });
    var s = cc.delayTime(0);
    var u = cc.callFunc(function () {
      t.freeSureBtnCall(e);
    });
    var d = cc.sequence(l, r, c, a, s, u);
    this.freeView.stopAllActions();
    this.freeView.runAction(d);
  };
  _ctor.prototype.freeSureBtnCall = function (e) {
    var t = this;
    if (!this.onFreeFade) {
      this.onFreeFade = true;
      var o = cc.fadeTo(.3, 0);
      var i = cc.callFunc(function () {
        t.freeView.active = false;
        t.onFreeFade = false;
        t.freemask.active = false;
        t.showTopMul(e);
      });
      this.freeView.stopAllActions();
      this.freeView.runAction(cc.sequence(o, i));
      this.freemask.runAction(cc.fadeTo(.3, 0));
    }
  };
  _ctor.prototype.showTopMul = function (e) {
    var t = this;
    this.freeMulNode.active = true;
    var o = this.freeMulNode.getChildByName("bg");
    this.freeMulNode.getChildByName("bg0").active = false;
    o.getComponent(sp.Skeleton).setAnimation(0, "bs-icon-boo", false);
    var i = this.freeMulNode.getChildByName("roll");
    var n = this.freeMulNode.getChildByName("bns_mtp_mask1");
    var l = this.freeMulNode.getChildByName("bns_mtp_mask2");
    i.active = false;
    n.active = false;
    l.active = false;
    this.scheduleOnce(function () {
      i.active = true;
      n.active = true;
      l.active = true;
      t.scheduleOnce(function () {
        t.banqiu.node.active = true;
        t.banqiu.setAnimation(0, "ban-qiu-start", false);
        t.banqiu.setCompleteListener(function () {
          t.banqiu.setCompleteListener(null);
          t.banqiu.setAnimation(0, "ban-qiu-loop", true);
        });
      }, .8);
      t.normalLong.node.active = false;
      t.normalLong.node.opacity = 255;
      t.longState = "idle";
      t.normalLong.setAnimation(0, "idle", true);
      t.freeLongB.node.active = true;
      t.freeLongB.setAnimation(0, "_seq", false);
      t.freeLongB.setCompleteListener(function () {
        t.freeLongB.setCompleteListener(null);
        t.freeLongB.node.active = true;
        t.freeLongF.node.active = true;
        t.freeLongB.setAnimation(0, "idle", true);
        t.freeLongF.setAnimation(0, "idle", true);
        t.freeCount--;
        t.setFreeTime(t.freeCount);
        setTimeout(function () {
          t.isJinLong = false;
          e && e();
        }, 1500);
      });
      t.freeLongF.node.active = true;
      t.freeLongF.setAnimation(0, "_seq", false);
    }, .2);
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
    this.freeResult.active = true;
    this.freeResult.opacity = 0;
    this.freeResult.getChildByName("bg").active = false;
    this.scheduleOnce(function () {
      t.freeResult.getChildByName("bg").active = true;
    }, 1);
    if (e > 0) {
      this.BigPrize = true;
      gAudio.playSound("sound/bgm_totalwin_main", b);
      gAudio.pauseMusic();
      var o = cc.fadeTo(.3, 255);
      var i = this.freeResult.getChildByName("sure");
      i.active = false;
      var n = this.freeResult.getChildByName("btn_anim");
      n.active = false;
      var l = this.freeResult.getChildByName("btn_anim2");
      l.active = false;
      var r = this.freeResult.getChildByName("light");
      r.active = false;
      var c = this.freeResult.getChildByName("tw");
      c.scale = 1;
      var a = cc.scaleTo(.3, 1.1);
      var d = cc.scaleTo(.2, 1);
      c.runAction(cc.sequence(a, d));
      var p = cc.callFunc(function () {
        t.freeBottomCount.active = false;
        t.freeBottomCount.getChildByName("count").active = false;
        t.freeBottomCount.getChildByName("remaining_fs").active = false;
        t.freeBottomCount.getChildByName("last_fs").active = false;
        t.banqiu.node.active = false;
        t.normalMulNode.active = true;
        t.freeMulNode.active = false;
        t.midNode.y = 307;
        t.midNode.scale = 1;
        t.node.getChildByName("bg").scale = 1;
        for (var o = 0; o < t.freeNodes.length; o++) {
          t.freeNodes[o].active = false;
        }
        t.setNormalLongAnim("idle", true);
        t.setFreeLongAnim("");
        if (t.isAutoRoll) {
          t.autoBtn.node.active = true;
        } else {
          t.rollBtn.node.active = true;
          t.setOptBtnEnable(true);
          t.btnState = u.idle;
        }
        t.curGameState = s.ready;
        t.rollBtn.interactable = true;
        t.optBtns.active = true;
        t.ballbg.node.active = true;
        t.ball.node.active = true;
        t.ballbg.setAnimation(0, "discoball-loop-bg", true);
        t.ball.setAnimation(0, "discoball-loop", true);
        y.play(0, e / t.testServer.goldRate, 5.5);
        y.endCall = function () {
          gAudio.stopSound("sound/bgm_totalwin_main");
          gAudio.playSound("sound/bgm_totalwin_end", b);
          t.onFreeResult = true;
          n.active = true;
          i.active = true;
          n.getComponent(sp.Skeleton).setAnimation(0, "mf-js-txt-start", false);
          g.setAnimation(0, "mf-js-start-stop", false);
          g.setCompleteListener(function () {
            g.setCompleteListener(null);
            g.setAnimation(0, "mf-js-start-loop", true);
          });
          r.active = true;
          var o = r.getComponent(sp.Skeleton);
          o.setAnimation(0, "mf-js-stop-glow", false);
          o.setCompleteListener(function () {
            o.setCompleteListener(null);
            r.active = false;
          });
          gAudio.resumeMusic();
          gAudio.playMusic("sound/bgm_mg_loop", b);
          var c = l.getComponent(sp.Skeleton);
          i.off(cc.Node.EventType.MOUSE_ENTER);
          i.on(cc.Node.EventType.MOUSE_ENTER, function () {
            l.active = true;
            c.setAnimation(0, "mf-js-xuanzhong", true);
          }, t);
          i.off(cc.Node.EventType.MOUSE_LEAVE);
          i.on(cc.Node.EventType.MOUSE_LEAVE, function () {
            l.active = false;
          }, t);
          var a = cc.delayTime(8);
          var s = cc.callFunc(function () {
            t.resultSureBtnCall(e);
          });
          i.runAction(cc.sequence(a, s));
        };
      });
      var m = cc.sequence(o, p);
      this.freeResult.stopAllActions();
      this.freeResult.runAction(m);
      var g = this.freeResult.getChildByName("bg_anim").getComponent(sp.Skeleton);
      g.setAnimation(0, "mf-js-start", false);
      g.setCompleteListener(function () {
        g.setCompleteListener(null);
        g.setAnimation(0, "mf-js-start-loop", true);
      });
      var f = this.freeResult.getChildByName("lizi");
      f.active = true;
      f.getComponent(sp.Skeleton).setAnimation(0, "js-lizi", false);
      var v = this.freeResult.getChildByName("count");
      v.getComponent(cc.Label).string = "0.00";
      var y = v.getComponent($GoldRoll.GoldRoll);
    } else {
      this.freeBottomCount.active = false;
      this.freeBottomCount.getChildByName("count").active = false;
      this.freeBottomCount.getChildByName("remaining_fs").active = false;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      this.setNormalLongAnim("idle", true);
      this.setFreeLongAnim("");
      this.banqiu.node.active = false;
      this.normalMulNode.active = true;
      this.freeMulNode.active = false;
      this.midNode.y = 307;
      this.midNode.scale = 1;
      this.node.getChildByName("bg").scale = 1;
      for (var C = 0; C < this.freeNodes.length; C++) {
        this.freeNodes[C].active = false;
      }
      if (this.isAutoRoll) {
        this.autoBtn.node.active = true;
      } else {
        this.rollBtn.node.active = true;
        this.setOptBtnEnable(true);
        this.btnState = u.idle;
      }
      this.curGameState = s.ready;
      this.rollBtn.interactable = true;
      this.optBtns.active = true;
      this.ballbg.node.active = true;
      this.ball.node.active = true;
      this.ballbg.setAnimation(0, "discoball-loop-bg", true);
      this.ball.setAnimation(0, "discoball-loop", true);
      this.resultSureBtnCall(e);
    }
  };
  _ctor.prototype.resultSureBtnCall = function (e) {
    var t = this;
    if (!this.onResultFade) {
      this.onResultFade = true;
      this.isFree = false;
      var o = this.freeResult.getChildByName("btn_anim");
      o.active = false;
      if (e <= 0) {
        o.active = false;
        var i = cc.fadeTo(0, 0);
        var n = cc.callFunc(function () {
          t.freeResult.active = false;
          t.onResultFade = false;
          t.unscheduleAllCallbacks();
          t.isFree = false;
          t.freeCount = 0;
          t.freeWinCount = 0;
          t.onFreeResult = false;
          gAudio.resumeMusic();
          gAudio.playMusic("sound/bgm_mg_loop", b);
          t.hypeState = false;
          if (t.autoCount > 0) {
            t.enableAutoBtnAnim(true);
            t.isAutoRoll = true;
            t.autoCount--;
            t.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = t.autoCount.toString();
            t.rollBegin();
          }
        });
        this.freeResult.stopAllActions();
        this.freeResult.runAction(cc.sequence(i, n));
      } else {
        gAudio.playSound("sound/uiCollect", b);
        o.active = true;
        var l = o.getComponent(sp.Skeleton);
        l.setAnimation(0, "mf-js-stop", false);
        l.setCompleteListener(function () {
          l.setCompleteListener(null);
          var e = cc.fadeTo(.2, 0);
          var o = cc.callFunc(function () {
            t.freeResult.active = false;
            t.onResultFade = false;
            t.unscheduleAllCallbacks();
            t.isFree = false;
            t.freeCount = 0;
            t.onFreeResult = false;
            t.hypeState = false;
            if (t.autoCount > 0) {
              t.freeTotalGet = 0;
              t.enableAutoBtnAnim(true);
              t.isAutoRoll = true;
              t.autoCount--;
              t.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = t.autoCount.toString();
              t.rollBegin();
            } else {
              t.showWinCount("total", t.freeTotalGet, function () {
                t.freeTotalGet = 0;
              }, false, false);
            }
          });
          t.freeResult.stopAllActions();
          t.freeResult.runAction(cc.sequence(e, o));
        });
      }
    }
  };
  _ctor.prototype.freeResultBtnCall = function () {
    var e = this;
    if (!this.onFreeResult) {
      gAudio.stopSound("sound/bgm_totalwin_main");
      gAudio.playSound("sound/bgm_totalwin_end", b);
      gAudio.resumeMusic();
      gAudio.playMusic("sound/bgm_mg_loop", b);
      this.onFreeResult = true;
      var t = this.freeTotalGet;
      var o = this.freeResult.getChildByName("sure");
      var i = this.freeResult.getChildByName("btn_anim");
      var n = this.freeResult.getChildByName("count");
      var l = this.freeResult.getChildByName("bg_anim").getComponent(sp.Skeleton);
      var r = n.getComponent($GoldRoll.GoldRoll);
      r.getComponent($GoldRoll.GoldRoll).pause();
      r.getComponent(cc.Label).string = t.toFixed(2);
      i.active = true;
      o.active = true;
      i.getComponent(sp.Skeleton).setAnimation(0, "mf-js-txt-start", false);
      l.setAnimation(0, "mf-js-start-stop", false);
      l.setCompleteListener(function () {
        l.setCompleteListener(null);
        l.setAnimation(0, "mf-js-start-loop", true);
      });
      var c = this.freeResult.getChildByName("light");
      c.active = true;
      var a = c.getComponent(sp.Skeleton);
      a.setAnimation(0, "mf-js-stop-glow", false);
      a.setCompleteListener(function () {
        a.setCompleteListener(null);
        c.active = false;
      });
      var s = this.freeResult.getChildByName("btn_anim2");
      s.active = false;
      var u = s.getComponent(sp.Skeleton);
      o.off(cc.Node.EventType.MOUSE_ENTER);
      o.on(cc.Node.EventType.MOUSE_ENTER, function () {
        s.active = true;
        u.setAnimation(0, "mf-js-xuanzhong", true);
      }, this);
      o.off(cc.Node.EventType.MOUSE_LEAVE);
      o.on(cc.Node.EventType.MOUSE_LEAVE, function () {
        s.active = false;
      }, this);
      var d = cc.delayTime(8);
      var p = cc.callFunc(function () {
        e.resultSureBtnCall(t);
      });
      o.runAction(cc.sequence(d, p));
    }
  };
  _ctor.prototype.setResult = function (e) {
    undefined === e && (e = true);
    var t = this.testServer;
    var o = t.resultMap;
    for (var i = 0; i < $JLDB_config.JLDB_config.w; ++i) {
      var n = this.rollNode.children[i];
      for (var l = 0; l < $JLDB_config.JLDB_config.h + t.showOther; ++l) {
        (a = n.getChildByName(l.toString())).zIndex = this.lineCount - l - 1;
        var r = o[i][l];
        (c = a.getComponent($JLDB_item.JLDB_item)).reset();
        c.setType(r);
        e && l > 0 && l < $JLDB_config.JLDB_config.h + t.showOther - 1 && c.playWildDownAnim(1);
      }
    }
    for (i = 0; i < $JLDB_config.JLDB_config.w * this.lineCount; i++) {
      var c;
      var a = this.resultNode.getChildByName(i.toString());
      var s = Math.floor(i / this.lineCount);
      var u = i % this.lineCount;
      r = o[s][u];
      (c = a.getComponent($JLDB_item.JLDB_item)).setType(r);
    }
  };
  _ctor.prototype.setResultNode = function () {
    var e = this.testServer.resultMap;
    for (var t = 0; t < $JLDB_config.JLDB_config.w * this.lineCount; t++) {
      var o = this.resultNode.getChildByName(t.toString());
      var i = Math.floor(t / this.lineCount);
      var n = t % this.lineCount;
      var l = e[i][n];
      o.getComponent($JLDB_item.JLDB_item).setType(l);
    }
  };
  _ctor.prototype.setMulResult = function (e) {
    var t = [2, 5, 10];
    var o = e || this.testServer.curResult.map_double;
    var i = [-152, 0, 152];
    var n = 2 == o.length ? 76 : 0;
    for (var l = 0; l < this.mulRollNode.childrenCount; l++) {
      var r = gHelper.random(0, 2);
      var c = this.mulRollNode.getChildByName(l.toString());
      c.x = i[l] + n;
      if (1 == o.length && 1 == l) {
        c.getComponent(cc.Sprite).spriteFrame = this.mulsFrame.getSpriteFrame(o[0].toString());
      } else if (2 == o.length) {
        c.getComponent(cc.Sprite).spriteFrame = 0 == l ? this.mulsFrame.getSpriteFrame(o[0].toString()) : 1 == l ? this.mulsFrame.getSpriteFrame(o[1].toString()) : this.mulsFrame.getSpriteFrame(t[r].toString());
      } else {
        c.getComponent(cc.Sprite).spriteFrame = this.mulsFrame.getSpriteFrame(t[r].toString());
      }
    }
  };
  _ctor.prototype.setFreeMulResult = function (e) {
    var t = e || this.testServer.curResult.map_double;
    var o = [-250, -125, 0, 125, 250];
    var i = 4 == t.length ? 60 : 0;
    for (var n = 0; n < this.freeMulRollNode.childrenCount; n++) {
      this.freeMulRollNode.getChildByName(n.toString()).x = o[n] + i;
    }
    if (3 == t.length) {
      for (n = 1; n < this.freeMulRollNode.childrenCount - 1; n++) {
        this.freeMulRollNode.getChildByName(n.toString()).getComponent(cc.Sprite).spriteFrame = this.mulsFrame.getSpriteFrame(t[n - 1].toString());
      }
    } else if (4 == t.length) {
      for (n = 0; n < this.freeMulRollNode.childrenCount - 1; n++) {
        this.freeMulRollNode.getChildByName(n.toString()).getComponent(cc.Sprite).spriteFrame = this.mulsFrame.getSpriteFrame(t[n].toString());
      }
    }
  };
  _ctor.prototype.enableResultNode = function (e) {
    for (var t = 0; t < $JLDB_config.JLDB_config.w * this.lineCount; t++) {
      var o = this.resultNode.getChildByName(t.toString());
      o.active = e;
      o.getComponent($JLDB_item.JLDB_item).setWildColor(cc.color(255, 255, 255));
    }
  };
  _ctor.prototype.enableRollNode = function (e, t) {
    var o = t ? 1 : 0;
    for (var i = 0; i < $JLDB_config.JLDB_config.w; ++i) {
      var n = this.rollNode.children[i];
      for (var l = o; l < this.lineCount - o; ++l) {
        var r = n.getChildByName(l.toString());
        r.active = e;
        r.getComponent($JLDB_item.JLDB_item).reset();
      }
    }
  };
  _ctor.prototype.rollEnd = function () {
    var e = this;
    this.curSoundDelay = 4;
    this.soundIndex = 1;
    gAudio.stopSound("sound/spinActiveLoop");
    this.setResultNode();
    this.curGameState = s.remove;
    this.allOnRoll = false;
    this.needQuickStop = false;
    this.node.stopAllActions();
    this.btnState = u.gray;
    this.flyCoinAni(function () {
      e.showResult();
    });
  };
  _ctor.prototype.flyCoinAni = function (e) {
    var t = this;
    if (this.testServer.getTotalWin() > 0 || this.isFree) {
      e && e();
    } else {
      var o = false;
      var i = 0;
      for (var n = 0; n < $JLDB_config.JLDB_config.w; ++n) {
        var l = this.rollNode.children[n];
        var r = function (e) {
          var r = l.getChildByName(e.toString());
          var a = c.resultNode.getChildByName((n * c.lineCount + e).toString());
          var s = r.getComponent($JLDB_item.JLDB_item);
          var u = a.getComponent($JLDB_item.JLDB_item);
          if (s.cardType == $JLDB_config.JLDB_config.item_type.baida) {
            var d = cc.instantiate(c.coinNode);
            var h = a.convertToWorldSpaceAR(cc.v2(0, 0));
            var p = c.node.convertToNodeSpaceAR(h);
            var f = c.ball.node.convertToWorldSpaceAR(cc.v2(0, 0));
            var v = c.node.convertToNodeSpaceAR(f);
            d.active = true;
            d.parent = c.node;
            d.x = p.x;
            d.y = p.y;
            d.zIndex = 1111;
            d.opacity = 0;
            d.getComponent(cc.ParticleSystem).resetSystem();
            r.active = false;
            a.active = true;
            u.reset();
            u.setType($JLDB_config.JLDB_config.item_type.baida);
            var y = cc.delayTime(.2 + .1 * i);
            var C = cc.callFunc(function () {
              t.playNormalLongAnim(["wild_collect", "idle"]);
              u.playCollectAni();
              gAudio.playSound("sound/luckFly", b);
              d.opacity = 255;
            });
            var B = cc.moveTo(.3, v).easing(cc.easeOut(1));
            var S = cc.callFunc(function () {
              gAudio.playSound("sound/luckReach", b);
              if (t.ball.node.scale < 1.25) {
                var e = t.ball.node.scale + .05;
                t.ballAni2.node.scale = e;
                t.ball.node.runAction(cc.scaleTo(.1, e));
                t.balllizi.node.active = true;
                t.balllizi.setAnimation(0, "discoball-lizi", true);
                t.ballAni.node.x = -155;
                t.ballAni.node.y = -139;
              }
              t.ballAni2.node.active = true;
              t.ballAni2.setAnimation(0, "boom", false);
              t.ballAni2.setCompleteListener(function () {
                t.ballAni2.setCompleteListener(null);
                t.ballAni2.node.active = false;
                if (t.ball.node.scale >= 1.15) {
                  t.ballAni.node.active = true;
                  t.ballAni.setAnimation(0, "boom-loop", true);
                }
              });
            });
            var _ = cc.delayTime(.2);
            var N = cc.callFunc(function () {
              d.destroy();
            });
            d.runAction(cc.sequence(y, C, B, S, _, N));
            o = true;
            i++;
          }
        };
        var c = this;
        for (var a = 1; a < this.lineCount - 1; ++a) {
          r(a);
        }
      }
      if (o) {
        var s = .1 * i + .7;
        this.scheduleOnce(function () {
          e && e();
        }, s);
      } else {
        e && e();
      }
    }
  };
  _ctor.prototype.showResult = function (e) {
    var t = this;
    undefined === e && (e = false);
    this.curGameState = s.result;
    var o = function () {
      t.testServer.clear();
      if (t.isFree) {
        if (t.freeCount > 0) {
          t.curGameState = s.ready;
          t.freeCount--;
          t.setFreeTime(t.freeCount);
          t.rollBegin();
        } else {
          t.scheduleOnce(function () {
            t.showFreeResult(t.freeTotalGet);
          }, .5);
        }
      } else {
        t.curGameState = s.ready;
        if (t.autoCount > 0) {
          t.autoCount--;
          t.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = t.autoCount.toString();
          t.setAutoCountScale();
          t.rollBegin();
        } else {
          t.btnState = u.idle;
          t.rollBtn.interactable = true;
          t.rollBtn.node.active = true;
          if (t.autoBtn.node.active) {
            t.isAutoRoll = false;
            t.autoStopClick();
          }
        }
      }
    };
    this.myGold = this.testServer.curResult.user_gold;
    var i = this.testServer.curResult;
    this.freeCount = i.free;
    console.log("免费信息:", this.freeCount);
    var n = this.testServer.getTotalWin();
    if (n > 0) {
      var l = this.testServer.curResult.map_double;
      if (this.isFree) {
        this.freeWinCount++;
        if (4 == l.length) {
          this.curMul = l[1] + l[2];
        } else {
          this.curMul = l[0] + l[1] + l[2];
        }
      } else {
        for (var r = 0; r < l.length; r++) {
          this.curMul += l[r];
        }
      }
      this.drawLine();
      this.showWinCount("cur", n / (this.curMul > 1 ? this.curMul : 1), function () {
        t.playWinAnimPop(n, function (i) {
          if (i) {
            t.showWinCount("total", n, function () {
              t.setGoldNum(a.bag, t.testServer.curResult.user_gold, true);
              if (t.isFree) {
                t.freeTotalGet += n;
                t.setGoldNum(a.get, t.freeTotalGet, true);
              } else {
                t.setGoldNum(a.get, n, true);
              }
              t.scheduleOnce(o, 1.2);
            }, !e, true);
          } else if (t.curMul > 1 || n / t.curBet >= 5) {
            t.showWinCount("total", n, function () {
              t.setGoldNum(a.bag, t.testServer.curResult.user_gold, true);
              if (t.isFree) {
                t.freeTotalGet += n;
                t.setGoldNum(a.get, t.freeTotalGet, true);
              } else {
                t.setGoldNum(a.get, n, true);
              }
              t.scheduleOnce(o, 1.2);
            }, !e);
          } else {
            t.setGoldNum(a.bag, t.testServer.curResult.user_gold, true);
            if (t.isFree) {
              t.freeTotalGet += n;
              t.setGoldNum(a.get, t.freeTotalGet, true);
            } else {
              t.setGoldNum(a.get, n, true);
            }
            t.scheduleOnce(o, .8);
          }
        }, e);
      }, !e);
    } else {
      this.scheduleOnce(o, .3);
    }
  };
  _ctor.prototype.drawLine = function () {
    var e = this.testServer.curResult.line;
    var t = Object.keys(e);
    if (e && 0 != t.length) {
      this.rewardMask.active = true;
      this.rewardMask.opacity = 0;
      this.rewardMask.runAction(cc.fadeTo(.2, 170));
      if (0 != this.autoCount || this.isFree) {
        this.showAllLine();
      } else {
        this.isShowLine = true;
        this.curLine = t.length;
        this.draw();
      }
    }
  };
  _ctor.prototype.draw = function () {
    var e = this;
    if (this.isShowLine) {
      gAudio.playSound("sound/payoutLine", b);
      var t = this.testServer.curResult.line;
      var o = Object.keys(t);
      if (this.curLine < o.length) {
        this.showOneLine();
        this.curLine++;
      } else if (this.curLine == o.length) {
        this.showAllLine();
        this.curLine = 0;
      }
      if (this.isShowLine) {
        var i = cc.delayTime(2);
        var n = cc.callFunc(function () {
          e.draw();
        });
        this.resultNode.stopAllActions();
        this.resultNode.runAction(cc.sequence(i, n));
      }
    }
  };
  _ctor.prototype.hideLine = function () {
    for (var e = 0; e < this.lineIdNode.childrenCount; e++) {
      this.showLineID(e + 1, false);
    }
  };
  _ctor.prototype.showLineID = function (e, t) {
    var o = this.lineIdNode.getChildByName(e.toString());
    o.active = t;
    if (t) {
      var i = "0" + e;
      var n = o.getChildByName("ani");
      n.active = true;
      n.getComponent(sp.Skeleton).setAnimation(0, i, true);
    }
  };
  _ctor.prototype.showAllLine = function () {
    var e = this.testServer.curResult.line;
    var t = Object.keys(e);
    this.hideLine();
    this.enableResultNode(false);
    for (var o = 0; o < $JLDB_config.JLDB_config.w; ++o) {
      var i = this.rollNode.children[o];
      for (var n = 1; n < this.lineCount - 1; ++n) {
        (d = i.getChildByName(n.toString())).active = true;
        (r = d.getComponent($JLDB_item.JLDB_item)).cardType == $JLDB_config.JLDB_config.item_type.baida && r.playWildDownAnim(2);
      }
    }
    for (o = 0; o < $JLDB_config.JLDB_config.w; ++o) {
      var l = this.rollNode.children[o];
      for (n = 1; n < this.lineCount - 1; ++n) {
        if ((h = l.getChildByName(n.toString())).getComponent($JLDB_item.JLDB_item).cardType == $JLDB_config.JLDB_config.item_type.baida) {
          var r = (d = this.resultNode.getChildByName((o * this.lineCount + n).toString())).getComponent($JLDB_item.JLDB_item);
          h.active = false;
          d.active = true;
          d.zIndex = 2;
          r.playWildDownAnim(2);
          r.showIdle();
          r.setWildColor(cc.color(115, 115, 115));
        }
      }
    }
    for (o = 0; o < t.length; o++) {
      var c = Number(t[o]) + 1;
      this.showLineID(c, true);
      var a = $JLDB_config.JLDB_config.line[Number(t[o])];
      for (var s = 0; s < $JLDB_config.JLDB_config.w; s++) {
        l = this.rollNode.children[s];
        for (var u = 1; u < l.childrenCount - 1; u++) {
          if (u == a[s] + 1) {
            var d;
            var h;
            r = (d = this.resultNode.getChildByName((s * this.lineCount + u).toString())).getComponent($JLDB_item.JLDB_item);
            d.active = true;
            d.zIndex = 9;
            r.cardType == $JLDB_config.JLDB_config.item_type.baida && (d.zIndex = 99);
            r.playLineAni();
            r.setWildColor(cc.color(255, 255, 255));
            (h = l.getChildByName(u.toString())).active = false;
          }
        }
      }
    }
  };
  _ctor.prototype.showOneLine = function () {
    var e = this.testServer.curResult.line;
    var t = Object.keys(e);
    this.hideLine();
    this.enableResultNode(false);
    var o = Number(t[this.curLine]) + 1;
    var i = $JLDB_config.JLDB_config.line[Number(t[this.curLine])];
    this.showLineID(o, true);
    for (var n = 0; n < $JLDB_config.JLDB_config.w; ++n) {
      var l = this.rollNode.children[n];
      for (var r = 1; r < this.lineCount - 1; ++r) {
        (u = l.getChildByName(r.toString())).active = true;
        (a = u.getComponent($JLDB_item.JLDB_item)).cardType == $JLDB_config.JLDB_config.item_type.baida && a.playWildDownAnim(2);
      }
    }
    for (n = 0; n < $JLDB_config.JLDB_config.w; ++n) {
      var c = this.rollNode.children[n];
      for (r = 1; r < this.lineCount - 1; ++r) {
        if ((d = c.getChildByName(r.toString())).getComponent($JLDB_item.JLDB_item).cardType == $JLDB_config.JLDB_config.item_type.baida) {
          var a = (u = this.resultNode.getChildByName((n * this.lineCount + r).toString())).getComponent($JLDB_item.JLDB_item);
          d.active = false;
          u.active = true;
          u.zIndex = 2;
          a.playWildDownAnim(2);
          a.showIdle();
          a.setWildColor(cc.color(115, 115, 115));
        }
      }
    }
    var s = this.testServer.curResult.score[Number(t[this.curLine])];
    for (n = 0; n < $JLDB_config.JLDB_config.w; n++) {
      c = this.rollNode.children[n];
      for (r = 1; r < c.childrenCount - 1; r++) {
        if (r == i[n] + 1) {
          var u;
          var d;
          a = (u = this.resultNode.getChildByName((n * this.lineCount + r).toString())).getComponent($JLDB_item.JLDB_item);
          u.active = true;
          u.zIndex = 9;
          a.cardType == $JLDB_config.JLDB_config.item_type.baida && (u.zIndex = 99);
          a.setWildColor(cc.color(255, 255, 255));
          (d = c.getChildByName(r.toString())).active = false;
          var h = 0;
          1 == n && (h = s);
          a.playLineAni(h);
        }
      }
    }
  };
  _ctor.prototype.playWinAnimPop = function (e, t, o) {
    var i = this;
    undefined === o && (o = false);
    if (o) {
      t(false);
    } else {
      this.bigWinView.getComponent($JLDB_BigWin.JLDB_BigWin).endListener = t;
      var n = this.testServer.goldRate;
      this.bigWinView.getComponent($JLDB_BigWin.JLDB_BigWin).play(e / n, this.curBet / n);
      this.isFree && this.hypeState && this.scheduleOnce(function () {
        i.playFreeLongAnim(["hype_idle2", "hype_idle"]);
      }, 1);
    }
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
    var l = e.parent.getBoundingBox().width;
    if (n < l) {
      e.anchorX = .5;
      e.x = l / 2;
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
      e.x = 31;
      var r = cc.delayTime(2);
      var c = cc.moveTo(n / l * 6, cc.v2(-n - 20, 0));
      var a = cc.callFunc(function () {
        t.midTipShowIndex++;
        if (t.midTipShowIndex >= t.midTips.childrenCount) {
          t.midTipShowIndex = 0;
          t.randomTipShowIndex();
        }
        t.playMidTips();
      });
      e.runAction(cc.sequence(r, c, a));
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
        this.btnState == u.roll && (this.continousClick = true);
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
        if (this.isAutoRoll || this.curGameState == s.roll || this.curGameState == s.remove) {
          break;
        }
        this.curBet = this.testServer.getNextBet(this.curBet, false);
        this.setGoldNum(a.bet, this.curBet);
        this.goldScaleAnim(this.goldInfo.getChildByName("bet").getChildByName("num"), this.curBet);
        this.testServer.curBetStage <= 0 && this.showTips("最小投注");
        break;
      case "add_bet":
        if (this.isAutoRoll || this.curGameState == s.roll || this.curGameState == s.remove) {
          break;
        }
        this.curBet = this.testServer.getNextBet(this.curBet, true);
        this.setGoldNum(a.bet, this.curBet);
        this.goldScaleAnim(this.goldInfo.getChildByName("bet").getChildByName("num"), this.curBet);
        this.testServer.curBetStage >= this.testServer.betCount.length - 1 && this.showTips("最大投注");
        break;
      case "auto":
        if (this.isAutoRoll || this.isFree || this.curGameState == s.remove) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        this.autoCount = 0;
        gUI.showLayer(gConfig.layer.auto, {
          color: $JLDB_config.JLDB_config.theme_color,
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
        if (this.curGameState == s.roll || this.curGameState == s.remove) {
          break;
        }
        gAudio.playSound("sound/slider_effect");
        gUI.showLayer(gConfig.layer.balance, {
          gold: (this.myGold / this.testServer.goldRate).toFixed(2),
          color: $JLDB_config.JLDB_config.theme_color
        });
        break;
      case "show_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("menu");
        break;
      case "quit":
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.quit_game, $JLDB_config.JLDB_config.theme_color);
        break;
      case "betsel_open":
        if (this.isFree || this.isAutoRoll) {
          break;
        }
        if (this.curGameState == s.roll || this.curGameState == s.remove) {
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
          color: $JLDB_config.JLDB_config.theme_color,
          title3: "基础投注",
          sure: function (e) {
            o.curBet = e.total;
            o.setGoldNum(a.bet, e.total);
            o.goldScaleAnim(o.goldInfo.getChildByName("bet").getChildByName("num"), e.total, true);
          }
        });
        break;
      case "sound":
        gAudio.playSound("sound/menu_icon_press");
        var n = gAudio.getMusicVolume();
        var l = gAudio.getSoundVolume();
        var r = Boolean(n);
        var c = Boolean(l);
        gAudio.setMusicVolume(r ? 0 : 1);
        gAudio.setSoundVolume(c ? 0 : 1);
        var d = gAudio.getMusicVolume() > 0 ? "Group" : "ic_soundoff";
        gHelper.loadPic("image/common/" + d, this.menuBtns.getChildByName("sound").getChildByName("btn"), b);
        break;
      case "odds":
        gAudio.playSound("sound/menu_icon_press");
        var h = [];
        for (var p = 1; p <= 3; ++p) {
          h.push("image/setting2/peifu/" + p);
        }
        gUI.showLayer(gConfig.layer.odds, {
          pics: h,
          color: $JLDB_config.JLDB_config.theme_color,
          game: b
        });
        break;
      case "rule":
        gAudio.playSound("sound/menu_icon_press");
        var g = [];
        for (p = 1; p <= 4; ++p) {
          g.push("image/setting2/rule/" + p);
        }
        gUI.showLayer(gConfig.layer.rule, {
          pics: g,
          color: $JLDB_config.JLDB_config.theme_color,
          game: b
        });
        break;
      case "record":
        if (this.isFree || this.isAutoRoll) {
          break;
        }
        if (this.curGameState == s.roll || this.curGameState == s.remove) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        var f = {
          rate: this.testServer.goldRate,
          color: $JLDB_config.JLDB_config.theme_color,
          freeType: $JLDB_config.JLDB_config.item_type.baida,
          mulConfig: $JLDB_config.JLDB_config.item_mul,
          custom: function (e) {
            gUI.showLayer("prefab/JLDB_BetDetail", {
              goldRate: o.testServer.goldRate,
              mulConfig: $JLDB_config.JLDB_config.item_mul,
              freeType: $JLDB_config.JLDB_config.item_type.baida,
              color: e.color,
              detailId: e.detailId,
              order: e.order
            }, b);
          }
        };
        gUI.showLayer(gConfig.layer.bet_record, f);
        break;
      case "close_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("opt");
    }
  };
  _ctor.prototype.autoStopClick = function () {
    var e = this;
    if (!this.isAutoFade) {
      this.rollBtn.node.active = true;
      var t = cc.fadeTo(.3, 0);
      var o = cc.callFunc(function () {
        e.isAutoRoll = false;
        e.autoCount = 0;
        e.autoBtn.node.active = false;
        e.isAutoFade = false;
        e.rollBtn.interactable = true;
        e.curGameState == s.ready && (e.btnState = u.idle);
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
      this.rollBtn.node.stopAllActions();
      gHelper.fadeTo(.1, i ? 255 : 0, this.rollBtn.node);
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
      var l = n.pre_y;
      isNaN(Number(l)) && (l = n.pre_y = n.y);
      var r = "show" == e;
      var c = r ? -150 : 150;
      n.y = r ? l + c : l;
      n.opacity = r ? 0 : 255;
      var a = cc.moveTo(.17, cc.v2(n.x, n.y - c));
      var s = cc.fadeTo(.17, r ? 255 : 0);
      var u = cc.spawn(a, s);
      var d = cc.callFunc(function () {
        n.active = r;
        i == t.childrenCount - 1 && o && o();
      });
      var h = cc.sequence(u, d);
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
      var l = n.node.getComponent($GoldRoll.GoldRoll);
      if (l) {
        l.play(n.string, t, .5);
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
    var l = n.getChildByName("btn").getComponent(cc.Button);
    l.node.color = i.color;
    l.normalColor = i.normal;
    l.pressedColor = i.press;
    l.hoverColor = i.hover;
    l.disabledColor = i.disable;
    for (var r = 0; r < l.node.childrenCount; ++r) {
      l.node.children[r].color = i.color;
    }
    i = o.add;
    (l = (n = this.optBtns.getChildByName("add")).getChildByName("btn").getComponent(cc.Button)).node.color = i.color;
    l.normalColor = i.normal;
    l.pressedColor = i.press;
    l.hoverColor = i.hover;
    l.disabledColor = i.disable;
    for (r = 0; r < l.node.childrenCount; ++r) {
      l.node.children[r].color = i.color;
    }
    i = o.menu;
    (l = (n = this.optBtns.getChildByName("menu")).getChildByName("btn").getComponent(cc.Button)).node.color = i.color;
    l.normalColor = i.normal;
    l.pressedColor = i.press;
    l.hoverColor = i.hover;
    l.disabledColor = i.disable;
    for (r = 0; r < l.node.childrenCount; ++r) {
      l.node.children[r].color = i.color;
    }
    i = o.auto;
    (l = (n = this.optBtns.getChildByName("auto")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (r = 0; r < l.node.childrenCount; ++r) {
      l.node.children[r].color = e;
    }
    i = o.speed;
    (l = (n = this.optBtns.getChildByName("speed")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (r = 0; r < l.node.childrenCount; ++r) {
      l.node.children[r].color = e;
    }
    var c = {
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
    for (var a in c) {
      var s = c[a];
      var u = this.menuBtns.getChildByName(a).getChildByName("btn").getComponent(cc.Button);
      u.node.color = s.color;
      u.normalColor = s.normal;
      u.pressedColor = s.press;
      u.hoverColor = s.hover;
      u.disabledColor = s.disable;
    }
  };
  _ctor.prototype.showWinCount = function (e, t, o, i, n) {
    var l = this;
    undefined === i && (i = true);
    undefined === n && (n = false);
    t = (t / this.testServer.goldRate).toFixed(2);
    this.midTips.active = false;
    this.winCount.active = true;
    var r = this.winCount.getChildByName("cur_win");
    var c = this.winCount.getChildByName("total_win");
    r.active = "cur" == e;
    c.active = "total" == e;
    var a = this.winCount.getChildByName("count").getComponent(cc.Label);
    a.string = "" + t;
    if (i) {
      cc.find("bottom_tip/tip/bg", this.node).active = false;
      cc.find("bottom_tip/tip/left", this.node).active = false;
      cc.find("bottom_tip/tip/right", this.node).active = false;
      this.winGoldAnim.active = true;
      this.winGoldAnim.opacity = 255;
      var s = this.winGoldAnim.getChildByName("bg");
      s.opacity = 255;
      s.active = true;
      var u = this.winGoldAnim.getChildByName("light");
      u.opacity = 255;
      u.active = true;
      var d = u.getComponent(sp.Skeleton);
      var p = cc.find("bottom_tip/tip/win_btn", this.node);
      p.off("click");
      var m = s.getComponent(sp.Skeleton);
      var g = 1 * this.curBet;
      var f = 5 * this.curBet;
      var v = 10 * this.curBet;
      var y = 20 * this.curBet;
      if ("total" == e) {
        if (n) {
          if (this.isFree) {
            if (!this.hypeState && Number(t) >= 50 * this.curBet) {
              this.hypeState = true;
              this.playFreeLongAnim(["win3", "hype_idle"]);
            } else if (this.hypeState) {
              this.playFreeLongAnim(["hype_win2", "hype_idle"]);
            } else {
              this.playFreeLongAnim(["win2", "idle"]);
            }
          } else {
            this.playNormalLongAnim(["win_big", "idle"]);
          }
          d.setAnimation(0, "com-v2v3-start", false);
          d.setCompleteListener(function () {
            d.setCompleteListener(null);
            d.setAnimation(0, "com-v2v3-loop", true);
          });
          gAudio.playSound("sound/voxAfterBigwin", b);
          gAudio.playSound("sound/infobarAfterBigwin", b);
          m.setAnimation(0, "pmd-v3-start", false);
          m.setCompleteListener(function () {
            m.setCompleteListener(null);
            m.setAnimation(0, "pmd-v3-loop", true);
          });
          this.scheduleOnce(function () {
            o && o();
          }, 1);
        } else {
          this.winCount.scale = .1;
          var C = cc.scaleTo(.2, 1.3).easing(cc.easeOut(1));
          var B = cc.scaleTo(.1, 1);
          this.winCount.runAction(cc.sequence(C, B));
          var S = .5;
          if (Number(t) >= f) {
            if (this.isFree) {
              if (this.hypeState) {
                this.playFreeLongAnim(["hype_win2", "hype_idle"]);
              } else {
                this.playFreeLongAnim(["win2", "idle"]);
              }
            } else {
              this.playNormalLongAnim(["win_med", "idle"]);
            }
            d.setAnimation(0, "com-v2v3-start", false);
            d.setCompleteListener(function () {
              d.setCompleteListener(null);
              d.setAnimation(0, "com-v2v3-loop", true);
            });
            var _ = ["A", "B"];
            var N = gHelper.random(0, _.length - 1);
            gAudio.playSound("sound/voxMed" + _[N], b);
            S = 2;
            var A = this.winCount.getChildByName("count").getComponent($GoldRoll.GoldRoll);
            gAudio.playSound("sound/prizeInfobarTotalwinMedwinOnly", b);
            A.play(0, t, 1.6);
            A.endCall = function () {
              l.winCount.scale = .1;
              var e = cc.scaleTo(.1, 1.1).easing(cc.easeOut(1));
              var t = cc.scaleTo(.1, 1);
              l.winCount.runAction(cc.sequence(e, t));
            };
            m.setAnimation(0, "pmd-v2-start", false);
            m.setCompleteListener(function () {
              m.setCompleteListener(null);
              m.setAnimation(0, "pmd-v2-loop", true);
            });
            p.on("click", function () {
              A.pause();
              a.string = gHelper.addThousand(t);
              gAudio.stopSound("sound/prizeInfobarTotalwinMedwinOnly");
              p.off("click");
            });
          } else {
            m.setAnimation(0, "pmd-v1-loop", true);
            d.setAnimation(0, "com-v1-start", false);
            d.setCompleteListener(function () {
              d.setCompleteListener(null);
              d.setAnimation(0, "com-v1-loop", true);
            });
            _ = ["A", "B", "C"];
            3 != (N = gHelper.random(0, 3)) && gAudio.playSound("sound/voxWh1" + _[N], b);
          }
          this.scheduleOnce(function () {
            o && o();
          }, S);
        }
        this.BigPrize = false;
      } else {
        if (Number(t) >= f) {
          m.setAnimation(0, "pmd-v2-start", false);
          m.setCompleteListener(function () {
            m.setCompleteListener(null);
            m.setAnimation(0, "pmd-v2-loop", true);
          });
          d.setAnimation(0, "com-v2v3-start", false);
          d.setCompleteListener(function () {
            d.setCompleteListener(null);
            d.setAnimation(0, "com-v2v3-loop", true);
          });
        } else {
          m.setAnimation(0, "pmd-v1-loop", true);
          d.setAnimation(0, "com-v1-start", false);
          d.setCompleteListener(function () {
            d.setCompleteListener(null);
            d.setAnimation(0, "com-v1-loop", true);
          });
        }
        this.winCount.scale = 0;
        C = cc.scaleTo(.2, 1.3).easing(cc.easeOut(1));
        B = cc.scaleTo(.1, 1);
        this.winCount.runAction(cc.sequence(C, B));
        var L;
        L = Number(t) >= v ? 3 : Number(t) >= g ? 2 : 1;
        gAudio.playSound("sound/winHighlight" + L, b);
        if (this.isFree) {
          if (this.curMul >= 10) {
            gAudio.playSound("sound/voxWh2C", b);
          } else {
            this.curMul < 2 && (Number(t) >= f || (_ = ["A", "B", "C"], 3 != (N = gHelper.random(0, 3)) && gAudio.playSound("sound/voxWh1" + _[N], b), this.freeWinCount > 1 && (this.hypeState ? this.playFreeLongAnim(["hype_win", "hype_idle"]) : this.playFreeLongAnim(["idle3", "idle"]))));
          }
        } else if (this.curMul < 2) {
          _ = ["A", "B"];
          if (Number(t) >= y) {
            _ = ["A", "B"];
            var w = gHelper.random(0, _.length - 1);
            gAudio.playSound("sound/voxWh3" + _[w], b);
          } else if (!(Number(t) >= f)) {
            _ = ["A", "B", "C"];
            3 != (N = gHelper.random(0, 3)) && gAudio.playSound("sound/voxWh1" + _[N], b);
          }
        }
        this.playMulAni(o);
      }
    } else {
      o && o();
    }
  };
  _ctor.prototype.playMulAni = function (e) {
    var t = this;
    if (this.isFree) {
      var o = this.testServer.curResult.map_double;
      if (!o) {
        return void (e && e());
      }
      if (0 == (4 == o.length ? o[1] + o[2] : o[0] + o[1] + o[2])) {
        h = ["win", "win2", "win3"];
        p = gHelper.random(0, 2);
        this.playFreeLongAnim([h[p], "idle"]);
        return void (e && e());
      }
      this.freeTempMulNode.active = true;
      var i = this.freeTempMulNode.getChildByName("2");
      var n = this.freeTempMulNode.getChildByName("3");
      i.active = false;
      n.active = false;
      var l = 3 == o.length ? n : i;
      var r = 3 == o.length ? [-125, 0, 125] : [-65, 60];
      var c = 3 == o.length ? 0 : 1;
      for (g = 0; g < l.childrenCount; g++) {
        var a = l.getChildByName(g.toString());
        a.active = true;
        a.scale = .5;
        a.y = 370;
        a.x = r[g];
        a.getComponent(cc.Sprite).spriteFrame = this.mulsFrame.getSpriteFrame(o[g + c].toString());
      }
      var s = function (e) {
        var t = u.freeMulRollNode.getChildByName(e.toString());
        var o = cc.moveTo(.1, t.x, 28);
        var i = cc.delayTime(.8);
        var n = cc.callFunc(function () {
          t.opacity = 150;
        });
        var l = cc.moveTo(.1, t.x, 6);
        t.runAction(cc.sequence(o, i, n, l));
      };
      var u = this;
      for (g = 1; g < this.freeMulRollNode.childrenCount - 1 - c; g++) {
        s(g);
      }
      this.scheduleOnce(function () {
        l.active = true;
        t.freeWinMulNode.active = true;
        var i = 0;
        for (var n = 0; n < t.freeWinMulNode.childrenCount; n++) {
          var r = t.freeWinMulNode.children[n];
          r.y = 480;
          r.scale = 0;
          r.opacity = 255;
          r.active = false;
          i += o[n + c];
          r.getComponent(cc.Label).string = "x" + i;
        }
        var a = t.node.x;
        var s = t.node.y;
        cc.repeatForever(cc.sequence(cc.moveTo(.018, cc.v2(a + 3, s + 3)), cc.moveTo(.018, cc.v2(a - 3, s + 3)), cc.moveTo(.018, cc.v2(a + 4, s - 4)), cc.moveTo(.018, cc.v2(a - 3, s + 3)), cc.moveTo(.018, cc.v2(a + 3, s - 3)), cc.moveTo(.018, cc.v2(a + 3, s + 2)), cc.moveTo(.018, cc.v2(a + 1, s + 1))));
        var u = function (e) {
          var o = l.getChildByName(e.toString());
          var n = cc.delayTime(.2 + .3 * e);
          var r = cc.moveTo(.2, 0, 480).easing(cc.easeIn(1));
          var c = cc.scaleTo(.2, .1).easing(cc.easeIn(1));
          var a = cc.callFunc(function () {
            o.active = false;
            var n = t.freeWinMulNode.children[e];
            n.active = true;
            var r;
            var c = cc.scaleTo(.2, 1);
            var a = cc.fadeTo(.2, 0);
            var s = cc.callFunc(function () {
              gAudio.playSound("sound/multiCombine" + (e + 1), b);
              n.active = false;
            });
            var u = cc.callFunc(function () {
              gAudio.playSound("sound/multiCombine" + (e + 1), b);
            });
            var d = cc.callFunc(function () {
              n.active = false;
              var e = 1;
              if (i >= 10) {
                e = 3;
              } else {
                i >= 5 && (e = 2);
              }
              gAudio.playSound("sound/multiReach" + e, b);
              var o = cc.find("bottom_tip/tip/mul", t.node).getComponent(cc.Label);
              o.node.active = true;
              o.node.opacity = 255;
              o.node.scale = 1;
              o.string = "x" + i;
              var l = cc.scaleTo(.3, 2.5).easing(cc.easeOut(1));
              var r = cc.fadeTo(.3, 0).easing(cc.easeOut(1));
              var c = cc.callFunc(function () {
                o.node.active = false;
              });
              o.node.runAction(cc.sequence(cc.spawn(l, r), c));
              t.testServer.getTotalWin() >= 20 * t.curBet && gAudio.playSound("sound/winHighlightBigwin", b);
            });
            var h = cc.delayTime(.7);
            var p = cc.moveTo(.4, 0, -290).easing(cc.easeOut(1));
            r = e == l.childrenCount - 1 ? [c, u, h, p, d] : [c, a, s];
            n.runAction(cc.sequence(r));
          });
          o.runAction(cc.sequence(n, cc.spawn(r, c), a));
        };
        for (n = 0; n < l.childrenCount; n++) {
          u(n);
        }
        t.scheduleOnce(function () {
          e && e();
        }, .3 * (l.childrenCount - 1) + 1.6);
      }, .7);
    } else {
      var d = this.testServer.curResult.map_double;
      if (!d) {
        return void (e && e());
      }
      if (d.length > 1) {
        var h = ["win", "win2", "win3"];
        var p = gHelper.random(0, 2);
        this.playNormalLongAnim([h[p], "idle"]);
        return void (e && e());
      }
      var m = 1;
      for (var g = 0; g < d.length; g++) {
        d[g] && (m = d[g]);
      }
      this.tempMulNode.active = true;
      this.tempMulNode.x = -155;
      this.tempMulNode.y = -143;
      this.tempMulNode.scaleX = .45;
      this.tempMulNode.scaleY = .55;
      this.tempMulNode.getComponent(cc.Sprite).spriteFrame = this.mulsFrame.getSpriteFrame(m.toString());
      var f = this.mulRollNode;
      f.opacity = 150;
      f.y = -120;
      f.active = false;
      var v = cc.scaleTo(.2, .68, .78);
      var y = cc.moveTo(.2, -155, -116);
      var C = cc.delayTime(.5);
      var B = cc.callFunc(function () {
        f.active = true;
        f.runAction(cc.moveTo(.2, -155, -143.5));
        t.winMulNode.active = true;
        var e = t.winMulNode.getChildByName("num");
        var o = t.winMulNode.getChildByName("light");
        e.active = true;
        e.scale = 0;
        e.y = -34;
        e.getComponent(cc.Label).string = "x" + m;
        o.active = true;
        o.opacity = 0;
        o.scale = 0;
        var i = cc.scaleTo(.4, 1).easing(cc.easeOut(1));
        var n = cc.fadeTo(.4, 255);
        var l = cc.callFunc(function () {
          var o = 1;
          if (m >= 10) {
            o = 3;
          } else {
            m >= 5 && (o = 2);
          }
          gAudio.playSound("sound/multi" + o, b);
          var i = cc.scaleTo(.25, 1);
          var n = cc.callFunc(function () {});
          var l = cc.delayTime(.5);
          var r = cc.moveTo(.3, 0, -255);
          var c = cc.callFunc(function () {
            gAudio.playSound("sound/multiReach" + o, b);
            e.active = false;
            var i = cc.find("bottom_tip/tip/mul", t.node).getComponent(cc.Label);
            i.node.active = true;
            i.node.opacity = 255;
            i.node.scale = 1;
            i.string = "x" + m;
            var n = cc.scaleTo(.3, 2.5).easing(cc.easeOut(1));
            var l = cc.fadeTo(.3, 0).easing(cc.easeOut(1));
            var r = cc.callFunc(function () {
              i.node.active = false;
            });
            i.node.runAction(cc.sequence(cc.spawn(n, l), r));
            t.testServer.getTotalWin() >= 20 * t.curBet && gAudio.playSound("sound/winHighlightBigwin", b);
          });
          e.runAction(cc.sequence(i, n, l, r, c));
        });
        var r = cc.delayTime(.7);
        var c = cc.fadeTo(.3, 0);
        o.runAction(cc.sequence(cc.spawn(i, n), l, r, c));
      });
      var S = cc.moveTo(.2, -140, -105);
      var _ = cc.moveTo(.1, 0, -50);
      var N = cc.scaleTo(.1, 0);
      var A = cc.callFunc(function () {
        t.tempMulNode.active = false;
      });
      this.tempMulNode.runAction(cc.sequence(cc.spawn(v, y), C, B, S, cc.spawn(_, N), A));
      this.scheduleOnce(function () {
        e && e();
      }, 2.15);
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
    this.setAutoCountScale();
    this.setOptBtnEnable(false);
    this.autoBtn.node.active = true;
    this.autoBtn.interactable = false;
    this.rollBtn.interactable = false;
    this.autoBtn.node.opacity = 0;
    this.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = this.autoCount.toString();
    var t = cc.fadeTo(.3, 255);
    var o = cc.delayTime(.3);
    var i = cc.callFunc(function () {
      e.autoBtn.interactable = true;
      e.enableAutoBtnAnim(true);
      e.rollBtn.node.active = false;
      e.isAutoRoll = true;
      e.autoCount--;
      e.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = e.autoCount.toString();
      e.setAutoCountScale();
      e.rollBegin();
    });
    this.autoBtn.node.stopAllActions();
    this.autoBtn.node.runAction(cc.sequence(t, o, i));
  };
  _ctor.prototype.setAutoCountScale = function () {
    var e = this.autoBtn.node.getChildByName("count");
    if (this.autoCount > 999) {
      e.scale = .33;
    } else if (this.autoCount > 99) {
      e.scale = .42;
    } else if (this.autoCount > 9) {
      e.scale = .6;
    } else {
      e.scale = .72;
    }
  };
  _ctor.prototype.goldScaleAnim = function (e, t, o) {
    undefined === t && (t = 0);
    undefined === o && (o = false);
    e.stopAllActions();
    var i = 1;
    if (t) {
      var n = this.betCountScale[t];
      n && (i += n);
    }
    i > 1.65 && (i = 1.65);
    o && (i = 1.3);
    var l = cc.scaleTo(.1, i);
    var r = cc.scaleTo(.1, .85);
    var c = cc.scaleTo(.1, 1).easing(cc.easeBounceInOut());
    var a = cc.scaleTo(.1, 1.15);
    var s = cc.scaleTo(.1, 1).easing(cc.easeBounceInOut());
    e.runAction(cc.sequence(l, r, c, a, s));
  };
  _ctor.prototype.setSpeedBtnState = function () {
    var e = this.optBtns.getChildByName("speed").getChildByName("btn");
    var t = this.isSpeed ? "texture/common/icons/speed" : "texture/common/icons/txt_turbo_off";
    gHelper.loadPic(t, e);
    e.children[0].active = false;
    e.children[1].active = !this.isSpeed;
    e.children[2].active = false;
    var o = this.optBtns.getChildByName("speed").getChildByName("anim");
    o.active = false;
    o.color = $JLDB_config.JLDB_config.theme_color;
    if (this.isSpeed) {
      o.active = true;
      var i = o.getComponent(sp.Skeleton);
      i.setAnimation(0, "com_but_jisu_star", false);
      i.setCompleteListener(function () {
        i.setCompleteListener(null);
        e.children[2].active = true;
        i.setAnimation(0, "com_but_jisu_loop", true);
      });
    }
  };
  _ctor.prototype.enableAutoBtnAnim = function () {
    this.optBtns.getChildByName("auto").getChildByName("anim");
  };
  _ctor.prototype.showTips = function (e, t) {
    var o = this;
    undefined === t && (t = "");
    var i = Boolean(t);
    var n = this.popTip.children[0];
    i && (e = " " + e);
    n.getChildByName("des").getComponent(cc.Label).string = e;
    var l = n.getChildByName("icon");
    l.active = i;
    l.color = $JLDB_config.JLDB_config.theme_color;
    if ("bag" == t) {
      gHelper.loadPic("texture/common/icons/wallet", l);
    } else if ("speed" == t) {
      var r = this.isSpeed ? "shandian" : "speed_off";
      gHelper.loadPic("texture/common/icons/" + r, l);
    }
    this.popTip.active = true;
    this.popTip.scale = 1.1;
    this.popTip.opacity = 255;
    var c = cc.scaleTo(.1, 1.25);
    var a = cc.scaleTo(.1, 1);
    var s = cc.delayTime(2);
    var u = cc.fadeTo(1, 0);
    var d = cc.callFunc(function () {
      o.popTip.active = false;
    });
    this.popTip.stopAllActions();
    this.popTip.runAction(cc.sequence(c, a, s, u, d));
  };
  _ctor.prototype.screenStopClick = function (e) {
    if (!this.isJinLong) {
      this.curGameState != s.roll || this.needQuickStop || this.checkQuickStop();
      var t = e.getLocationX();
      var o = e.getLocationY();
      var i = this.node.convertToNodeSpaceAR(cc.v2(t, o));
      this.pointAni.active = true;
      this.pointAni.opacity = 255;
      this.pointAni.x = i.x;
      this.pointAni.y = i.y;
      this.pointAni.getComponent(sp.Skeleton).setAnimation(0, "animation", false);
    }
  };
  _ctor.prototype.screenMulClick = function (e) {
    if (this.curGameState == s.ready && !this.isAutoRoll && !this.isFree) {
      var t = e.getLocationX();
      var o = e.getLocationY();
      var i = this.rollNode.convertToWorldSpaceAR(cc.v2(0, 0));
      var n = (cc.winSize.width - $JLDB_config.JLDB_config.gw * $JLDB_config.JLDB_config.w) / 2;
      if (!(o < i.y || o > i.y + $JLDB_config.JLDB_config.gh * $JLDB_config.JLDB_config.h || t < n || t > cc.winSize.width - n)) {
        gAudio.playSound("sound/surewinBtnOff", b);
        var l = Math.floor((t - n) / $JLDB_config.JLDB_config.gw);
        var r = l <= 1 ? "right" : "left";
        var c = Math.floor((o - i.y) / $JLDB_config.JLDB_config.gh) + 1;
        var a = this.rollNode.children[l].getChildByName("" + c).getComponent($JLDB_item.JLDB_item).cardType;
        var u = "info_";
        a == $JLDB_config.JLDB_config.item_type.baida && (u = "hu_");
        u += r;
        var d = this.itemInfoView.getChildByName("bg");
        for (var h = 0; h < this.itemInfoView.childrenCount; ++h) {
          var p = this.itemInfoView.children[h];
          "bg" != p.name && (p.active = false);
        }
        if (!d.active) {
          d.active = true;
          d.opacity = 0;
          var f = cc.fadeTo(.15, 178);
          d.stopAllActions();
          d.runAction(f);
        }
        var v = this.itemInfoView.getChildByName(u);
        v.active = true;
        var y = Object.keys($JLDB_config.JLDB_config.item_mul[a]);
        for (h = 0; h < y.length; ++h) {
          var C = y[h];
          v.getChildByName("count" + (y.length - h)).getComponent(cc.Label).string = C;
          v.getChildByName("mul" + (y.length - h)).getComponent(cc.Label).string = $JLDB_config.JLDB_config.item_mul[a][Number(C)];
        }
        var B = v.getChildByName("card").getComponent($JLDB_item.JLDB_item);
        var S = 0;
        var _ = 0;
        if ("info_right" == u) {
          S = $JLDB_config.JLDB_config.gw / 2 + 43;
          _ = -43;
        } else if ("info_left" == u) {
          S = -$JLDB_config.JLDB_config.gw / 2 - 47;
          _ = $JLDB_config.JLDB_config.gw + 42;
        } else if ("hu_right" == u) {
          S = $JLDB_config.JLDB_config.gw / 2 + 55;
          _ = -50;
        } else if ("hu_left" == u) {
          S = -$JLDB_config.JLDB_config.gw / 2 - 55;
          _ = $JLDB_config.JLDB_config.gw + 42;
        }
        B.node.x = S;
        B.node.y = -20;
        B.reset();
        B.setType(a);
        B.playCheck();
        var N = l * $JLDB_config.JLDB_config.gw + n + _;
        var A = c * $JLDB_config.JLDB_config.gh + i.y - $JLDB_config.JLDB_config.gh / 2 + 20;
        var L = this.itemInfoView.convertToNodeSpaceAR(cc.v2(N, A));
        v.x = L.x;
        v.y = L.y;
        var w = cc.fadeTo(.15, 255);
        v.opacity = 0;
        v.stopAllActions();
        v.runAction(w);
      }
    }
  };
  _ctor.prototype.screenMulFade = function () {
    var e = function (e) {
      var o = t.itemInfoView.children[e];
      var i = cc.fadeTo(.1, 0);
      var n = cc.callFunc(function () {
        o.active = false;
      });
      var l = cc.sequence(i, n);
      o.stopAllActions();
      o.runAction(l);
    };
    var t = this;
    for (var o = 0; o < this.itemInfoView.childrenCount; ++o) {
      e(o);
    }
  };
  _ctor.prototype.newRecordMap = function () {};
  _ctor.prototype.newRecordItem = function () {};
  _ctor.prototype.setNormalLongAnim = function (e, t) {
    undefined === t && (t = false);
    if ("" == e) {
      this.normalLong.node.active = false;
    } else {
      this.longState = e;
      this.normalLong.node.active = true;
      this.normalLong.setAnimation(0, e, t);
    }
  };
  _ctor.prototype.playNormalLongAnim = function (e, t, o) {
    var i = this;
    var n = function (l) {
      if (!(l > e.length - 1)) {
        var r = l == e.length - 1;
        i.normalLong.setAnimation(0, e[l], r);
        i.longState = e[l];
        i.normalLong.setCompleteListener(function () {
          i.normalLong.setCompleteListener(null);
          t && t();
          ++l == e.length - 1 && o && o();
          n(l);
        });
      }
    };
    n(0);
  };
  _ctor.prototype.updateLongIdle = function (e) {
    if ("idle" == this.longState) {
      this.longIdleTime.cur += e;
      if (this.longIdleTime.cur > this.longIdleTime.max) {
        this.longIdleTime.cur = 0;
        var t = gHelper.random(2, 6);
        this.playNormalLongAnim(["idle" + t, "idle"]);
      }
    } else {
      this.longIdleTime.cur = 0;
    }
  };
  _ctor.prototype.setFreeLongAnim = function (e, t) {
    undefined === t && (t = false);
    if ("" == e) {
      this.freeLongB.node.active = false;
      this.freeLongF.node.active = false;
    } else {
      this.freeLongB.node.active = true;
      this.freeLongB.setAnimation(0, e, t);
      this.freeLongF.node.active = true;
      this.freeLongF.setAnimation(0, e, t);
    }
  };
  _ctor.prototype.playFreeLongAnim = function (e) {
    var t = this;
    var o = function (i) {
      if (!(i > e.length - 1)) {
        t.freelongState = e[i];
        var n = i == e.length - 1;
        t.freeLongF.setAnimation(0, e[i], n);
        t.freeLongB.setAnimation(0, e[i], n);
        t.freeLongB.setCompleteListener(function () {
          t.freeLongB.setCompleteListener(null);
          o(++i);
        });
      }
    };
    o(0);
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rollNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "resultNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "mulRollNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeMulRollNode", undefined);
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
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "pointAni", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "betDetail", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "normalLong", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "freeLongB", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "freeLongF", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "mulsFrame", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "midNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "normalMulNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeMulNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeNodes", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "lineIdNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "tempMulNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeTempMulNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winMulNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeWinMulNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "coinNode", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "normalReelSp1", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "normalReelSp2", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "normalReelK", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "ballbg", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "ball", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "ball2", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "balllizi", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "ballAni", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "ballAni2", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "banqiu", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "ballkuang", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "dengAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freemask", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($GameBase.GameBase);
exports.JLDB_main = exp_JLDB_main;