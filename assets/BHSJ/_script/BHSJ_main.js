var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BHSJ_main = undefined;
var a;
var s;
var d;
var $Events = require("Events");
var $GoldRoll = require("GoldRoll");
var $BHSJ_bigWin = require("BHSJ_bigWin");
var $BHSJ_config = require("BHSJ_config");
var $BHSJ_item = require("BHSJ_item");
var $BHSJ_TestServer = require("BHSJ_TestServer");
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
var S = $BHSJ_config.BHSJ_config.bundleName;
var exp_BHSJ_main = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.rollNode = null;
    t.resultNode = null;
    t.wildNode = null;
    t.freeRollNode1 = null;
    t.freeRollNode2 = null;
    t.freeResultNode1 = null;
    t.freeResultNode2 = null;
    t.freeWildNode1 = null;
    t.freeWildNode2 = null;
    t.freeMask1 = null;
    t.freeMask2 = null;
    t.freeRollNodeParent1 = null;
    t.freeRollNodeParent2 = null;
    t.topNode = null;
    t.midNode = null;
    t.goldInfo = null;
    t.menuBtns = null;
    t.optBtns = null;
    t.speedMask = null;
    t.lineMask = null;
    t.wildMask = null;
    t.freeWildMask1 = null;
    t.freeWildMask2 = null;
    t.rollItem = null;
    t.rollBtn = null;
    t.speedAnim = null;
    t.freeView = null;
    t.freeResult = null;
    t.winGoldAnim0 = null;
    t.winGoldAnim = null;
    t.winGoldAnim2 = null;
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
    t.sixStarAni = null;
    t.numAni = null;
    t.numAni2 = null;
    t.numAni3 = null;
    t.numAni4 = null;
    t.numAni5 = null;
    t.collectBtn = null;
    t.freeBtn = null;
    t.rolllight = null;
    t.testServer = new $BHSJ_TestServer.BHSJ_TestServer();
    t.curGameState = s.ready;
    t.rollIndex = 0;
    t.onBtnAction = false;
    t.rollTopIndex = [];
    t.rollStopIndex = [];
    t.rollCircle = [];
    t.rollOnStop = [];
    t.rollOnSpeed = [];
    t.rollMoveSpeed = [];
    t.rollTotalCircle = [];
    t.rollSpeedIndex = [];
    t.freeRollTopIndex = [];
    t.freeRollStopIndex = [];
    t.freeRollCircle = [];
    t.freeRollOnStop = [];
    t.freeRollMoveSpeed = [];
    t.freeRollTotalCircle = [];
    t.freeRollTopIndex2 = [];
    t.freeRollStopIndex2 = [];
    t.freeRollCircle2 = [];
    t.freeRollOnStop2 = [];
    t.btnState = d.idle;
    t.checkFree = false;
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
    t.offSpeed = .45;
    t.isSpeed = false;
    t.preSpeed = false;
    t.needQuickStop = false;
    t.allOnRoll = false;
    t.bigWinView = null;
    t.curLine = 0;
    t.isShowLine = false;
    t.roomInfo = null;
    t.needQuickSpeed = false;
    t.isFirstDrawLine = false;
    t.isPlayMidTips = false;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.setThemeColor($BHSJ_config.BHSJ_config.theme_color);
  };
  _ctor.prototype.reconnect = function () {};
  _ctor.prototype.init = function () {
    var e = this.testServer;
    this.testServer.initEvent();
    var t = e.first_map;
    this.createRollView(this.rollNode, t);
    this.createRollView(this.resultNode, t);
    this.createRollView(this.wildNode, t);
    var i = e.free_first_map;
    this.createFreeRollView(this.freeRollNode1, i);
    this.createFreeRollView(this.freeRollNode2, i);
    this.createFreeRollView(this.freeResultNode1, i);
    this.createFreeRollView(this.freeResultNode2, i);
    this.createFreeRollView(this.freeWildNode1, i);
    this.createFreeRollView(this.freeWildNode2, i);
    this.setThemeColor($BHSJ_config.BHSJ_config.theme_color);
    this.setGoldColor("roll_stop");
    this.showBtns("opt", false);
    this.setGoldNum(a.get, 0);
    this.enableLineNode(false);
    this.rolllight.active = false;
    this.freeBottomCount.active = false;
    this.pointAni.active = false;
    this.rollNode.active = true;
    this.rollBtn.node.active = true;
    this.onBtnAction = false;
    this.lineMask.active = false;
    this.wildMask.active = false;
    this.freeWildMask1.active = false;
    this.freeWildMask2.active = false;
    this.speedMask.active = false;
    this.resultNode.active = true;
    this.wildNode.active = true;
    this.freeView.active = false;
    this.enableResultNode(false);
    this.enableFreeResultNode(false);
    this.enableWildNode(false);
    this.enableFreeWildNode(false);
    this.freeResult.active = false;
    this.freeMask1.active = false;
    this.freeMask2.active = false;
    this.freeResultNode1.active = true;
    this.freeResultNode2.active = true;
    this.freeWildNode1.active = true;
    this.freeWildNode2.active = true;
    this.isPlayMidTips = false;
    this.isFirstDrawLine = false;
    this.numAni.active = false;
    this.checkFree = false;
    this.totalWinGold = 0;
    this.sixStarAni.active = false;
    this.itemInfoView.active = true;
    this.midTips.active = true;
    this.winCount.active = false;
    this.winGoldAnim0.active = false;
    this.winGoldAnim.active = false;
    this.winGoldAnim2.active = false;
    this.autoBtn.node.active = false;
    this.popTip.active = false;
    this.freeAgain.active = false;
    this.resetNumAni();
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
      gAudio.playMusic("sound/bgm_fs", S);
    } else {
      gAudio.playMusic("sound/bgm_mg", S);
    }
    this.init();
    if (this.roomInfo && this.roomInfo.free) {
      this.isFree = true;
      this.freeCount = this.roomInfo.free;
      this.freeTotalCount = this.roomInfo.all_free;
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
      this.setFreeTime(this.freeCount);
      this.node.getChildByName("bottom_tip").y = 400;
      this.midTips.active = true;
      this.midTipShowIndex = 0;
      this.tipShowIndexArr = [];
      this.randomTipShowIndex();
      this.isPlayMidTips = true;
      this.playMidTips();
      this.midNode.active = false;
      this.node.getChildByName("bottom_bg").active = false;
      var e = this.freeBottomCount.getChildByName("tipNode");
      var t = this.freeBottomCount.getChildByName("topTip");
      var i = this.freeBottomCount.getChildByName("bottomTip");
      var o = this.freeBottomCount.getChildByName("bg2");
      var n = this.freeBottomCount.getChildByName("topbg2");
      var c = this.freeRollNodeParent1.getChildByName("bgNode");
      var r = this.freeRollNodeParent2.getChildByName("bgNode");
      e.active = true;
      this.playAnimClip(e, true);
      t.active = true;
      t.y = 648;
      i.active = true;
      i.y = -440;
      o.active = true;
      n.active = true;
      c.opacity = 0;
      r.opacity = 0;
      this.freeRollNodeParent1.active = true;
      this.freeRollNodeParent2.active = true;
      this.freeRollNodeParent1.y = -395;
      this.freeRollNodeParent2.y = 200;
      this.topNode.active = false;
    } else {
      this.midNode.active = true;
      this.node.getChildByName("bottom_tip").y = 0;
      this.tipShowIndexArr = [];
      this.randomTipShowIndex();
      this.isPlayMidTips = true;
      this.playMidTips();
      this.topNode.active = true;
      var l = this.topNode.getChildByName("uplight");
      this.playAnimClip(l, true);
      var a = this.topNode.getChildByName("downlight");
      this.playAnimClip(a, true);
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
    var i = $BHSJ_config.BHSJ_config;
    for (var o = 0; o < t.length; ++o) {
      this.rollTopIndex[o] = t[o].length - 1;
      this.rollStopIndex[o] = false;
      this.rollCircle[o] = 0;
      this.rollOnStop[o] = false;
      this.rollSpeedIndex[o] = false;
      this.rollOnSpeed[o] = false;
      this.rollMoveSpeed[o] = 57;
      this.rollTotalCircle[o] = 4;
      var n = e.children[o];
      for (var c = 0; c < t[o].length; ++c) {
        var r = cc.instantiate(this.rollItem);
        r.parent = n;
        r.y = c * i.height - i.height / 2;
        r.x = 0;
        r.name = "" + c;
        r.getComponent($BHSJ_item.BHSJ_item).setType(t[o][c]);
      }
    }
  };
  _ctor.prototype.createFreeRollView = function (e, t) {
    var i = $BHSJ_config.BHSJ_config;
    for (var o = 0; o < t.length; ++o) {
      this.freeRollTopIndex[o] = t[o].length - 1;
      this.freeRollStopIndex[o] = false;
      this.freeRollCircle[o] = 0;
      this.freeRollOnStop[o] = false;
      this.freeRollMoveSpeed[o] = 57;
      this.freeRollTotalCircle[o] = 4;
      var n = e.children[o];
      for (var c = 0; c < t[o].length; ++c) {
        var r = cc.instantiate(this.rollItem);
        r.parent = n;
        r.y = c * i.height - i.height / 2;
        r.x = 0;
        r.name = "" + c;
        r.getComponent($BHSJ_item.BHSJ_item).setType(t[o][c]);
      }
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
  _ctor.prototype.dealSpeedRollIndex = function () {
    if (!this.isSpeed || this.isFree) {
      var e = this.testServer.resultMap[0];
      this.checkFree = false;
      var t = 0;
      var i = e.length;
      for (r = 0; r < e.length - 1; ++r) {
        var o = e[r];
        var n = false;
        for (var c = 1; c < o.length - 1; ++c) {
          if (o[c] == $BHSJ_config.BHSJ_config.item_type.free && ++t >= 2) {
            i = r + 1;
            n = true;
            break;
          }
        }
        if (n) {
          break;
        }
      }
      for (r = 0; r < e.length; ++r) {
        n = r >= i;
        this.rollSpeedIndex[r] = n;
        n && (this.checkFree = true);
      }
    } else {
      for (var r = 0; r < $BHSJ_config.BHSJ_config.w; ++r) {
        this.rollSpeedIndex[r] = false;
        this.checkFree = false;
      }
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
              gAudio.playSound("sound/spinBtn", S);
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
                  if (!o.isFree) {
                    o.rolllight.active = true;
                    o.playAnimClip(o.rolllight, false);
                    var e = cc.delayTime(.3);
                    var t = cc.callFunc(function () {
                      o.rolllight.active = false;
                    });
                    o.rolllight.runAction(cc.sequence(e, t));
                  }
                  var i = o.firstFree || o.isSpeed && !o.isFree ? 0 : .15;
                  if (o.isFree) {
                    for (var n = 0; n < $BHSJ_config.BHSJ_config.freeW; ++n) {
                      var c = o.freeRollNode1.children[n];
                      var r = o.freeRollNode2.children[n];
                      o.freeRollTopIndex[n] = c.childrenCount - 1;
                      o.freeRollTopIndex2[n] = r.childrenCount - 1;
                      o.freeRollStopIndex[n] = false;
                      o.freeRollStopIndex2[n] = false;
                      o.freeRollCircle[n] = o.firstFree ? -99 : 0;
                      o.freeRollCircle2[n] = o.firstFree ? -99 : 0;
                      o.freeRollOnStop[n] = false;
                      o.freeRollOnStop2[n] = false;
                      o.freeRollMoveSpeed[n] = o.isSpeed && !o.isFree ? 90 : 57;
                      var l = n * i;
                      var u = function (e) {
                        var t = c.getChildByName(e.toString());
                        var i = cc.delayTime(l);
                        var n = cc.moveBy(.12, cc.v2(0, 40)).easing(cc.easeOut(1));
                        var a = cc.callFunc(function () {
                          t.getComponent($BHSJ_item.BHSJ_item).setBlur(!(o.isSpeed && !o.isFree));
                          t.stopAllActions();
                        });
                        var s = cc.sequence(i, n, a);
                        t.stopAllActions();
                        t.runAction(s);
                        var d = r.getChildByName(e.toString());
                        i = cc.delayTime(l);
                        n = cc.moveBy(.12, cc.v2(0, 40)).easing(cc.easeOut(1));
                        a = cc.callFunc(function () {
                          d.getComponent($BHSJ_item.BHSJ_item).setBlur(!(o.isSpeed && !o.isFree));
                          d.stopAllActions();
                        });
                        s = cc.sequence(i, n, a);
                        d.stopAllActions();
                        d.runAction(s);
                      };
                      for (var h = 0; h < c.childrenCount; ++h) {
                        u(h);
                      }
                      var p = l + .12;
                      e = cc.delayTime(p);
                      t = cc.callFunc(function () {
                        o.rollIndex++;
                        o.rollIndex == $BHSJ_config.BHSJ_config.freeW && (o.allOnRoll = true);
                      });
                      c.stopAllActions();
                      c.runAction(cc.sequence(e, t));
                    }
                    o.enableLineNode(false);
                    o.enableFreeWildNode(false);
                    o.enableFreeResultNode(false);
                    o.rollIndex = 0;
                    o.btnState = d.roll;
                  } else {
                    for (n = 0; n < $BHSJ_config.BHSJ_config.w; ++n) {
                      c = o.rollNode.children[n];
                      o.rollTopIndex[n] = c.childrenCount - 1;
                      o.rollStopIndex[n] = false;
                      o.rollCircle[n] = o.isSpeed && !o.isFree ? o.rollTotalCircle[n] - 1 : 0;
                      o.rollOnStop[n] = false;
                      o.rollSpeedIndex[n] = false;
                      o.rollOnSpeed[n] = false;
                      o.rollMoveSpeed[n] = o.isSpeed && !o.isFree ? 70 : 57;
                      l = n * i;
                      var g = function (e) {
                        var t = c.getChildByName(e.toString());
                        var i = cc.delayTime(l);
                        var n = cc.moveBy(.12, cc.v2(0, 40)).easing(cc.easeOut(1));
                        var r = cc.callFunc(function () {
                          t.getComponent($BHSJ_item.BHSJ_item).setBlur(!(o.isSpeed && !o.isFree));
                          t.stopAllActions();
                        });
                        var a = cc.sequence(i, n, r);
                        t.stopAllActions();
                        t.runAction(a);
                      };
                      for (h = 0; h < c.childrenCount; ++h) {
                        g(h);
                      }
                      p = l + .12;
                      e = cc.delayTime(p);
                      t = cc.callFunc(function () {
                        o.rollIndex++;
                        o.rollIndex == $BHSJ_config.BHSJ_config.w && (o.allOnRoll = true);
                      });
                      c.stopAllActions();
                      c.runAction(cc.sequence(e, t));
                    }
                    o.needQuickSpeed = false;
                    o.rollNode.active = true;
                    o.rollIndex = 0;
                    o.wildMask.active = false;
                    o.enableWildNode(false);
                    o.enableResultNode(false);
                    o.enableLineNode(false);
                    o.dealSpeedRollIndex();
                    o.btnState = d.roll;
                    o.isAutoRoll || o.playBtnStartAnim();
                    if (o.checkFree && !o.isSpeed && !o.isFree) {
                      for (n = 0; n < $BHSJ_config.BHSJ_config.w; ++n) {
                        var y = 0;
                        if (o.rollSpeedIndex[n]) {
                          if (4 == n) {
                            y = -4;
                          } else {
                            5 == n && (y = -5);
                          }
                        }
                        o.rollCircle[n] = y;
                      }
                    }
                  }
                  if (!(o.isPlayMidTips || o.firstFree)) {
                    o.winCount.active = false;
                    o.winGoldAnim0.active = false;
                    o.winGoldAnim.active = false;
                    o.winGoldAnim2.active = false;
                    o.midTips.active = true;
                    o.isPlayMidTips = true;
                    o.tipShowIndexArr = [];
                    o.randomTipShowIndex();
                    o.playMidTips();
                  }
                  o.firstFree = false;
                  o.isShowLine = false;
                  o.curLine = 0;
                  o.isFree || o.setGoldNum(a.get, 0);
                  o.speedMask.active && o.screenMulFade();
                  o.preSpeed = o.isSpeed && !o.isFree;
                  gAudio.playSound("sound/spinReelActive", S, true);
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
    for (var e = 0; e < $BHSJ_config.BHSJ_config.w; ++e) {
      var t = this.rollNode.children[e];
      var i = this.resultNode.children[e];
      for (var o = 0; o < t.childrenCount; ++o) {
        var n = t.getChildByName(o.toString());
        n.y = o * $BHSJ_config.BHSJ_config.height - $BHSJ_config.BHSJ_config.height / 2;
        n.stopAllActions();
        n.getComponent($BHSJ_item.BHSJ_item).setBlur(false);
        var c = i.getChildByName(o.toString());
        c.y = o * $BHSJ_config.BHSJ_config.height - $BHSJ_config.BHSJ_config.height / 2;
        c.stopAllActions();
        c.getComponent($BHSJ_item.BHSJ_item).setBlur(false);
      }
    }
  };
  _ctor.prototype.quickStop = function () {
    if (!(this.isSpeed && !this.isFree)) {
      gAudio.playSound("sound/reelStopQuick");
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
    this.playAnimClip(e.children[0], false);
    this.playAnimClip(e.children[1], false);
    var t = cc.delayTime(1);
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
        e == $BHSJ_config.BHSJ_config.w - 1 && gAudio.playSound("sound/reelStopQuick", S);
      } else {
        gAudio.playSound("sound/reelStopNormal", S);
      }
      var o = false;
      if (e < $BHSJ_config.BHSJ_config.w - 1) {
        var n = e + 1;
        this.rollSpeedIndex[n] && (o = true);
      }
      if (o) {
        gAudio.playSound("sound/fastspin", S);
        n = e + 1;
        this.needQuickSpeed = false;
        this.enableSpeedAnim(n, true);
        this.rollOnSpeed[n] = true;
        var c = 6;
        var r = 55;
        if (0 == n || 5 == n) {
          c = 12;
          r = 48;
        } else if (!(1 != n && 4 != n)) {
          c = 8;
          r = 53;
        }
        this.rollCircle[n] -= c;
        this.rollStopIndex[n] = false;
        var l = this.rollTopIndex[n];
        this.offSpeed = .6;
        this.rollMoveSpeed[n] = r - l * ($BHSJ_config.BHSJ_config.height / r) * this.offSpeed;
        for (var a = 0; a < this.resultNode.childrenCount; a++) {
          this.resultNode.children[a].getComponent(cc.Mask).enabled = true;
        }
        var s = this.rollNode.children[n];
        for (var d = 0; d < s.childrenCount; ++d) {
          s.getChildByName(d.toString()).getComponent($BHSJ_item.BHSJ_item).setBlur(false);
        }
      }
      var u = this.rollNode.children[e];
      var h = this.resultNode.children[e];
      var p = function (n) {
        var c = u.getChildByName(n.toString());
        var r = c.getComponent($BHSJ_item.BHSJ_item);
        var l = h.getChildByName(n.toString());
        var a = n * $BHSJ_config.BHSJ_config.height - $BHSJ_config.BHSJ_config.height / 2;
        i || (c.y = a);
        var s = function () {
          var l = 0;
          for (var s = 0; s < $BHSJ_config.BHSJ_config.w; s++) {
            t.rollOnStop[s] && l++;
          }
          var d;
          d = t.preSpeed ? l == $BHSJ_config.BHSJ_config.w : e == $BHSJ_config.BHSJ_config.w - 1;
          c.getComponent($BHSJ_item.BHSJ_item).setBlur(false);
          if (n > 0 && n < u.childrenCount - 1 && r.cardType == $BHSJ_config.BHSJ_config.item_type.free) {
            gAudio.playSound("sound/symFs", S);
            if (t.checkFree) {
              var h = t.resultNode.children[e].getChildByName(n.toString());
              h.active = true;
              h.y = a;
              var p = h.getComponent($BHSJ_item.BHSJ_item);
              p.setType(r.cardType);
              p.playFreeDownAni(1);
            } else {
              r.playFreeDownAni(2);
            }
          }
          if (n == u.childrenCount - 1) {
            if (i) {
              t.enableSpeedAnim(e, false);
              t.rollOnSpeed[e] = false;
            } else {
              o && t.enableSpeedMask(true);
            }
            d && t.rollEnd();
          }
        };
        if (g.preSpeed) {
          s();
        } else {
          c.getComponent($BHSJ_item.BHSJ_item).setBlur(false);
          cc.moveTo(.1, cc.v2(c.x, c.y + 20));
          cc.callFunc(function () {
            c.getComponent($BHSJ_item.BHSJ_item).setBlur(false);
          });
          var d = cc.moveTo(.2, cc.v2(c.x, a));
          var p = cc.callFunc(function () {
            s();
          });
          c.y = a - 20;
          var y = [d, p];
          if (i) {
            y = [d, p];
            l.y = a - 20;
            var v = cc.moveTo(.2, cc.v2(c.x, a));
            l.runAction(v);
          }
          c.runAction(cc.sequence(y));
        }
      };
      var g = this;
      for (a = 0; a < u.childrenCount; ++a) {
        p(a);
      }
    }
  };
  _ctor.prototype.freeItemStopAction = function (e, t, i, o) {
    var n = this;
    undefined === o && (o = false);
    if (!i[e]) {
      i[e] = true;
      gAudio.playSound("sound/reelStopNormal", S);
      var c = t.children[e];
      var r = function (t) {
        var i = c.getChildByName(t.toString());
        var r = i.getComponent($BHSJ_item.BHSJ_item);
        var l = t * $BHSJ_config.BHSJ_config.height - $BHSJ_config.BHSJ_config.height / 2;
        i.y = l;
        i.getComponent($BHSJ_item.BHSJ_item).setBlur(false);
        i.y = l - 20;
        var a = [cc.moveTo(.2, cc.v2(i.x, l)), cc.callFunc(function () {
          var l;
          l = e == $BHSJ_config.BHSJ_config.freeW - 1;
          i.getComponent($BHSJ_item.BHSJ_item).setBlur(false);
          if (t > 0 && c.childrenCount - 1 && r.cardType == $BHSJ_config.BHSJ_config.item_type.free) {
            gAudio.playSound("sound/symFs", S);
            r.playFreeDownAni(2);
          }
          t == c.childrenCount - 1 && o && l && n.rollEnd();
        })];
        i.runAction(cc.sequence(a));
      };
      for (var l = 0; l < c.childrenCount; ++l) {
        r(l);
      }
    }
  };
  _ctor.prototype.enableSpeedAnim = function (e, t) {
    var i = this.speedAnim.getChildByName("speed_anim" + (e + 1));
    i.active = t;
    var o = this.topNode.getChildByName("bglight");
    o.active = t;
    if (t) {
      i.opacity = 0;
      var n = cc.fadeTo(.2, 255);
      i.runAction(n);
      for (var c = 0; c < i.childrenCount; c++) {
        this.playAnimClip(i.children[c], true);
      }
      (s = this.resultNode.children[e]).active = t;
      for (c = 0; c < s.childrenCount; ++c) {
        (d = s.getChildByName(c.toString())).active = t;
      }
      var r = this.topNode.getChildByName("upfire");
      var l = this.topNode.getChildByName("upfire2");
      var a = this.topNode.getChildByName("downice");
      this.playAnimClip(r, false);
      this.playAnimClip(l, false);
      this.playAnimClip(a, false);
      this.playAnimClip(o, true);
    } else {
      n = cc.fadeTo(.2, 0);
      i.runAction(n);
      for (c = 0; c < i.childrenCount; c++) {
        this.stopAnimClip(i.children[c]);
      }
      this.stopAnimClip(o);
      var s = this.resultNode.children[e];
      for (c = 0; c < s.childrenCount; ++c) {
        var d;
        (d = s.getChildByName(c.toString())).getComponent($BHSJ_item.BHSJ_item).cardType != $BHSJ_config.BHSJ_config.item_type.free && (d.active = t);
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
    if (this.curGameState == s.roll && !this.isFree) {
      var e = {};
      var t = {};
      var i = this.rollNode;
      var o = this.resultNode;
      var n = this.getOnSpeedIndex();
      for (var c = 0; c < this.rollIndex; ++c) {
        var r = i.children[c];
        var l = o.children[c];
        var a = this.rollMoveSpeed[c];
        if (!this.rollOnStop[c]) {
          for (var d = 0; d < r.childrenCount; ++d) {
            (T = r.getChildByName(d.toString())).y -= a;
            (w = l.getChildByName(d.toString())).y -= a;
            var u = -$BHSJ_config.BHSJ_config.height / 2 - 20;
            if (T.y < u) {
              if (this.rollStopIndex[c] && 0 == d) {
                if (c <= n) {
                  this.itemStopAction(c);
                  break;
                }
                e[c] = T;
                t[c] = w;
              } else {
                e[c] = T;
                t[c] = w;
              }
            }
          }
        }
      }
      for (var h in e) {
        c = Number(h);
        r = i.children[c];
        var p = this.rollTopIndex[c];
        var g = r.getChildByName(p.toString());
        (T = e[c]).y = g.y + $BHSJ_config.BHSJ_config.height;
        var y = T.getComponent($BHSJ_item.BHSJ_item);
        (w = t[c]).y = g.y + $BHSJ_config.BHSJ_config.height;
        var v = w.getComponent($BHSJ_item.BHSJ_item);
        if (++p > r.childrenCount - 1) {
          p = 0;
          if (!this.rollStopIndex[c]) {
            this.rollCircle[c]++;
            this.rollCircle[c] >= this.rollTotalCircle[c] && (this.rollStopIndex[c] = true);
            this.rollOnSpeed[c] && this.rollTotalCircle[c] - this.rollCircle[c] == 2 && (this.needQuickSpeed = true);
          }
        }
        this.rollTopIndex[c] = p;
        if (this.rollStopIndex[c] && p >= 0 && p < r.childrenCount) {
          var B = this.testServer.resultMap[0][c][p];
          if (c > n) {
            y.randomType();
            v.randomType();
          } else {
            y.setType(B);
            v.setType(B);
          }
        } else {
          y.randomType();
          v.randomType();
        }
      }
      for (c = 0; c < this.rollOnSpeed.length; ++c) {
        if (this.rollOnSpeed[c] && this.needQuickSpeed) {
          this.rollMoveSpeed[c] -= this.offSpeed;
          this.rollMoveSpeed[c] < 10 && (this.rollMoveSpeed[c] = 10);
        }
      }
    }
    if (this.curGameState == s.roll && this.isFree) {
      e = {};
      var C = {};
      t = {};
      var S = {};
      i = this.freeRollNode1;
      var A = this.freeRollNode2;
      o = this.freeResultNode1;
      var _ = this.freeResultNode2;
      for (c = 0; c < this.rollIndex; ++c) {
        r = i.children[c];
        var N = A.children[c];
        l = o.children[c];
        var b = _.children[c];
        a = this.freeRollMoveSpeed[c];
        if (!this.freeRollOnStop[c]) {
          for (d = 0; d < r.childrenCount; ++d) {
            (T = r.getChildByName(d.toString())).y -= a;
            (w = l.getChildByName(d.toString())).y -= a;
            u = -$BHSJ_config.BHSJ_config.height / 2 - 20;
            if (T.y < u) {
              if (this.freeRollStopIndex[c] && 0 == d) {
                if (c <= $BHSJ_config.BHSJ_config.freeW) {
                  this.freeItemStopAction(c, i, this.freeRollOnStop, true);
                  break;
                }
                e[c] = T;
                t[c] = w;
              } else {
                e[c] = T;
                t[c] = w;
              }
            }
          }
        }
        if (!this.freeRollOnStop2[c]) {
          for (d = 0; d < N.childrenCount; ++d) {
            (T = N.getChildByName(d.toString())).y -= a;
            (w = b.getChildByName(d.toString())).y -= a;
            u = -$BHSJ_config.BHSJ_config.height / 2 - 20;
            if (T.y < u) {
              if (this.freeRollStopIndex2[c] && 0 == d) {
                if (c <= $BHSJ_config.BHSJ_config.freeW) {
                  this.freeItemStopAction(c, A, this.freeRollOnStop2);
                  break;
                }
                C[c] = T;
                S[c] = w;
              } else {
                C[c] = T;
                S[c] = w;
              }
            }
          }
        }
      }
      for (var h in e) {
        c = Number(h);
        r = i.children[c];
        p = this.freeRollTopIndex[c];
        g = r.getChildByName(p.toString());
        (T = e[c]).y = g.y + $BHSJ_config.BHSJ_config.height;
        y = T.getComponent($BHSJ_item.BHSJ_item);
        (w = t[c]).y = g.y + $BHSJ_config.BHSJ_config.height;
        v = w.getComponent($BHSJ_item.BHSJ_item);
        if (++p > r.childrenCount - 1) {
          p = 0;
          if (!this.freeRollStopIndex[c]) {
            this.freeRollCircle[c]++;
            this.freeRollCircle[c] >= this.freeRollTotalCircle[c] && (this.freeRollStopIndex[c] = true);
          }
        }
        this.freeRollTopIndex[c] = p;
        if (this.freeRollStopIndex[c] && p >= 0 && p < r.childrenCount) {
          B = this.testServer.resultMap[0][c][p];
          y.setType(B);
          v.setType(B);
        } else {
          y.randomType();
          v.randomType();
        }
      }
      for (var h in C) {
        var T;
        var w;
        c = Number(h);
        r = A.children[c];
        p = this.freeRollTopIndex2[c];
        g = r.getChildByName(p.toString());
        (T = C[c]).y = g.y + $BHSJ_config.BHSJ_config.height;
        y = T.getComponent($BHSJ_item.BHSJ_item);
        (w = S[c]).y = g.y + $BHSJ_config.BHSJ_config.height;
        v = w.getComponent($BHSJ_item.BHSJ_item);
        if (++p > r.childrenCount - 1) {
          p = 0;
          if (!this.freeRollStopIndex2[c]) {
            this.freeRollCircle2[c]++;
            this.freeRollCircle2[c] >= this.freeRollTotalCircle[c] && (this.freeRollStopIndex2[c] = true);
          }
        }
        this.freeRollTopIndex2[c] = p;
        if (this.freeRollStopIndex2[c] && p >= 0 && p < r.childrenCount) {
          B = this.testServer.resultMap[1][c][p];
          y.setType(B);
          v.setType(B);
        } else {
          y.randomType();
          v.randomType();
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
    gAudio.playSound("sound/fs_laoding_intro", S);
    this.isPlayMidTips = false;
    this.freeView.active = true;
    this.freeView.opacity = 255;
    var i = this.freeView.getChildByName("sure");
    i.active = false;
    i.opacity = 0;
    var o = this.freeView.getChildByName("mid");
    o.active = true;
    o.scale = 0;
    cc.find("mid/count", this.freeView).getComponent(cc.Label).string = e.toString();
    this.goldInfo.active = false;
    var n = cc.fadeTo(.2, 255);
    var c = cc.callFunc(function () {
      var e = cc.scaleTo(.3, 1);
      o.runAction(e);
      var n = t.freeView.getChildByName("up");
      var c = t.freeView.getChildByName("down");
      t.playAnimClip(n, true);
      t.playAnimClip(c, true);
      var r = t.freeView.getChildByName("light");
      var l = t.freeView.getChildByName("star");
      r.active = true;
      r.opacity = 0;
      r.scale = 1;
      var a = cc.fadeTo(.2, 255);
      var s = cc.scaleTo(.5, 6).easing(cc.easeIn(1));
      var d = cc.fadeTo(.5, 0);
      r.runAction(cc.sequence(a, cc.spawn(s, d)));
      l.active = true;
      l.angle = 0;
      l.opacity = 0;
      var u = cc.delayTime(.7);
      var h = cc.fadeTo(.1, 255);
      var p = cc.rotateTo(.5, 20);
      var f = cc.fadeTo(.1, 0);
      var m = cc.callFunc(function () {
        l.active = false;
      });
      l.runAction(cc.sequence(u, h, p, f, m));
      i.active = true;
      var g = cc.fadeTo(.3, 255);
      i.runAction(g);
      t.goldInfo.active = true;
      t.goldInfo.getChildByName("bet").y = -50;
      t.goldInfo.getChildByName("reward").y = -50;
      t.goldInfo.getChildByName("gold").y = -50;
      t.rollBtn.node.active = false;
      t.autoBtn.node.active = false;
      t.optBtns.active = false;
      t.freeBottomCount.getChildByName("lfs").active = false;
      t.winCount.active = false;
      t.winGoldAnim0.active = false;
      t.winGoldAnim.active = false;
      t.winGoldAnim2.active = false;
      t.winCount.active = false;
      t.node.getChildByName("bottom_bg").active = false;
      t.node.getChildByName("bottom_tip").active = false;
      t.node.getChildByName("bottom_tip").y = 400;
      t.midTips.active = false;
      t.resetFreeView();
    });
    var r = cc.delayTime(6);
    var l = cc.callFunc(function () {
      t.freeSureBtnCall();
    });
    this.freeView.stopAllActions();
    this.freeView.runAction(cc.sequence(n, c, r, l));
  };
  _ctor.prototype.resetFreeView = function () {
    this.freeRollNodeParent1.active = true;
    this.freeRollNodeParent2.active = true;
    this.freeRollNodeParent1.opacity = 0;
    this.freeRollNodeParent2.opacity = 0;
    this.freeRollNodeParent1.y = 0;
    this.freeRollNodeParent2.y = 0;
    this.freeBottomCount.getChildByName("topTip").active = false;
    this.freeBottomCount.getChildByName("bottomTip").active = false;
    this.freeBottomCount.getChildByName("bg2").active = false;
    this.freeBottomCount.getChildByName("topbg2").active = false;
    this.freeBottomCount.getChildByName("tipNode").active = false;
  };
  _ctor.prototype.setFreeViewAni = function () {
    var e = this;
    var t = this.freeBottomCount.getChildByName("tipNode");
    var i = this.freeBottomCount.getChildByName("topTip");
    var o = this.freeBottomCount.getChildByName("bottomTip");
    var n = this.freeBottomCount.getChildByName("bg2");
    var c = this.freeBottomCount.getChildByName("topbg2");
    var r = this.freeRollNodeParent1.getChildByName("bgNode");
    var l = this.freeRollNodeParent2.getChildByName("bgNode");
    var a = o.getChildByName("New Node");
    var d = o.getChildByName("New Label").getComponent(cc.Label);
    var u = this.freeBottomCount.getChildByName("up");
    var p = this.freeBottomCount.getChildByName("down");
    var m = this.freeBottomCount.getChildByName("loop1");
    var g = this.freeBottomCount.getChildByName("loop2");
    m.active = false;
    g.active = false;
    u.active = false;
    p.active = false;
    a.active = false;
    a.opacity = 255;
    i.y = 132;
    o.y = 132;
    r.active = true;
    l.active = true;
    r.opacity = 255;
    l.opacity = 255;
    var y = r.getChildByName("ani");
    this.playAnimClip(y, true);
    var v = l.getChildByName("ani");
    this.playAnimClip(v, true);
    var B = cc.delayTime(1);
    var C = cc.fadeTo(.3, 0);
    var A = cc.callFunc(function () {
      e.midNode.active = false;
      e.curGameState = s.ready;
      e.rollBegin();
      gAudio.playSound("sound/fs_intro_speed_spin", S);
    });
    this.midNode.runAction(cc.sequence(B, C, A));
    var _ = this.node.getChildByName("shinelight");
    var N = _.getChildByName("mid");
    var b = _.getChildByName("shinelight1");
    var T = _.getChildByName("shinelight2");
    _.getChildByName("yellow").active = false;
    N.active = false;
    b.active = false;
    T.active = false;
    _.active = true;
    _.opacity = 0;
    B = cc.delayTime(1);
    C = cc.fadeTo(.1, 255);
    var w = cc.callFunc(function () {
      N.active = true;
      N.opacity = 0;
      N.scale = 1;
      var e = cc.fadeTo(.2, 255);
      var t = cc.scaleTo(.3, 5).easing(cc.easeIn(1));
      var i = cc.fadeTo(.3, 0);
      var o = cc.callFunc(function () {
        N.active = false;
      });
      N.stopAllActions();
      N.runAction(cc.sequence(e, cc.spawn(t, i), o));
      b.active = true;
      b.x = 0;
      T.active = true;
      T.x = 0;
      b.runAction(cc.moveTo(.3, cc.v2(20, 0)));
      T.runAction(cc.moveTo(.3, cc.v2(-20, 0)));
    });
    var F = cc.delayTime(.3);
    var R = cc.fadeTo(.1, 0);
    _.runAction(cc.sequence(B, C, w, F, R));
    B = cc.delayTime(1);
    C = cc.fadeTo(.3, 255);
    var H = cc.delayTime(.2);
    var I = cc.moveTo(3, cc.v2(0, -395));
    var J = cc.callFunc(function () {
      o.active = true;
      i.active = true;
      var t = d.node.getComponent($GoldRoll.GoldRoll);
      t.play(576, 2304, 3, true);
      t.endCall = function () {
        e.node.getChildByName("bottom_tip").active = true;
        a.active = true;
        var t = cc.scaleTo(1, 3);
        var n = cc.fadeTo(1, 0);
        var c = cc.callFunc(function () {
          var e = cc.moveTo(.5, cc.v2(0, -440));
          o.runAction(e);
          e = cc.moveTo(.5, cc.v2(0, 648));
          i.runAction(e);
        });
        a.runAction(cc.sequence(cc.spawn(t, n), c));
      };
    });
    var x = cc.callFunc(function () {
      u.active = true;
      p.active = true;
      e.playAnimClip(u, false);
      e.playAnimClip(p, false);
      var t = cc.delayTime(1.3);
      var i = cc.callFunc(function () {
        u.active = false;
        p.active = false;
      });
      u.runAction(cc.sequence(t, i));
      var o = cc.fadeTo(.2, 0);
      var a = cc.callFunc(function () {
        r.active = false;
        l.active = false;
      });
      r.runAction(cc.sequence(o, a));
      o = cc.fadeTo(.2, 0);
      l.runAction(o);
      n.active = true;
      c.active = true;
      e.midTips.active = true;
      e.midTipShowIndex = 0;
      e.tipShowIndexArr = [];
      e.randomTipShowIndex();
      e.isPlayMidTips = true;
      e.playMidTips();
    });
    var L = cc.delayTime(2);
    var k = cc.callFunc(function () {
      e.setFreeTime(e.freeCount);
    });
    var M = cc.delayTime(.5);
    var G = cc.callFunc(function () {
      t.active = true;
      for (var i = 0; i < $BHSJ_config.BHSJ_config.freeW; ++i) {
        var o = 0;
        if (5 == i) {
          o = -1;
        } else {
          6 == i && (o = -2);
        }
        e.freeRollCircle[i] = o;
        e.freeRollCircle2[i] = o;
      }
      e.freeCount--;
      e.playAnimClip(t, true);
      e.setFreeTime(e.freeCount);
      e.playAnimClip(m, true);
      e.playAnimClip(g, true);
    });
    this.freeRollNodeParent1.runAction(cc.sequence(B, C, H, cc.spawn(I, J), x, L, k, M, G));
    B = cc.delayTime(1);
    C = cc.fadeTo(.3, 255);
    H = cc.delayTime(.2);
    I = cc.moveTo(3, cc.v2(0, 200));
    this.freeRollNodeParent2.runAction(cc.sequence(B, C, H, I));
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
      gAudio.playSound("sound/uiBtnStartCollect", S);
      this.onFreeFade = true;
      this.freeBottomCount.active = true;
      this.freeBottomCount.getChildByName("freebg").active = true;
      this.topNode.active = false;
      var t = cc.fadeTo(.5, 0);
      var i = cc.callFunc(function () {
        e.freeView.active = false;
        e.onFreeFade = false;
        e.scheduleOnce(function () {
          e.setFreeViewAni();
        }, .5);
      });
      this.freeView.stopAllActions();
      this.freeView.runAction(cc.sequence(t, i));
    }
  };
  _ctor.prototype.resultSureBtnCall = function (e) {
    var t = this;
    if (!this.onFreeResult) {
      this.onFreeResult = true;
      gAudio.stopSound("sound/totalwin_end");
      gAudio.resumeMusic();
      gAudio.playSound("sound/uiBtnStartCollect", S);
      var i = cc.fadeTo(e > 0 ? .5 : 0, 0);
      var o = cc.callFunc(function () {
        t.freeResult.active = false;
        t.onResultFade = false;
        t.firstFree = false;
        t.isFree = false;
        t.freeCount = 0;
        t.freeTotalCount = 0;
        t.onFreeResult = false;
        t.freeBottomCount.active = false;
        t.freeBottomCount.getChildByName("count").active = false;
        t.freeBottomCount.getChildByName("rfs").active = false;
        t.freeBottomCount.getChildByName("lfs").active = false;
        t.node.getChildByName("bottom_bg").active = true;
        t.node.getChildByName("bottom_tip").active = true;
        t.node.getChildByName("bottom_tip").y = 0;
        t.midTips.active = true;
        t.midTipShowIndex = 0;
        t.tipShowIndexArr = [];
        t.randomTipShowIndex();
        t.showWinCount("total", t.totalWinGold);
        t.totalWinGold = 0;
        t.topNode.active = true;
        t.midNode.active = true;
        t.midNode.opacity = 255;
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
    if (!this.onResultFade) {
      gAudio.stopSound("sound/totalwin_main");
      gAudio.playSound("sound/totalwin_end", S);
      this.onResultFade = true;
      var t = this.freeResult.getChildByName("midNode");
      var i = t.getChildByName("count");
      i.getComponent($GoldRoll.GoldRoll).pause();
      i.getComponent(cc.Label).string = this.totalWinGold.toFixed(2);
      var o = this.freeResult.getChildByName("light");
      o.active = true;
      o.opacity = 0;
      o.scale = 1;
      var n = cc.fadeTo(.1, 255);
      var c = cc.scaleTo(.5, 6).easing(cc.easeIn(1));
      var r = cc.fadeTo(.5, 0);
      var l = cc.callFunc(function () {
        o.active = false;
      });
      o.stopAllActions();
      o.runAction(cc.sequence(n, cc.spawn(c, r), l));
      var a = this.freeResult.getChildByName("sure");
      a.active = true;
      a.scale = 0;
      var s = cc.scaleTo(.2, 1.2);
      var d = cc.scaleTo(.2, 1.1);
      var u = cc.delayTime(5);
      var p = cc.callFunc(function () {
        gAudio.stopSound("sound/totalwin_end");
        gAudio.resumeMusic();
        e.resultSureBtnCall(e.totalWinGold);
      });
      a.stopAllActions();
      a.runAction(cc.sequence(s, d, u, p));
      var f = cc.scaleTo(.2, 1.1).easing(cc.easeSineOut());
      var m = cc.scaleTo(.2, 1);
      t.stopAllActions();
      t.runAction(cc.sequence(f, m));
    }
  };
  _ctor.prototype.setResult = function () {
    var e = this.testServer.resultMap[0];
    for (var t = 0; t < $BHSJ_config.BHSJ_config.w; ++t) {
      var i = this.rollNode.children[t];
      var o = this.resultNode.children[t];
      for (var n = 0; n < i.childrenCount; ++n) {
        var c = i.getChildByName(n.toString());
        var r = e[t][n];
        c.getComponent($BHSJ_item.BHSJ_item).setType(r);
        o.getChildByName(n.toString()).getComponent($BHSJ_item.BHSJ_item).setType(r);
      }
    }
  };
  _ctor.prototype.setWildNode = function () {
    var e = this.testServer.resultMap[0];
    for (var t = 0; t < $BHSJ_config.BHSJ_config.w; ++t) {
      var i = this.wildNode.children[t];
      for (var o = 0; o < i.childrenCount; ++o) {
        var n = i.getChildByName(o.toString());
        var c = e[t][o];
        n.getComponent($BHSJ_item.BHSJ_item).setType(c);
      }
    }
  };
  _ctor.prototype.setFreeWildNode = function () {
    var e = this.testServer.resultMap;
    for (var t = 0; t < $BHSJ_config.BHSJ_config.w; ++t) {
      var i = this.freeWildNode1.children[t];
      var o = this.freeWildNode2.children[t];
      for (var n = 0; n < i.childrenCount; ++n) {
        var c = i.getChildByName(n.toString());
        var r = e[0][t][n];
        c.getComponent($BHSJ_item.BHSJ_item).setType(r);
        var l = o.getChildByName(n.toString());
        var a = e[1][t][n];
        l.getComponent($BHSJ_item.BHSJ_item).setType(a);
      }
    }
  };
  _ctor.prototype.enableWildNode = function (e) {
    var t = $BHSJ_config.BHSJ_config;
    for (var i = 0; i < $BHSJ_config.BHSJ_config.w; ++i) {
      var o = this.wildNode.children[i];
      for (var n = 0; n < o.childrenCount; ++n) {
        var c = o.getChildByName(n.toString());
        c.y = n * t.height - t.height / 2;
        c.active = e;
      }
    }
  };
  _ctor.prototype.enableFreeWildNode = function (e) {
    var t = $BHSJ_config.BHSJ_config;
    for (var i = 0; i < $BHSJ_config.BHSJ_config.freeW; ++i) {
      var o = this.freeWildNode1.children[i];
      var n = this.freeWildNode2.children[i];
      for (var c = 0; c < o.childrenCount; ++c) {
        var r = o.getChildByName(c.toString());
        r.y = c * t.height - t.height / 2;
        r.active = e;
        var l = n.getChildByName(c.toString());
        l.y = c * t.height - t.height / 2;
        l.active = e;
      }
    }
  };
  _ctor.prototype.enableResultNode = function (e) {
    var t = $BHSJ_config.BHSJ_config;
    for (var i = 0; i < $BHSJ_config.BHSJ_config.w; ++i) {
      var o = this.resultNode.children[i];
      o.getComponent(cc.Mask).enabled = false;
      for (var n = 0; n < o.childrenCount; ++n) {
        var c = o.getChildByName(n.toString());
        c.y = n * t.height - t.height / 2;
        c.active = e;
        c.getComponent($BHSJ_item.BHSJ_item).reset();
      }
    }
  };
  _ctor.prototype.enableFreeResultNode = function (e) {
    var t = $BHSJ_config.BHSJ_config;
    for (var i = 0; i < $BHSJ_config.BHSJ_config.freeW; ++i) {
      var o = this.freeResultNode1.children[i];
      var n = this.freeResultNode2.children[i];
      for (var c = 0; c < o.childrenCount; ++c) {
        var r = o.getChildByName(c.toString());
        r.y = c * t.height - t.height / 2;
        r.active = e;
        r.getComponent($BHSJ_item.BHSJ_item).reset();
        var l = n.getChildByName(c.toString());
        l.y = c * t.height - t.height / 2;
        l.active = e;
        l.getComponent($BHSJ_item.BHSJ_item).reset();
      }
    }
  };
  _ctor.prototype.enableRollNode = function (e) {
    for (var t = 0; t < $BHSJ_config.BHSJ_config.w; ++t) {
      var i = this.rollNode.children[t];
      for (var o = 0; o < i.childrenCount; ++o) {
        var n = i.getChildByName(o.toString());
        n.active = e;
        var c = n.getComponent($BHSJ_item.BHSJ_item);
        e && c.cardType == $BHSJ_config.BHSJ_config.item_type.free && c.setType(c.cardType);
      }
    }
  };
  _ctor.prototype.enableFreeRollNode = function (e) {
    for (var t = 0; t < $BHSJ_config.BHSJ_config.freeW; ++t) {
      var i = this.freeResultNode1.children[t];
      var o = this.freeResultNode2.children[t];
      for (var n = 0; n < i.childrenCount; ++n) {
        var c = i.getChildByName(n.toString());
        c.active = e;
        var r = c.getComponent($BHSJ_item.BHSJ_item);
        e && r.cardType <= $BHSJ_config.BHSJ_config.item_type.free && r.setType(r.cardType);
        o.getChildByName(n.toString()).active = e;
        var l = c.getComponent($BHSJ_item.BHSJ_item);
        e && l.cardType <= $BHSJ_config.BHSJ_config.item_type.free && l.setType(l.cardType);
      }
    }
  };
  _ctor.prototype.rollEnd = function () {
    gAudio.stopSound("sound/spinReelActive");
    console.log("所有转动完成");
    if (this.isFree) {
      this.setFreeWildNode();
      this.enableFreeRollNode(true);
      this.enableFreeResultNode(false);
    } else {
      this.enableResultNode(false);
      this.enableRollNode(true);
      this.enableSpeedMask(false);
      this.setWildNode();
      for (var e = 0; e < this.speedAnim.childrenCount; ++e) {
        this.speedAnim.children[e].active = false;
      }
      this.isSpeed && !this.isFree && this.setResult();
    }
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
        var t = cc.delayTime(.8);
        var i = cc.callFunc(function () {
          e.showFreeView(e.freeCount);
        });
        e.node.stopAllActions();
        e.node.runAction(cc.sequence(t, i));
      } else if (e.isFree) {
        if (e.freeCount > 0) {
          console.log("------：：免费继续");
          e.curGameState = s.ready;
          t = cc.delayTime(.3);
          i = cc.callFunc(function () {
            e.freeCount--;
            e.setFreeTime(e.freeCount);
            e.rollBegin();
          });
          e.node.stopAllActions();
          e.node.runAction(cc.sequence(t, i));
        } else {
          console.log("------：：免费结算");
          t = cc.delayTime(.5);
          i = cc.callFunc(function () {
            e.showFreeResult(e.totalWinGold);
          });
          e.node.stopAllActions();
          e.node.runAction(cc.sequence(t, i));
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
    var n = this.testServer.getTotalWin();
    if (n > 0) {
      this.drawLine(function () {
        e.playWinAnimPop(n, function () {
          e.showWinCount("cur", n, function () {
            e.myGold = e.testServer.curResult.user_gold;
            e.setGoldNum(a.bag, e.testServer.curResult.user_gold, true);
            if (e.isFree) {
              e.totalWinGold += n;
              e.setGoldNum(a.get, e.totalWinGold, true);
            } else {
              e.setGoldNum(a.get, n, true);
            }
            if (o > 0) {
              e.scheduleOnce(function () {
                e.showFreeAgain(o, function () {
                  t();
                });
              }, .7);
            } else {
              e.scheduleOnce(t, .7);
            }
          });
        });
      }) && !this.isFree && this.showWinCount("", n / 2);
    } else if (o > 0) {
      this.scheduleOnce(function () {
        e.showFreeAgain(o, function () {
          t();
        });
      }, .3);
    } else {
      var c = .4;
      this.isSpeed && !this.isFree && (c = .4);
      this.scheduleOnce(t, c);
    }
  };
  _ctor.prototype.drawLine = function (e) {
    var t = this.testServer.curResult.logo_line;
    var i = false;
    if (Object.keys(t).length > 0) {
      this.isFirstDrawLine = true;
      i = this.checkHasWild();
      if (i) {
        gAudio.playSound("sound/symWild", S);
      }
      var o = i ? 3 : 2;
      if (0 != this.autoCount || this.isFree) {
        this.showAllLine(e);
      } else {
        var n = i ? 1.5 : .5;
        this.scheduleOnce(function () {
          e && e();
        }, n);
        this.isShowLine = true;
        var c = this.testServer.curResult.logo_line[0];
        var r = Object.keys(c);
        this.curLine = r.length;
        this.draw(o);
      }
    } else {
      e && e();
    }
    return i;
  };
  _ctor.prototype.checkHasWild = function () {
    var e = false;
    if (this.isFree && !this.firstFree) {
      var t = this.testServer.curResult.logo_line;
      for (var i = 0; i < t.length; i++) {
        var o = t[i];
        for (var n in o) {
          var c = Number(o[n]);
          var r = 0 == i ? this.freeResultNode1 : this.freeResultNode2;
          for (var l = 0; l < c; l++) {
            var a = r.children[l];
            for (var s = 1; s < a.childrenCount - 1; s++) {
              if (((d = a.getChildByName(s.toString()).getComponent($BHSJ_item.BHSJ_item)).cardType == Number(n) || d.cardType == $BHSJ_config.BHSJ_config.item_type.wild) && this.isFirstDrawLine && d.cardType == $BHSJ_config.BHSJ_config.item_type.wild) {
                e = true;
                break;
              }
            }
          }
        }
      }
    } else {
      for (var n in t = this.testServer.curResult.logo_line[0]) {
        c = Number(t[n]);
        for (l = 0; l < c; l++) {
          (a = this.resultNode.children[l]).active = true;
          for (s = 1; s < a.childrenCount - 1; s++) {
            var d;
            if (((d = a.getChildByName(s.toString()).getComponent($BHSJ_item.BHSJ_item)).cardType == Number(n) || d.cardType == $BHSJ_config.BHSJ_config.item_type.wild) && this.isFirstDrawLine && d.cardType == $BHSJ_config.BHSJ_config.item_type.wild) {
              e = true;
              break;
            }
          }
        }
      }
    }
    return e;
  };
  _ctor.prototype.resetNumAni = function () {
    this.numAni2.active = true;
    this.numAni3.active = true;
    this.numAni4.active = true;
    this.numAni5.active = true;
    this.numAni3.opacity = 0;
    this.numAni3.y = -605;
    this.numAni2.opacity = 0;
    this.numAni2.y = 10;
    this.numAni5.opacity = 0;
    this.numAni5.scale = 6;
    this.numAni5.y = -605;
    this.numAni4.opacity = 0;
    this.numAni4.scale = 6;
    this.numAni4.y = 10;
  };
  _ctor.prototype.draw = function (e) {
    var t = this;
    if (this.isShowLine) {
      var i = this.testServer.curResult.logo_line[0];
      var o = Object.keys(i);
      if (this.curLine < o.length) {
        this.showOneLine();
        this.curLine++;
      } else if (this.curLine == o.length) {
        this.showAllLine();
        this.curLine = 0;
        this.isFirstDrawLine = false;
      }
      if (this.testServer.getTotalWin() >= 3 * this.curBet) {
        var n = this.topNode.getChildByName("upfire");
        var c = this.topNode.getChildByName("upfire2");
        var r = this.topNode.getChildByName("downice");
        this.playAnimClip(n, false);
        this.playAnimClip(c, false);
        this.playAnimClip(r, false);
      }
      if (this.isShowLine) {
        var l = cc.delayTime(2);
        var a = cc.callFunc(function () {
          t.draw(e);
        });
        this.lineMask.stopAllActions();
        this.lineMask.runAction(cc.sequence(l, a));
      }
    }
  };
  _ctor.prototype.showAllLine = function (e) {
    var t = this;
    this.hideAllLine();
    var i = false;
    if (this.isFree && !this.firstFree) {
      var o = [false, false];
      this.freeMask1.active = true;
      this.freeMask2.active = true;
      var n = this.testServer.curResult.logo_line;
      for (var c = 0; c < n.length; c++) {
        var r = n[c];
        for (var l in r) {
          var a = Number(r[l]);
          var s = 0 == c ? this.freeResultNode1 : this.freeResultNode2;
          var d = 0 == c ? this.freeWildNode1 : this.freeWildNode2;
          for (var u = 0; u < a; u++) {
            (ie = s.children[u]).active = true;
            var p = d.children[u];
            var g = 0 * u;
            var y = function (e) {
              var n = ie.getChildByName(e.toString());
              var r = n.getComponent($BHSJ_item.BHSJ_item);
              if (r.cardType == Number(l) || r.cardType == $BHSJ_config.BHSJ_config.item_type.wild) {
                n.active = true;
                var a = cc.delayTime(g);
                var s = cc.callFunc(function () {
                  r.playLineAni();
                });
                n.stopAllActions();
                n.runAction(cc.sequence(a, s));
                if (v.isFirstDrawLine && r.cardType == $BHSJ_config.BHSJ_config.item_type.wild) {
                  i = true;
                  o[c] = true;
                  var d = p.getChildByName(e.toString());
                  d.active = true;
                  var u = d.getComponent($BHSJ_item.BHSJ_item);
                  u.playLineAni();
                  d.getComponent($BHSJ_item.BHSJ_item).setType($BHSJ_config.BHSJ_config.item_type.wild);
                  d.zIndex = 999 - e;
                  var h = cc.delayTime(.5);
                  var y = cc.callFunc(function () {
                    t.freeWildMask1.active = true;
                    t.freeWildMask2.active = true;
                  });
                  var B = cc.scaleTo(.3, 1.3).easing(cc.easeIn(1));
                  var C = cc.callFunc(function () {
                    u.playWildAni();
                  });
                  var S = cc.delayTime(1.5);
                  var A = cc.scaleTo(.3, 1);
                  var _ = cc.callFunc(function () {
                    t.freeWildMask1.active = false;
                    t.freeWildMask2.active = false;
                    d.active = false;
                  });
                  d.runAction(cc.sequence(h, y, B, C, S, A, _));
                }
              }
            };
            var v = this;
            for (var B = 1; B < ie.childrenCount - 1; B++) {
              y(B);
            }
          }
        }
      }
      if (this.isFirstDrawLine) {
        this.isFirstDrawLine = false;
        var C = this.testServer.getWin(0);
        var A = this.testServer.getWin(1);
        this.resetNumAni();
        var _ = this.freeBottomCount.getChildByName("multfire1");
        var N = this.freeBottomCount.getChildByName("multfire2");
        var b = this.freeBottomCount.getChildByName("multfire3");
        var T = this.freeBottomCount.getChildByName("multice1");
        var w = this.freeBottomCount.getChildByName("multice2");
        var F = this.freeBottomCount.getChildByName("multlizi1");
        var R = this.freeBottomCount.getChildByName("multlizi2");
        var H = cc.find("bottom_tip/downBg", this.node);
        var I = cc.find("bottom_tip/upBg", this.node);
        var J = cc.find("bottom_tip/light1", this.node);
        var x = cc.find("bottom_tip/light2", this.node);
        var L = 0;
        if (C > 0 && A > 0) {
          var k = [5, 5];
          var M = 0;
          if (o[0]) {
            k[0] = 10;
            M = 3.5;
          }
          if (o[1]) {
            k[1] = 10;
            M = 3.5;
          }
          this.numAni4.y = -275;
          this.numAni5.y = -275;
          this.numAni5.getComponent(cc.Label).string = "x5";
          this.numAni3.getComponent(cc.Label).string = (C / k[0]).toFixed(2).toString();
          var G = cc.delayTime(.5);
          var O = cc.fadeTo(.2, 255);
          var P = cc.callFunc(function () {
            _.active = true;
            N.active = true;
            b.active = true;
            T.active = true;
            w.active = true;
            F.active = true;
            R.active = true;
            t.playAnimClip(_, true);
            t.playAnimClip(N, true);
            t.playAnimClip(b, false);
            t.playAnimClip(T, true);
            t.playAnimClip(w, true);
            t.playAnimClip(F, false);
            t.playAnimClip(R, false);
          });
          var q = cc.delayTime(.3);
          var W = cc.callFunc(function () {
            gAudio.playSound("sound/prizeMulti2way", S);
            t.playAnimClip(t.numAni5);
            var e = cc.delayTime(.8);
            var i = cc.fadeTo(.2, 255);
            H.runAction(cc.sequence(e, i));
            e = cc.delayTime(.8);
            i = cc.fadeTo(.2, 255);
            I.runAction(cc.sequence(e, i));
            var o = cc.delayTime(2);
            var n = cc.callFunc(function () {
              gAudio.playSound("sound/prizeMulti2wayBeforeChange", S);
            });
            var c = cc.delayTime(1);
            var r = cc.scaleTo(.1, 6.2);
            var l = cc.callFunc(function () {
              gAudio.playSound("sound/prizeMulti2wayChanged", S);
              t.numAni5.getComponent(cc.Label).string = "x10";
              var e = cc.find("bottom_tip/down", t.node);
              t.playAnimClip(e, false);
              J.active = true;
              J.opacity = 255;
              J.scale = 1;
              var i = cc.scaleTo(.3, 3).easing(cc.easeIn(1));
              var o = cc.fadeTo(.3, 0);
              var n = cc.callFunc(function () {
                J.active = false;
              });
              J.stopAllActions();
              J.runAction(cc.sequence(cc.spawn(i, o), n));
            });
            var a = cc.scaleTo(.1, 6);
            10 == k[0] && t.numAni5.runAction(cc.sequence(o, P, n, c, r, l, a));
          });
          var V = cc.delayTime(1.5 + M);
          var E = cc.callFunc(function () {
            var e = cc.scaleTo(.2, 0);
            t.numAni5.runAction(e);
            H.runAction(cc.fadeTo(.2, 0));
            I.runAction(cc.fadeTo(.2, 0));
          });
          var D = cc.delayTime(.2);
          var j = cc.callFunc(function () {
            t.numAni3.getComponent($GoldRoll.GoldRoll).play(C / k[0], C, 1);
            gAudio.playSound("sound/prizeMultiCountingLoop", S);
          });
          var z = cc.delayTime(1.3);
          var U = cc.callFunc(function () {
            t.playAnimClip(t.numAni3);
          });
          this.numAni3.runAction(cc.sequence(G, O, q, W, V, E, D, j, z, U));
          this.numAni4.getComponent(cc.Label).string = "x5";
          this.numAni2.getComponent(cc.Label).string = (A / k[1]).toFixed(2).toString();
          G = cc.delayTime(.5);
          O = cc.fadeTo(.2, 255);
          q = cc.delayTime(.3);
          W = cc.callFunc(function () {
            t.playAnimClip(t.numAni4);
            var e = cc.delayTime(3);
            var i = cc.scaleTo(.1, 6.2);
            var o = cc.callFunc(function () {
              t.numAni4.getComponent(cc.Label).string = "x10";
              var e = cc.find("bottom_tip/up", t.node);
              t.playAnimClip(e, false);
              x.active = true;
              x.opacity = 255;
              x.scale = 1;
              var i = cc.scaleTo(.3, 3).easing(cc.easeIn(1));
              var o = cc.fadeTo(.3, 0);
              var n = cc.callFunc(function () {
                x.active = false;
              });
              x.stopAllActions();
              x.runAction(cc.sequence(cc.spawn(i, o), n));
            });
            var n = cc.scaleTo(.1, 6);
            10 == k[1] && t.numAni4.runAction(cc.sequence(e, i, o, n));
          });
          V = cc.delayTime(1.5 + M);
          E = cc.callFunc(function () {
            var e = cc.scaleTo(.2, 0);
            t.numAni4.runAction(e);
          });
          D = cc.delayTime(.2);
          j = cc.callFunc(function () {
            t.numAni2.getComponent($GoldRoll.GoldRoll).play(A / k[1], A, 1);
          });
          z = cc.delayTime(1.3);
          U = cc.callFunc(function () {
            t.playAnimClip(t.numAni2);
          });
          this.numAni2.runAction(cc.sequence(G, O, q, W, V, E, D, j, z, U));
          L = 3.3 + M;
        } else if (C > 0) {
          if (o[0]) {
            this.numAni5.getComponent(cc.Label).string = "x2";
            this.numAni3.getComponent(cc.Label).string = (C / 2).toFixed(2).toString();
            var Q = cc.delayTime(.5);
            O = cc.fadeTo(.2, 255);
            q = cc.delayTime(.3);
            W = cc.callFunc(function () {
              gAudio.playSound("sound/prizeMultiForInfobar", S);
              var e = cc.fadeTo(.2, 255);
              var i = cc.scaleTo(.3, 4);
              var o = cc.fadeTo(.2, 0);
              t.numAni5.runAction(cc.sequence(e, i, o));
            });
            V = cc.delayTime(1);
            E = cc.callFunc(function () {
              t.numAni3.getComponent($GoldRoll.GoldRoll).play(C / 2, C, 1);
              gAudio.playSound("sound/prizeMultiCountingLoop", S);
            });
            D = cc.delayTime(1.3);
            j = cc.callFunc(function () {
              t.playAnimClip(t.numAni3);
              gAudio.playSound("sound/prizeFlyToInfobar", S);
            });
            this.numAni3.runAction(cc.sequence(Q, O, q, W, V, E, D, j));
            L = 3.6;
          } else {
            this.numAni3.getComponent(cc.Label).string = C.toFixed(2).toString();
            var X = cc.delayTime(.5);
            O = cc.fadeTo(.2, 255);
            V = cc.delayTime(.3);
            E = cc.callFunc(function () {
              t.playAnimClip(t.numAni3);
              gAudio.playSound("sound/prizeFlyToInfobar", S);
            });
            this.numAni3.runAction(cc.sequence(X, O, V, E));
            L = 1.3;
          }
        } else if (A > 0) {
          if (o[1]) {
            this.numAni4.getComponent(cc.Label).string = "x2";
            this.numAni2.getComponent(cc.Label).string = (A / 2).toFixed(2).toString();
            var Y = cc.delayTime(.5);
            O = cc.fadeTo(.2, 255);
            q = cc.delayTime(.3);
            W = cc.callFunc(function () {
              gAudio.playSound("sound/prizeMultiForInfobar", S);
              var e = cc.fadeTo(.2, 255);
              var i = cc.scaleTo(.3, 4);
              var o = cc.fadeTo(.2, 0);
              t.numAni4.runAction(cc.sequence(e, i, o));
            });
            V = cc.delayTime(1);
            E = cc.callFunc(function () {
              t.numAni2.getComponent($GoldRoll.GoldRoll).play(A / 2, A, 1);
              gAudio.playSound("sound/prizeMultiCountingLoop", S);
            });
            D = cc.delayTime(1.3);
            j = cc.callFunc(function () {
              t.playAnimClip(t.numAni2);
              gAudio.playSound("sound/prizeFlyToInfobar", S);
            });
            this.numAni2.runAction(cc.sequence(Y, O, q, W, V, E, D, j));
            L = 3.6;
          } else {
            this.numAni2.getComponent(cc.Label).string = A.toFixed(2).toString();
            var Z = cc.delayTime(.5);
            O = cc.fadeTo(.2, 255);
            V = cc.delayTime(.3);
            var K = cc.callFunc(function () {
              t.playAnimClip(t.numAni2);
              gAudio.playSound("sound/prizeFlyToInfobar", S);
            });
            this.numAni2.runAction(cc.sequence(Z, O, V, K));
            L = 1.3;
          }
        }
        var $ = cc.delayTime(L);
        var ee = cc.callFunc(function () {
          _.active = false;
          N.active = false;
          b.active = false;
          T.active = false;
          w.active = false;
          F.active = false;
          R.active = false;
          e && e();
        });
        this.node.stopAllActions();
        this.node.runAction(cc.sequence($, ee));
      }
    } else {
      this.lineMask.active = true;
      this.resultNode.active = true;
      n = this.testServer.curResult.logo_line[0];
      var te = true;
      for (var l in n) {
        a = Number(n[l]);
        for (u = 0; u < a; u++) {
          var ie;
          (ie = this.resultNode.children[u]).active = true;
          p = this.wildNode.children[u];
          g = 0 * u;
          var oe = function (e) {
            var o = ie.getChildByName(e.toString());
            var n = o.getComponent($BHSJ_item.BHSJ_item);
            if (n.cardType == Number(l) || n.cardType == $BHSJ_config.BHSJ_config.item_type.wild) {
              o.active = true;
              var c = cc.delayTime(g);
              var r = cc.callFunc(function () {
                n.playLineAni();
              });
              o.stopAllActions();
              o.runAction(cc.sequence(c, r));
              if (ne.isFirstDrawLine && n.cardType == $BHSJ_config.BHSJ_config.item_type.wild) {
                i = true;
                var a = p.getChildByName(e.toString());
                a.active = true;
                var s = a.getComponent($BHSJ_item.BHSJ_item);
                s.playLineAni();
                var d = cc.delayTime(.5);
                var u = cc.callFunc(function () {
                  t.wildMask.active = true;
                });
                var h = cc.delayTime(.5);
                var y = cc.callFunc(function () {
                  if (te) {
                    gAudio.playSound("sound/prizeMultiForInfobar", S);
                    te = false;
                  }
                });
                var v = cc.scaleTo(.3, 1.3).easing(cc.easeIn(1));
                var B = cc.callFunc(function () {
                  s.playWildAni();
                });
                var C = cc.delayTime(1.5);
                var A = cc.scaleTo(.3, 1);
                var _ = cc.callFunc(function () {
                  t.wildMask.active = false;
                  a.active = false;
                });
                a.runAction(cc.sequence(d, u, h, y, v, B, C, A, _));
              }
            }
          };
          var ne = this;
          for (B = 1; B < ie.childrenCount - 1; B++) {
            oe(B);
          }
        }
      }
      if (this.isFirstDrawLine) {
        this.isFirstDrawLine = false;
        if (i) {
          this.numAni.active = true;
          $ = cc.delayTime(1);
          ee = cc.callFunc(function () {
            t.playAnimClip(t.numAni);
          });
          q = cc.delayTime(.3);
          W = cc.callFunc(function () {
            gAudio.playSound("sound/prizeFlyToInfobar", S);
          });
          V = cc.delayTime(1.8);
          E = cc.callFunc(function () {
            e && e();
          });
          this.numAni.runAction(cc.sequence($, ee, q, W, V, E));
        } else {
          e && e();
        }
      }
    }
    return i;
  };
  _ctor.prototype.showOneLine = function () {
    if (this.isShowLine) {
      this.hideAllLine();
      gAudio.playSound("sound/reelPayoutIdle", S);
      var e = this.testServer.curResult.logo_line[0];
      var t = Object.keys(e)[this.curLine];
      var i = e[t];
      var o = this.testServer.curResult.score[0][t];
      var n = false;
      var c = function (e) {
        var i = r.resultNode.children[e];
        i.active = true;
        var c = 0 * e;
        var l = function (r) {
          var l = i.getChildByName(r.toString());
          var a = l.getComponent($BHSJ_item.BHSJ_item);
          if (a.cardType == Number(t) || a.cardType == $BHSJ_config.BHSJ_config.item_type.wild) {
            l.active = true;
            var s = cc.delayTime(c);
            var d = cc.callFunc(function () {
              var t = 0;
              if (!(2 != e || n)) {
                n = true;
                t = o;
              }
              a.playLineAni(t);
            });
            l.stopAllActions();
            l.runAction(cc.sequence(s, d));
          }
        };
        for (var a = 1; a < i.childrenCount - 1; a++) {
          l(a);
        }
      };
      var r = this;
      for (var l = 0; l < i; l++) {
        c(l);
      }
      6 != i || this.isFree || this.showSixStarAni();
    }
  };
  _ctor.prototype.hideAllLine = function () {
    this.enableResultNode(false);
    this.enableFreeResultNode(false);
  };
  _ctor.prototype.enableLineNode = function (e) {
    this.isShowLine = e;
    this.lineMask.active = e;
    this.enableResultNode(e);
    this.sixStarAni.active = e;
    this.freeMask1.active = e;
    this.freeMask2.active = e;
    this.hideAllLine();
  };
  _ctor.prototype.playWinAnimPop = function (e, t) {
    this.bigWinView.getComponent($BHSJ_bigWin.BHSJ_bigWin).endListener = t;
    var i = this.testServer.goldRate;
    this.bigWinView.getComponent($BHSJ_bigWin.BHSJ_bigWin).play(e / i, this.curBet / i);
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
    gAudio.playMusic("sound/bgm_mg", S);
    this.freeResult.active = true;
    this.freeResult.opacity = 0;
    if (e > 0) {
      gAudio.playSound("sound/totalwin_main", S);
      gAudio.pauseMusic();
      var i = this.freeResult.getChildByName("sure");
      i.active = false;
      i.scale = 0;
      var o = this.freeResult.getChildByName("midNode");
      o.scale = 0;
      var n = o.getChildByName("count");
      var c = this.freeResult.getChildByName("lizi");
      var r = this.freeResult.getChildByName("shine");
      this.playAnimClip(c, true);
      this.playAnimClip(r, true);
      var l = cc.fadeTo(.2, 255);
      var a = cc.callFunc(function () {
        var e = cc.scaleTo(.4, 1);
        o.runAction(e);
      });
      var s = cc.sequence(l, a);
      this.freeResult.stopAllActions();
      this.freeResult.runAction(s);
      var d = function () {
        gAudio.stopSound("sound/totalwin_main");
        gAudio.playSound("sound/totalwin_end", S);
        var n = t.freeResult.getChildByName("light");
        n.active = true;
        n.opacity = 0;
        n.scale = 1;
        var c = cc.fadeTo(.1, 255);
        var r = cc.scaleTo(.5, 6).easing(cc.easeIn(1));
        var l = cc.fadeTo(.5, 0);
        var a = cc.callFunc(function () {
          n.active = false;
        });
        n.stopAllActions();
        n.runAction(cc.sequence(c, cc.spawn(r, l), a));
        i.active = true;
        var s = cc.scaleTo(.3, 1.2);
        var d = cc.scaleTo(.2, 1);
        var u = cc.delayTime(5);
        var h = cc.callFunc(function () {
          gAudio.stopSound("sound/totalwin_end");
          gAudio.resumeMusic();
          t.resultSureBtnCall(e);
        });
        i.runAction(cc.sequence(s, d, u, h));
        var p = cc.scaleTo(.3, 1.2);
        var f = cc.scaleTo(.2, 1);
        o.runAction(cc.sequence(p, f));
      };
      n.getComponent(cc.Label).string = "0";
      o.getChildByName("freecount").getComponent(cc.Label).string = "" + this.freeTotalCount;
      var u = n.getComponent($GoldRoll.GoldRoll);
      u.play(0, e / this.testServer.goldRate, 3.5);
      u.endCall = function () {
        d();
      };
    } else {
      this.resultSureBtnCall(e);
    }
  };
  _ctor.prototype.playMidTips = function () {
    var e = this;
    if (this.isPlayMidTips && 0 != this.tipShowIndexArr.length) {
      var t;
      for (var i = 0; i < this.midTips.childrenCount; ++i) {
        var o = this.midTips.children[i];
        o.active = false;
        o.stopAllActions();
        if (this.tipShowIndexArr[this.midTipShowIndex] == i) {
          o.active = true;
          t = o;
        }
      }
      var n = t.getBoundingBox().width;
      var c = t.parent.getBoundingBox().width;
      if (n < c) {
        t.anchorX = .5;
        t.x = c / 2 + 10;
        this.scheduleOnce(function () {
          e.midTipShowIndex++;
          if (e.midTipShowIndex >= e.tipShowIndexArr.length) {
            e.midTipShowIndex = 0;
            e.randomTipShowIndex();
          }
          e.playMidTips();
        }, 5.5);
      } else {
        t.anchorX = 0;
        t.x = 18;
        var r = cc.delayTime(2);
        var l = cc.moveTo(n / c * 6, cc.v2(-n - 20, 0));
        var a = cc.callFunc(function () {
          e.midTipShowIndex++;
          if (e.midTipShowIndex >= e.tipShowIndexArr.length) {
            e.midTipShowIndex = 0;
            e.randomTipShowIndex();
          }
          e.playMidTips();
        });
        t.runAction(cc.sequence(r, l, a));
      }
    }
  };
  _ctor.prototype.randomTipShowIndex = function () {
    if (this.isFree) {
      if (this.tipShowIndexArr.length <= 0) {
        for (var e = 7; e < this.midTips.childrenCount; ++e) {
          this.tipShowIndexArr.push(e);
        }
      }
    } else if (this.tipShowIndexArr.length <= 0) {
      for (e = 0; e < this.midTips.childrenCount - 3; ++e) {
        this.tipShowIndexArr.push(e);
      }
    }
    this.tipShowIndexArr.sort(function () {
      return Math.random() - .5;
    });
  };
  _ctor.prototype.showSixStarAni = function () {
    var e = this;
    gAudio.playSound("sound/prize6ofkind", S);
    this.sixStarAni.active = true;
    var t = this.sixStarAni.getChildByName("light");
    var i = this.sixStarAni.getChildByName("light1");
    var o = this.sixStarAni.getChildByName("light2");
    var n = this.sixStarAni.getChildByName("star");
    n.active = true;
    n.opacity = 255;
    n.scale = 1.2;
    var c = cc.scaleTo(.3, 1);
    var r = cc.callFunc(function () {
      t.active = true;
      t.runAction(cc.fadeTo(.1, 255));
      i.active = true;
      e.playAnimClip(i, false);
      o.active = true;
      e.playAnimClip(o, false);
    });
    var l = cc.delayTime(1.5);
    var a = cc.fadeTo(.3, 0);
    var s = cc.callFunc(function () {
      e.sixStarAni.active = false;
      t.active = false;
      i.active = false;
      o.active = false;
    });
    n.stopAllActions();
    n.runAction(cc.sequence(c, r, l, a, s));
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
          color: $BHSJ_config.BHSJ_config.theme_color,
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
          color: $BHSJ_config.BHSJ_config.theme_color
        });
        break;
      case "show_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("menu");
        break;
      case "quit":
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.quit_game, $BHSJ_config.BHSJ_config.theme_color);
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
          color: $BHSJ_config.BHSJ_config.theme_color,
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
        var r = Boolean(n);
        var l = Boolean(c);
        gAudio.setMusicVolume(r ? 0 : 1);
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
          color: $BHSJ_config.BHSJ_config.theme_color,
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
          color: $BHSJ_config.BHSJ_config.theme_color,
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
          color: $BHSJ_config.BHSJ_config.theme_color,
          freeType: $BHSJ_config.BHSJ_config.item_type.free,
          mulConfig: $BHSJ_config.BHSJ_config.item_mul,
          custom: function (e) {
            gUI.showLayer("prefab/BHSJ_BetDetail", {
              goldRate: i.testServer.goldRate,
              mulConfig: $BHSJ_config.BHSJ_config.item_mul,
              freeType: $BHSJ_config.BHSJ_config.item_type.free,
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
      var r = "show" == e;
      var l = r ? -150 : 150;
      n.y = r ? c + l : c;
      n.opacity = r ? 0 : 255;
      var a = cc.moveTo(.17, cc.v2(n.x, n.y - l));
      var s = cc.fadeTo(.17, r ? 255 : 0);
      var d = cc.spawn(a, s);
      var u = cc.callFunc(function () {
        n.active = r;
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
    for (var r = 0; r < c.node.childrenCount; ++r) {
      c.node.children[r].color = o.color;
    }
    o = i.add;
    (c = (n = this.optBtns.getChildByName("add")).getChildByName("btn").getComponent(cc.Button)).node.color = o.color;
    c.normalColor = o.normal;
    c.pressedColor = o.press;
    c.hoverColor = o.hover;
    c.disabledColor = o.disable;
    for (r = 0; r < c.node.childrenCount; ++r) {
      c.node.children[r].color = o.color;
    }
    o = i.menu;
    (c = (n = this.optBtns.getChildByName("menu")).getChildByName("btn").getComponent(cc.Button)).node.color = o.color;
    c.normalColor = o.normal;
    c.pressedColor = o.press;
    c.hoverColor = o.hover;
    c.disabledColor = o.disable;
    for (r = 0; r < c.node.childrenCount; ++r) {
      c.node.children[r].color = o.color;
    }
    o = i.auto;
    (c = (n = this.optBtns.getChildByName("auto")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (r = 0; r < c.node.childrenCount; ++r) {
      c.node.children[r].color = e;
    }
    o = i.speed;
    (c = (n = this.optBtns.getChildByName("speed")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (r = 0; r < c.node.childrenCount; ++r) {
      c.node.children[r].color = e;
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
  _ctor.prototype.showWinCount = function (e, t, i) {
    var o = this;
    t = (t / this.testServer.goldRate).toFixed(2);
    this.midTips.active = false;
    this.winCount.active = true;
    this.isPlayMidTips = false;
    var n = this.winCount.getChildByName("cur_win");
    var c = this.winCount.getChildByName("total_win");
    n.active = false;
    c.active = false;
    var r = this.winCount.getChildByName("count").getComponent(cc.Label);
    r.string = "";
    n.active = "cur" == e;
    c.active = "total" == e;
    r.string = "" + t;
    this.winCount.scale = 0;
    var l = cc.scaleTo(.1, 1.05);
    var a = cc.scaleTo(.1, 1);
    this.winCount.runAction(cc.sequence(l, a));
    var s = t / this.testServer.goldRate / (this.curBet / this.testServer.goldRate);
    if ("" != e) {
      if (s >= 5) {
        this.winGoldAnim2.active = true;
        this.winGoldAnim2.scale = 0;
        var d = cc.scaleTo(.1, 1.05);
        var u = cc.scaleTo(.1, 1);
        this.winGoldAnim2.runAction(cc.sequence(d, u));
        var p = this.winGoldAnim2.getChildByName("light");
        p.opacity = 255;
        var f = this.winCount.getChildByName("count").getComponent($GoldRoll.GoldRoll);
        f.play(0, t, 1.9);
        f.endCall = function () {
          gAudio.stopSound("sound/prizeInfobarCountingMain");
          gAudio.playSound("sound/prizeInfobarCountingEnd", S);
          p.runAction(cc.fadeTo(.3, 0));
          i && i();
        };
        gAudio.playSound("sound/prizeInfobarCountingMain", S);
      } else if (s >= 3) {
        gAudio.playSound("sound/prizeInfobarwinNormal", S);
        this.winGoldAnim.active = true;
        this.winGoldAnim.scale = 0;
        var m = this.winGoldAnim.getChildByName("left");
        var g = this.winGoldAnim.getChildByName("right");
        m.active = true;
        g.active = true;
        this.playAnimClip(m, false);
        this.playAnimClip(g, false);
        var y = this.winGoldAnim.getChildByName("ani1");
        var v = this.winGoldAnim.getChildByName("ani2");
        y.active = false;
        v.active = false;
        var B = this.winGoldAnim.getChildByName("bg");
        B.active = false;
        var C = this.winGoldAnim.getChildByName("light");
        C.opacity = 255;
        var A = cc.scaleTo(.1, 1.05);
        var _ = cc.scaleTo(.1, 1);
        var N = cc.delayTime(.3);
        var b = cc.callFunc(function () {
          m.active = false;
          g.active = false;
          B.active = true;
          y.active = true;
          v.active = true;
          o.playAnimClip(y, false);
          o.playAnimClip(v, false);
          C.runAction(cc.fadeTo(.3, 0));
          i && i();
        });
        this.winGoldAnim.runAction(cc.sequence(A, _, N, b));
        if (i) {
          var T = cc.delayTime(.5);
          var w = cc.callFunc(function () {
            i && i();
          });
          this.node.stopAllActions();
          this.node.runAction(cc.sequence(T, w));
        }
      } else {
        gAudio.playSound("sound/prizeInfobarwinNormal", S);
        this.winGoldAnim0.active = true;
        this.winGoldAnim0.opacity = 0;
        var F = cc.fadeTo(.1, 255);
        N = cc.delayTime(.2);
        var R = cc.fadeTo(.3, 0);
        this.winGoldAnim0.runAction(cc.sequence(F, N, R));
        if (i) {
          T = cc.delayTime(.6);
          b = cc.callFunc(function () {
            i && i();
          });
          this.node.stopAllActions();
          this.node.runAction(cc.sequence(T, b));
        }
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
    i.color = $BHSJ_config.BHSJ_config.theme_color;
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
    t.color = $BHSJ_config.BHSJ_config.theme_color;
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
      gHelper.loadPic("image/common/ic_wallet_open 1", c, S);
    } else if ("speed" == t) {
      var r = this.isSpeed ? "shandian" : "speed_off";
      gHelper.loadPic("image/common/" + r, c, S);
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
      var n = (cc.winSize.width - $BHSJ_config.BHSJ_config.width * $BHSJ_config.BHSJ_config.w) / 2;
      if (!(i < o.y || i > o.y + $BHSJ_config.BHSJ_config.height * $BHSJ_config.BHSJ_config.h || t < n || t > cc.winSize.width - n)) {
        var c = 0;
        var r = Math.floor((t - n) / $BHSJ_config.BHSJ_config.width);
        var l = r <= 2 ? "right" : "left";
        if (0 == r || 5 == r) {
          c = $BHSJ_config.BHSJ_config.height;
        } else {
          1 != r && 4 != r || (c = $BHSJ_config.BHSJ_config.height / 2);
        }
        var a = Math.floor((i - o.y - c) / $BHSJ_config.BHSJ_config.height) + 1;
        if (!(0 == a || a > this.rollNode.children[r].childrenCount - 2)) {
          gAudio.playSound("sound/slider_effect");
          var d = this.rollNode.children[r].getChildByName("" + a).getComponent($BHSJ_item.BHSJ_item).cardType;
          var u = "info_";
          d <= $BHSJ_config.BHSJ_config.item_type.free && (u = "hu_");
          u += l;
          var h = this.speedMask;
          for (var p = 0; p < this.itemInfoView.childrenCount; ++p) {
            var g = this.itemInfoView.children[p];
            "bg" != g.name && (g.active = false);
          }
          if (!h.active) {
            h.active = true;
            h.opacity = 0;
            var y = cc.fadeTo(.15, 130);
            h.stopAllActions();
            h.runAction(y);
          }
          var v = this.itemInfoView.getChildByName(u);
          v.active = true;
          if (d > $BHSJ_config.BHSJ_config.item_type.free) {
            var B = v.getChildByName("count");
            var C = v.getChildByName("mul");
            for (p = 0; p < B.childrenCount; p++) {
              B.children[p].active = false;
              C.children[p].active = false;
            }
            var S = Object.keys($BHSJ_config.BHSJ_config.item_mul[d]);
            for (p = 0; p < S.length; ++p) {
              var A = S[p];
              var _ = B.getChildByName("count" + (S.length - p));
              _.active = true;
              _.getComponent(cc.Label).string = A;
              var N = C.getChildByName("mul" + (S.length - p));
              N.active = true;
              N.getComponent(cc.Label).string = $BHSJ_config.BHSJ_config.item_mul[d][Number(A)];
            }
          } else {
            var b = v.getChildByName("New Label");
            var T = d == $BHSJ_config.BHSJ_config.item_type.free ? "3个免费旋转符号可触发免费旋转。" : "百搭符号可替代除免费旋转符号外的所有符号。";
            b.getComponent(cc.Label).string = T;
          }
          var w = v.getChildByName("card").getComponent($BHSJ_item.BHSJ_item);
          var F = "right" == l ? $BHSJ_config.BHSJ_config.width / 2 + 5 : -$BHSJ_config.BHSJ_config.width / 2 - 6;
          w.node.x = F;
          w.node.y = 0;
          w.reset();
          w.setType(d);
          w.playWinAni();
          F = "right" == l ? 0 : $BHSJ_config.BHSJ_config.width + 12;
          var R = r * $BHSJ_config.BHSJ_config.width + F;
          var H = 0;
          if (0 == r || 5 == r) {
            H = $BHSJ_config.BHSJ_config.height;
          } else {
            1 != r && 4 != r || (H = $BHSJ_config.BHSJ_config.height / 2);
          }
          var I = a * $BHSJ_config.BHSJ_config.height + o.y - $BHSJ_config.BHSJ_config.height / 2 + H;
          var J = this.itemInfoView.convertToNodeSpaceAR(cc.v2(R, I));
          v.x = J.x;
          v.y = J.y;
          var x = cc.fadeTo(.15, 255);
          v.opacity = 0;
          v.stopAllActions();
          v.runAction(x);
        }
      }
    }
  };
  _ctor.prototype.screenMulFade = function () {
    this.speedMask.active = false;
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
  _ctor.prototype.showFreeAgain = function (e, t) {
    var i = this;
    var o = this.freeBottomCount.getChildByName("addlight");
    var n = 0;
    for (var c = 0; c < 2; c++) {
      var r = 0 == c ? this.freeRollNode1 : this.freeRollNode2;
      for (var l = 0; l < r.childrenCount; l++) {
        var a = r.children[l];
        var s = function (e) {
          var t = a.getChildByName(e.toString());
          var r = t.getComponent($BHSJ_item.BHSJ_item);
          if (r.cardType == $BHSJ_config.BHSJ_config.item_type.free) {
            var l;
            l = 0 == c ? d.node.getChildByName("downlight") : d.node.getChildByName("uplight");
            var s = cc.instantiate(l);
            var u = t.convertToWorldSpaceAR(cc.v2(0, -20));
            var h = d.node.convertToNodeSpaceAR(u);
            var p = o.convertToWorldSpaceAR(cc.v2(0, 0));
            var g = d.node.convertToNodeSpaceAR(p);
            s.active = false;
            s.parent = d.node;
            s.x = h.x;
            s.y = h.y;
            s.zIndex = 1111;
            var y = h.subtract(g);
            var v = cc.v2(1, 0).signAngle(y);
            var B = cc.misc.radiansToDegrees(v);
            s.angle = B;
            for (var C = 0; C < s.childrenCount; C++) {
              s.children[C].angle = B;
            }
            var A = cc.delayTime(.3 + .1 * n);
            var _ = cc.callFunc(function () {
              r.playFreeDownAni(4);
            });
            var N = cc.delayTime(.3);
            var b = cc.callFunc(function () {
              s.active = true;
              s.opacity = 0;
              var e = cc.fadeTo(.2, 255);
              var t = cc.delayTime(.2);
              var n = cc.callFunc(function () {
                gAudio.playSound("sound/fsRemainingIncreaseFly", S);
              });
              var c = cc.moveTo(.3, g).easing(cc.easeOut(1));
              var r = cc.callFunc(function () {
                gAudio.playSound("sound/fsRemainingIncreaseNumber", S);
                s.destroy();
                if (i.freeBottomCount.getChildByName("lfs").active) {
                  i.freeBottomCount.getChildByName("count").active = true;
                  i.freeBottomCount.getChildByName("rfs").active = true;
                  i.freeBottomCount.getChildByName("lfs").active = false;
                }
                var e = i.freeBottomCount.getChildByName("count");
                var t = cc.moveTo(.1, cc.v2(218, -535));
                var n = cc.callFunc(function () {
                  e.getComponent(cc.Label).string = "" + i.freeCount;
                  o.active = true;
                  i.playAnimClip(o, false);
                  var t = cc.delayTime(.4);
                  var n = cc.callFunc(function () {
                    o.active = false;
                  });
                  o.runAction(cc.sequence(t, n));
                });
                var c = cc.moveTo(.1, cc.v2(218, -530));
                e.runAction(cc.sequence(t, n, c));
              });
              s.runAction(cc.sequence(e, t, n, c, r));
            });
            t.stopAllActions();
            t.runAction(cc.sequence(A, _, N, b));
            n++;
          }
        };
        var d = this;
        for (var u = 1; u < a.childrenCount - 1; u++) {
          s(u);
        }
      }
    }
    var h = 1.5 + .1 * e;
    var p = cc.delayTime(h);
    var g = cc.callFunc(function () {
      t && t();
    });
    this.freeBottomCount.runAction(cc.sequence(p, g));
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
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "wildNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeRollNode1", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeRollNode2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeResultNode1", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeResultNode2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeWildNode1", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeWildNode2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeMask1", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeMask2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeRollNodeParent1", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeRollNodeParent2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "topNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "midNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "goldInfo", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "menuBtns", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "optBtns", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "lineMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "wildMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeWildMask1", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeWildMask2", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "rollItem", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "rollBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeResult", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winGoldAnim0", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winGoldAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winGoldAnim2", undefined);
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
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "sixStarAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "numAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "numAni2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "numAni3", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "numAni4", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "numAni5", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "collectBtn", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "freeBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rolllight", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($GameBase.GameBase);
exports.BHSJ_main = exp_BHSJ_main;