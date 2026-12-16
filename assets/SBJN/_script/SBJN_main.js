var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SBJN_main = undefined;
var s;
var a;
var d;
var u;
var $Events = require("Events");
var $GoldRoll = require("GoldRoll");
var $SBJN_BigWin = require("SBJN_BigWin");
var $SBJN_config = require("SBJN_config");
var $SBJN_item = require("SBJN_item");
var $SBJN_TestServer = require("SBJN_TestServer");
var $GameBase = require("GameBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
(function (e) {
  e[e.bag = 1] = "bag";
  e[e.bet = 2] = "bet";
  e[e.get = 3] = "get";
})(s || (s = {}));
(function (e) {
  e[e.ready = 1] = "ready";
  e[e.roll = 2] = "roll";
  e[e.result = 3] = "result";
  e[e.wait = 4] = "wait";
})(a || (a = {}));
(function (e) {
  e[e.idle = 1] = "idle";
  e[e.roll = 2] = "roll";
  e[e.gray = 3] = "gray";
})(d || (d = {}));
(function (e) {
  e[e.idle = 1] = "idle";
  e[e.win = 2] = "win";
  e[e.bwin = 3] = "bwin";
  e[e.swin = 4] = "swin";
  e[e.sexit = 5] = "sexit";
  e[e.collect = 6] = "collect";
  e[e.rsenter = 7] = "rsenter";
  e[e.rsexit = 8] = "rsexit";
  e[e.rswin = 9] = "rswin";
  e[e.rsswin = 10] = "rsswin";
  e[e.halfniu = 11] = "halfniu";
  e[e.speed = 12] = "speed";
})(u || (u = {}));
var C = $SBJN_config.SBJN_config.bundleName;
var exp_SBJN_main = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.rollNodes = [];
    t.resultNodes = [];
    t.lineItemNodes = [];
    t.goldInfo = null;
    t.menuBtns = null;
    t.optBtns = null;
    t.speedNode = null;
    t.speedMask = null;
    t.rollItem = null;
    t.rollBtn = null;
    t.winGoldAnim = null;
    t.bigWinGoldAnim = null;
    t.midTips = null;
    t.winCount = null;
    t.autoBtn = null;
    t.betSelectPrefab = null;
    t.soundSmallTip = null;
    t.popTip = null;
    t.screenBtn = null;
    t.bigWinPrefab = null;
    t.itemInfoView = null;
    t.lineNode = null;
    t.lineIdNode = null;
    t.lineMask = null;
    t.mulMask = null;
    t.topNode = null;
    t.niuNode = null;
    t.mfTip = null;
    t.coinNode = null;
    t.x10Node = null;
    t.x10Ani = null;
    t.reelbg = [];
    t.titleNode = null;
    t.topAni = null;
    t.speedAni = null;
    t.pointAni = null;
    t.testServer = new $SBJN_TestServer.SBJN_TestServer();
    t.curGameState = a.ready;
    t.rollIndex = 0;
    t.onBtnAction = false;
    t.rollTopIndex = [];
    t.rollStopIndex = [];
    t.rollCircle = [];
    t.rollOnStop = [];
    t.rollOnSpeed = [];
    t.rollMoveSpeed = [];
    t.rollTotalCircle = [];
    t.rollFuNiu = false;
    t.rollSpeedIndex = [];
    t.lineCount = 0;
    t.btnState = d.idle;
    t.onFreeFade = false;
    t.onResultFade = false;
    t.midTipShowIndex = 0;
    t.tipShowIndexArr = [];
    t.curBet = 0;
    t.curLevel = 1;
    t.autoCount = 0;
    t.isAutoRoll = false;
    t.isAutoFade = false;
    t.myGold = 0;
    t.isSpeed = false;
    t.preSpeed = false;
    t.needQuickStop = false;
    t.allOnRoll = false;
    t.bigWinView = null;
    t.curLine = 0;
    t.isShowLine = false;
    t.isAll = false;
    t.isFuNiu = false;
    t.isHalf = false;
    t.isFuMode = false;
    t.needQuickSpeed = false;
    t.fuNiuType = [0, 0, 0];
    t.roomInfo = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.setThemeColor($SBJN_config.SBJN_config.theme_color);
  };
  _ctor.prototype.reconnect = function () {};
  _ctor.prototype.init = function () {
    var e = this.testServer;
    this.testServer.initEvent();
    this.lineCount = e.showOther;
    this.createRollView(this.rollNodes);
    this.createRollView(this.resultNodes);
    this.createLineView(this.lineItemNodes);
    this.setThemeColor($SBJN_config.SBJN_config.theme_color);
    this.setGoldColor("roll_stop");
    this.showBtns("opt", false);
    this.setGoldNum(s.get, 0);
    this.setNiuType(u.idle);
    for (var t = 0; t < this.rollNodes.length; t++) {
      this.rollTopIndex[t] = this.rollNodes[t].childrenCount - 1;
      this.rollStopIndex[t] = false;
      this.rollCircle[t] = 0;
      this.rollOnStop[t] = false;
      this.rollSpeedIndex[t] = false;
      this.rollOnSpeed[t] = false;
      this.rollMoveSpeed[t] = 57;
      this.rollTotalCircle[t] = 3;
    }
    this.pointAni.active = false;
    this.speedAni.active = false;
    this.topAni.active = false;
    this.titleNode.active = false;
    this.x10Node.active = false;
    this.x10Ani.active = false;
    this.coinNode.active = false;
    this.mfTip.active = false;
    this.mulMask.active = false;
    this.lineNode.active = false;
    this.topNode.active = false;
    this.rollNodes.active = true;
    this.rollBtn.node.active = true;
    this.onBtnAction = false;
    this.speedNode.active = false;
    this.resultNodes.active = true;
    this.enableResultNode(true);
    this.enableLineNode(false);
    this.speedMask.active = false;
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
    var o = i ? "Group" : "ic_soundoff";
    gHelper.loadPic("image/common/" + o, this.menuBtns.getChildByName("sound").getChildByName("btn"), C);
    this.initItemInfoView();
    this.topAni.active = true;
    this.playAnimClip(this.topAni, true);
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnRoll, this);
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveRoll, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnAuto, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveAuto, this);
  };
  _ctor.prototype.start = function () {
    gEvent.on($Events.GameEvent.UPD_USER, this.updateUserInfo, this);
    gAudio.playMusic("sound/bgm_mg", C);
    this.roomInfo = gPlayer.getInfo("roomInfo");
    this.init();
    this.initBetPanel();
  };
  _ctor.prototype.updateUserInfo = function (e) {
    console.log("更新玩家信息", e);
    this.myGold = e.gold;
    this.setGoldNum(s.bag, this.myGold);
  };
  _ctor.prototype.initBetPanel = function () {
    var e = this;
    this.curGameState = a.wait;
    this.testServer.betPanel(function (t) {
      console.log("房间信息:", t);
      e.curGameState = a.ready;
      e.myGold = t.balance;
      e.setGoldNum(s.bag, e.myGold);
      e.curBet = e.roomInfo.curdouble * e.roomInfo.curgrade * e.roomInfo.base_arr[0];
      e.setGoldNum(s.bet, e.curBet);
      e.setGoldNum(s.get, 0);
    });
  };
  _ctor.prototype.createRollView = function (e) {
    var t = $SBJN_config.SBJN_config;
    var i = t.height;
    for (var o = 0; o < t.initList.length; o++) {
      for (var n = 0; n < t.initList[o].length; n++) {
        var c = cc.instantiate(this.rollItem);
        c.parent = e[o];
        c.x = 0;
        c.y = n * i - i / 2;
        c.zIndex = 100 - n;
        c.name = "" + n;
        c.getComponent($SBJN_item.SBJN_item).setType(t.initList[o][n]);
      }
    }
  };
  _ctor.prototype.createLineView = function (e) {
    var t = $SBJN_config.SBJN_config.map;
    var i = $SBJN_config.SBJN_config.height;
    for (var o = 0; o < t.length; o++) {
      for (var n = 0; n < t[o].length; n++) {
        var c = cc.instantiate(this.rollItem);
        c.parent = e[o];
        c.x = 0;
        c.y = n * i + i / 2;
        c.zIndex = 100 - n;
        c.name = "" + n;
      }
    }
  };
  _ctor.prototype.initItemInfoView = function () {
    for (var e = 0; e < this.itemInfoView.childrenCount; e++) {
      var t = this.itemInfoView.children[e];
      t.active = false;
      t.opacity = 0;
      var i = cc.instantiate(this.rollItem);
      i.name = "card";
      i.parent = t;
    }
  };
  _ctor.prototype.dealSpeedRollIndex = function () {
    for (var e = 0; e < this.rollNodes.length; e++) {
      this.rollSpeedIndex[e] = false;
    }
    var t = this.testServer;
    this.isFuNiu = t.isFu;
    this.isAll = t.isAll;
    this.isHalf = t.isHalfFu;
    this.isFuMode = t.isFu;
    if (t.isFu) {
      this.rollSpeedIndex[1] = true;
      this.showFuNiuAni();
      for (e = 0; e < this.rollNodes.length; e++) {
        this.rollCircle[e] = -99;
      }
    } else if (t.isAll) {
      this.isSpeed || (this.rollSpeedIndex[2] = true);
    } else if (t.isHalfFu && !this.isSpeed) {
      this.showBgAni();
      this.setNiuType(u.halfniu);
      for (e = 0; e < this.rollNodes.length; e++) {
        this.rollCircle[e] = -2;
      }
    }
  };
  _ctor.prototype.mouseOnRoll = function () {
    var e = this.rollBtn.node.getChildByName("mouse_on");
    var t = this.btnState == d.idle;
    e.active = t;
    if (t) {
      this.playAnimClip(e.children[0], true);
      this.playAnimClip(e.children[1], true);
    }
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
  _ctor.prototype.rollBegin = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var e;
      var t;
      var i;
      var o = this;
      return cc__generator(this, function (n) {
        switch (n.label) {
          case 0:
            e = this.curGameState;
            if (this.isFuNiu) {
              return [2];
            } else if (e == a.roll) {
              this.needQuickStop = true;
              return [2];
            } else if (e != a.ready) {
              return [2];
            } else {
              this.curGameState = a.wait;
              gAudio.playSound("sound/spinBtn", C);
              t = this.testServer;
              i = this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string;
              this.curBet = Number(i) * t.goldRate;
              console.log("dddddd:::-------:::", this.myGold, typeof this.myGold, this.curBet, typeof this.curBet);
              if (Number(this.myGold) < Number(this.curBet)) {
                return this.showTips("钱包余额不足", "bag"), this.curGameState = a.ready, this.btnState = d.idle, this.autoCount > 0 && this.autoStopClick(), [2];
              } else {
                return [4, t.newResult(this.curBet, function () {
                  o.curGameState = a.roll;
                  o.myGold -= o.curBet;
                  o.setGoldNum(s.bag, o.myGold);
                  var e = o.isSpeed ? 0 : .15;
                  for (var t = 0; t < o.rollNodes.length; t++) {
                    o.rollTopIndex[t] = o.rollNodes[t].childrenCount - 1;
                    o.rollStopIndex[t] = false;
                    o.rollCircle[t] = o.isSpeed ? o.rollTotalCircle[t] - 1 : 0;
                    o.rollOnStop[t] = false;
                    o.rollSpeedIndex[t] = false;
                    o.rollOnSpeed[t] = false;
                    o.rollMoveSpeed[t] = o.isSpeed ? 150 : 60;
                    var i = o.rollNodes[t];
                    var n = t * e;
                    var c = function (e) {
                      var t = i.getChildByName(e.toString());
                      var c = cc.delayTime(n);
                      var l = cc.moveBy(.1, cc.v2(0, 20)).easing(cc.easeOut(1));
                      var r = cc.callFunc(function () {
                        t.getComponent($SBJN_item.SBJN_item).setBlur(!o.isSpeed);
                        t.stopAllActions();
                      });
                      var s = cc.sequence(c, l, r);
                      t.stopAllActions();
                      t.runAction(s);
                    };
                    for (var l = 0; l < i.childrenCount; l++) {
                      c(l);
                    }
                    var r = n + .1;
                    var p = cc.delayTime(r);
                    var h = cc.callFunc(function () {
                      o.rollIndex++;
                      o.rollIndex == o.rollNodes.length && (o.allOnRoll = true);
                    });
                    i.stopAllActions();
                    i.runAction(cc.sequence(p, h));
                  }
                  (o.isAll || o.isFuMode) && o.setNiuType(u.sexit);
                  var m = o.node.getChildByName("midNode");
                  var g = cc.find("mid/roll1", m).getComponent(cc.Sprite);
                  var v = cc.find("mid/roll3", m).getComponent(cc.Sprite);
                  g.spriteFrame = o.reelbg[0];
                  v.spriteFrame = o.reelbg[0];
                  o.isFuNiu = false;
                  o.isFuMode = false;
                  o.isAll = false;
                  o.isHalf = false;
                  o.rollNodes.active = true;
                  o.rollIndex = 0;
                  o.enableResultNode(false);
                  o.enableLineNode(false);
                  o.dealSpeedRollIndex();
                  o.isShowLine = false;
                  o.curLine = 0;
                  o.btnState = d.roll;
                  o.isAutoRoll || o.playBtnStartAnim();
                  var y = function () {
                    o.winCount.active = false;
                    o.winGoldAnim.active = false;
                    o.bigWinGoldAnim.active = false;
                    o.midTips.active = true;
                    o.randomTipShowIndex();
                    o.playMidTips();
                  };
                  if (!o.midTips.active) {
                    var N = o.winGoldAnim.getChildByName("bg");
                    if (o.winGoldAnim.active && N.active) {
                      var S = cc.fadeTo(.3, 0);
                      var B = cc.callFunc(function () {
                        N.active = false;
                        y();
                      });
                      N.stopAllActions();
                      N.runAction(cc.sequence(S, B));
                    } else {
                      y();
                    }
                  }
                  o.setGoldNum(s.get, 0);
                  o.itemInfoView.getChildByName("bg").active && o.screenMulFade();
                  gAudio.playSound("sound/spinActiveLoop", C, true);
                  o.preSpeed = o.isSpeed;
                }, function () {
                  o.curGameState = a.ready;
                })];
              }
            }
          case 1:
            if (!n.sent()) {
              this.curGameState = a.ready;
              this.btnState = d.idle;
              this.rollBtn.node.active = true;
              this.rollBtn.interactable = true;
              this.autoStopClick();
            }
            return [2];
        }
      });
    });
  };
  _ctor.prototype.resetRoll = function () {
    for (var e = 0; e < this.rollNodes.length; e++) {
      var t = this.rollNodes[e];
      var i = this.resultNodes[e];
      for (var o = 0; o < t.childrenCount; o++) {
        var n = t.getChildByName(o.toString());
        n.y = o * $SBJN_config.SBJN_config.height - $SBJN_config.SBJN_config.height / 2;
        n.zIndex = 100 - o;
        n.stopAllActions();
        n.getComponent($SBJN_item.SBJN_item).setBlur(false);
        var c = i.getChildByName(o.toString());
        c.y = o * $SBJN_config.SBJN_config.height - $SBJN_config.SBJN_config.height / 2;
        c.zIndex = 100 - o;
        c.stopAllActions();
        c.active = false;
      }
    }
  };
  _ctor.prototype.quickStop = function () {
    if (!this.isSpeed) {
      this.curGameState = a.ready;
      gAudio.playSound("sound/spinStopQuick");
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
    this.screenBtn.node.active = this.btnState == e.roll && !this.isFuNiu && !this.isAll && !this.isHalf;
    t.angle -= n;
    i.angle -= n;
    o.angle -= n;
  };
  _ctor.prototype.playBtnStartAnim = function () {
    var e = this.rollBtn.node.getChildByName("start_anim");
    e.active = true;
    this.playAnimClip(e.children[0]);
    this.playAnimClip(e.children[1]);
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
        e == this.rollNodes.length - 1 && gAudio.playSound("sound/spinStopQuick", C);
      } else if (i) {
        if (e < this.rollNodes.length - 1) {
          gAudio.playSound("sound/1/speed_stop", C);
        } else {
          gAudio.playSound("sound/1/final_speed_stop", C);
        }
      } else {
        gAudio.playSound("sound/spinStop", C);
      }
      var o = false;
      if (e < this.rollNodes.length - 1) {
        var n = e + 1;
        this.rollSpeedIndex[n] && (o = true);
      }
      if (o) {
        gAudio.playSound("sound/1/speed", C);
        n = e + 1;
        this.rollOnSpeed[n] = true;
        this.rollCircle[n] -= 6;
        this.rollStopIndex[n] = false;
        this.rollMoveSpeed[n] = 67;
        var c = this.rollNodes[n];
        var l = this.resultNodes[n];
        for (var r = 0; r < c.childrenCount; r++) {
          c.getChildByName(r.toString()).getComponent($SBJN_item.SBJN_item).setBlur(false);
          l.getChildByName(r.toString()).getComponent($SBJN_item.SBJN_item).setBlur(false);
        }
      }
      var s = i ? .2 : .3;
      var a = this.rollNodes[e];
      var d = function (n) {
        var c = a.getChildByName(n.toString());
        c.zIndex = 100 - n;
        c.getComponent($SBJN_item.SBJN_item);
        var l = n * $SBJN_config.SBJN_config.height - $SBJN_config.SBJN_config.height / 2;
        i || (c.y = l);
        var r = function () {
          var l = e == t.rollNodes.length - 1;
          c.getComponent($SBJN_item.SBJN_item).setBlur(false);
          if (n == a.childrenCount - 1) {
            if (i) {
              !l && t.enableSpeedMask(true);
              t.rollOnSpeed[e] = false;
            } else {
              o && t.enableSpeedMask(true);
            }
            l && t.rollEnd();
          }
        };
        if (u.preSpeed) {
          r();
        } else {
          c.getComponent($SBJN_item.SBJN_item).setBlur(false);
          c.y = l - 40;
          cc.moveTo(.1, cc.v2(c.x, c.y + -40));
          cc.callFunc(function () {});
          var d = cc.moveTo(s, cc.v2(c.x, l)).easing(cc.easeOut(1));
          var p = cc.callFunc(function () {
            r();
          });
          var h = [d, p];
          i && (h = [d, p]);
          c.runAction(cc.sequence(h));
        }
      };
      var u = this;
      for (var p = 0; p < a.childrenCount; p++) {
        d(p);
      }
    }
  };
  _ctor.prototype.fuNiuItemStopAction = function (e) {
    var t = this;
    if (!this.rollOnStop[e]) {
      var i = this.rollSpeedIndex[e];
      this.rollOnStop[e] = true;
      var o = true;
      for (var n = 0; n < this.rollOnStop.length; n++) {
        if (!this.rollOnStop[n]) {
          o = false;
          break;
        }
      }
      if (o) {
        gAudio.playSound("sound/spinStopQuick", C);
        this.showX10Node(false);
      }
      var c = false;
      if (e < this.rollNodes.length - 1) {
        var l = e + 1;
        this.rollSpeedIndex[l] && (c = true);
      }
      c && this.scheduleOnce(function () {
        gAudio.playSound("sound/1/speed", C);
        var i = e + 1;
        t.rollOnSpeed[i] = true;
        t.rollCircle[i] = -4;
        t.rollStopIndex[i] = false;
        t.rollMoveSpeed[i] = 65;
        var o = t.rollNodes[i];
        var n = t.resultNodes[i];
        for (var c = 0; c < o.childrenCount; c++) {
          o.getChildByName(c.toString()).getComponent($SBJN_item.SBJN_item).setBlur(false);
          n.getChildByName(c.toString()).getComponent($SBJN_item.SBJN_item).setBlur(false);
        }
        t.enableSpeedMask(true);
      }, 1);
      var r = i ? .2 : .1;
      var s = this.rollNodes[e];
      var a = function (n) {
        var c = s.getChildByName(n.toString());
        c.zIndex = 100 - n;
        var l = n * $SBJN_config.SBJN_config.height - $SBJN_config.SBJN_config.height / 2;
        i || (c.y = l);
        var a = cc.moveTo(.1, cc.v2(c.x, c.y + 20));
        var d = cc.callFunc(function () {
          c.getComponent($SBJN_item.SBJN_item).setBlur(false);
        });
        var u = cc.moveTo(r, cc.v2(c.x, l));
        var p = cc.callFunc(function () {
          c.getComponent($SBJN_item.SBJN_item).setBlur(false);
          if (n == s.childrenCount - 1) {
            i && (t.rollOnSpeed[e] = false);
            if (o) {
              if (t.rollFuNiu) {
                if (t.testServer.getTotalWin() > 0) {
                  t.rollFuNiu = false;
                  t.rollEnd();
                } else {
                  t.scheduleOnce(function () {
                    t.setFuNiuRollDataNext();
                  }, .5);
                }
              } else {
                t.rollEnd();
              }
            }
          }
        });
        var h = [a, d, u, p];
        i && (h = [u, p]);
        c.runAction(cc.sequence(h));
      };
      for (n = 0; n < s.childrenCount; n++) {
        a(n);
      }
    }
  };
  _ctor.prototype.getOnSpeedIndex = function () {
    var e = this.rollOnSpeed.length;
    for (var t = 0; t < this.rollOnSpeed.length; t++) {
      this.rollOnSpeed[t] && (e = t);
    }
    return e;
  };
  _ctor.prototype.update = function () {
    if (this.curGameState == a.roll) {
      var e = {};
      var t = {};
      var i = this.getOnSpeedIndex();
      for (var o = 0; o < this.rollIndex; o++) {
        var n = this.rollNodes[o];
        var c = this.resultNodes[o];
        var l = this.rollMoveSpeed[o];
        if (!this.rollOnStop[o]) {
          for (var r = 0; r < n.childrenCount; r++) {
            (u = n.getChildByName(r.toString())).y -= l;
            (m = c.getChildByName(r.toString())).y -= l;
            var s = -$SBJN_config.SBJN_config.height / 2 - 20;
            if (u.y < s) {
              if (this.rollStopIndex[o] && 0 == r) {
                if (this.isFuNiu) {
                  this.fuNiuItemStopAction(o);
                } else {
                  this.itemStopAction(o);
                }
                break;
              }
              e[o] = u;
              t[o] = m;
            }
          }
        }
      }
      for (var d in e) {
        o = Number(d);
        n = this.rollNodes[o];
        var u;
        var p = this.rollTopIndex[o];
        var h = n.getChildByName(p.toString());
        (u = e[o]).y = h.y + $SBJN_config.SBJN_config.height;
        u.zIndex = h.zIndex - 1;
        var m;
        var v = u.getComponent($SBJN_item.SBJN_item);
        (m = t[o]).y = h.y + $SBJN_config.SBJN_config.height;
        m.zIndex = h.zIndex - 1;
        var y = m.getComponent($SBJN_item.SBJN_item);
        if (++p > n.childrenCount - 1 && (p = 0, !this.rollStopIndex[o])) {
          this.rollCircle[o]++;
          var N = 0;
          var S = 0;
          this.rollFuNiu && (this.rollStopIndex[o] || (1 != o ? (N = gHelper.random(1, 7), S = gHelper.random(1, 7), this.fuNiuType[0] = N, this.fuNiuType[2] = N, this.fuNiuType[1] = S) : ((S = gHelper.random(1, 7)) == this.fuNiuType[0] && (1 == this.fuNiuType[0] ? S++ : S--), this.fuNiuType[1] = S)));
          if (this.rollCircle[o] >= this.rollTotalCircle[o]) {
            this.rollStopIndex[o] = true;
            if (this.rollFuNiu) {
              if (1 != o) {
                if (7 == this.fuNiuType[0]) {
                  this.fuNiuType[0] = 6;
                  this.fuNiuType[2] = 6;
                }
              } else {
                7 == this.fuNiuType[1] && (this.fuNiuType[1] = 6);
                if (this.fuNiuType[1] == this.fuNiuType[0]) {
                  if (1 == this.fuNiuType[0]) {
                    this.fuNiuType[1]++;
                  } else {
                    this.fuNiuType[1]--;
                  }
                }
              }
            }
          }
        }
        this.rollTopIndex[o] = p;
        if (this.rollFuNiu) {
          if (this.rollStopIndex[o] && p >= 0 && p < n.childrenCount) {
            var B = this.testServer.resultMap[o][p];
            if (o > i) {
              var C = this.fuNiuType[o];
              v.setType(C);
              y.setType(C);
            } else {
              v.setType(B);
              y.setType(B);
            }
          } else {
            B = this.fuNiuType[o];
            v.setType(B);
            y.setType(B);
          }
        } else if (this.rollStopIndex[o] && p >= 0 && p < n.childrenCount) {
          B = this.testServer.resultMap[o][p];
          if (o > i) {
            v.randomType();
            y.randomType();
          } else {
            v.setType(B);
            y.setType(B);
          }
        } else {
          v.randomType();
          y.randomType();
        }
      }
      for (o = 0; o < this.rollOnSpeed.length; o++) {
        if (this.rollOnSpeed[o] && !this.needQuickSpeed) {
          if (this.isFuNiu) {
            this.rollMoveSpeed[o] -= .29;
            this.rollMoveSpeed[o] < 6.5 && (this.rollMoveSpeed[o] = 6.5);
          } else {
            this.rollMoveSpeed[o] -= .35;
            this.rollMoveSpeed[o] < 8 && (this.rollMoveSpeed[o] = 8);
          }
        }
      }
    }
    this.updateBtnState();
    this.checkQuickStop();
  };
  _ctor.prototype.checkQuickStop = function () {
    this.needQuickStop && this.allOnRoll && this.curGameState == a.roll && this.quickStop();
  };
  _ctor.prototype.setResult = function () {
    var e = this.testServer.resultMap;
    for (var t = 0; t < this.rollNodes.length; t++) {
      var i = this.rollNodes[t];
      var o = this.resultNodes[t];
      for (var n = 0; n < i.childrenCount; n++) {
        var c = i.getChildByName(n.toString());
        c.zIndex = 100 - t;
        var l = e[t][n];
        c.getComponent($SBJN_item.SBJN_item).setType(l);
        o.getChildByName(n.toString()).getComponent($SBJN_item.SBJN_item).setType(l);
      }
    }
  };
  _ctor.prototype.enableLineNode = function (e) {
    this.isShowLine = e;
    this.lineMask.active = e;
    this.lineNode.active = e;
    this.hideLine();
  };
  _ctor.prototype.enableResultNode = function (e) {
    for (var t = 0; t < this.resultNodes.length; t++) {
      var i = this.resultNodes[t];
      for (var o = 0; o < i.childrenCount; o++) {
        i.getChildByName(o.toString()).active = e;
      }
    }
  };
  _ctor.prototype.enableRollNode = function (e) {
    var t = $SBJN_config.SBJN_config.map;
    var i = this.testServer.realMap;
    for (var o = 0; o < t.length; o++) {
      var n = this.rollNodes[o];
      var c = this.lineItemNodes[o];
      for (var l = 0; l < t[o].length; l++) {
        var r = n.getChildByName((l + 1).toString());
        r.active = e;
        var s = r.getComponent($SBJN_item.SBJN_item);
        e && s.cardType == $SBJN_config.SBJN_config.item_type.wild && s.setType($SBJN_config.SBJN_config.item_type.wild, true);
        var a = c.getChildByName(l.toString());
        if (a) {
          a.active = false;
          a.getComponent($SBJN_item.SBJN_item).setType(i[o][l]);
        }
      }
    }
  };
  _ctor.prototype.flyCoinAni = function (e) {
    var t = false;
    var i = $SBJN_config.SBJN_config.map;
    var o = 0;
    for (var n = 0; n < i.length; n++) {
      var c = this.rollNodes[n];
      var l = function (e) {
        var i = c.getChildByName(e.toString());
        var n = i.getComponent($SBJN_item.SBJN_item);
        if (n.cardType == $SBJN_config.SBJN_config.item_type.wild) {
          var l = cc.instantiate(r.coinNode);
          var s = i.convertToWorldSpaceAR(cc.v2(0, 0));
          var a = r.node.convertToNodeSpaceAR(s);
          var d = cc.find("ingot/New Sprite", r.niuNode).convertToWorldSpaceAR(cc.v2(0, 0));
          var u = r.node.convertToNodeSpaceAR(d);
          l.active = true;
          l.parent = r.node;
          l.x = a.x;
          l.y = a.y;
          l.zIndex = 1111;
          l.opacity = 0;
          var p = cc.delayTime(.1 * o);
          var h = cc.callFunc(function () {
            n.playCollectAni();
          });
          var m = cc.delayTime(.15);
          var v = cc.callFunc(function () {
            gAudio.playSound("sound/symWildSpawn", C);
            l.opacity = 255;
            l.getComponent(sp.Skeleton).setAnimation(0, "loop", true);
          });
          var y = cc.moveTo(.2, u).easing(cc.easeOut(1));
          var N = cc.callFunc(function () {
            gAudio.playSound("sound/symWildReach", C);
            l.destroy();
          });
          l.runAction(cc.sequence(p, h, m, v, y, N));
          t = true;
          o++;
        }
      };
      var r = this;
      for (var s = 0; s < i[n].length; s++) {
        l(s);
      }
    }
    e(t);
  };
  _ctor.prototype.drawLine = function () {
    var e = this.testServer.lineMap;
    var t = Object.keys(e);
    if (t.length > 0) {
      this.lineMask.active = true;
      this.lineNode.active = true;
      if (0 == this.autoCount) {
        this.isShowLine = true;
        this.curLine = t.length;
        this.draw();
      } else {
        this.showAllLine();
      }
    }
  };
  _ctor.prototype.draw = function () {
    var e = this;
    if (this.isShowLine) {
      var t = this.testServer.lineMap;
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
  _ctor.prototype.hideLine = function () {
    for (var e = 0; e < this.lineIdNode.childrenCount; e++) {
      this.showLineID(e, false);
      this.lineNode.children[e].active = false;
    }
    for (e = 0; e < this.lineItemNodes.length; e++) {
      var t = this.lineItemNodes[e];
      for (var i = 0; i < t.childrenCount; i++) {
        t.getChildByName(i.toString()).active = false;
      }
    }
  };
  _ctor.prototype.showAllLine = function () {
    var e = this.testServer.lineMap;
    var t = $SBJN_config.SBJN_config.line;
    this.hideLine();
    var i = Object.keys(e);
    var o = function (e) {
      var o = t.length - Number(i[e]) - 1;
      n.showLineID(o, true);
      var c = n.lineNode.children[o];
      n.playAnimClip(c);
      setTimeout(function () {
        c.active = true;
      }, .1);
    };
    var n = this;
    for (var c = 0; c < i.length; c++) {
      o(c);
    }
    for (c = 0; c < this.lineItemNodes.length; c++) {
      var l = this.lineItemNodes[c];
      var r = .05 + .07 * c;
      for (var s = 0; s < l.childrenCount; s++) {
        var a = function (e) {
          var o = t.length - Number(i[e]) - 1;
          if (s == t[o][c]) {
            var n = l.getChildByName(s.toString());
            var a = n.getComponent($SBJN_item.SBJN_item);
            n.active = true;
            a.hideAll();
            var d = cc.delayTime(r);
            var u = cc.callFunc(function () {
              a.playLineAni();
            });
            n.stopAllActions();
            n.runAction(cc.sequence(d, u));
          }
        };
        for (var d = 0; d < i.length; d++) {
          a(d);
        }
      }
    }
  };
  _ctor.prototype.showOneLine = function () {
    var e = this.testServer.lineMap;
    var t = Object.keys(e);
    var i = $SBJN_config.SBJN_config.line;
    this.hideLine();
    var o = t[this.curLine];
    var n = i.length - Number(o) - 1;
    this.showLineID(n, true);
    var c = this.lineNode.children[n];
    this.playAnimClip(c);
    setTimeout(function () {
      c.active = true;
    }, .1);
    var l = e[o];
    var r = function (e) {
      var t = s.lineItemNodes[e];
      var o = .05 + .07 * e;
      var c = function (c) {
        if (c == i[n][e]) {
          var r = t.getChildByName(c.toString());
          var s = r.getComponent($SBJN_item.SBJN_item);
          r.active = true;
          s.hideAll();
          var a = cc.delayTime(o);
          var d = cc.callFunc(function () {
            var t = 0;
            1 == e && (t = l);
            s.playLineAni(t);
          });
          r.stopAllActions();
          r.runAction(cc.sequence(a, d));
        }
      };
      for (var r = 0; r < t.childrenCount; r++) {
        c(r);
      }
    };
    var s = this;
    for (var a = 0; a < this.lineItemNodes.length; a++) {
      r(a);
    }
  };
  _ctor.prototype.showLineID = function (e, t) {
    var i = t ? "check" : "uncheck";
    var o = 0;
    for (var n = this.lineIdNode.children[e].children; o < n.length; o++) {
      n[o].getComponent(cc.Toggle)[i]();
    }
  };
  _ctor.prototype.showX10Node = function (e) {
    var t = this;
    this.x10Node.stopAllActions();
    if (e) {
      this.x10Node.active = e;
      var i = cc.delayTime(.3);
      var o = cc.fadeIn(.2).easing(cc.easeBackOut());
      var n = cc.delayTime(.6);
      var c = cc.fadeTo(.2, 140);
      var l = cc.sequence(i, o, c, n);
      this.x10Node.runAction(cc.repeatForever(l));
    } else {
      var r = cc.delayTime(0);
      c = cc.fadeTo(.2, 0);
      var s = cc.callFunc(function () {
        t.x10Node.active = false;
      });
      this.x10Node.runAction(cc.sequence(r, c, s));
    }
  };
  _ctor.prototype.flyX10Ani = function (e) {
    var t = this;
    var i = this.winCount;
    var o = cc.find("midNode/top/x10", this.node).convertToWorldSpaceAR(cc.v2(0, 0));
    var n = this.node.convertToNodeSpaceAR(o);
    var c = this.x10Node.position;
    var l = i.convertToWorldSpaceAR(cc.v2(0, 0));
    var r = this.node.convertToNodeSpaceAR(l);
    this.x10Ani.active = true;
    this.x10Ani.x = n.x;
    this.x10Ani.y = n.y;
    this.x10Ani.scale = .2;
    var s = cc.moveTo(.4, cc.v2(c.x, c.y));
    var a = cc.scaleTo(.4, 1);
    var d = cc.spawn(s, a);
    var u = cc.delayTime(.5);
    var p = cc.moveTo(.4, cc.v2(r.x, r.y));
    var h = cc.scaleTo(.4, 0);
    var m = cc.spawn(p, h);
    var g = cc.callFunc(function () {
      gAudio.playSound("sound/multiplierOut", C);
      t.showX10Node(false);
      t.x10Ani.active = true;
      var o = cc.scaleTo(.2, 1.1);
      var n = cc.scaleTo(.2, .9);
      var c = cc.callFunc(function () {
        gAudio.stopSound("sound/bgm_feature_loop");
        e && e();
      });
      i.runAction(cc.sequence(o, n, c));
    });
    this.x10Ani.runAction(cc.sequence(d, u, m, g));
  };
  _ctor.prototype.showBgAni = function () {
    var e = this.node.getChildByName("midNode");
    var t = cc.scaleTo(1.5, .96);
    var i = cc.callFunc(function () {
      gAudio.playSound("sound/voxGoldQuit", C);
    });
    var o = cc.scaleTo(.3, 1);
    e.runAction(cc.sequence(t, i, o));
  };
  _ctor.prototype.showFuNiuAni = function () {
    var e = this;
    this.needQuickSpeed = true;
    var t = this.node.getChildByName("midNode");
    var i = cc.scaleTo(1.5, .96);
    var o = cc.scaleTo(1, .9, .9);
    t.runAction(cc.sequence(i, o));
    gAudio.playSound("sound/multiplierIn", C);
    this.setNiuType(u.rsenter, function () {
      e.fuNiuAni(function () {
        e.setFuNiuRollData();
        gAudio.playSound("sound/bgm_feature_loop", C, true);
      });
    });
  };
  _ctor.prototype.fuNiuAni = function (e) {
    this.hideSpeedSon();
    var t = this.node.getChildByName("midNode");
    var i = cc.find("mid/roll1", t).getComponent(cc.Sprite);
    var o = cc.find("mid/roll3", t).getComponent(cc.Sprite);
    i.spriteFrame = this.reelbg[1];
    o.spriteFrame = this.reelbg[1];
    this.speedNode.active = true;
    this.speedNode.opacity = 0;
    var n = cc.fadeTo(.25, 255);
    this.speedNode.runAction(n);
    gAudio.playSound("sound/featureRespinTitle", C);
    this.speedNode.getChildByName("roll_root").active = true;
    var c = this.speedNode.getChildByName("mfani");
    c.active = true;
    var l = cc.find("0/sideani", c);
    var r = cc.find("2/sideani", c);
    cc.find("0", c).active = true;
    cc.find("2", c).active = true;
    l.active = true;
    r.active = true;
    this.playAnimClip(l);
    this.playAnimClip(r);
    this.titleNode.active = true;
    var s = this.titleNode.getChildByName("tip");
    s.active = true;
    s.scale = 0;
    var a = cc.delayTime(.1);
    var d = cc.scaleTo(.2, 1.3);
    var u = cc.scaleTo(.2, 1);
    var p = cc.callFunc(function () {
      e && e();
      var t = cc.delayTime(1);
      var i = cc.scaleTo(.2, 1.1);
      var o = cc.scaleTo(.2, 1);
      var n = cc.repeatForever(cc.sequence(t, i, o));
      s.runAction(n);
    });
    s.runAction(cc.sequence(a, d, u, p));
  };
  _ctor.prototype.setFuNiuRollData = function () {
    this.rollFuNiu = true;
    this.needQuickSpeed = false;
    for (var e = 0; e < this.rollNodes.length; e++) {
      this.rollCircle[e] = 1 == e ? -10 : 0;
      this.rollStopIndex[e] = false;
      this.rollOnStop[e] = false;
      this.rollOnSpeed[e] = false;
      this.rollMoveSpeed[e] = 66;
    }
  };
  _ctor.prototype.setFuNiuRollDataNext = function () {
    var e = this;
    this.testServer.newResult(this.curBet, function () {
      for (var t = 0; t < e.rollNodes.length; t++) {
        e.rollCircle[t] = 1 == t ? -16 : -6;
        e.rollStopIndex[t] = false;
        e.rollOnStop[t] = false;
        e.rollOnSpeed[t] = false;
        e.rollMoveSpeed[t] = 60;
        e.rollTopIndex[t] = e.rollNodes[t].childrenCount - 1;
        e.rollSpeedIndex[t] = false;
      }
      e.rollSpeedIndex[1] = true;
      e.hideSpeedSon();
      e.speedAni.active = true;
      e.speedAni.opacity = 255;
      var i = e.speedAni.getChildByName("respin1");
      var o = e.speedAni.getChildByName("respin2");
      var n = e.speedAni.getChildByName("respin3");
      i.active = true;
      o.active = true;
      n.active = true;
      e.playAnimClip(i);
      e.playAnimClip(o);
      e.playAnimClip(n);
      gAudio.playSound("sound/fastspinStart", C);
    });
  };
  _ctor.prototype.rollEnd = function () {
    var e = this;
    gAudio.stopSound("sound/spinActiveLoop");
    console.log("所有转动完成");
    this.enableResultNode(false);
    this.enableRollNode(true);
    this.allOnRoll = false;
    this.needQuickStop = false;
    this.node.stopAllActions();
    this.btnState = d.gray;
    var t = cc.delayTime(.3);
    var i = cc.callFunc(function () {
      e.flyCoinAni(function (t) {
        if (t) {
          e.setNiuType(u.collect, function () {
            e.showResult();
            e.drawLine();
          });
        } else {
          e.showResult();
          e.drawLine();
        }
      });
    });
    this.enableSpeedMask(false, function (o) {
      e.isFuNiu && gAudio.stopSound("sound/bgm_feature_loop");
      if (o || e.isAll && !e.isSpeed) {
        if (e.isAll) {
          e.flyX10Ani(function () {
            e.showResult();
          });
          var n = e.testServer.getTotalWin();
          e.showWinCount(n / 10);
          e.drawLine();
          e.setNiuType(u.swin);
          gAudio.playSound("sound/voxGoldWin", C);
        } else {
          e.showResult();
          e.drawLine();
          e.setNiuType(u.swin);
          gAudio.playSound("sound/voxGoldWin", C);
        }
      } else {
        e.node.runAction(cc.sequence(t, i));
      }
    });
  };
  _ctor.prototype.showResult = function () {
    var e = this;
    this.curGameState = a.result;
    var t = function () {
      e.curLevel = 1;
      e.testServer.clear();
      e.isFuNiu = false;
      e.curGameState = a.ready;
      if (e.autoCount > 0) {
        console.log("------：：自动");
        e.autoCount--;
        e.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = e.autoCount.toString();
        e.rollBegin();
      } else {
        console.log("------：：自动11");
        e.btnState = d.idle;
        e.rollBtn.interactable = true;
        if (e.autoBtn.node.active) {
          e.isAutoRoll = false;
          e.autoStopClick();
        }
      }
    };
    var i = this.testServer.getTotalWin();
    if (i > 0) {
      this.playWinAnimPop(i, function () {
        cc.find("bottom_tip/tip/mftext", e.node).active = false;
        e.showWinCount(i, function () {
          e.myGold = e.testServer.curResult.user_gold;
          e.setGoldNum(s.bag, e.testServer.curResult.user_gold, true);
          e.setGoldNum(s.get, i, true);
          e.scheduleOnce(t, .2);
          if (!(e.isAll || e.isFuNiu)) {
            if (Math.floor(n / c) >= 3) {
              e.setNiuType(u.bwin);
            } else {
              e.setNiuType(u.win);
            }
          }
        });
        var o = e.testServer.goldRate;
        var n = i / o;
        var c = e.curBet / o;
        if (e.isFuNiu) {
          var l = e.titleNode.getChildByName("tip");
          l.stopAllActions();
          l.scale = 1;
          var r = cc.delayTime(.2);
          var a = cc.scaleTo(.2, 0);
          var d = cc.callFunc(function () {
            e.titleNode.active = false;
            var t = e.node.getChildByName("midNode");
            var i = cc.scaleTo(.3, 1);
            t.runAction(i);
          });
          l.runAction(cc.sequence(r, a, d));
        }
      });
    } else {
      var o = 0;
      this.isSpeed && (o = 0);
      this.scheduleOnce(t, o);
    }
  };
  _ctor.prototype.playWinAnimPop = function (e, t) {
    this.bigWinView.getComponent($SBJN_BigWin.SBJN_BigWin).endListener = t;
    var i = this.testServer.goldRate;
    this.bigWinView.getComponent($SBJN_BigWin.SBJN_BigWin).play(e / i, this.curBet / i);
  };
  _ctor.prototype.hideSpeedSon = function () {
    var e = 0;
    for (var t = this.speedNode.children; e < t.length; e++) {
      (l = t[e]).active = false;
      var i = 0;
      for (var o = l.children; i < o.length; i++) {
        o[i].active = false;
      }
    }
    var n = 0;
    for (var c = this.speedAni.children; n < c.length; n++) {
      var l;
      (l = c[n]).active = false;
    }
  };
  _ctor.prototype.enableSpeedMask = function (e, t) {
    var i = this;
    var o = this.speedMask;
    o.stopAllActions();
    if (e) {
      o.active = true;
      o.opacity = 0;
      var n = cc.fadeTo(.25, 255);
      o.runAction(n);
      this.speedNode.active = true;
      this.speedNode.opacity = 0;
      var c = cc.fadeTo(.25, 255);
      this.speedNode.runAction(c);
      this.enableResultNode(true);
      var l = this.speedNode.getChildByName("roll_root");
      var r = this.speedNode.getChildByName("mfani");
      this.hideSpeedSon();
      l.active = true;
      r.active = true;
      if (this.rollFuNiu) {
        this.speedNode.getChildByName("roll2").active = true;
        l.children[1].active = true;
        this.speedAni.active = true;
        this.speedAni.opacity = 0;
        var s = cc.fadeTo(.1, 255);
        this.speedAni.runAction(s);
        gAudio.playSound("sound/fastspinStart", C);
        var a = this.speedAni.getChildByName("speed1");
        var d = this.speedAni.getChildByName("speed2");
        var p = this.speedAni.getChildByName("speedparticle");
        a.active = true;
        d.active = true;
        p.active = true;
        this.playAnimClip(a, true);
        this.playAnimClip(d, true);
        this.playAnimClip(p, true);
        this.showX10Node(true);
        var h = this.node.x;
        var m = this.node.y;
        var g = cc.scaleTo(2, 1.025);
        var f = cc.repeatForever(cc.sequence(cc.moveTo(.018, cc.v2(h + 3, m + 3)), cc.moveTo(.018, cc.v2(h - 3, m + 3)), cc.moveTo(.018, cc.v2(h + 4, m - 4)), cc.moveTo(.018, cc.v2(h - 3, m + 3)), cc.moveTo(.018, cc.v2(h + 3, m - 3)), cc.moveTo(.018, cc.v2(h + 3, m + 2)), cc.moveTo(.018, cc.v2(h + 1, m + 1))));
        this.node.runAction(f);
        this.node.runAction(g);
        setTimeout(function () {
          i.node.stopAction(f);
          i.node.x = h;
          i.node.y = m;
          var e = cc.scaleTo(.2, 1);
          i.node.runAction(e);
        }, 2e3);
      } else {
        this.speedNode.getChildByName("roll3").active = true;
        l.children[2].active = true;
        r.children[2].active = true;
        for (var v = 0; v < r.children[2].childrenCount; v++) {
          r.children[2].children[v].active = true;
          this.playAnimClip(r.children[2].children[v], true);
        }
        gAudio.playSound("sound/voxGoldIn", C);
        this.setNiuType(u.speed);
        this.showX10Node(true);
      }
    } else if (o.active) {
      o.opacity = 255;
      n = cc.fadeTo(.2, 0);
      var y = cc.callFunc(function () {
        o.active = false;
      });
      o.runAction(cc.sequence(n, y));
      c = cc.fadeTo(.2, 0);
      var N = cc.callFunc(function () {
        i.speedNode.active = false;
        t && t(true);
      });
      this.speedNode.runAction(cc.sequence(c, N));
      var S = cc.fadeTo(.1, 0);
      var B = cc.callFunc(function () {
        i.speedAni.active = false;
      });
      this.speedAni.runAction(cc.sequence(S, B));
    } else {
      t && t(false);
    }
  };
  _ctor.prototype.setNiuType = function (e, t) {
    var i = this;
    var o = this.niuNode;
    var n = o.getChildByName("shine");
    var c = o.getChildByName("funiu");
    var l = o.getChildByName("leftshine");
    var r = o.getChildByName("rightshine");
    var s = o.getChildByName("leftmfrs");
    var a = o.getChildByName("rightmfrs");
    var d = o.getChildByName("ingot");
    var p = o.getChildByName("niu").getComponent(sp.Skeleton);
    var h = o.getChildByName("niu2").getComponent(sp.Skeleton);
    n.active = false;
    c.active = false;
    l.active = false;
    r.active = false;
    s.active = false;
    a.active = false;
    d.active = false;
    h.node.active = false;
    var m = function () {
      c.active = true;
      c.opacity = 255;
      i.playAnimClip(c.children[0]);
      i.playAnimClip(c.children[1]);
    };
    switch (e) {
      case u.idle:
        p.setAnimation(0, "idle", true);
        break;
      case u.win:
        var g = gHelper.random(1, 3);
        gAudio.playSound("sound/voxWin" + g, C);
        p.setAnimation(0, "win", false);
        p.setCompleteListener(function () {
          p.setCompleteListener(null);
          p.setAnimation(0, "idle", true);
          t && t();
        });
        break;
      case u.bwin:
        var f = gHelper.random(1, 2);
        gAudio.playSound("sound/voxMedwin" + f, C);
        p.setAnimation(0, "win2", false);
        p.setCompleteListener(function () {
          p.setCompleteListener(null);
          p.setAnimation(0, "idle", true);
          t && t();
        });
        break;
      case u.swin:
        p.setAnimation(0, "rs_win", false);
        p.setCompleteListener(function () {
          p.setCompleteListener(null);
          p.setAnimation(0, "rsg_win_idle", true);
          t && t();
        });
        break;
      case u.sexit:
        p.setAnimation(0, "rsg_win_exit", false);
        p.setCompleteListener(function () {
          p.setCompleteListener(null);
          p.setAnimation(0, "idle", true);
          t && t();
        });
        break;
      case u.collect:
        h.node.active = true;
        d.active = true;
        this.playAnimClip(d.children[0]);
        var v = cc.delayTime(0);
        var y = cc.callFunc(function () {
          h.setAnimation(0, "fx_wild_collect3", false);
          p.setAnimation(0, "wild_collect", false);
          p.setCompleteListener(function () {
            gAudio.playSound("sound/voxWild", C);
            d.active = false;
            h.node.active = false;
            p.setCompleteListener(null);
            p.setAnimation(0, "idle", true);
            t && t();
          });
        });
        d.runAction(cc.sequence(v, y));
        break;
      case u.rsenter:
        gAudio.playSound("sound/voxGoldIn", C);
        m();
        p.setAnimation(0, "rs_start", false);
        p.setCompleteListener(function () {
          p.setCompleteListener(null);
          p.setAnimation(0, "rs_idle", true);
        });
        var N = cc.delayTime(2.5);
        var S = cc.callFunc(function () {
          gAudio.playSound("sound/voxJump", C);
          n.scale = 0;
          n.active = true;
          i.midTips.active = false;
          cc.find("bottom_tip/tip/mftext", i.node).active = true;
          i.playAnimClip(n, false, "big");
          p.setAnimation(0, "dup", false);
          p.setCompleteListener(function () {
            p.setCompleteListener(null);
            p.setAnimation(0, "rs_idle", true);
            t && t();
          });
        });
        var B = cc.delayTime(.5);
        var _ = cc.callFunc(function () {
          l.active = true;
          r.active = true;
          s.active = true;
          a.active = true;
          i.playAnimClip(l);
        });
        var b = cc.delayTime(.1);
        var A = cc.callFunc(function () {
          i.playAnimClip(r);
          i.playAnimClip(s);
          i.playAnimClip(a);
        });
        o.runAction(cc.sequence(N, S, B, _, b, A));
        break;
      case u.rsexit:
        p.setAnimation(0, "rsg_win_exit", false);
        p.setCompleteListener(function () {
          p.setCompleteListener(null);
          p.setAnimation(0, "idle", true);
          t && t();
        });
        break;
      case u.rswin:
        c.active = true;
        c.opacity = 255;
        p.setAnimation(0, "win3", false);
        p.setCompleteListener(function () {
          var e = cc.fadeOut(.4);
          c.runAction(e);
          p.setCompleteListener(null);
          p.setAnimation(0, "rs_exit", false);
          p.setCompleteListener(function () {
            p.setCompleteListener(null);
            p.setAnimation(0, "idle", true);
            t && t();
          });
        });
        break;
      case u.rsswin:
        p.setAnimation(0, "rs_win", false);
        p.setCompleteListener(function () {
          p.setCompleteListener(null);
          p.setAnimation(0, "rsg_win_idle", true);
          t && t();
        });
        break;
      case u.halfniu:
        gAudio.playSound("sound/voxGoldIn", C);
        m();
        p.setAnimation(0, "rs_start", false);
        p.setCompleteListener(function () {
          p.setCompleteListener(null);
          p.setAnimation(0, "rs_idle", true);
        });
        var w = cc.delayTime(1.5);
        var T = cc.callFunc(function () {
          var e = cc.fadeOut(.1);
          c.runAction(e);
          p.setAnimation(0, "rs_exit", false);
          p.setCompleteListener(function () {
            p.setCompleteListener(null);
            p.setAnimation(0, "idle", true);
            t && t();
          });
        });
        o.runAction(cc.sequence(w, T));
        break;
      case u.speed:
        gAudio.playSound("sound/fastspinStart", C);
        n.scale = 0;
        n.active = true;
        this.playAnimClip(n, false, "big");
        p.setAnimation(0, "rs_start", false);
        p.setCompleteListener(function () {
          p.setCompleteListener(null);
          p.setAnimation(0, "rs_idle", true);
        });
    }
  };
  _ctor.prototype.playMidTips = function () {
    var e;
    var t = this;
    for (var i = 0; i < this.midTips.childrenCount; i++) {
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
      e.x = 16;
      var l = cc.delayTime(2);
      var r = cc.moveTo(n / c * 6, cc.v2(-n - 20, 0));
      var s = cc.callFunc(function () {
        t.midTipShowIndex++;
        if (t.midTipShowIndex >= t.midTips.childrenCount) {
          t.midTipShowIndex = 0;
          t.randomTipShowIndex();
        }
        t.playMidTips();
      });
      e.runAction(cc.sequence(l, r, s));
    }
  };
  _ctor.prototype.randomTipShowIndex = function () {
    if (this.tipShowIndexArr.length <= 0) {
      for (var e = 0; e < this.midTips.childrenCount; e++) {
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
        this.mouseLeaveRoll();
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
        this.setGoldNum(s.bet, this.curBet);
        this.goldScaleAnim(this.goldInfo.getChildByName("bet").getChildByName("num"));
        this.testServer.curBetStage <= 0 && this.showTips("最小投注");
        break;
      case "add_bet":
        this.curBet = this.testServer.getNextBet(this.curBet, true);
        this.setGoldNum(s.bet, this.curBet);
        this.goldScaleAnim(this.goldInfo.getChildByName("bet").getChildByName("num"));
        this.testServer.curBetStage >= this.testServer.betCount.length - 1 && this.showTips("最大投注");
        break;
      case "auto":
        if (this.isAutoRoll) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        this.autoCount = 0;
        gUI.showLayer(gConfig.layer.auto, {
          color: $SBJN_config.SBJN_config.theme_color,
          sure: function (e) {
            i.autoCount = e;
            i.readyAuto();
          },
          close: function () {
            i.autoCount = 0;
            i.isAutoRoll = false;
          },
          gold: this.goldInfo.getChildByName("gold").getChildByName("num").getComponent(cc.Label).string,
          bet: this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string,
          reward: this.goldInfo.getChildByName("reward").getChildByName("num").getComponent(cc.Label).string
        });
        break;
      case "yue_open":
        if (this.isAutoRoll) {
          break;
        }
        if (this.curGameState == a.roll) {
          break;
        }
        gAudio.playSound("sound/slider_effect");
        gUI.showLayer(gConfig.layer.balance, {
          gold: (this.myGold / this.testServer.goldRate).toFixed(2),
          color: $SBJN_config.SBJN_config.theme_color
        });
        break;
      case "show_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("menu");
        break;
      case "quit":
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.quit_game, $SBJN_config.SBJN_config.theme_color);
        break;
      case "betsel_open":
        if (this.isAutoRoll) {
          break;
        }
        if (this.curGameState == a.roll) {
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
          color: $SBJN_config.SBJN_config.theme_color,
          sure: function (e) {
            i.curBet = e.total;
            i.setGoldNum(s.bet, e.total);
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
        gHelper.loadPic("image/common/" + d, this.menuBtns.getChildByName("sound").getChildByName("btn"), C);
        break;
      case "odds":
        gAudio.playSound("sound/menu_icon_press");
        var u = [];
        for (var p = 1; p <= 2; ++p) {
          u.push("image/setting2/peifu/" + p);
        }
        gUI.showLayer(gConfig.layer.odds, {
          pics: u,
          color: $SBJN_config.SBJN_config.theme_color,
          game: C
        });
        break;
      case "rule":
        gAudio.playSound("sound/menu_icon_press");
        var h = [];
        for (p = 1; p <= 3; ++p) {
          h.push("image/setting2/rule/" + p);
        }
        gUI.showLayer(gConfig.layer.rule, {
          pics: h,
          color: $SBJN_config.SBJN_config.theme_color,
          game: C
        });
        break;
      case "record":
        if (this.isAutoRoll) {
          break;
        }
        if (this.curGameState == a.roll) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.bet_record, {
          rate: this.testServer.goldRate,
          color: $SBJN_config.SBJN_config.theme_color,
          mulConfig: $SBJN_config.SBJN_config.item_mul,
          custom: function (e) {
            gUI.showLayer("prefab/SBJN_BetDetail", {
              goldRate: i.testServer.goldRate,
              mulConfig: $SBJN_config.SBJN_config.item_mul,
              color: e.color,
              detailId: e.detailId,
              order: e.order
            }, C);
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
      var t = cc.fadeTo(.1, 0);
      var i = cc.callFunc(function () {
        e.isAutoRoll = false;
        e.autoCount = 0;
        e.autoBtn.node.active = false;
        e.rollBtn.node.active = true;
        e.rollBtn.interactable = true;
        e.isAutoFade = false;
        e.mouseLeaveAuto();
        e.curGameState == a.ready && (e.btnState = d.idle);
      });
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
      var s = cc.moveTo(.17, cc.v2(n.x, n.y - r));
      var a = cc.fadeTo(.17, l ? 255 : 0);
      var d = cc.spawn(s, a);
      var u = cc.callFunc(function () {
        n.active = l;
        o == t.childrenCount - 1 && i && i();
      });
      var p = cc.sequence(d, u);
      n.runAction(p);
    };
    for (var n = 0; n < t.childrenCount; n++) {
      o(n);
    }
  };
  _ctor.prototype.setGoldColor = function (e) {
    var t = "roll_stop" == e ? cc.color(132, 235, 249) : cc.color(255, 255, 255);
    for (var i = 0; i < this.goldInfo.childrenCount; i++) {
      this.goldInfo.children[i].getChildByName("num").color = t;
    }
  };
  _ctor.prototype.setGoldNum = function (e, t, i) {
    undefined === i && (i = false);
    t /= this.testServer.goldRate;
    var o = "";
    if (e == s.bag) {
      o = "gold";
    } else if (e == s.bet) {
      o = "bet";
    } else {
      e == s.get && (o = "reward");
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
    for (var t = 0; t < this.goldInfo.childrenCount; t++) {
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
    for (var l = 0; l < c.node.childrenCount; l++) {
      c.node.children[l].color = o.color;
    }
    o = i.add;
    (c = (n = this.optBtns.getChildByName("add")).getChildByName("btn").getComponent(cc.Button)).node.color = o.color;
    c.normalColor = o.normal;
    c.pressedColor = o.press;
    c.hoverColor = o.hover;
    c.disabledColor = o.disable;
    for (l = 0; l < c.node.childrenCount; l++) {
      c.node.children[l].color = o.color;
    }
    o = i.menu;
    (c = (n = this.optBtns.getChildByName("menu")).getChildByName("btn").getComponent(cc.Button)).node.color = o.color;
    c.normalColor = o.normal;
    c.pressedColor = o.press;
    c.hoverColor = o.hover;
    c.disabledColor = o.disable;
    for (l = 0; l < c.node.childrenCount; l++) {
      c.node.children[l].color = o.color;
    }
    o = i.auto;
    (c = (n = this.optBtns.getChildByName("auto")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (l = 0; l < c.node.childrenCount; l++) {
      c.node.children[l].color = e;
    }
    o = i.speed;
    (c = (n = this.optBtns.getChildByName("speed")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (l = 0; l < c.node.childrenCount; l++) {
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
    for (var s in r) {
      var a = r[s];
      var d = this.menuBtns.getChildByName(s).getChildByName("btn").getComponent(cc.Button);
      d.node.color = a.color;
      d.normalColor = a.normal;
      d.pressedColor = a.press;
      d.hoverColor = a.hover;
      d.disabledColor = a.disable;
    }
  };
  _ctor.prototype.showWinCount = function (e, t) {
    e = (e / this.testServer.goldRate).toFixed(2);
    this.midTips.active = false;
    this.winCount.active = true;
    var i = this.winCount.getChildByName("cur_win");
    i.active = false;
    var o = null;
    (o = e >= 5 * this.curBet ? this.bigWinGoldAnim : this.winGoldAnim).active = true;
    for (var n = 0; n < 5; n++) {
      var c = o.getChildByName("ani" + n);
      this.playAnimClip(c);
    }
    if (e >= 3 * this.curBet && e <= 5 * this.curBet) {
      var l = this.winCount.getChildByName("count").getComponent($GoldRoll.GoldRoll);
      l.play(0, e, 2);
      l.endCall = function () {
        i.active = true;
        gAudio.stopSound("sound/prizeMedwinMain");
        gAudio.playSound("sound/prizeMedwinEnd", C);
        t && t();
      };
      gAudio.playSound("sound/prizeMedwinMain", C);
    } else {
      var r = cc.scaleTo(.1, 1.05);
      var s = cc.scaleTo(.1, 1).easing(cc.easeBackOut());
      var a = cc.callFunc(function () {
        t && t();
      });
      this.winCount.runAction(cc.sequence(r, s, a));
      this.winCount.getChildByName("count").getComponent(cc.Label).string = "" + e;
      i.active = true;
      if (e < 3 * this.curBet) {
        gAudio.playSound("sound/prizeSmallwin", C);
      } else {
        gAudio.playSound("sound/prizeBigwinAfter", C);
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
    var t = cc.fadeTo(0, 255);
    var i = cc.delayTime(0);
    var o = cc.callFunc(function () {
      e.rollBtn.node.active = false;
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
    gHelper.loadPic(t, e, C);
    t = this.isSpeed ? "image/common/turbo_shadow" : "image/common/speed_off";
    gHelper.loadPic(t, e.children[0], C);
    var i = this.optBtns.getChildByName("speed").getChildByName("anim");
    i.active = false;
    i.color = $SBJN_config.SBJN_config.theme_color;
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
      gHelper.loadPic("image/common/ic_wallet_open 1", c, C);
    } else if ("speed" == t) {
      var l = this.isSpeed ? "shandian" : "speed_off";
      gHelper.loadPic("image/common/" + l, c, C);
    }
    this.popTip.active = true;
    this.popTip.scale = 1.1;
    this.popTip.opacity = 255;
    var r = cc.scaleTo(.1, 1.25);
    var s = cc.scaleTo(.1, 1);
    var a = cc.delayTime(2);
    var d = cc.fadeTo(1, 0);
    var u = cc.callFunc(function () {
      i.popTip.active = false;
    });
    this.popTip.stopAllActions();
    this.popTip.runAction(cc.sequence(r, s, a, d, u));
  };
  _ctor.prototype.screenStopClick = function (e) {
    var t = this;
    var i = this.curGameState;
    if (!this.isFuNiu) {
      i == a.roll && (this.needQuickStop = true);
      var o = e.getLocationX();
      var n = e.getLocationY();
      var c = this.node.convertToNodeSpaceAR(cc.v2(o, n));
      this.pointAni.active = true;
      this.pointAni.opacity = 255;
      this.pointAni.x = c.x;
      this.pointAni.y = c.y;
      this.playAnimClip(this.pointAni);
      var l = cc.delayTime(.1);
      var r = cc.fadeOut(.2);
      var s = cc.callFunc(function () {
        t.pointAni.active = false;
      });
      this.pointAni.runAction(cc.sequence(l, r, s));
    }
  };
  _ctor.prototype.screenMulClick = function (e) {
    if (this.curGameState == a.ready && !this.isAutoRoll) {
      e.getLocationX();
      var t = e.getLocationY();
      var i = Number(e.currentTarget.name);
      var o = this.rollNodes[i].convertToWorldSpaceAR(cc.v2(0, 0));
      var n = Math.floor((t - o.y) / $SBJN_config.SBJN_config.height) + 1;
      var c = this.rollNodes[i].getChildByName("" + n);
      var l = c.getComponent($SBJN_item.SBJN_item).cardType;
      var r = 2 == i ? "left" : "right";
      var s = "info_";
      s += r;
      var d = c.position;
      var u = this.mulMask;
      this.itemInfoView.getChildByName("bg").active = true;
      for (var p = 0; p < this.itemInfoView.childrenCount; p++) {
        var h = this.itemInfoView.children[p];
        "bg" != h.name && (h.active = false);
      }
      if (!u.active) {
        u.active = true;
        u.opacity = 0;
        var m = cc.fadeTo(.15, 130);
        u.stopAllActions();
        u.runAction(m);
      }
      var v = this.itemInfoView.getChildByName(s);
      v.active = true;
      var y = Object.keys($SBJN_config.SBJN_config.item_mul[l]);
      for (p = 0; p < y.length; p++) {
        var N = y[p];
        v.getChildByName("count" + (y.length - p)).getComponent(cc.Label).string = N;
        v.getChildByName("mul" + (y.length - p)).getComponent(cc.Label).string = $SBJN_config.SBJN_config.item_mul[l][Number(N)];
      }
      var S = v.getChildByName("card").getComponent($SBJN_item.SBJN_item);
      var B = "right" == r ? $SBJN_config.SBJN_config.width / 2 + 40 : -$SBJN_config.SBJN_config.width / 2 - 40;
      S.node.x = B;
      S.node.y = 0;
      S.reset();
      S.setType(l);
      S.playRewardAnim();
      var C = d.x;
      var _ = d.y;
      var b = this.rollNodes[i].convertToWorldSpaceAR(cc.v2(C, _));
      var A = this.itemInfoView.convertToNodeSpaceAR(b);
      v.x = "right" == r ? A.x - 140 : A.x + 140;
      v.y = A.y;
      var w = cc.fadeTo(.15, 255);
      v.opacity = 0;
      v.stopAllActions();
      v.runAction(w);
    }
  };
  _ctor.prototype.screenMulFade = function () {
    var e = this;
    var t = cc.fadeTo(.1, 0);
    var i = cc.callFunc(function () {
      e.mulMask.active = false;
    });
    var o = cc.sequence(t, i);
    this.mulMask.stopAllActions();
    this.mulMask.runAction(o);
    var n = function (e) {
      var t = c.itemInfoView.children[e];
      var i = cc.fadeTo(.1, 0);
      var o = cc.callFunc(function () {
        t.active = false;
      });
      var n = cc.sequence(i, o);
      t.stopAllActions();
      t.runAction(n);
    };
    var c = this;
    for (var l = 0; l < this.itemInfoView.childrenCount; l++) {
      n(l);
    }
  };
  _ctor.prototype.playAnimClip = function (e, t, i) {
    var o = e.getComponent(cc.Animation);
    (i ? o.play(i) : o.play()).wrapMode = t ? cc.WrapMode.Loop : cc.WrapMode.Normal;
  };
  _ctor.prototype.newRecordMap = function () {};
  _ctor.prototype.newRecordItem = function () {};
  cc__decorate([ccp_property([cc.Node])], _ctor.prototype, "rollNodes", undefined);
  cc__decorate([ccp_property([cc.Node])], _ctor.prototype, "resultNodes", undefined);
  cc__decorate([ccp_property([cc.Node])], _ctor.prototype, "lineItemNodes", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "goldInfo", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "menuBtns", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "optBtns", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedMask", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "rollItem", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "rollBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winGoldAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bigWinGoldAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "midTips", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winCount", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "autoBtn", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "betSelectPrefab", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "soundSmallTip", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "popTip", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "screenBtn", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "bigWinPrefab", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "itemInfoView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "lineNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "lineIdNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "lineMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "mulMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "topNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "niuNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "mfTip", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "coinNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "x10Node", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "x10Ani", undefined);
  cc__decorate([ccp_property(cc.SpriteFrame)], _ctor.prototype, "reelbg", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "titleNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "topAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedAni", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "pointAni", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($GameBase.GameBase);
exports.SBJN_main = exp_SBJN_main;