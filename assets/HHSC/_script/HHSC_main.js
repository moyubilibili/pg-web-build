var o;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.HHSC_main = undefined;
var a;
var s;
var u;
var $Events = require("Events");
var $GoldRoll = require("GoldRoll");
var $GameBase = require("GameBase");
var $HHSC_BigWin = require("HHSC_BigWin");
var $HHSC_config = require("HHSC_config");
var $HHSC_item = require("HHSC_item");
var $HHSC_TestServer = require("HHSC_TestServer");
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
var _ = $HHSC_config.HHSC_config.bundleName;
var exp_HHSC_main = function (e) {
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
    t.winGoldAnim = null;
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
    t.tiger1 = null;
    t.tiger2 = null;
    t.getwild = null;
    t.lineIDNode = null;
    t.lineNode = null;
    t.itemin = null;
    t.x10ani = null;
    t.lightani = null;
    t.light2ani = null;
    t.midliziani = null;
    t.midlightani = null;
    t.bigitemani = null;
    t.bigitemlightani = null;
    t.bigitemmask = null;
    t.cardFrame = null;
    t.testServer = new $HHSC_TestServer.HHSC_TestServer();
    t.curGameState = s.ready;
    t.rollIndex = 0;
    t.onBtnAction = false;
    t.rollTopIndex = [];
    t.rollStopIndex = [];
    t.rollCircle = [];
    t.rollOnStop = [];
    t.rollMoveSpeed = [];
    t.rollTotalCircle = [];
    t.lineCount = 0;
    t.btnState = u.idle;
    t.isFuMode = false;
    t.fuStep = 0;
    t.fuIcon = 0;
    t.soundDelay = 30;
    t.curSoundDelay = 0;
    t.midTipShowIndex = 0;
    t.tipShowIndexArr = [];
    t.curBet = 0;
    t.curLevel = 1;
    t.autoCount = 0;
    t.isAutoRoll = false;
    t.isAutoFade = false;
    t.myGold = 0;
    t.isShowLine = false;
    t.curLine = 0;
    t.isSpeed = false;
    t.preSpeed = false;
    t.isFuNiu = false;
    t.needQuickStop = false;
    t.allOnRoll = false;
    t.bigWinView = null;
    t.preData = null;
    t.roomInfo = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.roomInfo = gPlayer.getInfo("roomInfo");
    this.setThemeColor($HHSC_config.HHSC_config.theme_color);
  };
  _ctor.prototype.init = function () {
    var e = this.testServer;
    this.testServer.initEvent();
    var t = e.first_map;
    this.lineCount = $HHSC_config.HHSC_config.h + e.showOther;
    this.createRollView(this.rollNode, t);
    this.createRollView(this.resultNode, t);
    this.setThemeColor($HHSC_config.HHSC_config.theme_color);
    this.setGoldColor("roll_stop");
    this.showBtns("opt", false);
    this.setGoldNum(a.get, 0);
    this.rollNode.active = true;
    this.rollBtn.node.active = true;
    this.onBtnAction = false;
    this.rewardMask.active = false;
    this.resultNode.active = true;
    this.enableResultNode(false);
    this.bigitemmask.active = false;
    this.bigitemlightani.node.active = false;
    this.bigitemani.node.active = false;
    this.midlightani.node.active = false;
    this.midliziani.node.active = false;
    this.light2ani.node.active = false;
    this.lightani.node.active = false;
    this.x10ani.node.active = false;
    this.itemin.node.active = false;
    this.tiger2.node.active = false;
    this.getwild.node.active = false;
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
    var o = i ? "Group" : "ic_soundoff";
    gHelper.loadPic("image/common/" + o, this.menuBtns.getChildByName("sound").getChildByName("btn"), _);
    this.initItemInfoView();
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnRoll, this);
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveRoll, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnAuto, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveAuto, this);
  };
  _ctor.prototype.start = function () {
    gEvent.on($Events.GameEvent.UPD_USER, this.updateUserInfo, this);
    gAudio.playMusic("sound/ng_bgm", _);
    this.tiger1.setAnimation(0, "tiger_idle", true);
    this.init();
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
      e.myGold = t.balance;
      e.setGoldNum(a.bag, e.myGold);
      e.curBet = e.roomInfo.curdouble * e.roomInfo.curgrade * e.roomInfo.base_arr[0];
      e.setGoldNum(a.bet, e.curBet);
      e.setGoldNum(a.get, 0);
    });
  };
  _ctor.prototype.createRollView = function (e, t) {
    var i = $HHSC_config.HHSC_config;
    for (var o = 0; o < i.w; ++o) {
      this.rollTopIndex[o] = this.lineCount - 1;
      this.rollStopIndex[o] = false;
      this.rollCircle[o] = 0;
      this.rollOnStop[o] = false;
      this.rollMoveSpeed[o] = 57;
      this.rollTotalCircle[o] = 4;
      for (var n = 0; n < this.lineCount; ++n) {
        var r = cc.instantiate(this.rollItem);
        r.parent = e.children[o];
        r.x = 0;
        r.y = n * i.gh + i.gh / 2;
        r.zIndex = this.lineCount - n - 1;
        r.name = "" + n;
        var c = r.getComponent($HHSC_item.HHSC_item);
        if (n < t[o].length) {
          c.setType(t[o][n]);
        } else {
          c.randomType();
        }
      }
    }
  };
  _ctor.prototype.initItemInfoView = function () {
    for (var e = 0; e < this.itemInfoView.childrenCount; ++e) {
      var t = this.itemInfoView.children[e];
      t.active = false;
      t.opacity = 0;
      if (0 != e) {
        var i = cc.instantiate(this.rollItem);
        i.name = "card";
        i.parent = t;
      }
    }
  };
  _ctor.prototype.mouseOnRoll = function () {
    var e = this.rollBtn.node.getChildByName("mouse_on");
    var t = this.btnState == u.idle;
    e.active = t;
    t && e.getComponent(sp.Skeleton).setAnimation(0, "manual", true);
  };
  _ctor.prototype.mouseLeaveRoll = function () {
    this.rollBtn.node.getChildByName("mouse_on").active = false;
  };
  _ctor.prototype.mouseOnAuto = function () {
    var e = this.autoBtn.node.getChildByName("mouse_on");
    var t = this.autoCount > 0;
    e.active = t;
    t && e.getComponent(sp.Skeleton).setAnimation(0, "auto", true);
  };
  _ctor.prototype.mouseLeaveAuto = function () {
    this.autoBtn.node.getChildByName("mouse_on").active = false;
  };
  _ctor.prototype.rollBegin = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var e;
      var t;
      var i;
      var o;
      var n = this;
      return cc__generator(this, function (r) {
        switch (r.label) {
          case 0:
            e = this.curGameState;
            if (this.isFuNiu) {
              return [2];
            } else if (e == s.roll) {
              this.needQuickStop = true;
              return [2];
            } else if (e != s.ready) {
              return [2];
            } else {
              this.curGameState = s.wait;
              this.curSoundDelay = 0;
              gAudio.playSound("sound/spin_point", _);
              (t = cc.find("mid/click", this.node).getComponent(sp.Skeleton)).node.active = true;
              t.setAnimation(0, "animation", false);
              t.setCompleteListener(function () {
                t.setCompleteListener(null);
                t.node.active = false;
              });
              i = this.testServer;
              o = this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string;
              this.curBet = Number(o) * i.goldRate;
              if (Number(this.myGold) < Number(this.curBet)) {
                return this.showTips("钱包余额不足", "bag"), this.curGameState = s.ready, this.btnState = u.idle, this.rollBtn.interactable = true, this.autoCount > 0 && this.autoStopClick(), [2];
              } else {
                return [4, i.newResult(this.curBet, function () {
                  n.curGameState = s.roll;
                  n.myGold -= n.curBet;
                  n.setGoldNum(a.bag, n.myGold);
                  var e = n.isSpeed ? 0 : .15;
                  for (var t = 0; t < $HHSC_config.HHSC_config.w; ++t) {
                    n.rollTopIndex[t] = n.lineCount - 1;
                    n.rollStopIndex[t] = false;
                    n.rollCircle[t] = n.isSpeed ? n.rollTotalCircle[t] - 1 : 0;
                    n.rollOnStop[t] = false;
                    n.rollMoveSpeed[t] = n.isSpeed ? 150 : 57;
                    var i = n.rollNode.children[t];
                    var o = t * e;
                    var r = function (e) {
                      var t = i.getChildByName(e.toString());
                      var r = cc.delayTime(o);
                      var c = cc.moveBy(.12, cc.v2(0, 20)).easing(cc.easeOut(1));
                      var l = cc.callFunc(function () {
                        t.getComponent($HHSC_item.HHSC_item).setBlur(!n.isSpeed);
                        t.stopAllActions();
                      });
                      var a = cc.sequence(r, c, l);
                      t.stopAllActions();
                      t.runAction(a);
                    };
                    for (var c = 0; c < i.childrenCount; ++c) {
                      r(c);
                    }
                    var l = o + .12;
                    var d = cc.delayTime(l);
                    var p = cc.callFunc(function () {
                      n.rollIndex++;
                      n.rollIndex == $HHSC_config.HHSC_config.w && (n.allOnRoll = true);
                    });
                    i.stopAllActions();
                    i.runAction(cc.sequence(d, p));
                  }
                  n.hideLine();
                  n.isShowLine = false;
                  n.curLine = 0;
                  n.isFuMode = false;
                  n.rollNode.active = true;
                  n.rollIndex = 0;
                  n.enableResultNode(false);
                  n.enableRewardMask(false);
                  n.btnState = u.roll;
                  n.isAutoRoll || n.playBtnStartAnim();
                  var h = function () {
                    n.winCount.active = false;
                    n.winGoldAnim.active = false;
                    n.midTips.active = true;
                    n.randomTipShowIndex();
                    n.playMidTips();
                  };
                  if (!n.midTips.active) {
                    var g = n.winGoldAnim.getChildByName("bg");
                    if (n.winGoldAnim.active && g.active) {
                      var v = cc.fadeTo(.3, 0);
                      var y = cc.callFunc(function () {
                        g.active = false;
                        h();
                      });
                      g.stopAllActions();
                      g.runAction(cc.sequence(v, y));
                    } else {
                      h();
                    }
                  }
                  n.setGoldNum(a.get, 0);
                  n.itemInfoView.getChildByName("bg").active && n.screenMulFade();
                  n.preSpeed = n.isSpeed;
                  gAudio.playSound("sound/reelspin", _, true);
                  n.isFuNiu = n.testServer.isFu;
                  n.testServer.isFu || n.testServer.isAll || n.preSpeed || gHelper.random(0, 20) <= 1 && n.setHalfFu();
                  n.testServer.isFu && n.setFuMode();
                }, function () {
                  n.curGameState = s.ready;
                })];
              }
            }
          case 1:
            if (!r.sent()) {
              this.curGameState = s.ready;
              this.rollBtn.node.active = true;
              this.rollBtn.interactable = true;
              this.autoStopClick();
            }
            return [2];
        }
      });
    });
  };
  _ctor.prototype.setFuMode = function () {
    var e = this;
    var t = 0;
    for (var i = 0; i < $HHSC_config.HHSC_config.w; i++) {
      var o = this.testServer.resultMap[i];
      for (var n = 1; n < o.length - 1; n++) {
        if (o[n] != $HHSC_config.HHSC_config.item_type.baida) {
          t = o[n];
          break;
        }
      }
    }
    if (0 != t) {
      this.fuIcon = t;
      this.fuStep = 0;
      for (i = 0; i < $HHSC_config.HHSC_config.w; ++i) {
        this.rollCircle[i] = -99;
      }
      for (i = 0; i < $HHSC_config.HHSC_config.w; ++i) {
        var r = this.resultNode.children[i];
        for (n = 0; n < r.childrenCount; ++n) {
          r.getChildByName(n.toString()).getComponent($HHSC_item.HHSC_item).setType(0);
        }
      }
      gAudio.playSound("sound/symbol_random", _);
      this.sacleNode(true);
      this.x10ani.node.active = true;
      this.itemin.node.active = true;
      this.lightani.node.active = true;
      this.midTips.active = false;
      cc.find("bottom_tip/tip/hhsc", this.node).active = true;
      var c = cc.find("bottom_tip/tip/hhNode", this.node);
      var l = cc.delayTime(1.3);
      var a = cc.callFunc(function () {
        gAudio.playSound("sound/reel_reduce", _);
        e.x10ani.setAnimation(0, "x10_respin", false);
        e.x10ani.setCompleteListener(function () {
          e.x10ani.setCompleteListener(null);
          e.x10ani.setAnimation(0, "x10_respin_idle", false);
        });
      });
      var s = cc.delayTime(.7);
      var u = cc.callFunc(function () {
        gAudio.playSound("sound/x10_change", _);
        e.tiger1.setAnimation(0, "tiger_respin_start", false);
        e.tiger1.setCompleteListener(function () {
          e.tiger1.setCompleteListener(null);
          e.tiger1.setAnimation(0, "tiger_respin_idle", true);
        });
      });
      var d = cc.delayTime(.7);
      var p = cc.callFunc(function () {
        e.isFuMode = true;
        for (var t = 0; t < $HHSC_config.HHSC_config.w; ++t) {
          e.rollCircle[t] = 0;
          var i = e.rollNode.children[t];
          for (var o = 0; o < i.childrenCount; o++) {
            i.getChildByName(o.toString()).getComponent($HHSC_item.HHSC_item).setBlur(false);
          }
        }
        gAudio.playSound("sound/bg_lights", _);
        e.midlightani.node.active = true;
        e.midlightani.setAnimation(0, "animation", false);
        e.midlightani.setCompleteListener(function () {
          e.midlightani.setCompleteListener(null);
          e.midlightani.node.active = false;
          e.midliziani.node.active = true;
          e.midliziani.setAnimation(0, "in", false);
          e.midliziani.setCompleteListener(function () {
            e.midliziani.setCompleteListener(null);
            e.midliziani.setAnimation(0, "idle", true);
          });
        });
      });
      var h = cc.delayTime(3);
      var g = cc.callFunc(function () {
        gAudio.playSound("sound/bg_bgm", _, true);
        cc.find("bottom_tip/tip/hhsc", e.node).active = false;
        c.active = true;
        c.getChildByName("icon").getComponent(cc.Sprite).spriteFrame = e.cardFrame.getSpriteFrame(v);
      });
      this.x10ani.node.runAction(cc.sequence(l, a, s, u, d, p, h, g));
      var v = $HHSC_config.HHSC_config.item_in_anim[t] + "_in";
      this.itemin.setAnimation(0, v, false);
      this.itemin.setCompleteListener(function () {
        e.itemin.setCompleteListener(null);
        e.itemin.node.active = false;
      });
      this.light2ani.setAnimation(0, "animation", true);
      this.tiger1.setAnimation(0, "tiger_zo_start", false);
      this.tiger1.setCompleteListener(function () {
        e.tiger1.setCompleteListener(null);
        e.tiger1.setAnimation(0, "tiger_zo_idle", false);
      });
      this.lightani.setAnimation(0, "in", false);
      this.lightani.setCompleteListener(function () {
        e.lightani.setCompleteListener(null);
        e.lightani.setAnimation(0, "idle", true);
      });
    }
  };
  _ctor.prototype.setHalfFu = function () {
    var e = this;
    gAudio.playSound("sound/reel_reduce", _);
    this.tiger1.setAnimation(0, "tiger_zo_start", false);
    this.tiger1.setCompleteListener(function () {
      e.tiger1.setCompleteListener(null);
      e.tiger1.setAnimation(0, "tiger_zo_idle", true);
    });
    var t = this.node.getChildByName("mid");
    var i = this.node.getChildByName("top");
    var o = cc.scaleTo(.5, .96);
    var n = cc.moveTo(.5, cc.v2(0, -10));
    t.runAction(cc.spawn(o, n));
    var r = cc.delayTime(1);
    var c = cc.scaleTo(.5, 1);
    var l = cc.moveTo(.5, cc.v2(0, 0));
    var a = cc.callFunc(function () {
      gAudio.playSound("sound/nearmiss", _);
      e.tiger1.setAnimation(0, "tiger_zo_exit", false);
      e.tiger1.setCompleteListener(function () {
        e.tiger1.setCompleteListener(null);
        e.tiger1.setAnimation(0, "tiger_idle", true);
      });
    });
    t.runAction(cc.sequence(r, a, cc.spawn(c, l)));
    o = cc.scaleTo(.5, .96);
    n = cc.moveTo(.5, cc.v2(0, 563));
    i.runAction(cc.spawn(o, n));
    r = cc.delayTime(1);
    c = cc.scaleTo(.5, 1);
    l = cc.moveTo(.5, cc.v2(0, 597));
    i.runAction(cc.sequence(r, cc.spawn(c, l)));
  };
  _ctor.prototype.sacleNode = function (e) {
    var t = this.node.getChildByName("mid");
    var i = this.node.getChildByName("top");
    if (e) {
      var o = cc.scaleTo(1, .93);
      var n = cc.moveTo(1, cc.v2(0, -17));
      t.runAction(cc.spawn(o, n));
      o = cc.scaleTo(1, .93);
      n = cc.moveTo(1, cc.v2(0, 543));
      i.runAction(cc.spawn(o, n));
    } else {
      o = cc.scaleTo(1, 1);
      n = cc.moveTo(1, cc.v2(0, 0));
      t.runAction(cc.spawn(o, n));
      o = cc.scaleTo(1, 1);
      n = cc.moveTo(1, cc.v2(0, 597));
      i.runAction(cc.spawn(o, n));
      this.x10ani.node.active = false;
      this.itemin.node.active = false;
      this.lightani.node.active = false;
      this.midliziani.node.active = false;
    }
  };
  _ctor.prototype.resetRoll = function () {
    for (var e = 0; e < $HHSC_config.HHSC_config.w; ++e) {
      var t = this.rollNode.children[e];
      for (var i = 0; i < this.lineCount; ++i) {
        var o = t.getChildByName(i.toString());
        o.y = i * $HHSC_config.HHSC_config.gh + $HHSC_config.HHSC_config.gh / 2;
        o.zIndex = this.lineCount - i - 1;
        o.stopAllActions();
        o.getComponent($HHSC_item.HHSC_item).setBlur(false);
      }
    }
  };
  _ctor.prototype.quickStop = function () {
    if (!this.isSpeed) {
      gAudio.playSound("sound/reelstop_fast");
      this.resetRoll();
      this.setResult();
      this.rollEnd();
    }
  };
  _ctor.prototype.updateBtnState = function () {
    var e = u;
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
  _ctor.prototype.updateSoundEffect = function (e) {
    var t = this;
    if (this.curGameState == s.ready) {
      this.curSoundDelay += e;
      if (this.curSoundDelay > this.soundDelay) {
        this.curSoundDelay = 0;
        gAudio.playSound("sound/tiger_sleepy", _);
        this.tiger1.setAnimation(0, "tiger_idle1", false);
        this.tiger1.setCompleteListener(function () {
          t.tiger1.setCompleteListener(null);
          t.tiger1.setAnimation(0, "tiger_idle", true);
        });
      }
    }
  };
  _ctor.prototype.playBtnStartAnim = function () {
    this.rollBtn.node.getComponent(sp.Skeleton).setAnimation(0, "anniu_click1", false);
    var e = this.rollBtn.node.getChildByName("click");
    e.active = true;
    var t = e.getComponent(sp.Skeleton);
    t.setAnimation(0, "anniu_click2", false);
    t.setCompleteListener(function () {
      t.setCompleteListener(null);
      e.active = false;
    });
  };
  _ctor.prototype.itemStopAction = function (e) {
    var t = this;
    if (!this.rollOnStop[e]) {
      this.rollOnStop[e] = true;
      if (this.preSpeed) {
        e == $HHSC_config.HHSC_config.w - 1 && gAudio.playSound("sound/reelstop_fast", _);
      } else {
        gAudio.playSound("sound/reelstop", _);
      }
      var i = this.rollNode.children[e];
      var o = function (o) {
        var r = i.getChildByName(o.toString());
        r.zIndex = n.lineCount - o - 1;
        var c = r.getComponent($HHSC_item.HHSC_item);
        var l = o * $HHSC_config.HHSC_config.gh + $HHSC_config.HHSC_config.gh / 2;
        r.y = l;
        var a = function () {
          var i = e == $HHSC_config.HHSC_config.w - 1;
          if (o == t.lineCount - 1 && i) {
            if (t.isFuMode) {
              t.scheduleOnce(function () {
                t.fuModeRollEnd();
              }, .3);
            } else {
              r.getComponent($HHSC_item.HHSC_item).setBlur(false);
              c.cardType == $HHSC_config.HHSC_config.item_type.baida && gAudio.playSound("sound/wd_luoxia", _);
              t.rollEnd();
            }
          }
        };
        if (n.preSpeed || n.isFuMode) {
          a();
        } else {
          r.getComponent($HHSC_item.HHSC_item).setBlur(false);
          r.y = l - 30;
          cc.moveTo(.1, cc.v2(r.x, r.y + 20));
          cc.callFunc(function () {
            r.getComponent($HHSC_item.HHSC_item).setBlur(false);
          });
          var s = [cc.moveTo(.2, cc.v2(r.x, l)), cc.callFunc(function () {
            a();
          })];
          r.runAction(cc.sequence(s));
        }
      };
      var n = this;
      for (var r = 0; r < this.lineCount; ++r) {
        o(r);
      }
    }
  };
  _ctor.prototype.update = function (e) {
    if (this.curGameState == s.roll) {
      var t = {};
      for (var i = 0; i < this.rollIndex; ++i) {
        var o = this.rollNode.children[i];
        var n = this.rollMoveSpeed[i];
        if (!this.rollOnStop[i]) {
          for (var r = 0; r < o.childrenCount; ++r) {
            (a = o.getChildByName(r.toString())).y -= n;
            var c = $HHSC_config.HHSC_config.gh / 2 - 20;
            if (a.y < c) {
              if (this.rollStopIndex[i] && 0 == r) {
                if (i <= 2) {
                  this.itemStopAction(i);
                  break;
                }
                t[i] = a;
              } else {
                t[i] = a;
              }
            }
          }
        }
      }
      for (var l in t) {
        i = Number(l);
        o = this.rollNode.children[i];
        var a;
        var u = this.rollTopIndex[i];
        var d = o.getChildByName(u.toString());
        (a = t[i]).y = d.y + $HHSC_config.HHSC_config.gh;
        a.zIndex = d.zIndex - 1;
        var p = a.getComponent($HHSC_item.HHSC_item);
        if (++u > o.childrenCount - 1) {
          u = 0;
          if (!this.rollStopIndex[i]) {
            this.rollCircle[i]++;
            this.rollCircle[i] >= this.rollTotalCircle[i] && (this.rollStopIndex[i] = true);
          }
        }
        this.rollTopIndex[i] = u;
        if (this.isFuMode) {
          if (0 == this.fuStep) {
            if (this.rollStopIndex[i]) {
              if (2 == u) {
                var h = this.testServer.resultMap[i][u];
                p.setType(h);
              } else {
                p.setType($HHSC_config.HHSC_config.item_type.kong);
              }
            } else if (0 == u) {
              p.setType($HHSC_config.HHSC_config.item_type.baida);
            } else {
              p.setType($HHSC_config.HHSC_config.item_type.kong);
            }
          } else if (1 == this.fuStep) {
            if (this.rollStopIndex[i] && 1 == u) {
              if (1 == u) {
                h = this.testServer.resultMap[i][u];
                p.setType(h);
              } else {
                p.setType($HHSC_config.HHSC_config.item_type.kong);
              }
            } else if (0 == u || 4 == u) {
              p.setType($HHSC_config.HHSC_config.item_type.baida);
            } else if (1 == u || 3 == u) {
              p.setType($HHSC_config.HHSC_config.item_type.kong);
            } else {
              p.setType(this.fuIcon);
            }
          } else if (2 == this.fuStep) {
            if (this.rollStopIndex[i] && 3 == u) {
              if (3 == u) {
                h = this.testServer.resultMap[i][u];
                p.setType(h);
              } else {
                p.setType($HHSC_config.HHSC_config.item_type.kong);
              }
            } else if (0 == u || 4 == u) {
              p.setType($HHSC_config.HHSC_config.item_type.baida);
            } else if (3 == u) {
              p.setType($HHSC_config.HHSC_config.item_type.kong);
            } else {
              p.setType(this.fuIcon);
            }
          }
        } else if (this.rollStopIndex[i] && u >= 0 && u < $HHSC_config.HHSC_config.h + this.testServer.showOther) {
          h = this.testServer.resultMap[i][u];
          p.setType(h);
        } else {
          p.randomType();
        }
      }
    }
    this.updateBtnState();
    this.checkQuickStop();
    this.updateSoundEffect(e);
  };
  _ctor.prototype.checkQuickStop = function () {
    this.needQuickStop && this.allOnRoll && this.curGameState == s.roll && this.quickStop();
  };
  _ctor.prototype.setResult = function () {
    var e = this.testServer;
    var t = e.resultMap;
    for (var i = 0; i < $HHSC_config.HHSC_config.w; ++i) {
      var o = this.rollNode.children[i];
      var n = this.resultNode.children[i];
      for (var r = 0; r < $HHSC_config.HHSC_config.h + e.showOther; ++r) {
        var c = o.getChildByName(r.toString());
        c.zIndex = this.lineCount - r - 1;
        var l = t[i][r];
        c.getComponent($HHSC_item.HHSC_item).setType(l);
        n.getChildByName(r.toString()).getComponent($HHSC_item.HHSC_item).setType(l);
      }
    }
  };
  _ctor.prototype.setResultNode = function () {
    var e = this.testServer;
    var t = e.resultMap;
    for (var i = 0; i < $HHSC_config.HHSC_config.w; ++i) {
      var o = this.resultNode.children[i];
      for (var n = 0; n < $HHSC_config.HHSC_config.h + e.showOther; ++n) {
        var r = t[i][n];
        o.getChildByName(n.toString()).getComponent($HHSC_item.HHSC_item).setType(r);
      }
    }
  };
  _ctor.prototype.enableResultNode = function (e) {
    for (var t = 0; t < $HHSC_config.HHSC_config.w; ++t) {
      var i = this.resultNode.children[t];
      for (var o = 0; o < this.lineCount; ++o) {
        i.getChildByName(o.toString()).active = e;
      }
    }
  };
  _ctor.prototype.enableRollNode = function (e) {
    for (var t = 0; t < $HHSC_config.HHSC_config.w; ++t) {
      var i = this.rollNode.children[t];
      for (var o = 0; o < this.lineCount; ++o) {
        i.getChildByName(o.toString()).active = e;
      }
    }
  };
  _ctor.prototype.rollEnd = function () {
    gAudio.stopSound("sound/reelspin");
    console.log("所有转动完成");
    this.enableResultNode(false);
    this.enableRollNode(true);
    this.setResultNode();
    this.curGameState = s.remove;
    this.allOnRoll = false;
    this.needQuickStop = false;
    this.node.stopAllActions();
    this.showResult();
  };
  _ctor.prototype.fuModeRollEnd = function () {
    var e = this;
    gAudio.stopSound("sound/reelspin");
    if (0 == this.fuStep) {
      var t = function (t) {
        var o = i.resultNode.children[t].getChildByName("2");
        var n = o.getComponent($HHSC_item.HHSC_item);
        o.active = true;
        var r = i.testServer.resultMap[t][2];
        n.setType(r);
        var c = i.rollNode.children[t].getChildByName("2");
        c.getComponent($HHSC_item.HHSC_item).setType(0);
        n.playFuAnim();
        if (2 == t) {
          var l = cc.delayTime(.3);
          var a = cc.callFunc(function () {
            gAudio.playSound("sound/bg_win1", _);
            e.showLineID(0, true);
            var t = e.lineNode.children[0];
            t.active = true;
            t.getChildByName("New Node").getComponent(sp.Skeleton).setAnimation(0, "line1", false);
          });
          var s = cc.delayTime(.3);
          var u = cc.callFunc(function () {
            e.rollIndex = 0;
            for (var t = 0; t < $HHSC_config.HHSC_config.w; ++t) {
              e.rollTopIndex[t] = e.lineCount - 1;
              e.rollStopIndex[t] = false;
              e.rollCircle[t] = 0;
              e.rollOnStop[t] = false;
              var i = .15 * t + .12;
              var o = cc.delayTime(i);
              var n = cc.callFunc(function () {
                e.rollIndex++;
              });
              c.runAction(cc.sequence(o, n));
            }
            e.fuStep++;
          });
          o.runAction(cc.sequence(l, a, s, u));
        }
      };
      var i = this;
      for (var o = 0; o < $HHSC_config.HHSC_config.w; o++) {
        t(o);
      }
    } else if (1 == this.fuStep) {
      var n = function (t) {
        var i = r.resultNode.children[t].getChildByName("1");
        var o = i.getComponent($HHSC_item.HHSC_item);
        i.active = true;
        var n = r.testServer.resultMap[t][1];
        o.setType(n);
        var c = r.rollNode.children[t].getChildByName("1");
        c.getComponent($HHSC_item.HHSC_item).setType(0);
        o.playFuAnim();
        if (2 == t) {
          var l = cc.delayTime(.3);
          var a = cc.callFunc(function () {
            gAudio.playSound("sound/bg_win2", _);
            e.showLineID(2, true);
            var t = e.lineNode.children[2];
            t.active = true;
            t.getChildByName("New Node").getComponent(sp.Skeleton).setAnimation(0, "line3", false);
          });
          var s = cc.delayTime(.3);
          var u = cc.callFunc(function () {
            e.rollIndex = 0;
            for (var t = 0; t < $HHSC_config.HHSC_config.w; ++t) {
              e.rollTopIndex[t] = e.lineCount - 1;
              e.rollStopIndex[t] = false;
              e.rollCircle[t] = 0;
              e.rollOnStop[t] = false;
              var i = .15 * t + .12;
              var o = cc.delayTime(i);
              var n = cc.callFunc(function () {
                e.rollIndex++;
              });
              c.runAction(cc.sequence(o, n));
            }
            e.fuStep++;
          });
          i.runAction(cc.sequence(l, a, s, u));
        }
      };
      var r = this;
      for (o = 0; o < $HHSC_config.HHSC_config.w; o++) {
        n(o);
      }
    } else if (2 == this.fuStep) {
      for (o = 0; o < $HHSC_config.HHSC_config.w; o++) {
        var c = this.resultNode.children[o].getChildByName("3");
        var l = c.getComponent($HHSC_item.HHSC_item);
        c.active = true;
        var d = this.testServer.resultMap[o][3];
        l.setType(d);
        this.rollNode.children[o].getChildByName("3").getComponent($HHSC_item.HHSC_item).setType(0);
        l.playFuAnim();
        if (2 == o) {
          var p = cc.delayTime(.3);
          var h = cc.callFunc(function () {
            gAudio.playSound("sound/bg_win3", _);
            for (var t = 0; t < 5; t++) {
              e.showLineID(t, true);
              var i = e.lineNode.children[t];
              i.active = true;
              i.getChildByName("New Node").getComponent(sp.Skeleton).setAnimation(0, "line" + (t + 1), false);
            }
          });
          var g = cc.delayTime(.1);
          var v = cc.callFunc(function () {
            gAudio.stopSound("sound/bg_bgm");
            gAudio.playSound("sound/symbol_big", _);
            e.bigitemani.node.active = true;
            e.bigitemmask.active = true;
            e.bigitemmask.opacity = 0;
            e.bigitemmask.runAction(cc.fadeTo(.2, 255));
            var t = $HHSC_config.HHSC_config.item_in_anim[e.fuIcon];
            e.bigitemani.setAnimation(0, t + "_big_in", false);
            e.bigitemani.setCompleteListener(function () {
              e.bigitemani.setCompleteListener(null);
              e.bigitemani.setAnimation(0, t + "_big_idle", true);
            });
            e.bigitemlightani.setAnimation(0, "in", false);
            e.bigitemlightani.setCompleteListener(function () {
              e.bigitemlightani.setCompleteListener(null);
              e.bigitemlightani.setAnimation(0, "idle", true);
            });
            e.tiger1.setAnimation(0, "tiger_respin_win", false);
            e.tiger1.setCompleteListener(function () {
              e.tiger1.setCompleteListener(null);
              e.tiger1.setAnimation(0, "tiger_respin_win_idle", true);
              gAudio.playSound("sound/bg_end", _);
            });
            var i = cc.find("bottom_tip/tip/x10", e.node).getComponent(sp.Skeleton);
            i.node.active = true;
            i.setAnimation(0, "x10_respin_end", false);
            i.setCompleteListener(function () {
              i.setCompleteListener(null);
              i.node.active = false;
              gAudio.playSound("sound/x10fly", _);
              for (var t = 0; t < e.lineIDNode.childrenCount; t++) {
                e.lineNode.children[t].active = false;
              }
              e.enableResultNode(false);
              e.enableRollNode(true);
              e.setResult();
              e.enableRewardMask(true);
              for (var n = 0; n < $HHSC_config.HHSC_config.w; ++n) {
                var r = e.resultNode.children[n];
                for (var c = 1; c < e.lineCount - 1; ++c) {
                  var l = r.getChildByName(c.toString());
                  var d = l.getComponent($HHSC_item.HHSC_item);
                  l.active = true;
                  d.playRewardAnim();
                }
              }
              e.allOnRoll = false;
              e.needQuickStop = false;
              e.node.stopAllActions();
              e.playWinAnimPop(o, function () {
                e.myGold = e.testServer.curResult.user_gold;
                e.setGoldNum(a.bag, e.testServer.curResult.user_gold);
                e.showWinCount("cur", o);
                e.scheduleOnce(function () {
                  e.bigitemlightani.node.active = false;
                  e.bigitemani.node.active = false;
                  var t = cc.fadeTo(.2, 0);
                  var i = cc.callFunc(function () {
                    e.bigitemmask.active = false;
                  });
                  e.bigitemmask.runAction(cc.sequence(t, i));
                  e.tiger1.setAnimation(0, "tiger_idle", true);
                  e.sacleNode(false);
                  var o = cc.delayTime(1.5);
                  var n = cc.callFunc(function () {
                    e.isFuNiu = false;
                    e.curLevel = 1;
                    e.testServer.clear();
                    e.curGameState = s.ready;
                    if (e.autoCount > 0) {
                      e.autoCount--;
                      e.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = e.autoCount.toString();
                      e.rollBegin();
                    } else {
                      e.btnState = u.idle;
                      e.rollBtn.node.active = true;
                      e.rollBtn.interactable = true;
                      if (e.autoBtn.node.active) {
                        e.isAutoRoll = false;
                        e.autoStopClick();
                      }
                    }
                  });
                  e.node.runAction(cc.sequence(o, n));
                }, .5);
              });
            });
            var o = e.testServer.getTotalWin();
            e.showWinCount("cur", o / 10, true);
            e.fuStep = 0;
          });
          c.runAction(cc.sequence(p, h, g, v));
        }
      }
    }
  };
  _ctor.prototype.showResult = function () {
    var e = this;
    this.curGameState = s.result;
    var t = function () {
      e.curLevel = 1;
      e.testServer.clear();
      e.curGameState = s.ready;
      if (e.autoCount > 0) {
        e.autoCount--;
        e.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = e.autoCount.toString();
        e.rollBegin();
      } else {
        e.btnState = u.idle;
        e.rollBtn.node.active = true;
        e.rollBtn.interactable = true;
        if (e.autoBtn.node.active) {
          e.isAutoRoll = false;
          e.autoStopClick();
        }
      }
    };
    this.myGold = this.testServer.curResult.user_gold;
    this.setGoldNum(a.bag, this.testServer.curResult.user_gold);
    this.testServer.curResult;
    var i = this.testServer.getTotalWin();
    this.checkWild(function () {
      if (i > 0) {
        if (e.testServer.isAll) {
          e.showWinCount("cur", i / 10, true, function () {
            e.playWinAnimPop(i, function () {
              e.drawLine();
              e.showWinCount("cur", i);
              var o = .5;
              e.winGoldAnim.getChildByName("bg").active && (o = 1.1);
              e.scheduleOnce(t, o);
            });
          });
        } else {
          e.playWinAnimPop(i, function () {
            e.drawLine();
            e.showWinCount("cur", i);
            var o = .5;
            e.winGoldAnim.getChildByName("bg").active && (o = 1.1);
            e.scheduleOnce(t, o);
          });
        }
      } else {
        e.scheduleOnce(t, .5);
      }
    });
  };
  _ctor.prototype.checkWild = function (e) {
    var t = this;
    var i = 0;
    var o = false;
    for (var n = 0; n < $HHSC_config.HHSC_config.w; n++) {
      var r = this.rollNode.children[n];
      var c = 0;
      var l = function (e) {
        var n = r.getChildByName(e.toString());
        var l = n.getComponent($HHSC_item.HHSC_item);
        if (l.cardType == $HHSC_config.HHSC_config.item_type.baida) {
          l.playWinAnim();
          o = true;
          var s = cc.instantiate(a.getwild.node);
          var u = n.convertToWorldSpaceAR(cc.v2(-60, 0));
          var d = a.node.convertToNodeSpaceAR(u);
          var p = cc.find("top/wildNode", a.node).convertToWorldSpaceAR(cc.v2(0, 0));
          var h = a.node.convertToNodeSpaceAR(p);
          s.parent = a.node;
          s.x = d.x;
          s.y = d.y;
          s.zIndex = 1111;
          var g = cc.instantiate(cc.find("lizi", a.node));
          g.parent = a.node;
          g.x = d.x;
          g.y = d.y;
          g.zIndex = 2222;
          i += .15;
          var v = cc.delayTime(.15 * c);
          var y = cc.callFunc(function () {
            s.active = true;
            var e = s.getComponent(sp.Skeleton);
            e.setAnimation(0, "1", false);
            e.setCompleteListener(function () {
              e.setCompleteListener(null);
              s.destroy();
            });
          });
          var C = cc.delayTime(.15);
          var S = cc.callFunc(function () {
            gAudio.playSound("sound/wd_collect2", _);
            g.active = true;
            var e = cc.moveTo(.2, h).easing(cc.easeOut(1));
            var i = cc.callFunc(function () {
              t.tiger1.setAnimation(0, "tiger_wild_collect", false);
              t.tiger1.setCompleteListener(function () {
                t.tiger1.setCompleteListener(null);
                t.tiger1.setAnimation(0, "tiger_idle", true);
              });
              t.tiger2.node.active = true;
              t.tiger2.setAnimation(0, "fx_wild_collect3", false);
              t.tiger2.setCompleteListener(function () {
                t.tiger2.setCompleteListener(null);
                t.tiger2.node.active = false;
              });
              g.destroy();
            });
            g.runAction(cc.sequence(e, i));
          });
          n.runAction(cc.sequence(v, y, C, S));
          c++;
        }
      };
      var a = this;
      for (var s = this.lineCount - 2; s > 0; --s) {
        l(s);
      }
    }
    if (o) {
      gAudio.playSound("sound/wd_collect1", _);
      var u = cc.delayTime(i + .2);
      var d = cc.callFunc(function () {
        e && e();
      });
      this.node.runAction(cc.sequence(u, d));
    } else {
      e && e();
    }
  };
  _ctor.prototype.drawLine = function () {
    var e = this.testServer.lineMap;
    var t = Object.keys(e);
    if (t.length > 0) {
      this.resultNode.active = true;
      this.enableRewardMask(true);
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
        this.rewardMask.stopAllActions();
        this.rewardMask.runAction(cc.sequence(o, n));
      }
    }
  };
  _ctor.prototype.hideLine = function () {
    for (var e = 0; e < this.lineIDNode.childrenCount; e++) {
      this.showLineID(e, false);
      this.lineNode.children[e].active = false;
    }
    this.enableResultNode(false);
  };
  _ctor.prototype.showAllLine = function () {
    var e = this.testServer.lineMap;
    var t = $HHSC_config.HHSC_config.line;
    this.hideLine();
    var i = Object.keys(e);
    for (var o = 0; o < i.length; o++) {
      var n = t.length - Number(i[o]) - 1;
      this.showLineID(n, true);
      (r = this.lineNode.children[n]).active = true;
      r.getChildByName("New Node").getComponent(sp.Skeleton).setAnimation(0, "line" + (n + 1), false);
    }
    for (o = 0; o < $HHSC_config.HHSC_config.w; o++) {
      var r = this.resultNode.children[o];
      var c = 0 * o;
      for (var l = 1; l < r.childrenCount - 1; l++) {
        var a = function (e) {
          if (l == t[t.length - Number(i[e]) - 1][o]) {
            var n = r.getChildByName(l.toString());
            var a = n.getComponent($HHSC_item.HHSC_item);
            n.active = true;
            var s = cc.delayTime(c);
            var u = cc.callFunc(function () {
              a.playRewardAnim();
            });
            n.stopAllActions();
            n.runAction(cc.sequence(s, u));
          }
        };
        for (var s = 0; s < i.length; s++) {
          a(s);
        }
      }
    }
  };
  _ctor.prototype.showOneLine = function () {
    var e = this.testServer.lineMap;
    var t = Object.keys(e);
    var i = $HHSC_config.HHSC_config.line;
    this.hideLine();
    var o = t[this.curLine];
    var n = i.length - Number(o) - 1;
    this.showLineID(n, true);
    var r = this.lineNode.children[n];
    r.active = true;
    r.getChildByName("New Node").getComponent(sp.Skeleton).setAnimation(0, "line" + (n + 1), false);
    var c = e[o];
    var l = function (e) {
      var t = a.resultNode.children[e];
      var o = 0 * e;
      var r = function (r) {
        if (r == i[n][e]) {
          var l = t.getChildByName(r.toString());
          var a = l.getComponent($HHSC_item.HHSC_item);
          l.active = true;
          var s = cc.delayTime(o);
          var u = cc.callFunc(function () {
            var t = 0;
            1 == e && (t = c);
            a.playRewardAnim(t);
          });
          l.stopAllActions();
          l.runAction(cc.sequence(s, u));
        }
      };
      for (var l = 1; l < t.childrenCount - 1; l++) {
        r(l);
      }
    };
    var a = this;
    for (var s = 0; s < $HHSC_config.HHSC_config.w; s++) {
      l(s);
    }
  };
  _ctor.prototype.showLineID = function (e, t) {
    var i = t ? "check" : "uncheck";
    var o = 0;
    for (var n = this.lineIDNode.children[e].children; o < n.length; o++) {
      n[o].getComponent(cc.Toggle)[i]();
    }
  };
  _ctor.prototype.playWinAnimPop = function (e, t) {
    this.bigWinView.getComponent($HHSC_BigWin.HHSC_BigWin).endListener = t;
    var i = this.testServer.goldRate;
    this.bigWinView.getComponent($HHSC_BigWin.HHSC_BigWin).play(e / i, this.curBet / i);
  };
  _ctor.prototype.enableRewardMask = function (e) {
    this.rewardMask.stopAllActions();
    this.rewardMask.active = true;
    if (e) {
      this.rewardMask.opacity = 0;
      var t = cc.fadeTo(this.isSpeed ? .12 : .25, 160);
      this.rewardMask.runAction(t);
    } else {
      t = cc.fadeTo(this.isSpeed ? .12 : .25, 0);
      this.rewardMask.runAction(t);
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
      e.x = 31;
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
        if (this.isAutoRoll) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        this.autoCount = 0;
        gUI.showLayer(gConfig.layer.auto, {
          color: $HHSC_config.HHSC_config.theme_color,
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
        if (this.isAutoRoll) {
          break;
        }
        if (this.curGameState == s.roll) {
          break;
        }
        gAudio.playSound("sound/slider_effect");
        gUI.showLayer(gConfig.layer.balance, {
          gold: (this.myGold / this.testServer.goldRate).toFixed(2),
          color: $HHSC_config.HHSC_config.theme_color
        });
        break;
      case "show_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("menu");
        break;
      case "quit":
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.quit_game, $HHSC_config.HHSC_config.theme_color);
        break;
      case "betsel_open":
        if (this.isAutoRoll) {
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
          color: $HHSC_config.HHSC_config.theme_color,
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
        var u = gAudio.getMusicVolume() > 0 ? "Group" : "ic_soundoff";
        gHelper.loadPic("image/common/" + u, this.menuBtns.getChildByName("sound").getChildByName("btn"), _);
        break;
      case "odds":
        gAudio.playSound("sound/menu_icon_press");
        var d = [];
        for (var p = 1; p <= 4; ++p) {
          d.push("image/setting2/peifu/" + p);
        }
        gUI.showLayer(gConfig.layer.odds, {
          pics: d,
          color: $HHSC_config.HHSC_config.theme_color,
          game: _
        });
        break;
      case "rule":
        gAudio.playSound("sound/menu_icon_press");
        var h = [];
        for (p = 1; p <= 4; ++p) {
          h.push("image/setting2/rule/" + p);
        }
        gUI.showLayer(gConfig.layer.rule, {
          pics: h,
          color: $HHSC_config.HHSC_config.theme_color,
          game: _
        });
        break;
      case "record":
        if (this.isAutoRoll) {
          break;
        }
        if (this.curGameState == s.roll) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.bet_record, {
          rate: this.testServer.goldRate,
          color: $HHSC_config.HHSC_config.theme_color,
          mulConfig: $HHSC_config.HHSC_config.item_mul,
          custom: function (e) {
            gUI.showLayer("prefab/HHSC_BetDetail", {
              goldRate: i.testServer.goldRate,
              mulConfig: $HHSC_config.HHSC_config.item_mul,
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
      var i = cc.callFunc(function () {
        e.isAutoRoll = false;
        e.autoCount = 0;
        e.autoBtn.node.active = false;
        e.isAutoFade = false;
        e.rollBtn.node.active = true;
        e.rollBtn.interactable = true;
        e.curGameState == s.ready && (e.btnState = u.idle);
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
      var u = cc.spawn(a, s);
      var d = cc.callFunc(function () {
        n.active = c;
        o == t.childrenCount - 1 && i && i();
      });
      var p = cc.sequence(u, d);
      n.runAction(p);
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
      var u = this.menuBtns.getChildByName(a).getChildByName("btn").getComponent(cc.Button);
      u.node.color = s.color;
      u.normalColor = s.normal;
      u.pressedColor = s.press;
      u.hoverColor = s.hover;
      u.disabledColor = s.disable;
    }
  };
  _ctor.prototype.showWinCount = function (e, t, i, o) {
    var n = this;
    undefined === i && (i = false);
    t = (t / this.testServer.goldRate).toFixed(2);
    this.midTips.active = false;
    this.winCount.active = true;
    this.winCount.getChildByName("cur_win").active = "cur" == e;
    this.winCount.getChildByName("count").getComponent(cc.Label).string = "" + t;
    cc.find("bottom_tip/tip/hhNode", this.node).active = false;
    cc.find("bottom_tip/tip/hhsc", this.node).active = false;
    this.winGoldAnim.active = true;
    this.winGoldAnim.opacity = 255;
    var r = this.winGoldAnim.getChildByName("bg");
    r.opacity = 255;
    r.active = true;
    var c = this.winGoldAnim.getChildByName("jinbi").getComponent(sp.Skeleton);
    c.node.active = true;
    c.setAnimation(0, "animation", false);
    var l = this.winGoldAnim.getChildByName("light").getComponent(sp.Skeleton);
    l.node.active = true;
    l.setAnimation(0, "paomadeng_eff", false);
    var a = 5 * this.curBet;
    if ("cur" == e) {
      if (t >= a) {
        r.getComponent(sp.Skeleton).setAnimation(0, "win3", false);
        gAudio.playSound("sound/winc", _);
      } else if (t >= 3 * this.curBet && t < 5 * this.curBet) {
        r.getComponent(sp.Skeleton).setAnimation(0, "win2", false);
        gAudio.playSound("sound/winb", _);
      } else {
        r.getComponent(sp.Skeleton).setAnimation(0, "win1", false);
        gAudio.playSound("sound/wina", _);
      }
      if (t < a && !this.isFuMode) {
        var s = gHelper.random(1, 3);
        this.scheduleOnce(function () {
          gAudio.playSound("sound/win" + s, _);
        }, 1);
        this.tiger1.setAnimation(0, "tiger_win", false);
        this.tiger1.setCompleteListener(function () {
          n.tiger1.setCompleteListener(null);
          n.tiger1.setAnimation(0, "tiger_idle", true);
        });
      }
      if (i && !this.isFuMode) {
        gAudio.playSound("sound/line_winbig", _);
        this.tiger1.setAnimation(0, "tiger_bigwin", false);
        this.tiger1.setCompleteListener(function () {
          n.tiger1.setCompleteListener(null);
          n.tiger1.setAnimation(0, "tiger_idle", true);
          var e = cc.find("bottom_tip/tip/x10", n.node).getComponent(sp.Skeleton);
          e.node.active = true;
          e.setAnimation(0, "x10", false);
          e.setCompleteListener(function () {
            e.setCompleteListener(null);
            e.node.active = false;
            o && o();
          });
        });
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
    this.rollBtn.node.active = false;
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
    gHelper.loadPic(t, e, _);
    t = this.isSpeed ? "image/common/turbo_shadow" : "image/common/speed_off";
    gHelper.loadPic(t, e.children[0], _);
    var i = this.optBtns.getChildByName("speed").getChildByName("anim");
    i.active = false;
    i.color = $HHSC_config.HHSC_config.theme_color;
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
    t.color = $HHSC_config.HHSC_config.theme_color;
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
    var u = cc.fadeTo(1, 0);
    var d = cc.callFunc(function () {
      i.popTip.active = false;
    });
    this.popTip.stopAllActions();
    this.popTip.runAction(cc.sequence(l, a, s, u, d));
  };
  _ctor.prototype.screenStopClick = function (e) {
    if (!this.isFuNiu) {
      this.curGameState == s.roll && (this.needQuickStop = true);
      var t = e.getLocationX();
      var i = e.getLocationY();
      var o = this.node.convertToNodeSpaceAR(cc.v2(t, i));
      this.pointAni.active = true;
      this.pointAni.opacity = 255;
      this.pointAni.x = o.x;
      this.pointAni.y = o.y;
      this.pointAni.getComponent(sp.Skeleton).setAnimation(0, "animation", false);
    }
  };
  _ctor.prototype.screenMulClick = function (e) {
    if (this.curGameState == s.ready && !this.isAutoRoll) {
      var t = e.getLocationX();
      var i = e.getLocationY();
      var o = this.rollNode.convertToWorldSpaceAR(cc.v2(0, 0));
      var n = (cc.winSize.width - $HHSC_config.HHSC_config.gw * $HHSC_config.HHSC_config.w) / 2;
      if (!(i < o.y + $HHSC_config.HHSC_config.gh || i > o.y + $HHSC_config.HHSC_config.gh * ($HHSC_config.HHSC_config.h + 1) || t < n || t > cc.winSize.width - n)) {
        gAudio.playSound("sound/symbol_point", _);
        var r = Math.floor((t - n) / $HHSC_config.HHSC_config.gw);
        var c = r <= 1 ? "right" : "left";
        var l = Math.floor((i - o.y) / $HHSC_config.HHSC_config.gh);
        var a = this.rollNode.children[r].getChildByName("" + l).getComponent($HHSC_item.HHSC_item).cardType;
        var u = "info_";
        u += c;
        var d = this.itemInfoView.getChildByName("bg");
        for (var p = 0; p < this.itemInfoView.childrenCount; ++p) {
          var h = this.itemInfoView.children[p];
          "bg" != h.name && (h.active = false);
        }
        if (!d.active) {
          d.active = true;
          d.opacity = 0;
          var g = cc.fadeTo(.15, 130);
          d.stopAllActions();
          d.runAction(g);
        }
        var v = this.itemInfoView.getChildByName(u);
        v.active = true;
        var y = Object.keys($HHSC_config.HHSC_config.item_mul[a]);
        for (p = 0; p < y.length; ++p) {
          var C = y[p];
          v.getChildByName("count" + (y.length - p)).getComponent(cc.Label).string = C;
          v.getChildByName("mul" + (y.length - p)).getComponent(cc.Label).string = $HHSC_config.HHSC_config.item_mul[a][Number(C)];
        }
        var S = v.getChildByName("card").getComponent($HHSC_item.HHSC_item);
        var b = "right" == c ? $HHSC_config.HHSC_config.gw / 2 + 15 : -$HHSC_config.HHSC_config.gw / 2 - 15;
        S.node.x = b;
        S.node.y = 0;
        S.reset();
        S.setType(a);
        S.playWinAnim();
        b = "right" == c ? -15 : $HHSC_config.HHSC_config.gw + 15;
        var H = r * $HHSC_config.HHSC_config.gw + n + b;
        var B = (l + 1) * $HHSC_config.HHSC_config.gh + o.y - $HHSC_config.HHSC_config.gh / 2;
        var A = this.itemInfoView.convertToNodeSpaceAR(cc.v2(H, B));
        v.x = A.x;
        v.y = A.y;
        var w = cc.fadeTo(.15, 255);
        v.opacity = 0;
        v.stopAllActions();
        v.runAction(w);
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
      var r = cc.sequence(o, n);
      i.stopAllActions();
      i.runAction(r);
    };
    var t = this;
    for (var i = 0; i < this.itemInfoView.childrenCount; ++i) {
      e(i);
    }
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
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winGoldAnim", undefined);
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
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "tiger1", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "tiger2", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "getwild", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "lineIDNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "lineNode", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "itemin", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "x10ani", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "lightani", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "light2ani", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "midliziani", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "midlightani", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "bigitemani", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "bigitemlightani", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "bigitemmask", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "cardFrame", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($GameBase.GameBase);
exports.HHSC_main = exp_HHSC_main;