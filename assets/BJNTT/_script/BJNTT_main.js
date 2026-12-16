var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BJNTT_main = undefined;
var a;
var s;
var d;
var $Events = require("Events");
var $GoldRoll = require("GoldRoll");
var $BJNTT_bigWin = require("BJNTT_bigWin");
var $BJNTT_config = require("BJNTT_config");
var $BJNTT_item = require("BJNTT_item");
var $BJNTT_TestServer = require("BJNTT_TestServer");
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
})(d || (d = {}));
var T = $BJNTT_config.BJNTT_config.bundleName;
var exp_BJNTT_main = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.rollNode = null;
    t.resultNode = null;
    t.goldInfo = null;
    t.menuBtns = null;
    t.optBtns = null;
    t.speedMask = null;
    t.lineMask = null;
    t.rollItem = null;
    t.rollBtn = null;
    t.speedAnim = null;
    t.freeView = null;
    t.freeResult = null;
    t.winGoldAnim = null;
    t.bonusAnim = null;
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
    t.freeAgain = null;
    t.pointAni = null;
    t.flowerAni = null;
    t.sixStarAni = null;
    t.normalMulNode = null;
    t.bonusMulNode = null;
    t.normalMulAni = null;
    t.bonusMulAni = null;
    t.mulAniNode = null;
    t.topbg = null;
    t.rollbg = null;
    t.collectBtn = null;
    t.freeBtn = null;
    t.lineNode = null;
    t.bgImgs = [];
    t.testServer = new $BJNTT_TestServer.BJNTT_TestServer();
    t.curGameState = s.ready;
    t.rollIndex = 0;
    t.onBtnAction = false;
    t.rollTopIndex = [];
    t.rollStopIndex = [];
    t.rollCircle = [];
    t.rollOnStop = [];
    t.rollOnSpeed = [];
    t.rollMoveSpeed = [];
    t.rollMoveSpeedX = [];
    t.rollTotalCircle = [];
    t.rollSpeedIndex = [];
    t.checkFree = false;
    t.lineCount = 0;
    t.btnState = d.idle;
    t.onFreeFade = false;
    t.onResultFade = false;
    t.onFreeResult = false;
    t.freeCount = 0;
    t.freeTotalCount = 0;
    t.firstFree = false;
    t.isFree = false;
    t.midTipShowIndex = 0;
    t.tipShowIndexArr = [];
    t.curBet = 0;
    t.autoCount = 0;
    t.isAutoRoll = false;
    t.isAutoFade = false;
    t.myGold = 0;
    t.totalWinGold = 0;
    t.offSpeed = .3;
    t.isSpeed = false;
    t.preSpeed = false;
    t.needQuickStop = false;
    t.allOnRoll = false;
    t.bigWinView = null;
    t.curLine = 0;
    t.isShowLine = false;
    t.isFanBei = false;
    t.roomInfo = null;
    t.curWildData = [];
    t.girlsSoundNoWin = ["voxWildNowinA0", "voxWildNowinB0", "voxWildNowinC0", "voxWildNowinD0", "voxWildNowinE0"];
    t.girlsSoundWin = ["voxWildWinA0", "voxWildWinB0", "voxWildWinC0", "voxWildWinD0", "voxWildWinE0"];
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.setThemeColor($BJNTT_config.BJNTT_config.theme_color);
  };
  _ctor.prototype.reconnect = function () {};
  _ctor.prototype.init = function () {
    var e = this.testServer;
    this.testServer.initEvent();
    var t = e.first_map;
    this.lineCount = $BJNTT_config.BJNTT_config.h + e.showOther;
    this.curWildData = this.getWildCount(t);
    this.createRollView(this.rollNode, t);
    this.createRollView(this.resultNode, t);
    this.setThemeColor($BJNTT_config.BJNTT_config.theme_color);
    this.setGoldColor("roll_stop");
    this.showBtns("opt", false);
    this.setGoldNum(a.get, 0);
    this.enableLineNode(false);
    this.freeBottomCount.active = false;
    this.pointAni.active = false;
    this.rollNode.active = true;
    this.rollBtn.node.active = true;
    this.onBtnAction = false;
    this.lineMask.active = false;
    this.speedMask.active = false;
    this.resultNode.active = true;
    this.freeView.active = false;
    this.checkFree = false;
    this.enableResultNode(false);
    this.freeResult.active = false;
    this.lineNode.active = false;
    this.totalWinGold = 0;
    this.sixStarAni.active = false;
    this.flowerAni.active = false;
    this.itemInfoView.active = true;
    this.midTips.active = true;
    this.winCount.active = false;
    this.winGoldAnim.active = false;
    this.bonusAnim.active = false;
    this.autoBtn.node.active = false;
    this.popTip.active = false;
    this.freeAgain.active = false;
    this.randomTipShowIndex();
    this.playMidTips();
    this.mulAniNode.active = false;
    this.normalMulNode.active = true;
    this.bonusMulNode.active = false;
    this.normalMulAni.active = false;
    this.bonusMulAni.active = false;
    this.bigWinView = cc.instantiate(this.bigWinPrefab);
    this.bigWinView.parent = this.node;
    this.bigWinView.active = false;
    var i = gAudio.getMusicVolume() > 0;
    this.soundSmallTip.active = !i;
    var o = i ? "Group" : "ic_soundoff";
    gHelper.loadPic("image/common/" + o, this.menuBtns.getChildByName("sound").getChildByName("btn"), T);
    this.initItemInfoView();
    this.setWildAni();
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnRoll, this);
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveRoll, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnAuto, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveAuto, this);
    this.freeBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnFree, this);
    this.freeBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveFree, this);
    this.collectBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnCollect, this);
    this.collectBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveCollect, this);
  };
  _ctor.prototype.start = function () {
    gEvent.on($Events.GameEvent.UPD_USER, this.updateUserInfo, this);
    this.roomInfo = gPlayer.getInfo("roomInfo");
    if (this.roomInfo && this.roomInfo.free) {
      this.testServer.initFirstMap(this.roomInfo.map);
      gAudio.playMusic("sound/bgm_bonus", T);
      this.topbg.setAnimation(0, "bg_idle", true);
    } else {
      this.topbg.setAnimation(0, "mg_idle", true);
      gAudio.playMusic("sound/bgm_mg", T);
    }
    this.init();
    if (this.roomInfo && this.roomInfo.free) {
      this.isFree = true;
      this.freeCount = this.roomInfo.free;
      this.freeTotalCount = this.roomInfo.all_free;
      this.normalMulNode.active = false;
      this.bonusMulNode.active = true;
      this.rollbg.spriteFrame = this.bgImgs[1];
      this.freeBottomCount.active = true;
      this.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = this.freeCount.toString();
      this.freeBottomCount.getChildByName("count").active = true;
      this.freeBottomCount.getChildByName("rfs").active = true;
      this.freeBottomCount.getChildByName("lfs").active = false;
      this.rollBtn.node.active = false;
      this.autoBtn.node.active = false;
      this.optBtns.active = false;
      this.goldInfo.getChildByName("bet").y = -50;
      this.goldInfo.getChildByName("reward").y = -50;
      this.goldInfo.getChildByName("gold").y = -50;
      this.topbg.setAnimation(0, "bg_idle", true);
      this.setFreeTime(this.freeCount);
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
      e.myGold = t.balance;
      e.setGoldNum(a.bag, e.myGold);
      if (e.isFree) {
        e.totalWinGold = e.roomInfo.all_score;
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
    var i = $BJNTT_config.BJNTT_config;
    for (var o = 0; o < i.w; ++o) {
      this.rollTopIndex[o] = this.lineCount - 1;
      this.rollStopIndex[o] = false;
      this.rollCircle[o] = 0;
      this.rollOnStop[o] = false;
      this.rollSpeedIndex[o] = false;
      this.rollOnSpeed[o] = false;
      this.rollMoveSpeed[o] = 57;
      this.rollTotalCircle[o] = 4;
      var n = e.children[o];
      for (var c = 0; c < this.lineCount; ++c) {
        var l = cc.instantiate(this.rollItem);
        l.parent = n;
        l.y = c * i.height - i.height / 2;
        l.x = 0;
        l.name = "" + c;
        var r = l.getComponent($BJNTT_item.BJNTT_item);
        if (c < t[o].length) {
          this.checkWild(r, o, c, t[o][c]);
        } else {
          r.randomType();
        }
      }
    }
  };
  _ctor.prototype.initItemInfoView = function () {
    for (var e = 0; e < this.itemInfoView.childrenCount; ++e) {
      var t = this.itemInfoView.children[e];
      t.active = false;
      t.opacity = 0;
      if (e > 0) {
        var i = cc.instantiate(this.rollItem);
        i.name = "card";
        i.parent = t;
        var o = t.getChildByName("New Node");
        if (o) {
          var n = cc.instantiate(this.rollItem);
          n.name = "card";
          n.parent = o;
          n.active = false;
        }
      }
    }
  };
  _ctor.prototype.dealSpeedRollIndex = function () {
    if (!this.isSpeed || this.isFree) {
      var e = this.testServer.resultMap;
      this.checkFree = false;
      var t = 0;
      var i = e.length;
      for (l = 0; l < e.length - 1; ++l) {
        var o = e[l];
        var n = false;
        for (var c = 1; c < o.length - 1; ++c) {
          if (o[c] == $BJNTT_config.BJNTT_config.item_type.duobao && ++t >= 2) {
            i = l + 1;
            n = true;
            break;
          }
        }
        if (n) {
          break;
        }
      }
      for (l = 0; l < e.length; ++l) {
        n = l >= i;
        this.rollSpeedIndex[l] = n;
        n && (this.checkFree = true);
      }
    } else {
      for (var l = 0; l < $BJNTT_config.BJNTT_config.w; ++l) {
        this.rollSpeedIndex[l] = false;
      }
      this.checkFree = false;
    }
  };
  _ctor.prototype.mouseOnRoll = function () {
    var e = this.rollBtn.node.getChildByName("mouse_on");
    var t = this.btnState == d.idle;
    e.active = t;
    t && this.playAnimClip(e, true);
  };
  _ctor.prototype.mouseLeaveRoll = function () {
    this.rollBtn.node.getChildByName("mouse_on").active = false;
  };
  _ctor.prototype.mouseOnAuto = function () {
    var e = this.autoBtn.node.getChildByName("ani");
    var t = this.autoCount > 0;
    e.active = t;
    t && this.playAnimClip(e, true);
  };
  _ctor.prototype.mouseLeaveAuto = function () {
    this.autoBtn.node.getChildByName("ani").active = false;
  };
  _ctor.prototype.mouseOnFree = function () {
    var e = this.freeBtn.node.getChildByName("ani");
    var t = this.freeView.active;
    e.active = t;
    t && this.playAnimClip(e, true);
  };
  _ctor.prototype.mouseLeaveFree = function () {
    this.freeBtn.node.getChildByName("ani").active = false;
  };
  _ctor.prototype.mouseOnCollect = function () {
    var e = this.collectBtn.node.getChildByName("ani");
    var t = this.freeResult.active;
    e.active = t;
    t && this.playAnimClip(e, true);
  };
  _ctor.prototype.mouseLeaveCollect = function () {
    this.collectBtn.node.getChildByName("ani").active = false;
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
              gAudio.playSound("sound/spinBtn", T);
              (t = this.testServer).clear();
              i = this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string;
              this.curBet = Number(i) * t.goldRate;
              console.log("dddddd:::-------:::", this.myGold, typeof this.myGold, this.curBet, typeof this.curBet);
              if (Number(this.myGold) < Number(this.curBet) && !this.isFree) {
                return this.showTips("钱包余额不足", "bag"), this.curGameState = s.ready, this.btnState = d.idle, this.autoCount > 0 && this.autoStopClick(), [2];
              } else {
                return [4, t.newResult(this.curBet, function () {
                  o.curGameState = s.roll;
                  if (!o.isFree) {
                    o.myGold -= o.curBet;
                    o.setGoldNum(a.bag, o.myGold);
                  }
                  var e = o.isSpeed && !o.isFree ? 0 : .15;
                  for (var t = 0; t < $BJNTT_config.BJNTT_config.w; ++t) {
                    o.rollTopIndex[t] = o.lineCount - 1;
                    o.rollStopIndex[t] = false;
                    o.rollCircle[t] = o.isSpeed && !o.isFree ? o.rollTotalCircle[t] - 2 : 0;
                    o.rollOnStop[t] = false;
                    o.rollSpeedIndex[t] = false;
                    o.rollOnSpeed[t] = false;
                    o.rollMoveSpeed[t] = o.isSpeed && !o.isFree ? 65 : 57;
                    var i = o.rollNode.children[t];
                    var n = t * e;
                    var c = function (e) {
                      var t = i.getChildByName(e.toString());
                      var c = cc.delayTime(n);
                      var l = cc.moveBy(.12, cc.v2(0, 40)).easing(cc.easeOut(1));
                      var r = cc.callFunc(function () {
                        t.getComponent($BJNTT_item.BJNTT_item).setBlur(!(o.isSpeed && !o.isFree));
                        t.stopAllActions();
                      });
                      var a = cc.sequence(c, l, r);
                      t.stopAllActions();
                      t.runAction(a);
                    };
                    for (var l = 0; l < i.childrenCount; ++l) {
                      c(l);
                    }
                    var r = n + .12;
                    var u = cc.delayTime(r);
                    var h = cc.callFunc(function () {
                      o.rollIndex++;
                      o.rollIndex == $BJNTT_config.BJNTT_config.w && (o.allOnRoll = true);
                    });
                    i.stopAllActions();
                    i.runAction(cc.sequence(u, h));
                  }
                  o.curWildData = o.getWildCount(o.testServer.resultMap);
                  o.bonusMulAni.active = false;
                  o.normalMulAni.active = false;
                  o.mulAniNode.active = false;
                  o.rollNode.active = true;
                  o.rollIndex = 0;
                  o.isFanBei = false;
                  o.enableResultNode(false);
                  o.enableLineNode(false);
                  o.dealSpeedRollIndex();
                  o.isShowLine = false;
                  o.curLine = 0;
                  o.btnState = d.roll;
                  if (!o.isFree) {
                    o.normalMulNode.active = true;
                    o.bonusMulNode.active = false;
                  }
                  o.isAutoRoll || o.playBtnStartAnim();
                  if (!o.midTips.active) {
                    o.winCount.active = false;
                    o.winGoldAnim.active = false;
                    o.bonusAnim.active = false;
                    o.midTips.active = true;
                    o.randomTipShowIndex();
                    o.playMidTips();
                  }
                  o.isFree || o.setGoldNum(a.get, 0);
                  o.itemInfoView.getChildByName("bg").active && o.screenMulFade();
                  o.preSpeed = o.isSpeed && !o.isFree;
                  gAudio.playSound("sound/spinReelActive", T, true);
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
    for (var e = 0; e < $BJNTT_config.BJNTT_config.w; ++e) {
      var t = this.rollNode.children[e];
      var i = this.resultNode.children[e];
      for (var o = 0; o < this.lineCount; ++o) {
        var n = t.getChildByName(o.toString());
        n.y = o * $BJNTT_config.BJNTT_config.height - $BJNTT_config.BJNTT_config.height / 2;
        n.stopAllActions();
        n.getComponent($BJNTT_item.BJNTT_item).setBlur(false);
        var c = i.getChildByName(o.toString());
        c.y = o * $BJNTT_config.BJNTT_config.height - $BJNTT_config.BJNTT_config.height / 2;
        c.stopAllActions();
        c.getComponent($BJNTT_item.BJNTT_item).setBlur(false);
      }
    }
  };
  _ctor.prototype.getWildCount = function (e) {
    var t = [0, 0, 0, 0, 0];
    var i = [0, 0, 0, 0, 0];
    for (var o = 0; o < $BJNTT_config.BJNTT_config.w; ++o) {
      var n = e[o];
      for (var c = 1; c < this.lineCount - 1; c++) {
        if (n[c] == $BJNTT_config.BJNTT_config.item_type.wild) {
          t[o]++;
          i[o] = c;
        }
      }
    }
    var l = [];
    for (o = 0; o < t.length; o++) {
      var r = {
        count: 0,
        index: 0
      };
      r.count = t[o];
      r.index = i[o];
      l.push(r);
    }
    return l;
  };
  _ctor.prototype.setWildAni = function () {
    var e = this.curWildData;
    var t = this.testServer.getTotalWin();
    for (var i = 0; i < e.length; i++) {
      var o = e[i];
      var n = this.rollNode.children[i];
      if (o.count > 0) {
        var c = gHelper.random(1, 2);
        if (t > 0) {
          gAudio.playSound("sound/" + (this.girlsSoundWin[i] + c.toString()), T);
        } else {
          gAudio.playSound("sound/" + (this.girlsSoundNoWin[i] + c.toString()), T);
        }
      }
      switch (o.count) {
        case 1:
          if (o.index > 2) {
            n.getChildByName("4").getComponent($BJNTT_item.BJNTT_item).playWildAni(i + 1, o.count);
          } else {
            n.getChildByName("1").getComponent($BJNTT_item.BJNTT_item).playWildAni(i + 1 + 5, o.count);
          }
          break;
        case 2:
          if (o.index > 2) {
            n.getChildByName("3").getComponent($BJNTT_item.BJNTT_item).playWildAni(i + 1, o.count);
          } else {
            n.getChildByName("1").getComponent($BJNTT_item.BJNTT_item).playWildAni(i + 1 + 5, o.count);
          }
          break;
        case 3:
          if (o.index > 3) {
            n.getChildByName("2").getComponent($BJNTT_item.BJNTT_item).playWildAni(i + 1, o.count);
          } else {
            n.getChildByName("1").getComponent($BJNTT_item.BJNTT_item).playWildAni(i + 1 + 5, o.count);
          }
          break;
        case 4:
          n.getChildByName("1").getComponent($BJNTT_item.BJNTT_item).playWildAni(i + 1, o.count);
      }
    }
  };
  _ctor.prototype.checkWild = function (e, t, i, o) {
    if (o != $BJNTT_config.BJNTT_config.item_type.wild) {
      e.setType(o);
    } else {
      i = Number(i);
      var n = this.curWildData[t];
      var c = false;
      var l = false;
      switch (n.count) {
        case 1:
          c = true;
          l = n.index > 2;
          break;
        case 2:
          l = n.index > 2;
          c = n.index > 2 ? 3 == i : 1 == i;
          break;
        case 3:
          l = n.index > 3;
          c = n.index > 3 ? 2 == i : 1 == i;
          break;
        case 4:
          l = true;
          c = 1 == i;
      }
      e.setType(o, c, l, t, n.count);
    }
  };
  _ctor.prototype.quickStop = function () {
    if (!(this.isSpeed && !this.isFree)) {
      gAudio.playSound("sound/spinReelStopQuick", T);
      this.resetRoll();
      this.setResult();
      this.rollEnd();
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
    var e = this.rollBtn.node.getChildByName("start_anim");
    e.active = true;
    this.playAnimClip(e.children[0]);
    var t = cc.delayTime(.5);
    var i = cc.callFunc(function () {
      e.active = false;
    });
    e.runAction(cc.sequence(t, i));
  };
  _ctor.prototype.itemStopAction = function (e) {
    var t = this;
    if (!this.rollOnStop[e]) {
      var i = this.rollSpeedIndex[e];
      this.rollOnStop[e] = true;
      if (this.preSpeed) {
        e == $BJNTT_config.BJNTT_config.w - 1 && gAudio.playSound("sound/spinReelStopQuick", T);
      } else if (i) {
        $BJNTT_config.BJNTT_config.w;
        gAudio.playSound("sound/fastspinStop", T);
      } else {
        gAudio.playSound("sound/spinReelStopNormal", T);
      }
      var o = false;
      if (e < $BJNTT_config.BJNTT_config.w - 1) {
        var n = e + 1;
        this.rollSpeedIndex[n] && (o = true);
      }
      if (o) {
        gAudio.playSound("sound/fastspinMain", T);
        n = e + 1;
        this.enableSpeedAnim(n, true);
        this.rollOnSpeed[n] = true;
        this.rollStopIndex[n] = false;
        var c = this.rollTopIndex[n];
        this.rollCircle[n] -= 5;
        this.offSpeed = .48;
        this.rollMoveSpeed[n] = 72 - c * ($BJNTT_config.BJNTT_config.height / 72) * this.offSpeed;
        var l = this.rollNode.children[n];
        for (var r = 0; r < l.childrenCount; ++r) {
          l.getChildByName(r.toString()).getComponent($BJNTT_item.BJNTT_item).setBlur(false);
        }
      }
      var a = i ? .3 : .2;
      var s = this.rollNode.children[e];
      var d = this.resultNode.children[e];
      var u = function (n) {
        var c = s.getChildByName(n.toString());
        var l = d.getChildByName(n.toString());
        var r = c.getComponent($BJNTT_item.BJNTT_item);
        var u = n * $BJNTT_config.BJNTT_config.height - $BJNTT_config.BJNTT_config.height / 2;
        i || (c.y = u);
        var p = function () {
          var l = e == $BJNTT_config.BJNTT_config.w - 1;
          c.getComponent($BJNTT_item.BJNTT_item).setBlur(false);
          if (n > 0 && n < t.lineCount - 1) {
            if (r.cardType == $BJNTT_config.BJNTT_config.item_type.duobao) {
              gAudio.playSound("sound/symScatter", T);
              if (t.checkFree) {
                var a = t.resultNode.children[e].getChildByName(n.toString());
                a.active = true;
                a.y = u;
                (s = a.getComponent($BJNTT_item.BJNTT_item)).setType(r.cardType);
                s.playWildDownAnim(1);
              } else {
                var s;
                (s = c.getComponent($BJNTT_item.BJNTT_item)).playWildDownAnim(2);
              }
            } else {
              r.cardType == $BJNTT_config.BJNTT_config.item_type.wild && gAudio.playSound("sound/symWildSpawn", T);
            }
          }
          if (n == t.lineCount - 1) {
            if (i) {
              t.enableSpeedAnim(e, false);
              t.rollOnSpeed[e] = false;
            } else {
              o && t.enableSpeedMask(true);
            }
            l && t.rollEnd();
          }
        };
        if (h.preSpeed) {
          p();
        } else {
          c.y = u - 30;
          c.getComponent($BJNTT_item.BJNTT_item).setBlur(false);
          cc.moveTo(.1, cc.v2(c.x, c.y + 20));
          cc.callFunc(function () {
            c.getComponent($BJNTT_item.BJNTT_item).setBlur(false);
          });
          var f = cc.moveTo(a, cc.v2(c.x, u));
          var v = cc.callFunc(function () {
            p();
          });
          var y = [f, v];
          if (i) {
            y = [f, v];
            l.y = u - 30;
            var B = cc.moveTo(a, cc.v2(c.x, u));
            l.runAction(B);
          }
          c.runAction(cc.sequence(y));
        }
      };
      var h = this;
      for (var p = 0; p < this.lineCount; ++p) {
        u(p);
      }
    }
  };
  _ctor.prototype.enableSpeedAnim = function (e, t) {
    var i = this.speedAnim.getChildByName("speed_anim" + (e + 1));
    i.active = t;
    var o = i.getChildByName("ani0");
    var n = i.getChildByName("ani1");
    var c = i.getChildByName("ani2");
    var l = i.getChildByName("ani3");
    if (t) {
      i.opacity = 0;
      var r = cc.fadeTo(.2, 255);
      i.runAction(r);
      this.playAnimClip(o, true);
      this.playAnimClip(n);
      this.playAnimClip(c);
      this.playAnimClip(l);
      (s = this.resultNode.children[e]).active = t;
      for (var a = 0; a < this.lineCount; ++a) {
        (d = s.getChildByName(a.toString())).active = t;
      }
    } else {
      r = cc.fadeTo(.2, 0);
      i.runAction(r);
      this.stopAnimClip(o);
      var s = this.resultNode.children[e];
      for (a = 0; a < this.lineCount; ++a) {
        var d;
        (d = s.getChildByName(a.toString())).getComponent($BJNTT_item.BJNTT_item).cardType != $BJNTT_config.BJNTT_config.item_type.duobao && (d.active = t);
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
  _ctor.prototype.update = function () {
    if (this.curGameState == s.roll) {
      var e = {};
      var t = {};
      var i = this.rollNode;
      var o = this.resultNode;
      var n = this.getOnSpeedIndex();
      for (var c = 0; c < this.rollIndex; ++c) {
        var l = i.children[c];
        var r = o.children[c];
        var a = this.rollMoveSpeed[c];
        if (!this.rollOnStop[c]) {
          for (var d = 0; d < l.childrenCount; ++d) {
            (p = l.getChildByName(d.toString())).y -= a;
            (y = r.getChildByName(d.toString())).y -= a;
            var u = -$BJNTT_config.BJNTT_config.height / 2 - 20;
            if (p.y < u) {
              if (this.rollStopIndex[c] && 0 == d) {
                if (c <= n) {
                  this.itemStopAction(c);
                  break;
                }
                e[c] = p;
                t[c] = y;
              } else {
                e[c] = p;
                t[c] = y;
              }
            }
          }
        }
      }
      for (var h in e) {
        c = Number(h);
        l = i.children[c];
        var p;
        var f = this.rollTopIndex[c];
        var v = l.getChildByName(f.toString());
        (p = e[c]).y = v.y + $BJNTT_config.BJNTT_config.height;
        var y;
        var B = p.getComponent($BJNTT_item.BJNTT_item);
        (y = t[c]).y = v.y + $BJNTT_config.BJNTT_config.height;
        var N = y.getComponent($BJNTT_item.BJNTT_item);
        if (++f > l.childrenCount - 1) {
          f = 0;
          if (!this.rollStopIndex[c]) {
            this.rollCircle[c]++;
            this.rollCircle[c] >= this.rollTotalCircle[c] && (this.rollStopIndex[c] = true);
          }
        }
        this.rollTopIndex[c] = f;
        if (this.rollStopIndex[c] && f >= 0 && f < $BJNTT_config.BJNTT_config.h + this.testServer.showOther) {
          var T = this.testServer.resultMap[c][f];
          if (c > n) {
            B.randomType();
            N.randomType();
          } else {
            this.checkWild(B, c, p.name, T);
            this.checkWild(N, c, y.name, T);
          }
        } else {
          B.randomType();
          N.randomType();
        }
      }
      for (c = 0; c < this.rollOnSpeed.length; ++c) {
        if (this.rollOnSpeed[c]) {
          this.rollMoveSpeed[c] -= this.offSpeed;
          this.rollMoveSpeed[c] < 7 && (this.rollMoveSpeed[c] = 7);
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
    gAudio.playMusic("sound/bgm_bonus", T);
    this.freeView.active = true;
    this.freeView.opacity = 255;
    var i = this.freeView.getChildByName("sure");
    i.active = false;
    i.opacity = 0;
    var o = this.freeView.getChildByName("mid");
    o.active = true;
    o.opacity = 0;
    var n = this.freeView.getChildByName("aniNode");
    n.active = false;
    for (var c = 0; c < n.childrenCount; c++) {
      n.children[c].active = false;
    }
    cc.find("mid/count", this.freeView).getComponent(cc.Label).string = e.toString();
    var l = cc.fadeTo(.2, 255);
    var r = cc.callFunc(function () {
      var c = cc.fadeTo(.3, 255);
      o.runAction(c);
      i.active = true;
      c = cc.fadeTo(.3, 255);
      i.runAction(c);
      n.active = true;
      var l = function (e) {
        var i = .1 * e;
        var o = cc.delayTime(i);
        var c = cc.callFunc(function () {
          n.children[e].active = true;
          t.playAnimClip(n.children[e]);
        });
        n.runAction(cc.sequence(o, c));
      };
      for (var r = 0; r < n.childrenCount; r++) {
        l(r);
      }
      t.topbg.setAnimation(0, "bg_idle", true);
      t.normalMulNode.active = false;
      t.bonusMulNode.active = true;
      t.rollbg.spriteFrame = t.bgImgs[1];
      t.freeBottomCount.active = true;
      t.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = e.toString();
      t.freeBottomCount.getChildByName("count").active = true;
      t.freeBottomCount.getChildByName("rfs").active = true;
      t.freeBottomCount.getChildByName("lfs").active = false;
      t.goldInfo.getChildByName("bet").y = -50;
      t.goldInfo.getChildByName("reward").y = -50;
      t.goldInfo.getChildByName("gold").y = -50;
      t.rollBtn.node.active = false;
      t.autoBtn.node.active = false;
      t.optBtns.active = false;
      var a = t.freeBottomCount.getChildByName("light");
      t.stopAnimClip(a);
      t.playAnimClip(a, true);
    });
    var a = cc.delayTime(6);
    var s = cc.callFunc(function () {
      t.freeSureBtnCall();
    });
    this.freeView.stopAllActions();
    this.freeView.runAction(cc.sequence(l, r, a, s));
  };
  _ctor.prototype.setFreeTime = function (e) {
    this.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = e.toString();
    if (e >= 1) {
      this.freeBottomCount.getChildByName("count").active = true;
      this.freeBottomCount.getChildByName("rfs").active = true;
      this.freeBottomCount.getChildByName("lfs").active = false;
    } else {
      this.freeBottomCount.getChildByName("count").active = false;
      this.freeBottomCount.getChildByName("rfs").active = false;
      this.freeBottomCount.getChildByName("lfs").active = true;
    }
  };
  _ctor.prototype.freeSureBtnCall = function () {
    var e = this;
    if (!this.onFreeFade) {
      gAudio.playSound("sound/uiStart", T);
      this.onFreeFade = true;
      var t = cc.fadeTo(.5, 0);
      var i = cc.callFunc(function () {
        e.freeView.active = false;
        e.onFreeFade = false;
        e.firstFree = false;
        e.freeCount--;
        e.setFreeTime(e.freeCount);
        e.curGameState = s.ready;
        e.rollBegin();
      });
      this.freeView.stopAllActions();
      this.freeView.runAction(cc.sequence(t, i));
    }
  };
  _ctor.prototype.resultSureBtnCall = function (e) {
    var t = this;
    if (!this.onResultFade) {
      this.onResultFade = true;
      gAudio.stopSound("sound/bgmTotalwinEnd");
      gAudio.resumeMusic();
      gAudio.playSound("sound/uiStart", T);
      var i = cc.fadeTo(e > 0 ? .5 : 0, 0);
      var o = cc.callFunc(function () {
        t.showWinCount("total", t.totalWinGold, false);
        t.freeResult.active = false;
        t.onResultFade = false;
        t.firstFree = false;
        t.isFree = false;
        t.freeCount = 0;
        t.freeTotalCount = 0;
        t.totalWinGold = 0;
        t.onFreeResult = false;
        t.topbg.setAnimation(0, "mg_idle", true);
        t.rollbg.spriteFrame = t.bgImgs[0];
        t.freeBottomCount.active = false;
        t.freeBottomCount.getChildByName("count").active = false;
        t.freeBottomCount.getChildByName("rfs").active = false;
        t.freeBottomCount.getChildByName("lfs").active = false;
        t.rollBtn.node.active = true;
        if (t.isAutoRoll) {
          t.autoBtn.node.active = true;
          t.rollBtn.node.active = false;
        }
        t.curGameState = s.ready;
        t.rollBtn.interactable = true;
        t.btnState = d.idle;
        t.setOptBtnEnable(true);
        t.optBtns.active = true;
        t.goldInfo.getChildByName("bet").y = 195;
        t.goldInfo.getChildByName("reward").y = 195;
        t.goldInfo.getChildByName("gold").y = 195;
        if (t.autoCount > 0) {
          t.enableAutoBtnAnim(true);
          t.isAutoRoll = true;
          t.autoCount--;
          t.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = t.autoCount.toString();
          t.rollBegin();
        }
      });
      this.freeResult.stopAllActions();
      this.freeResult.runAction(cc.sequence(i, o));
    }
  };
  _ctor.prototype.freeResultBtnCall = function () {
    var e = this;
    if (!this.onFreeResult) {
      this.onFreeResult = true;
      gAudio.stopSound("sound/bgmBigwinMain");
      gAudio.playSound("sound/bgmTotalwinEnd", T);
      var t = this.freeResult.getChildByName("midNode");
      var i = t.getChildByName("count");
      i.getComponent($GoldRoll.GoldRoll).pause();
      i.getComponent(cc.Label).string = this.totalWinGold.toFixed(2);
      var o = this.freeResult.getChildByName("sure");
      o.active = true;
      o.scale = 0;
      var n = cc.scaleTo(.2, 1.8);
      var c = cc.scaleTo(.2, 1.7);
      var l = cc.delayTime(5);
      var r = cc.callFunc(function () {
        gAudio.stopSound("sound/bgmTotalwinEnd");
        gAudio.resumeMusic();
        e.resultSureBtnCall(e.totalWinGold);
      });
      o.runAction(cc.sequence(n, c, l, r));
      var a = cc.scaleTo(.2, 1.1).easing(cc.easeSineOut());
      var s = cc.scaleTo(.2, 1);
      t.stopAllActions();
      t.runAction(cc.sequence(a, s));
    }
  };
  _ctor.prototype.setResult = function () {
    var e = this.testServer;
    var t = e.resultMap;
    for (var i = 0; i < $BJNTT_config.BJNTT_config.w; ++i) {
      var o = this.rollNode.children[i];
      var n = this.resultNode.children[i];
      for (var c = 0; c < $BJNTT_config.BJNTT_config.h + e.showOther; ++c) {
        var l = o.getChildByName(c.toString());
        var r = t[i][c];
        var a = l.getComponent($BJNTT_item.BJNTT_item);
        this.checkWild(a, i, c, r);
        var s = n.getChildByName(c.toString()).getComponent($BJNTT_item.BJNTT_item);
        this.checkWild(s, i, c, r);
      }
    }
  };
  _ctor.prototype.enableResultNode = function (e) {
    var t = $BJNTT_config.BJNTT_config;
    for (var i = 0; i < $BJNTT_config.BJNTT_config.w; ++i) {
      var o = this.resultNode.children[i];
      for (var n = 0; n < this.lineCount; ++n) {
        var c = o.getChildByName(n.toString());
        c.y = n * t.height - t.height / 2;
        c.active = e;
      }
    }
  };
  _ctor.prototype.enableRollNode = function (e) {
    for (var t = 0; t < $BJNTT_config.BJNTT_config.w; ++t) {
      var i = this.rollNode.children[t];
      for (var o = 0; o < this.lineCount; ++o) {
        var n = i.getChildByName(o.toString());
        n.active = e;
        var c = n.getComponent($BJNTT_item.BJNTT_item);
        e && c.cardType == $BJNTT_config.BJNTT_config.item_type.duobao && c.setType(c.cardType);
      }
    }
  };
  _ctor.prototype.rollEnd = function () {
    gAudio.stopSound("sound/spinReelActive");
    console.log("所有转动完成");
    this.enableResultNode(false);
    this.enableRollNode(true);
    this.enableSpeedMask(false);
    for (var e = 0; e < this.speedAnim.childrenCount; ++e) {
      this.speedAnim.children[e].active = false;
    }
    this.isSpeed && !this.isFree && this.setResult();
    this.curGameState = s.remove;
    this.allOnRoll = false;
    this.needQuickStop = false;
    this.node.stopAllActions();
    this.btnState = d.gray;
    this.showResult();
  };
  _ctor.prototype.showResult = function () {
    var e = this;
    this.curGameState = s.result;
    var t = function () {
      if (e.firstFree) {
        console.log("------：：第一次中免费");
        e.showFirstFreeHuAnim(function () {
          e.totalWinGold = 0;
          e.topbg.setAnimation(0, "mg_bg", false);
          e.setGoldNum(a.get, e.totalWinGold, false);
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
            e.showFreeResult(e.totalWinGold);
          }, .5);
        }
      } else {
        e.curGameState = s.ready;
        if (e.autoCount > 0) {
          console.log("------：：自动");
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
    var i = this.testServer.curResult;
    var o = 0;
    if (this.isFree && i.getfree > 0) {
      o = i.getfree;
      this.freeCount += o;
      this.freeTotalCount += o;
    }
    if (i.free > 0 && !this.isFree) {
      this.isFree = true;
      this.firstFree || (this.firstFree = true);
      this.freeCount = i.free;
      this.freeTotalCount = i.free;
    }
    this.drawLine();
    this.setWildAni();
    this.showMulAni(function () {
      var i = e.testServer.getTotalWin();
      if (i > 0) {
        var n = 0;
        var c = e.testServer.curResult.map_double;
        if (c > 1) {
          e.showWinCount("cur", i / c, true);
          n = .4;
        }
        e.scheduleOnce(function () {
          e.playWinAnimPop(i, function () {
            var n = null;
            n = e.isFree ? e.bonusMulAni : e.normalMulAni;
            for (var c = 0; c < 5; c++) {
              n.getChildByName("mul" + (c + 1)).getChildByName("ani").active = false;
            }
            e.showWinCount("cur", i, false, function () {
              e.myGold = e.testServer.curResult.user_gold;
              e.setGoldNum(a.bag, e.testServer.curResult.user_gold, true);
              if (e.isFree) {
                e.totalWinGold += i;
                e.setGoldNum(a.get, e.totalWinGold, true);
              } else {
                e.setGoldNum(a.get, i, true);
              }
              if (o > 0) {
                e.scheduleOnce(function () {
                  e.showFreeAgain(function () {
                    t();
                  });
                }, .8);
              } else {
                e.scheduleOnce(t, .8);
              }
            });
          });
        }, n);
      } else if (o > 0) {
        e.scheduleOnce(function () {
          e.showFreeAgain(function () {
            t();
          });
        }, .4);
      } else {
        var l = .2;
        e.isSpeed && !e.isFree && (l = .2);
        e.scheduleOnce(t, l);
      }
    });
  };
  _ctor.prototype.showFirstFreeHuAnim = function (e) {
    gAudio.playSound("sound/fastspinWinScatterHighlight", T);
    for (var t = 0; t < $BJNTT_config.BJNTT_config.w; ++t) {
      var i = this.rollNode.children[t];
      for (var o = 0; o < i.childrenCount; ++o) {
        var n = i.getChildByName(o.toString()).getComponent($BJNTT_item.BJNTT_item);
        n.cardType == $BJNTT_config.BJNTT_config.item_type.duobao && n.playWildDownAnim(3);
      }
    }
    this.scheduleOnce(function () {
      e();
    }, 1.5);
  };
  _ctor.prototype.drawLine = function () {
    var e = this.testServer.curResult.line;
    var t = Object.keys(e);
    if (t.length > 0) {
      this.lineMask.active = true;
      this.resultNode.active = true;
      gAudio.playSound("sound/prizePayoutIdle", T);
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
      var t = this.testServer.curResult.line;
      var i = Object.keys(t);
      if (this.curLine < i.length) {
        this.showOneLine();
        this.curLine++;
      } else if (this.curLine == i.length) {
        this.showAllLine();
        this.curLine = 0;
      }
      if (this.isShowLine) {
        var o = cc.delayTime(2);
        var n = cc.callFunc(function () {
          e.draw();
        });
        this.lineMask.stopAllActions();
        this.lineMask.runAction(cc.sequence(o, n));
      }
    }
  };
  _ctor.prototype.showAllLine = function () {
    var e = this.testServer.curResult.line;
    var t = $BJNTT_config.BJNTT_config.line;
    this.hideLine();
    this.lineNode.active = true;
    for (var i in e) {
      var o = t.length - Number(i);
      this.lineNode.getChildByName(o.toString()).active = true;
      for (var n = 0; n < this.lineNode.getChildByName(o.toString()).childrenCount - 1; n++) {
        var c = this.lineNode.getChildByName(o.toString()).children[n];
        c.scaleY = 0;
        var l = .3 / (this.lineNode.getChildByName(o.toString()).childrenCount - 1);
        var r = cc.delayTime(n * l);
        var a = cc.scaleTo(l, 1, 1);
        c.runAction(cc.sequence(r, a));
      }
      var s = Number(e[i]);
      for (n = 0; n < s; n++) {
        var d = this.resultNode.children[n];
        d.active = true;
        var u = 0 * n;
        var h = function (e) {
          var o = t.length - Number(i) - 1;
          if (e == t[o][n] + 1) {
            var c = d.getChildByName(e.toString());
            var l = c.getComponent($BJNTT_item.BJNTT_item);
            if (l.cardType == $BJNTT_config.BJNTT_config.item_type.wild) {
              var r = p.curWildData[n];
              var a = false;
              var s = 0;
              var h = null;
              var f = null;
              switch (r.count) {
                case 1:
                  a = true;
                  if (r.index > 2) {
                    s = n + 1;
                    h = d.getChildByName("4");
                    f = h.getComponent($BJNTT_item.BJNTT_item);
                  } else {
                    s = n + 1 + 5;
                    h = d.getChildByName("1");
                    f = h.getComponent($BJNTT_item.BJNTT_item);
                  }
                  break;
                case 2:
                  if (r.index > 2) {
                    a = true;
                    s = n + 1;
                    h = d.getChildByName("3");
                    f = h.getComponent($BJNTT_item.BJNTT_item);
                  } else if (r.index <= 2) {
                    a = true;
                    s = n + 1 + 5;
                    h = d.getChildByName("1");
                    f = h.getComponent($BJNTT_item.BJNTT_item);
                  }
                  break;
                case 3:
                  if (r.index > 3) {
                    a = true;
                    s = n + 1;
                    h = d.getChildByName("2");
                    f = h.getComponent($BJNTT_item.BJNTT_item);
                  } else if (r.index <= 3) {
                    a = true;
                    s = n + 1 + 5;
                    h = d.getChildByName("1");
                    f = h.getComponent($BJNTT_item.BJNTT_item);
                  }
                  break;
                case 4:
                  a = true;
                  s = n + 1;
                  h = d.getChildByName("1");
                  f = h.getComponent($BJNTT_item.BJNTT_item);
              }
              if (a) {
                h.active = true;
                var v = cc.delayTime(u);
                var y = cc.callFunc(function () {
                  f.playLineAniWild(s, r.count);
                });
                h.stopAllActions();
                h.runAction(cc.sequence(v, y));
              }
            } else {
              c.active = true;
              v = cc.delayTime(u);
              y = cc.callFunc(function () {
                l.playLineAni();
              });
              c.stopAllActions();
              c.runAction(cc.sequence(v, y));
            }
          }
        };
        var p = this;
        for (var f = 1; f < d.childrenCount - 1; f++) {
          h(f);
        }
      }
    }
  };
  _ctor.prototype.showOneLine = function () {
    var e = this;
    this.hideLine();
    var t = $BJNTT_config.BJNTT_config.line;
    var i = this.testServer.curResult.line;
    var o = Object.keys(i)[this.curLine];
    var n = i[o];
    var c = this.testServer.curResult.score[o];
    var l = t.length - Number(o);
    this.lineNode.getChildByName(l.toString()).active = true;
    for (var r = 0; r < this.lineNode.getChildByName(l.toString()).childrenCount - 1; r++) {
      var a = this.lineNode.getChildByName(l.toString()).children[r];
      a.scaleY = 0;
      var s = .3 / (this.lineNode.getChildByName(l.toString()).childrenCount - 1);
      var d = cc.delayTime(r * s);
      var u = cc.scaleTo(s, 1, 1);
      a.runAction(cc.sequence(d, u));
    }
    var h = false;
    var p = function (i) {
      var n = f.resultNode.children[i];
      n.active = true;
      var l = 0 * i;
      var r = function (r) {
        var a = t.length - Number(o) - 1;
        if (r == t[a][i] + 1) {
          var s = n.getChildByName(r.toString());
          var d = s.getComponent($BJNTT_item.BJNTT_item);
          if (d.cardType == $BJNTT_config.BJNTT_config.item_type.wild) {
            var u = f.curWildData[i];
            var p = false;
            var v = 0;
            var y = null;
            var B = null;
            switch (u.count) {
              case 1:
                p = true;
                if (u.index > 2) {
                  v = i + 1;
                  y = n.getChildByName("4");
                  B = y.getComponent($BJNTT_item.BJNTT_item);
                } else {
                  v = i + 1 + 5;
                  y = n.getChildByName("1");
                  B = y.getComponent($BJNTT_item.BJNTT_item);
                }
                break;
              case 2:
                if (u.index > 2) {
                  p = true;
                  v = i + 1;
                  y = n.getChildByName("3");
                  B = y.getComponent($BJNTT_item.BJNTT_item);
                } else if (u.index <= 2) {
                  p = true;
                  v = i + 1 + 5;
                  y = n.getChildByName("1");
                  B = y.getComponent($BJNTT_item.BJNTT_item);
                }
                break;
              case 3:
                if (u.index > 3) {
                  p = true;
                  v = i + 1;
                  y = n.getChildByName("2");
                  B = y.getComponent($BJNTT_item.BJNTT_item);
                } else if (u.index <= 3) {
                  p = true;
                  v = i + 1 + 5;
                  y = n.getChildByName("1");
                  B = y.getComponent($BJNTT_item.BJNTT_item);
                }
                break;
              case 4:
                p = true;
                v = i + 1;
                y = n.getChildByName("1");
                B = y.getComponent($BJNTT_item.BJNTT_item);
            }
            if (p) {
              y.active = true;
              var N = cc.delayTime(l);
              var T = cc.callFunc(function () {
                var e = 0;
                var t = false;
                if (!(2 != i || h)) {
                  h = true;
                  e = c;
                  if (s.name != y.name) {
                    s.active = true;
                    s.zIndex = 999;
                    d.playLineAniWild(v, u.count, false, e);
                  } else {
                    t = true;
                  }
                }
                if (t) {
                  B.playLineAniWild(v, u.count, true, e);
                } else {
                  B.playLineAniWild(v, u.count);
                }
              });
              y.stopAllActions();
              y.runAction(cc.sequence(N, T));
            }
          } else {
            s.active = true;
            N = cc.delayTime(l);
            T = cc.callFunc(function () {
              var t = 0;
              if (2 == i && !h) {
                h = true;
                var o = e.testServer.curResult.map_double;
                t = c / o;
              }
              d.playLineAni(t);
            });
            s.stopAllActions();
            s.runAction(cc.sequence(N, T));
          }
        }
      };
      for (var a = 1; a < n.childrenCount - 1; a++) {
        r(a);
      }
    };
    var f = this;
    for (r = 0; r < n; r++) {
      p(r);
    }
    if (5 == n) {
      gAudio.playSound("sound/prize5ofkind", T);
      this.showSixStarAni();
    }
  };
  _ctor.prototype.hideLine = function () {
    for (var e = 0; e < this.lineNode.childrenCount; e++) {
      this.lineNode.children[e].active = false;
    }
    this.enableResultNode(false);
  };
  _ctor.prototype.enableLineNode = function (e) {
    this.isShowLine = e;
    this.lineMask.active = e;
    this.enableResultNode(e);
    this.lineMask.stopAllActions();
    this.hideLine();
  };
  _ctor.prototype.playWinAnimPop = function (e, t) {
    this.bigWinView.getComponent($BJNTT_bigWin.BJNTT_bigWin).endListener = t;
    var i = this.testServer.goldRate;
    this.bigWinView.getComponent($BJNTT_bigWin.BJNTT_bigWin).play(e / i, this.curBet / i);
  };
  _ctor.prototype.enableSpeedMask = function (e) {
    var t = this;
    (function () {
      var i = t.speedMask;
      i.stopAllActions();
      if (e) {
        i.active = true;
        i.opacity = 0;
        var o = cc.fadeTo(.25, 160);
        i.runAction(o);
      } else if (i.active) {
        i.opacity = 160;
        o = cc.fadeTo(.35, 0);
        var n = cc.callFunc(function () {
          i.active = false;
        });
        i.runAction(cc.sequence(o, n));
      }
    })();
  };
  _ctor.prototype.showFreeResult = function (e) {
    var t = this;
    gAudio.playMusic("sound/bgm_mg", T);
    this.freeResult.active = true;
    this.freeResult.opacity = 0;
    if (e > 0) {
      gAudio.playSound("sound/bgmTotalwinMain", T);
      gAudio.pauseMusic();
      var i = this.freeResult.getChildByName("sure");
      i.active = false;
      i.scale = 0;
      var o = this.freeResult.getChildByName("midNode");
      o.scale = 0;
      var n = this.freeResult.getChildByName("fire");
      n.opacity = 0;
      var c = this.freeResult.getChildByName("fire2");
      c.opacity = 0;
      var l = this.freeResult.getChildByName("bg");
      l.opacity = 0;
      l.scale = 1.3;
      var r = o.getChildByName("light");
      var a = o.getChildByName("count");
      var s = cc.fadeTo(.2, 255);
      var d = cc.callFunc(function () {
        var e = cc.fadeTo(.2, 255);
        n.runAction(e);
        e = cc.fadeTo(.2, 255);
        c.runAction(e);
        e = cc.fadeTo(.2, 255);
        l.runAction(e);
        var i = cc.scaleTo(.2, 1.1);
        var a = cc.scaleTo(.2, 1);
        o.runAction(cc.sequence(i, a));
        t.stopAnimClip(r);
        t.stopAnimClip(n.children[0]);
        t.stopAnimClip(c.children[0]);
        t.playAnimClip(r, true);
        t.playAnimClip(n.children[0], true);
        t.playAnimClip(c.children[0], true);
      });
      var u = cc.sequence(s, d);
      this.freeResult.stopAllActions();
      this.freeResult.runAction(u);
      var p = function () {
        i.active = true;
        var o = cc.scaleTo(.2, 1.8);
        var n = cc.scaleTo(.2, 1.7);
        var c = cc.delayTime(5);
        var l = cc.callFunc(function () {
          gAudio.stopSound("sound/bgmTotalwinEnd");
          gAudio.resumeMusic();
          t.resultSureBtnCall(e);
        });
        i.runAction(cc.sequence(o, n, c, l));
        var r = cc.scaleTo(.3, 1.2).easing(cc.easeSineOut());
        var s = cc.scaleTo(.2, 1);
        a.runAction(cc.sequence(r, s));
      };
      a.getComponent(cc.Label).string = "0";
      o.getChildByName("freecount").getComponent(cc.Label).string = "" + this.freeTotalCount;
      var g = a.getComponent($GoldRoll.GoldRoll);
      g.play(0, e / this.testServer.goldRate, 3);
      g.endCall = function () {
        p();
        gAudio.stopSound("sound/bgmTotalwinMain");
        gAudio.playSound("sound/bgmTotalwinEnd", T);
      };
    } else {
      this.resultSureBtnCall(e);
    }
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
    var c = e.parent.getBoundingBox().width;
    if (n < c) {
      e.anchorX = .5;
      e.x = c / 2;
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
      e.x = 15;
      var l = cc.delayTime(2);
      var r = cc.moveTo(n / c * 6, cc.v2(-n - 20, 0));
      var a = cc.callFunc(function () {
        t.midTipShowIndex++;
        if (t.midTipShowIndex >= t.midTips.childrenCount) {
          t.midTipShowIndex = 0;
          t.randomTipShowIndex();
        }
        t.playMidTips();
      });
      e.runAction(cc.sequence(l, r, a));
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
  _ctor.prototype.showSixStarAni = function () {
    var e = this;
    this.flowerAni.active = true;
    this.playAnimClip(this.flowerAni);
    this.sixStarAni.active = true;
    this.sixStarAni.opacity = 255;
    this.sixStarAni.scale = 0;
    var t = cc.scaleTo(.2, .8);
    var i = cc.scaleTo(1, .85);
    var o = cc.fadeTo(.2, 0);
    var n = cc.callFunc(function () {
      e.sixStarAni.active = false;
      e.flowerAni.active = false;
    });
    this.sixStarAni.stopAllActions();
    this.sixStarAni.runAction(cc.sequence(t, i, o, n));
  };
  _ctor.prototype.bottomClick = function (e, t) {
    var i = this;
    this.testServer;
    switch (t) {
      case "start":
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
          color: $BJNTT_config.BJNTT_config.theme_color,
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
          color: $BJNTT_config.BJNTT_config.theme_color
        });
        break;
      case "show_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("menu");
        break;
      case "quit":
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.quit_game, $BJNTT_config.BJNTT_config.theme_color);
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
          color: $BJNTT_config.BJNTT_config.theme_color,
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
        var c = gAudio.getSoundVolume();
        var l = Boolean(n);
        var r = Boolean(c);
        gAudio.setMusicVolume(l ? 0 : 1);
        gAudio.setSoundVolume(r ? 0 : 1);
        var d = gAudio.getMusicVolume() > 0 ? "Group" : "ic_soundoff";
        gHelper.loadPic("image/common/" + d, this.menuBtns.getChildByName("sound").getChildByName("btn"), T);
        break;
      case "odds":
        gAudio.playSound("sound/menu_icon_press");
        var u = [];
        for (var h = 1; h <= 3; ++h) {
          u.push("image/setting2/peifu/" + h);
        }
        gUI.showLayer(gConfig.layer.odds, {
          pics: u,
          color: $BJNTT_config.BJNTT_config.theme_color,
          game: T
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
          color: $BJNTT_config.BJNTT_config.theme_color,
          game: T
        });
        break;
      case "record":
        if (this.isFree || this.isAutoRoll) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        if (this.curGameState == s.roll) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.bet_record, {
          rate: this.testServer.goldRate,
          color: $BJNTT_config.BJNTT_config.theme_color,
          freeType: $BJNTT_config.BJNTT_config.item_type.duobao,
          mulConfig: $BJNTT_config.BJNTT_config.item_mul,
          custom: function (e) {
            gUI.showLayer("prefab/BJNTT_BetDetail", {
              goldRate: i.testServer.goldRate,
              mulConfig: $BJNTT_config.BJNTT_config.item_mul,
              freeType: $BJNTT_config.BJNTT_config.item_type.duobao,
              color: e.color,
              detailId: e.detailId,
              order: e.order
            }, T);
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
      var t = cc.fadeTo(.2, 0);
      var i = cc.callFunc(function () {
        e.isAutoRoll = false;
        e.autoCount = 0;
        e.autoBtn.node.active = false;
        e.rollBtn.node.active = true;
        e.rollBtn.interactable = true;
        e.isAutoFade = false;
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
      var c = n.pre_y;
      isNaN(Number(c)) && (c = n.pre_y = n.y);
      var l = "show" == e;
      var r = l ? -150 : 150;
      n.y = l ? c + r : c;
      n.opacity = l ? 0 : 255;
      var a = cc.moveTo(.17, cc.v2(n.x, n.y - r));
      var s = cc.fadeTo(.17, l ? 255 : 0);
      var d = cc.spawn(a, s);
      var u = cc.callFunc(function () {
        n.active = l;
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
      var c = n.node.getComponent($GoldRoll.GoldRoll);
      if (c) {
        c.play(n.string, t, .5);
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
    var c = n.getChildByName("btn").getComponent(cc.Button);
    c.node.color = o.color;
    c.normalColor = o.normal;
    c.pressedColor = o.press;
    c.hoverColor = o.hover;
    c.disabledColor = o.disable;
    for (var l = 0; l < c.node.childrenCount; ++l) {
      c.node.children[l].color = o.color;
    }
    o = i.add;
    (c = (n = this.optBtns.getChildByName("add")).getChildByName("btn").getComponent(cc.Button)).node.color = o.color;
    c.normalColor = o.normal;
    c.pressedColor = o.press;
    c.hoverColor = o.hover;
    c.disabledColor = o.disable;
    for (l = 0; l < c.node.childrenCount; ++l) {
      c.node.children[l].color = o.color;
    }
    o = i.menu;
    (c = (n = this.optBtns.getChildByName("menu")).getChildByName("btn").getComponent(cc.Button)).node.color = o.color;
    c.normalColor = o.normal;
    c.pressedColor = o.press;
    c.hoverColor = o.hover;
    c.disabledColor = o.disable;
    for (l = 0; l < c.node.childrenCount; ++l) {
      c.node.children[l].color = o.color;
    }
    o = i.auto;
    (c = (n = this.optBtns.getChildByName("auto")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (l = 0; l < c.node.childrenCount; ++l) {
      c.node.children[l].color = e;
    }
    o = i.speed;
    (c = (n = this.optBtns.getChildByName("speed")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (l = 0; l < c.node.childrenCount; ++l) {
      c.node.children[l].color = e;
    }
    var r = {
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
    for (var a in r) {
      var s = r[a];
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
    var c = this.winCount.getChildByName("total_win");
    n.active = false;
    c.active = false;
    var l = this.winCount.getChildByName("count").getComponent(cc.Label);
    l.string = "";
    this.playAnimClip(this.winCount);
    n.active = "cur" == e;
    c.active = "total" == e;
    l.string = "" + t;
    this.winGoldAnim.active = true;
    var r = 0;
    for (var a = this.winGoldAnim.children; r < a.length; r++) {
      var s = a[r];
      s.active = true;
      this.playAnimClip(s);
    }
    var d = this.testServer.goldRate;
    if (t / d / (this.curBet / d) > 5) {
      this.bonusAnim.active = true;
      this.bonusAnim.scale = 0;
      this.playAnimClip(this.bonusAnim);
      var u = this.bonusAnim.getChildByName("lightAni");
      this.playAnimClip(u, true);
      var p = this.winCount.getChildByName("count").getComponent($GoldRoll.GoldRoll);
      p.play(0, t, 1);
      p.endCall = function () {
        gAudio.stopSound("sound/prizeMediumwinMain");
        gAudio.playSound("sound/prizeMediumwinEnd", T);
        o && o();
      };
      gAudio.playSound("sound/prizeMediumwinMain", T);
    } else {
      if (i) {
        gAudio.playSound("sound/prizeSmallwinMultiplied", T);
      } else {
        gAudio.playSound("sound/prizeSmallwin", T);
      }
      o && o();
    }
  };
  _ctor.prototype.showMulAni = function (e) {
    var t = this;
    if (this.testServer.getTotalWin() <= 0) {
      e && e();
    } else {
      var i = [];
      var o = this.curWildData;
      for (var n = 0; n < o.length; n++) {
        if (4 == o[n].count) {
          i.push(n + 1);
          this.isFanBei = true;
        }
      }
      var c = null;
      c = this.isFree ? this.bonusMulAni : this.normalMulAni;
      for (n = 0; n < c.childrenCount; n++) {
        c.children[n].active = false;
        this.mulAniNode.children[n].active = false;
      }
      c.active = true;
      this.mulAniNode.active = true;
      var l = 1;
      var r = function (e) {
        var o = i[e];
        l *= o;
        var n = c.getChildByName("mul" + o);
        n.active = true;
        n.y = 0;
        var r = a.mulAniNode.getChildByName("ani" + o);
        var s = r.getChildByName("numAni");
        var d = r.getChildByName("numAni2");
        var u = cc.delayTime(1);
        var h = cc.moveTo(.3, cc.v2(n.x, 28));
        var p = cc.callFunc(function () {
          gAudio.playSound("sound/symWildWin", T);
          r.active = true;
          var e = n.getChildByName("ani");
          e.active = true;
          var o = r.getChildByName("ani");
          o.active = true;
          t.playAnimClip(e, true);
          t.playAnimClip(o);
          if (i.length > 1) {
            d.active = true;
            t.playAnimClip(d);
          } else {
            s.active = true;
            t.playAnimClip(s);
          }
        });
        var g = cc.delayTime(.1);
        var m = cc.callFunc(function () {
          gAudio.playSound("sound/prizeMultiplierFly", T);
        });
        var f = cc.delayTime(.5);
        var v = cc.callFunc(function () {
          gAudio.playSound("sound/prizeMultiplierCombine", T);
          s.active = false;
          d.active = false;
        });
        n.runAction(cc.sequence(u, cc.spawn(h, p), g, m, f, v));
      };
      var a = this;
      for (n = 0; n < i.length; n++) {
        r(n);
      }
      if (i.length > 1) {
        var s = cc.find("bottom_tip/flowerAni", this.node);
        var d = cc.find("bottom_tip/light", this.node);
        var u = cc.find("bottom_tip/numAni", this.node);
        var h = cc.delayTime(1.4);
        var p = cc.callFunc(function () {
          s.active = true;
          t.playAnimClip(s);
          d.active = true;
          t.playAnimClip(d);
          u.getComponent(cc.Label).string = "x" + l;
          u.active = true;
          t.playAnimClip(u);
        });
        var g = cc.delayTime(1.3);
        var m = cc.callFunc(function () {
          s.active = false;
          d.active = false;
          u.active = false;
          e && e();
        });
        c.runAction(cc.sequence(h, p, g, m));
      }
      var f = 0;
      if (1 == i.length) {
        f = 1.5;
      } else {
        i.length > 1 && (f = 2.7);
      }
      var v = cc.delayTime(f);
      var y = cc.callFunc(function () {
        e && e();
      });
      this.node.runAction(cc.sequence(v, y));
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
    gHelper.loadPic(t, e, T);
    t = this.isSpeed ? "image/common/turbo_shadow" : "image/common/speed_off";
    gHelper.loadPic(t, e.children[0], T);
    var i = this.optBtns.getChildByName("speed").getChildByName("anim");
    i.active = false;
    i.color = $BJNTT_config.BJNTT_config.theme_color;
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
    t.color = $BJNTT_config.BJNTT_config.theme_color;
    t.getComponent(sp.Skeleton).setAnimation(0, "com_but_zidong", true);
  };
  _ctor.prototype.showTips = function (e, t) {
    var i = this;
    undefined === t && (t = "");
    var o = Boolean(t);
    var n = this.popTip.children[0];
    o && (e = " " + e);
    n.getChildByName("des").getComponent(cc.Label).string = e;
    var c = n.getChildByName("icon");
    c.active = o;
    if ("bag" == t) {
      gHelper.loadPic("image/common/ic_wallet_open 1", c, T);
    } else if ("speed" == t) {
      var l = this.isSpeed ? "shandian" : "speed_off";
      gHelper.loadPic("image/common/" + l, c, T);
    }
    this.popTip.active = true;
    this.popTip.scale = 1.1;
    this.popTip.opacity = 255;
    var r = cc.scaleTo(.1, 1.25);
    var a = cc.scaleTo(.1, 1);
    var s = cc.delayTime(2);
    var d = cc.fadeTo(1, 0);
    var u = cc.callFunc(function () {
      i.popTip.active = false;
    });
    this.popTip.stopAllActions();
    this.popTip.runAction(cc.sequence(r, a, s, d, u));
  };
  _ctor.prototype.screenStopClick = function (e) {
    var t = this;
    this.curGameState == s.roll && (this.needQuickStop = true);
    var i = e.getLocationX();
    var o = e.getLocationY();
    var n = this.node.convertToNodeSpaceAR(cc.v2(i, o));
    this.pointAni.active = true;
    this.pointAni.opacity = 255;
    this.pointAni.x = n.x;
    this.pointAni.y = n.y;
    this.playAnimClip(this.pointAni);
    var c = cc.delayTime(.1);
    var l = cc.fadeOut(.2);
    var r = cc.callFunc(function () {
      t.pointAni.active = false;
    });
    this.pointAni.runAction(cc.sequence(c, l, r));
  };
  _ctor.prototype.screenMulClick = function (e) {
    if (this.curGameState == s.ready && !this.isAutoRoll && !this.isFree) {
      var t = e.getLocationX();
      var i = e.getLocationY();
      var o = this.rollNode.convertToWorldSpaceAR(cc.v2(0, 0));
      var n = (cc.winSize.width - $BJNTT_config.BJNTT_config.width * $BJNTT_config.BJNTT_config.w) / 2;
      if (!(i < o.y || i > o.y + $BJNTT_config.BJNTT_config.height * $BJNTT_config.BJNTT_config.h || t < n || t > cc.winSize.width - n)) {
        gAudio.playSound("sound/uiStart", T);
        var c = Math.floor((t - n) / $BJNTT_config.BJNTT_config.width);
        var l = c <= 2 ? "right" : "left";
        var r = Math.floor((i - o.y) / $BJNTT_config.BJNTT_config.height) + 1;
        var a = this.rollNode.children[c].getChildByName("" + r).getComponent($BJNTT_item.BJNTT_item).cardType;
        var d = this.curWildData[c];
        var u = "info_";
        if (a == $BJNTT_config.BJNTT_config.item_type.wild && d.count > 1) {
          u = "wild_";
        } else {
          a != $BJNTT_config.BJNTT_config.item_type.wild && a != $BJNTT_config.BJNTT_config.item_type.duobao || (u = "hu_");
        }
        u += l;
        var h = this.itemInfoView.getChildByName("bg");
        for (var p = 0; p < this.itemInfoView.childrenCount; ++p) {
          var f = this.itemInfoView.children[p];
          "bg" != f.name && (f.active = false);
        }
        if (!h.active) {
          h.active = true;
          h.opacity = 0;
          var v = cc.fadeTo(.15, 130);
          h.stopAllActions();
          h.runAction(v);
        }
        var y = this.itemInfoView.getChildByName(u);
        y.active = true;
        if (a != $BJNTT_config.BJNTT_config.item_type.wild && a != $BJNTT_config.BJNTT_config.item_type.duobao) {
          var B = y.getChildByName("count");
          var N = y.getChildByName("mul");
          for (p = 0; p < B.childrenCount; p++) {
            B.children[p].active = false;
            N.children[p].active = false;
          }
          var C = Object.keys($BJNTT_config.BJNTT_config.item_mul[a]);
          for (p = 0; p < C.length; ++p) {
            var b = C[p];
            var _ = B.getChildByName("count" + (C.length - p));
            _.active = true;
            _.getComponent(cc.Label).string = b;
            var A = N.getChildByName("mul" + (C.length - p));
            A.active = true;
            A.getComponent(cc.Label).string = $BJNTT_config.BJNTT_config.item_mul[a][Number(b)];
          }
        } else {
          var S = y.getChildByName("New Label");
          var w = a == $BJNTT_config.BJNTT_config.item_type.duobao ? "3/4/5 夺宝符号可触发免费旋转。" : "百搭符号可替代除夺宝外的所有符号。";
          S.getComponent(cc.Label).string = w;
          y.getChildByName("New Node").active = false;
        }
        if (a == $BJNTT_config.BJNTT_config.item_type.wild) {
          var J = y.getChildByName("New Node");
          J.active = true;
          if (1 == d.count) {
            y.getChildByName("card").active = false;
            (L = J.getChildByName("card").getComponent($BJNTT_item.BJNTT_item)).node.x = 0;
            L.node.active = true;
            L.reset();
            if (d.index > 2) {
              L.playWildAni(c + 1, d.count);
            } else {
              L.playWildAni(c + 1 + 5, d.count);
            }
            var x = "right" == l ? -2 : $BJNTT_config.BJNTT_config.width + 3;
            var F = c * $BJNTT_config.BJNTT_config.width + x;
            var I = r * $BJNTT_config.BJNTT_config.height + o.y - $BJNTT_config.BJNTT_config.height / 2;
            var R = this.itemInfoView.convertToNodeSpaceAR(cc.v2(F, I));
            y.x = R.x;
            y.y = R.y;
            v = cc.fadeTo(.15, 255);
            y.opacity = 0;
            y.stopAllActions();
            y.runAction(v);
          } else {
            y.getChildByName("card").active = false;
            y.height = 150 * d.count;
            y.getChildByName("bg").height = 150 * d.count;
            J.height = 150 * d.count;
            (L = J.getChildByName("card").getComponent($BJNTT_item.BJNTT_item)).node.x = 0;
            L.node.active = true;
            L.reset();
            x = "right" == l ? -2 : $BJNTT_config.BJNTT_config.width + 3;
            F = c * $BJNTT_config.BJNTT_config.width + x;
            I = 0;
            switch (d.count) {
              case 2:
                if (d.index > 2) {
                  L.playWildAni(c + 1, d.count);
                  I = 3 * $BJNTT_config.BJNTT_config.height + o.y;
                } else {
                  L.playWildAni(c + 1 + 5, d.count);
                  I = 1 * $BJNTT_config.BJNTT_config.height + o.y;
                }
                break;
              case 3:
                if (d.index > 3) {
                  L.playWildAni(c + 1, d.count);
                  I = 3 * $BJNTT_config.BJNTT_config.height + o.y - $BJNTT_config.BJNTT_config.height / 2;
                } else {
                  L.playWildAni(c + 1 + 5, d.count);
                  I = 2 * $BJNTT_config.BJNTT_config.height + o.y - $BJNTT_config.BJNTT_config.height / 2;
                }
                break;
              case 4:
                I = 2 * $BJNTT_config.BJNTT_config.height + o.y;
                L.playWildAni(c + 1, d.count);
            }
            R = this.itemInfoView.convertToNodeSpaceAR(cc.v2(F, I));
            y.x = R.x;
            y.y = R.y;
            v = cc.fadeTo(.15, 255);
            y.opacity = 0;
            y.stopAllActions();
            y.runAction(v);
          }
        } else {
          y.getChildByName("card").active = true;
          var L = y.getChildByName("card").getComponent($BJNTT_item.BJNTT_item);
          x = "right" == l ? $BJNTT_config.BJNTT_config.width / 2 + 3 : -$BJNTT_config.BJNTT_config.width / 2 - 2.5;
          L.node.x = x;
          L.node.y = 0;
          L.reset();
          L.setType(a);
          L.playWinAni();
          x = "right" == l ? -2 : $BJNTT_config.BJNTT_config.width + 3;
          F = c * $BJNTT_config.BJNTT_config.width + x;
          I = r * $BJNTT_config.BJNTT_config.height + o.y - $BJNTT_config.BJNTT_config.height / 2;
          R = this.itemInfoView.convertToNodeSpaceAR(cc.v2(F, I));
          y.x = R.x;
          y.y = R.y;
          v = cc.fadeTo(.15, 255);
          y.opacity = 0;
          y.stopAllActions();
          y.runAction(v);
        }
      }
    }
  };
  _ctor.prototype.screenMulFade = function () {
    var e = function (e) {
      var i = t.itemInfoView.children[e];
      var o = cc.fadeTo(.1, 0);
      var n = cc.callFunc(function () {
        i.active = false;
      });
      var c = cc.sequence(o, n);
      i.stopAllActions();
      i.runAction(c);
    };
    var t = this;
    for (var i = 0; i < this.itemInfoView.childrenCount; ++i) {
      e(i);
    }
  };
  _ctor.prototype.showFreeAgain = function (e) {
    var t = this;
    this.freeAgain.active = true;
    this.freeAgain.opacity = 255;
    var i = cc.delayTime(1);
    var o = cc.callFunc(function () {
      if (t.freeBottomCount.getChildByName("lfs").active) {
        t.freeBottomCount.getChildByName("count").active = true;
        t.freeBottomCount.getChildByName("rfs").active = true;
        t.freeBottomCount.getChildByName("lfs").active = false;
      }
      var e = t.freeBottomCount.getChildByName("count");
      var i = cc.scaleTo(.15, 1.3);
      var o = cc.callFunc(function () {
        e.getComponent(cc.Label).string = "" + t.freeCount;
      });
      var n = cc.scaleTo(.15, 1);
      e.stopAllActions();
      e.runAction(cc.sequence(i, o, n));
    });
    var n = cc.delayTime(2);
    var c = cc.fadeTo(.2, 0);
    var l = cc.callFunc(function () {
      t.freeAgain.active = false;
      e();
    });
    this.freeAgain.stopAllActions();
    this.freeAgain.runAction(cc.sequence(i, o, n, c, l));
  };
  _ctor.prototype.playAnimClip = function (e, t, i) {
    var o = e.getComponent(cc.Animation);
    (i ? o.play(i) : o.play()).wrapMode = t ? cc.WrapMode.Loop : cc.WrapMode.Normal;
  };
  _ctor.prototype.stopAnimClip = function (e) {
    e.getComponent(cc.Animation).stop();
  };
  _ctor.prototype.newRecordMap = function () {};
  _ctor.prototype.newRecordItem = function () {};
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rollNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "resultNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "goldInfo", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "menuBtns", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "optBtns", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "lineMask", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "rollItem", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "rollBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeResult", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winGoldAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bonusAnim", undefined);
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
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeAgain", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "pointAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "flowerAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "sixStarAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "normalMulNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bonusMulNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "normalMulAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bonusMulAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "mulAniNode", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "topbg", undefined);
  cc__decorate([ccp_property(cc.Sprite)], _ctor.prototype, "rollbg", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "collectBtn", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "freeBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "lineNode", undefined);
  cc__decorate([ccp_property(cc.SpriteFrame)], _ctor.prototype, "bgImgs", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($GameBase.GameBase);
exports.BJNTT_main = exp_BJNTT_main;