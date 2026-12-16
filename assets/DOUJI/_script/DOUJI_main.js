var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DOUJI_main = undefined;
var l;
var s;
var d;
var $Events = require("Events");
var $GoldRoll = require("GoldRoll");
var $DOUJI_BigWin = require("DOUJI_BigWin");
var $DOUJI_config = require("DOUJI_config");
var $DOUJI_item = require("DOUJI_item");
var $DOUJI_data = require("DOUJI_data");
var $DOUJI_recordMap = require("DOUJI_recordMap");
var $DOUJI_recordItem = require("DOUJI_recordItem");
var $GameBase = require("GameBase");
var cc__decorator = cc._decorator;
var ccp_ccclass = cc__decorator.ccclass;
var ccp_property = cc__decorator.property;
(function (e) {
  e[e.bag = 1] = "bag";
  e[e.bet = 2] = "bet";
  e[e.get = 3] = "get";
})(l || (l = {}));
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
var S = $DOUJI_config.DOUJI_config.bundleName;
var exp_DOUJI_main = function (e) {
  function _ctor() {
    var t = null !== e && e.apply(this, arguments) || this;
    t.rollNode = null;
    t.resultNode = null;
    t.goldInfo = null;
    t.menuBtns = null;
    t.optBtns = null;
    t.speedMask = null;
    t.rollItem = null;
    t.rollBtn = null;
    t.rewardMask = null;
    t.speedAnim = null;
    t.freeView = null;
    t.freeResult = null;
    t.mulView = null;
    t.freeTopPar = null;
    t.bgLight = null;
    t.winGoldAnim = null;
    t.freeBottomCount = null;
    t.cocks = null;
    t.midTips = null;
    t.winCount = null;
    t.autoBtn = null;
    t.soundSmallTip = null;
    t.popTip = null;
    t.screenBtn = null;
    t.bigWinPrefab = null;
    t.itemInfoView = null;
    t.freeAgain = null;
    t.netTip = null;
    t.recordMap = null;
    t.recordItem = null;
    t.betDetail = null;
    t.light1 = null;
    t.light2 = null;
    t.testServer = new $DOUJI_data.DOUJI_data();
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
    t.rollSpeedIndex = [];
    t.checkFree = false;
    t.lineCount = 0;
    t.btnState = d.idle;
    t.mulIndex = 1;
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
    t.soundIndex = 1;
    t.soundDelay = 8;
    t.curSoundDelay = 4;
    t.isSpeed = false;
    t.preSpeed = false;
    t.needQuickStop = false;
    t.allOnRoll = false;
    t.bigWinView = null;
    t.preData = null;
    t.continousClick = false;
    t.isSpeedBegin = false;
    t.freeTotalGet = 0;
    t.onPlayLongAnim = false;
    t.node_y = [];
    t.betCountScale = {};
    t.isReview = 0;
    t.anidx = 0;
    t.checkFree2 = false;
    t.roomInfo = null;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.roomInfo = gPlayer.getInfo("roomInfo");
    this.setThemeColor($DOUJI_config.DOUJI_config.theme_color);
  };
  _ctor.prototype.init = function () {
    var e = this.testServer;
    this.testServer.initEvent();
    var t = e.first_map;
    this.lineCount = $DOUJI_config.DOUJI_config.h + e.showOther;
    this.createRollView(this.rollNode, t);
    this.createRollView(this.resultNode, t);
    this.setThemeColor($DOUJI_config.DOUJI_config.theme_color);
    this.setGoldColor("roll_stop");
    this.showBtns("opt", false);
    this.setGoldNum(l.get, 0);
    this.rollNode.active = true;
    this.rollBtn.node.active = true;
    this.onBtnAction = false;
    this.rewardMask.active = false;
    this.speedMask.active = true;
    this.resultNode.active = true;
    this.freeView.active = false;
    this.checkFree = false;
    this.checkFree2 = false;
    this.enableResultNode(false);
    this.setMulNum(1, false);
    this.freeResult.active = false;
    this.light1.node.active = false;
    this.light2.node.active = false;
    this.bgLight.node.active = false;
    this.freeTopPar.node.active = false;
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
    var i = o ? "sound" : "ic_soundoff";
    gHelper.loadPic("texture/common/icons/" + i, this.menuBtns.getChildByName("sound").getChildByName("btn"));
    this.initItemInfoView();
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnRoll, this);
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveRoll, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnAuto, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveAuto, this);
  };
  _ctor.prototype.start = function () {
    var e = this;
    gEvent.on($Events.GameEvent.UPD_USER, this.updateUserInfo, this);
    this.preData = gPlayer.getInfo("roomInfo");
    if (this.preData.free) {
      gAudio.playMusic("sound/bgm_fs", S);
    } else {
      gAudio.playMusic("sound/bgm_mg", S);
    }
    var t = this.testServer;
    this.preData && this.preData.map && this.preData.map.length > 0 && t.initFirstMap(this.preData.map[this.preData.map.length - 1]);
    this.init();
    if (this.preData.free) {
      this.btnState = d.gray;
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
      this.goldInfo.getChildByName("bet").y = -40;
      this.goldInfo.getChildByName("reward").y = -40;
      this.goldInfo.getChildByName("gold").y = -40;
      this.setBgType("free");
      this.setFreeTime(this.freeCount);
      this.mulIndex = this.preData.map_double;
      this.setMulNum(this.preData.map_double, false);
    } else {
      this.setBgType("normal");
    }
    this.initBetPanel();
    this.cocks.setCompleteListener(function () {
      var t = ["", "", "", "2", "", "", "", "3"];
      e.cocks.setAnimation(0, "idle" + t[e.anidx++ % t.length], false);
    });
  };
  _ctor.prototype.updateUserInfo = function (e) {
    console.log("更新玩家信息", e);
    this.myGold = e.gold;
    this.setGoldNum(l.bag, this.myGold);
  };
  _ctor.prototype.initBetPanel = function () {
    var e = this;
    this.curGameState = s.wait;
    this.testServer.betPanel(function (t) {
      console.log("房间信息:", t);
      e.curGameState = s.ready;
      e.curBet = e.roomInfo.curdouble * e.roomInfo.curgrade * e.roomInfo.base_arr[0];
      e.setGoldNum(l.bet, e.curBet);
      e.myGold = e.roomInfo.gold;
      e.setGoldNum(l.bag, e.myGold);
      if (e.isFree) {
        e.freeTotalGet = e.roomInfo.all_score;
        e.setGoldNum(l.get, e.roomInfo.all_score);
        setTimeout(function () {
          e.freeCount--;
          e.setFreeTime(e.freeCount);
          e.rollBegin();
        }, 1e3);
      } else {
        e.setGoldNum(l.get, 0);
      }
    });
  };
  _ctor.prototype.createRollView = function (e, t) {
    var o = $DOUJI_config.DOUJI_config;
    for (var i = 0; i < o.w; ++i) {
      this.rollTopIndex[i] = this.lineCount - 1;
      this.rollStopIndex[i] = false;
      this.rollCircle[i] = 0;
      this.rollOnStop[i] = false;
      this.rollSpeedIndex[i] = false;
      this.rollOnSpeed[i] = false;
      this.rollMoveSpeed[i] = 57;
      this.rollTotalCircle[i] = 4;
      var n = e.getChildByName(i.toString());
      for (var r = 0; r < this.lineCount; ++r) {
        var c = cc.instantiate(this.rollItem);
        c.parent = n;
        c.x = 0;
        c.y = r * o.gh + o.gh / 2;
        c.zIndex = this.lineCount - r - 1;
        c.name = "" + r;
        var a = c.getComponent($DOUJI_item.DOUJI_item);
        if (r < t[i].length) {
          a.setType(t[i][r]);
        } else {
          a.randomType(false);
        }
        a.cardType >= $DOUJI_config.DOUJI_config.item_type.it_scatter && (c.zIndex = 99);
      }
    }
  };
  _ctor.prototype.initItemInfoView = function () {
    for (var e = 0; e < this.itemInfoView.childrenCount; ++e) {
      var t = this.itemInfoView.children[e];
      t.active = false;
      t.opacity = 0;
      if (e > 0) {
        var o = cc.instantiate(this.rollItem);
        o.name = "card";
        o.parent = t;
      }
    }
  };
  _ctor.prototype.dealSpeedRollIndex = function () {
    if (!this.isSpeed || this.isFree) {
      var e = this.testServer.resultMap[this.resultStep];
      this.checkFree = false;
      var t = 0;
      var o = e.length;
      for (c = 0; c < e.length - 1; ++c) {
        var i = e[c];
        var n = false;
        for (var r = 1; r < i.length; ++r) {
          if (i[r] == $DOUJI_config.DOUJI_config.item_type.it_scatter && ++t >= 2) {
            o = c + 1;
            n = true;
            break;
          }
        }
        if (n) {
          break;
        }
      }
      for (c = 0; c < e.length; ++c) {
        n = c >= o;
        this.rollSpeedIndex[c] = n;
        n && (this.checkFree = true);
      }
    } else {
      for (var c = 0; c < $DOUJI_config.DOUJI_config.w; ++c) {
        this.rollSpeedIndex[c] = false;
      }
      this.checkFree = false;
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
    t && e.getComponent(sp.Skeleton).setAnimation(0, "zidong-idle", true);
  };
  _ctor.prototype.mouseLeaveAuto = function () {
    this.autoBtn.node.getChildByName("mouse_on").active = false;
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
              this.isAutoRoll || gAudio.playSound("sound/spinBtn", S);
              t = this.testServer;
              o = this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string;
              this.curBet = Number(o) * t.goldRate;
              console.log("请求转动:::", this.myGold, typeof this.myGold, this.curBet, typeof this.curBet);
              if (Number(this.myGold) < Number(this.curBet) && !this.isFree) {
                return this.showTips("钱包余额不足", "bag"), this.curGameState = s.ready, this.btnState = d.idle, this.rollBtn.interactable = true, this.autoCount > 0 && this.autoStopClick(), [2];
              } else {
                return this.isFree || (this.mulIndex = 1, this.setMulNum(1)), [4, t.newResult(this.curBet, function () {
                  i.curGameState = s.roll;
                  if (!i.isFree) {
                    i.myGold -= i.curBet;
                    i.setGoldNum(l.bag, i.myGold);
                  }
                  var e = i.isSpeed && !i.isFree ? 0 : .12;
                  for (var t = 0; t < $DOUJI_config.DOUJI_config.w; ++t) {
                    i.rollTopIndex[t] = i.lineCount - 1;
                    i.rollStopIndex[t] = false;
                    i.rollCircle[t] = i.isSpeed && !i.isFree ? i.rollTotalCircle[t] - 2 : 0;
                    i.rollOnStop[t] = false;
                    i.rollSpeedIndex[t] = false;
                    i.rollOnSpeed[t] = false;
                    i.rollMoveSpeed[t] = i.isSpeed && !i.isFree ? 90 : 59;
                    var o = i.rollNode.children[t];
                    var n = t * e;
                    var r = function (e) {
                      var t = o.getChildByName(e.toString());
                      var i = cc.delayTime(n);
                      var r = cc.moveBy(.12, cc.v2(0, 40)).easing(cc.easeOut(1));
                      var c = cc.callFunc(function () {
                        t.getComponent($DOUJI_item.DOUJI_item).reset();
                        t.getComponent($DOUJI_item.DOUJI_item).setBlur(true);
                        t.stopAllActions();
                      });
                      var a = cc.sequence(i, r, c);
                      t.stopAllActions();
                      t.runAction(a);
                    };
                    for (var c = 0; c < o.childrenCount; ++c) {
                      r(c);
                    }
                    var a = n + .12;
                    var u = cc.delayTime(a);
                    var p = cc.callFunc(function () {
                      i.rollIndex++;
                      i.rollIndex == $DOUJI_config.DOUJI_config.w && (i.allOnRoll = true);
                    });
                    o.stopAllActions();
                    o.runAction(cc.sequence(u, p));
                  }
                  i.rollNode.active = true;
                  i.rollIndex = 0;
                  i.resultStep = 0;
                  i.enableResultNode(false);
                  i.dealSpeedRollIndex();
                  i.btnState = d.roll;
                  i.isAutoRoll || i.playBtnStartAnim();
                  var h = function () {
                    i.winCount.active = false;
                    i.winGoldAnim.active = false;
                    i.midTips.active = true;
                    i.randomTipShowIndex();
                    i.playMidTips();
                  };
                  if (!i.midTips.active) {
                    var f = i.winGoldAnim.getChildByName("bg");
                    if (i.winGoldAnim.active && f.active) {
                      var y = cc.fadeTo(.3, 0);
                      var v = cc.callFunc(function () {
                        f.active = false;
                        h();
                      });
                      f.stopAllActions();
                      f.runAction(cc.sequence(y, v));
                    } else {
                      h();
                    }
                  }
                  i.isFree || i.setGoldNum(l.get, 0);
                  i.itemInfoView.getChildByName("bg").active && i.screenMulFade();
                  i.preSpeed = i.isSpeed && !i.isFree;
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
    for (var e = 0; e < $DOUJI_config.DOUJI_config.w; ++e) {
      var t = this.rollNode.children[e];
      var o = this.resultNode.children[e];
      for (var i = 0; i < this.lineCount; ++i) {
        var n = t.getChildByName(i.toString());
        n.y = i * $DOUJI_config.DOUJI_config.gh + $DOUJI_config.DOUJI_config.gh / 2;
        n.zIndex = this.lineCount - i - 1;
        n.stopAllActions();
        n.getComponent($DOUJI_item.DOUJI_item).setBlur(false);
        n.getComponent($DOUJI_item.DOUJI_item).cardType >= $DOUJI_config.DOUJI_config.item_type.it_scatter && (n.zIndex = 99);
        var r = o.getChildByName(i.toString());
        r.y = i * $DOUJI_config.DOUJI_config.gh + $DOUJI_config.DOUJI_config.gh / 2;
        r.zIndex = this.lineCount - i - 1;
      }
    }
  };
  _ctor.prototype.quickStop = function () {
    if (!(this.isSpeed && !this.isFree || this.isFree)) {
      gAudio.playSound("sound/reeslstopQuick", S);
      this.showSpeedShineAndSlogan(false);
      this.setResult();
      this.rollEnd();
    }
  };
  _ctor.prototype.addTopMul = function () {
    if (this.isFree) {
      this.mulIndex += 2;
    } else {
      this.mulIndex++;
    }
  };
  _ctor.prototype.setMulNum = function (e, t) {
    var o = this;
    undefined === t && (t = true);
    if (e) {
      e = Math.max(1, e);
      if (this.firstFree) {
        this.mulView.string = "x2";
        return void (this.mulView.node.opacity = 255);
      }
      var i = "x" + e;
      this.mulView.string = i;
      this.mulView.node.opacity = "1" == this.mulView.string.slice(-1) ? 125 : 255;
      t && 1 != e && this.scheduleOnce(function () {
        gAudio.playSound("sound/multiNumber0" + Math.max(o.mulIndex, 5).toString(), S);
        cc.tween(o.mulView.node).call(function () {
          o.mulView.node.scale = 0;
          o.mulView.node.opacity = 0;
        }).to(.3, {
          opacity: 255,
          scale: 1
        }).start();
        o.mulView.node.parent.getChildByName("bs").getComponent(sp.Skeleton).setAnimation(0, "animation", false);
      }, .3);
    }
  };
  _ctor.prototype.playTopMulAnim = function () {
    var e = this;
    var t = this.isFree ? this.mulIndex / 2 : this.mulIndex;
    t = t > 5 ? 5 : t;
    gAudio.playSound("sound/multiNumber0" + t.toString(), S);
    this.cocks.setAnimation(0, "clash", false);
    this.cocks.setCompleteListener(function () {
      var t = ["", "", "", "2", "", "", "", "3"];
      e.cocks.setAnimation(0, "idle" + t[e.anidx++ % t.length], false);
    });
  };
  _ctor.prototype.updateBtnState = function () {
    var e = d;
    var t = this.rollBtn.node.getChildByName("arrow");
    var o = this.rollBtn.node.getChildByName("arrow_gray");
    var i = this.rollBtn.node.getChildByName("arrow_blur");
    var n = this.rollBtn.node.getChildByName("arrow_blur_gray");
    t.active = o.active = i.active = n.active = false;
    var r = 0;
    if (this.btnState == e.idle) {
      r = 1.5;
      t.active = true;
      this.setOptBtnEnable(true);
      this.setGoldColor("roll_stop");
    } else if (this.btnState == e.roll) {
      r = 13;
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
    t.angle -= r;
    o.angle -= r;
    i.angle -= r;
    n.angle -= r;
  };
  _ctor.prototype.updateSoundEffect = function (e) {
    if (this.curGameState == s.ready) {
      this.curSoundDelay += e;
      if (this.curSoundDelay > this.soundDelay) {
        this.curSoundDelay = 0;
        this.soundIndex++;
        this.soundIndex > 12 && (this.soundIndex = 1);
      }
    }
  };
  _ctor.prototype.playBtnStartAnim = function () {
    var e = this.rollBtn.node.getChildByName("start_anim");
    e.active = true;
    var t = e.getComponent(sp.Skeleton);
    t.setAnimation(0, "dianji", false);
    t.setCompleteListener(function () {
      t.setCompleteListener(null);
      e.active = false;
    });
  };
  _ctor.prototype.itemStopAction = function (e) {
    var t = this;
    if (!this.rollOnStop[e]) {
      var o = this.rollSpeedIndex[e];
      this.rollOnStop[e] = true;
      if (this.preSpeed) {
        e == $DOUJI_config.DOUJI_config.w - 1 && gAudio.playSound("sound/reeslstopQuick", S);
      } else if (o) {
        $DOUJI_config.DOUJI_config.w;
        gAudio.playSound("sound/reeslstopNormal", S);
      } else {
        gAudio.playSound("sound/reeslstopNormal", S);
      }
      var i = false;
      if (e < $DOUJI_config.DOUJI_config.w - 1) {
        var n = e + 1;
        this.rollSpeedIndex[n] && (i = true);
      }
      if (i) {
        gAudio.playSound("sound/fastspin", S);
        n = e + 1;
        this.enableSpeedAnim(n, true);
        this.showSpeedShineAndSlogan(true);
        this.rollOnSpeed[n] = true;
        var r = 7;
        this.rollTopIndex[n] > 4 && (r = 8);
        this.rollCircle[n] -= r;
        this.rollStopIndex[n] = false;
        var c = this.rollNode.children[n];
        for (var a = 0; a < c.childrenCount; ++a) {
          c.getChildByName(a.toString()).getComponent($DOUJI_item.DOUJI_item).setBlur(false);
        }
      }
      var l = o ? .2 : .1;
      var s = this.rollNode.children[e];
      var d = function (n) {
        var r = s.getChildByName(n.toString());
        r.zIndex = u.lineCount - n - 1;
        var c = r.getComponent($DOUJI_item.DOUJI_item);
        var a = n * $DOUJI_config.DOUJI_config.gh + $DOUJI_config.DOUJI_config.gh / 2;
        o || (r.y = a);
        c.cardType >= $DOUJI_config.DOUJI_config.item_type.it_scatter && (r.zIndex = 99);
        var d = function () {
          var a;
          var l;
          var s = e == $DOUJI_config.DOUJI_config.w - 1;
          r.getComponent($DOUJI_item.DOUJI_item).setBlur(false);
          if (c.cardType >= $DOUJI_config.DOUJI_config.item_type.it_scatter) {
            r.active = false;
            (a = t.resultNode.children[e].getChildByName(n.toString())).active = true;
            (l = a.getComponent($DOUJI_item.DOUJI_item)).setType(c.cardType);
          }
          if (n > 0 && n < t.lineCount) {
            if (c.cardType == $DOUJI_config.DOUJI_config.item_type.it_scatter) {
              gAudio.playSound("sound/symScatter", S);
              if (t.checkFree) {
                if (!s) {
                  r.active = false;
                  (a = t.resultNode.children[e].getChildByName(n.toString())).active = true;
                  (l = a.getComponent($DOUJI_item.DOUJI_item)).setType(c.cardType);
                  l.playScatterAnim(2);
                }
              } else {
                c.playSpawnAnim();
              }
            } else if (c.cardType >= $DOUJI_config.DOUJI_config.item_type.it_wild) {
              gAudio.playSound("sound/symWild", S);
              c.playSpawnAnim();
            } else {
              c.playSpawnAnim();
            }
          }
          if (n == t.lineCount - 1) {
            if (o) {
              !s && t.enableSpeedMask(e, true);
              t.enableSpeedAnim(e, false);
              s && t.showSpeedShineAndSlogan(false);
              t.rollOnSpeed[e] = false;
            } else if (i) {
              for (var d = e; d >= 0; --d) {
                t.enableSpeedMask(d, true);
              }
            }
            s && t.rollEnd();
          }
        };
        if (u.preSpeed) {
          d();
        } else {
          var p = cc.moveTo(.1, cc.v2(r.x, r.y + 20));
          var h = cc.callFunc(function () {
            r.getComponent($DOUJI_item.DOUJI_item).setBlur(false);
          });
          var f = cc.moveTo(l, cc.v2(r.x, a));
          var y = cc.callFunc(function () {
            d();
          });
          var v = [p, h, f, y];
          o && (v = [f, y]);
          r.runAction(cc.sequence(v));
        }
      };
      var u = this;
      for (var p = 0; p < this.lineCount; ++p) {
        d(p);
      }
    }
  };
  _ctor.prototype.enableSpeedAnim = function (e, t) {
    this.speedAnim.children[e].active = t;
    var o = this.speedAnim.children[e].getComponent(sp.Skeleton);
    if (t) {
      if (0 == e || e == $DOUJI_config.DOUJI_config.w - 1) {
        o.setAnimation(0, "jiasu_loop_2", true);
      } else {
        o.setAnimation(0, "jiasu_loop_1", true);
      }
    }
  };
  _ctor.prototype.showSpeedShineAndSlogan = function (e) {
    this.bgLight.node.active = e;
    e && this.bgLight.setAnimation(0, "sxg_loop", true);
    var t = cc.find("bottom_tip/tip/oneMoreScattre", this.node);
    t.active = e;
    t.stopAllActions();
    t.runAction(cc.repeatForever(cc.sequence(cc.delayTime(1), cc.scaleTo(.15, 1.3), cc.scaleTo(.15, 1))));
    cc.find("bottom_tip/tip/run", this.node).active = !e;
  };
  _ctor.prototype.showBaitAndSlogan = function (e) {
    cc.find("bottom_tip/tip/stay5rd", this.node).active = e;
    cc.find("bottom_tip/tip/run", this.node).active = !e;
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
        var r = this.rollMoveSpeed[i];
        if (!this.rollOnStop[i]) {
          for (var c = 0; c < n.childrenCount; ++c) {
            (l = n.getChildByName(c.toString())).y -= r;
            var a = $DOUJI_config.DOUJI_config.gh / 2 - 40;
            if (l.y < a) {
              if (this.rollStopIndex[i] && 0 == c) {
                if (i <= o) {
                  this.itemStopAction(i);
                  break;
                }
                t[i] = l;
              } else {
                t[i] = l;
              }
            }
          }
        }
      }
      for (i = 0; i < this.rollIndex; ++i) {
        if (t[i]) {
          n = this.rollNode.children[i];
          var l;
          var d = this.rollTopIndex[i];
          var u = n.getChildByName(d.toString());
          (l = t[i]).y = u.y + $DOUJI_config.DOUJI_config.gh;
          l.zIndex = u.zIndex - 1;
          var p = l.getComponent($DOUJI_item.DOUJI_item);
          if (++d > n.childrenCount - 1) {
            d = 0;
            if (!this.rollStopIndex[i]) {
              this.rollCircle[i]++;
              if (this.rollCircle[i] >= this.rollTotalCircle[i]) {
                this.rollStopIndex[i] = true;
                this.onPlayLongAnim && (this.rollStopIndex[i] = false);
              }
            }
          }
          this.rollTopIndex[i] = d;
          if (this.rollStopIndex[i] && d >= 0 && d < $DOUJI_config.DOUJI_config.h + this.testServer.showOther) {
            var h = this.testServer.resultMap[this.resultStep][i][d];
            if (i > o) {
              p.randomType();
            } else {
              p.setType(h);
            }
          } else {
            p.randomType();
          }
        }
      }
      for (i = 0; i < this.rollOnSpeed.length; ++i) {
        if (this.rollOnSpeed[i]) {
          this.rollMoveSpeed[i] -= .335;
          this.rollMoveSpeed[i] < 6 && (this.rollMoveSpeed[i] = 6);
        }
      }
    }
    this.updateBtnState();
    this.updateSoundEffect(e);
    this.checkQuickStop();
  };
  _ctor.prototype.checkQuickStop = function () {
    this.onPlayLongAnim || this.needQuickStop && this.allOnRoll && this.curGameState == s.roll && this.quickStop();
  };
  _ctor.prototype.showFreeView = function (e) {
    var t = this;
    gAudio.playMusic("sound/bgm_fs", S);
    gAudio.playSound("sound/fsLoading", S);
    this.freeView.active = true;
    var o = this.freeView.getChildByName("prog");
    o.opacity = 0;
    var i = cc.fadeTo(0, 255);
    var n = this.freeView.getChildByName("sure");
    n.active = false;
    var r = this.freeView.getChildByName("btn_anim");
    r.active = false;
    r.scale = 1;
    var c = cc.callFunc(function () {
      o.getComponent(cc.Label).string = "0%";
      cc.tween(o).delay(2).to(.1, {
        opacity: 255
      }).delay(gHelper.randomFloat(.2, 1.2000000000000002)).call(function () {
        o.getComponent(cc.Label).string = "75%";
      }).delay(gHelper.randomFloat(.1, 0.6000000000000001)).call(function () {
        o.getComponent(cc.Label).string = "100%";
      }).delay(.3).to(.2, {
        opacity: 0
      }).call(function () {
        r.active = true;
        r.scale = 1;
        n.active = true;
        var e = r.getComponent(sp.Skeleton);
        e.setAnimation(0, "button-start", false);
        e.setCompleteListener(function () {
          e.setCompleteListener(null);
          e.setAnimation(0, "button-loop", true);
        });
      }).start();
      t.freeBottomCount.active = true;
      t.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = e.toString();
      t.freeBottomCount.getChildByName("count").active = true;
      t.freeBottomCount.getChildByName("remaining_fs").active = true;
      t.freeBottomCount.getChildByName("last_fs").active = false;
      t.rollBtn.node.active = false;
      t.autoBtn.node.active = false;
      t.optBtns.active = false;
      t.setBgType("free");
    });
    var a = cc.delayTime(8);
    var l = cc.callFunc(function () {
      t.freeSureBtnCall();
    });
    var s = cc.sequence(i, c, a, l);
    this.freeView.stopAllActions();
    this.freeView.runAction(s);
    this.goldInfo.getChildByName("bet").y = -40;
    this.goldInfo.getChildByName("reward").y = -40;
    this.goldInfo.getChildByName("gold").y = -40;
    this.freeView.getChildByName("bg_anim").getComponent(sp.Skeleton).setAnimation(0, "mianfei-jiemian", false);
    this.freeView.getChildByName("count").getComponent(cc.Label).string = e.toString();
  };
  _ctor.prototype.setBgType = function (e) {
    var t = "free" == e;
    var o = this.node.getChildByName("top");
    o.getChildByName("bottom_bg").active = !t;
    o.getChildByName("bottom_fs").active = t;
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
  _ctor.prototype.freeSureBtnCall = function () {
    var e = this;
    if (!this.onFreeFade) {
      gAudio.playSound("sound/uiBtn", S);
      this.onFreeFade = true;
      var t = this.freeView.getChildByName("btn_anim").getComponent(sp.Skeleton);
      t.setAnimation(0, "button-dianji", false);
      t.setCompleteListener(function () {
        var o = cc.fadeTo(.1, 0);
        var i = cc.callFunc(function () {
          e.freeView.active = false;
          e.onFreeFade = false;
          e.firstFree = false;
          e.freeCount--;
          e.setFreeTime(e.freeCount);
          e.curGameState = s.ready;
          e.rollBegin();
          e.introFreeAct();
        });
        e.freeView.stopAllActions();
        e.freeView.runAction(cc.sequence(o, i));
        t.setCompleteListener(null);
      });
    }
  };
  _ctor.prototype.introFreeAct = function () {
    var e;
    var t = this;
    this.light1.node.active = true;
    this.light2.node.active = true;
    this.light1.setAnimation(0, "sxg_loop", true);
    this.light2.setAnimation(0, "sxg_loop", true);
    var o = cc.find("mid/freeAnim", this.node);
    o.active = true;
    this.onPlayLongAnim = true;
    this.scheduleOnce(function () {
      t.showBaitAndSlogan(true);
    }, .5);
    this.scheduleOnce(function () {
      t.showBaitAndSlogan(false);
      t.onPlayLongAnim = false;
      o.active = false;
      t.light1.node.active = false;
      t.light2.node.active = false;
    }, 10);
    var i = $DOUJI_config.DOUJI_config.gh * $DOUJI_config.DOUJI_config.h * 2;
    var n = [];
    var r = [];
    var c = Array.from({
      length: 20
    }, function (e, t) {
      return t;
    });
    for (var a = c.length - 1; a >= c.length - 9; a--) {
      var l = Math.floor(Math.random() * (a + 1));
      e = [c[l], c[a]];
      c[a] = e[0];
      c[l] = e[1];
    }
    n = n.concat(c.slice(c.length - 9));
    var s = 0;
    var d = function (e) {
      r[e] = cc.instantiate(o.getChildByName("bait"));
      cc.tween(r[e]).delay(1).repeat(3, cc.tween().call(function () {
        var c = t.resultNode.children[Math.floor(n[s] / 5) + 1];
        var a = n[s] % 5;
        var l = c.getChildByName((a + 1).toString());
        var d = c.convertToWorldSpaceAR(cc.v2(0, l.y));
        var u = o.convertToNodeSpaceAR(d);
        r[e].parent = o;
        r[e].position = u.add(cc.v2(0, i));
        s++;
      }).by(.5, {
        position: cc.v2(0, -i)
      }).call(function () {
        r[e].getChildByName("blink").getComponent(sp.Skeleton).setAnimation(0, "animation", false);
      }).delay(2).by(.5, {
        position: cc.v2(0, -i)
      })).removeSelf().start();
    };
    for (var u = 0; u < 3; u++) {
      d(u);
    }
  };
  _ctor.prototype.resultSureBtnCall = function (e) {
    var t = this;
    if (!this.onResultFade) {
      this.onResultFade = true;
      var o = this.freeResult.getChildByName("btn_anim");
      if (e <= 0) {
        o.active = false;
        var i = cc.fadeTo(.01, 0);
        var n = cc.callFunc(function () {
          t.freeResult.active = false;
          t.onResultFade = false;
          t.onFreeResult = false;
          t.firstFree = false;
          t.isFree = false;
          t.freeCount = 0;
          t.showWinCount("total", t.freeTotalGet, function () {
            t.freeTotalGet = 0;
            if (t.autoCount > 0) {
              t.enableAutoBtnAnim(true);
              t.isAutoRoll = true;
              t.autoCount--;
              t.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = t.autoCount.toString();
              t.rollBegin();
            }
          }, true, true);
        });
        this.freeResult.stopAllActions();
        this.freeResult.runAction(cc.sequence(i, n));
      } else {
        gAudio.playSound("sound/uiBtn", S);
        var r = o.getComponent(sp.Skeleton);
        r.setAnimation(0, "button-dianji", false);
        r.setCompleteListener(function () {
          var e = cc.fadeTo(.1, 0);
          var o = cc.callFunc(function () {
            t.freeResult.active = false;
            t.onResultFade = false;
            t.onFreeResult = false;
            t.firstFree = false;
            t.isFree = false;
            t.freeCount = 0;
            t.showWinCount("total", t.freeTotalGet, function () {
              t.freeTotalGet = 0;
              if (t.autoCount > 0) {
                t.enableAutoBtnAnim(true);
                t.isAutoRoll = true;
                t.autoCount--;
                t.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = t.autoCount.toString();
                t.rollBegin();
              }
            }, true, true);
          });
          t.freeResult.stopAllActions();
          t.freeResult.runAction(cc.sequence(e, o));
          r.setCompleteListener(null);
        });
      }
    }
  };
  _ctor.prototype.setResult = function (e) {
    undefined === e && (e = true);
    var t = this.testServer;
    var o = t.resultMap[this.resultStep];
    for (var i = 0; i < $DOUJI_config.DOUJI_config.w; ++i) {
      var n = this.rollNode.children[i];
      var r = this.resultNode.children[i];
      for (var c = 0; c < $DOUJI_config.DOUJI_config.h + t.showOther; ++c) {
        var a = n.getChildByName(c.toString());
        a.zIndex = this.lineCount - c - 1;
        a.active = true;
        var l = o[i][c];
        var s = a.getComponent($DOUJI_item.DOUJI_item);
        s.reset();
        s.setType(l);
        var d = r.getChildByName(c.toString());
        var u = d.getComponent($DOUJI_item.DOUJI_item);
        s.reset();
        u.setType(l);
        if (l >= $DOUJI_config.DOUJI_config.item_type.it_scatter) {
          s.playIdle();
          u.playIdle();
        } else {
          s.setAnimToNone();
          u.setAnimToNone();
        }
        if (s.cardType >= $DOUJI_config.DOUJI_config.item_type.it_scatter) {
          a.zIndex = 99;
          d.zIndex = 99;
        }
      }
    }
  };
  _ctor.prototype.enableResultNode = function (e) {
    for (var t = 0; t < $DOUJI_config.DOUJI_config.w; ++t) {
      var o = this.resultNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        var n = o.getChildByName(i.toString());
        n.active = e;
        n.getComponent($DOUJI_item.DOUJI_item).reset();
      }
    }
  };
  _ctor.prototype.enableSpecResultNode = function (e) {
    for (var t = 0; t < $DOUJI_config.DOUJI_config.w; ++t) {
      var o = this.resultNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        var n = o.getChildByName(i.toString());
        var r = n.getComponent($DOUJI_item.DOUJI_item);
        var c = this.rollNode.children[t].getChildByName(i.toString()).getComponent($DOUJI_item.DOUJI_item).cardType;
        if (c == $DOUJI_config.DOUJI_config.item_type.it_scatter) {
          if (e) {
            n.active = true;
            r.setType(c);
            r.playIdle();
          } else {
            n.active = false;
          }
        }
      }
    }
  };
  _ctor.prototype.enableRollNode = function (e) {
    for (var t = 0; t < $DOUJI_config.DOUJI_config.w; ++t) {
      var o = this.rollNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        var n = o.getChildByName(i.toString());
        n.active = e;
        var r = n.getComponent($DOUJI_item.DOUJI_item);
        e && r.cardType == $DOUJI_config.DOUJI_config.item_type.it_scatter && r.setType($DOUJI_config.DOUJI_config.item_type.it_scatter);
        e || n.getComponent($DOUJI_item.DOUJI_item).reset();
        n.zIndex = this.lineCount - i - 1;
        r.cardType >= $DOUJI_config.DOUJI_config.item_type.it_scatter && (n.zIndex = 99);
      }
    }
  };
  _ctor.prototype.rollEnd = function () {
    var e = this;
    this.resetRoll();
    this.curSoundDelay = 4;
    this.soundIndex = 1;
    gAudio.stopSound("sound/fastspin");
    console.log("所有转动完成");
    this.enableResultNode(false);
    this.enableRollNode(true);
    this.enableSpeedMask(-1, false);
    for (var t = 0; t < this.speedAnim.childrenCount; ++t) {
      this.speedAnim.children[t].active = false;
    }
    this.curGameState = s.remove;
    this.allOnRoll = false;
    this.needQuickStop = false;
    this.node.stopAllActions();
    this.btnState = d.gray;
    var o = cc.delayTime(this.testServer.removeMap.length > 0 ? .2 : 0);
    var i = cc.callFunc(function () {
      e.checkRemove(e.resultStep, function () {
        cc.log("所有消除完成！");
        e.showResult();
      });
    });
    this.node.runAction(cc.sequence(o, i));
  };
  _ctor.prototype.showResult = function (e) {
    var t = this;
    undefined === e && (e = false);
    this.enableSpecResultNode(true);
    this.curGameState = s.result;
    var o = function () {
      t.curLevel = 1;
      t.testServer.clear();
      if (t.firstFree) {
        console.log("------：：第一次中免费");
        t.showFirstFreeHuAnim(function () {
          t.freeTotalGet = 0;
          t.showFreeView(t.freeCount);
          t.mulIndex = 2;
          t.setMulNum(2);
        });
      } else if (t.isFree) {
        if (t.freeCount > 0) {
          console.log("------：：免费继续");
          t.curGameState = s.ready;
          t.freeCount--;
          t.setFreeTime(t.freeCount);
          t.rollBegin();
        } else {
          console.log("------：：免费结算");
          t.scheduleOnce(function () {
            t.showFreeResult(t.freeTotalGet);
          }, .5);
        }
      } else {
        t.curGameState = s.ready;
        if (t.autoCount > 0) {
          console.log("------：：自动");
          t.autoCount--;
          t.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = t.autoCount.toString();
          t.rollBegin();
        } else {
          console.log("------：：等待");
          t.btnState = d.idle;
          t.rollBtn.interactable = true;
          if (t.autoBtn.node.active) {
            t.isAutoRoll = false;
            t.autoStopClick();
          }
        }
      }
    };
    this.myGold = this.testServer.curResult.user_gold;
    this.setGoldNum(l.bag, this.testServer.curResult.user_gold);
    var i = this.testServer.curResult;
    var n = 0;
    if (this.isFree && i.free > this.freeCount) {
      n = i.free - this.freeCount;
      this.freeTotalCount += n;
    }
    if (i.free > 0 && !this.isFree) {
      this.isFree = true;
      this.firstFree || (this.firstFree = true);
      this.freeTotalCount = i.free;
    }
    var r = this.freeCount;
    this.freeCount = i.free;
    console.log("免费信息:", r, n, i.free);
    var c = this.testServer.getTotalWin();
    if (c > 0) {
      this.playWinAnimPop(c, function (i) {
        gAudio.resumeMusic();
        t.showWinCount("total", c, function () {
          if (n > 0) {
            t.showFreeAgain(r, n, function () {
              o();
            });
          } else {
            t.scheduleOnce(o, .3);
          }
        }, !e, i);
      }, e);
    } else if (n > 0) {
      this.showFreeAgain(r, n, function () {
        o();
      });
    } else {
      var a = 0;
      this.isSpeed && !this.isFree && (a = .4);
      this.scheduleOnce(o, a);
    }
  };
  _ctor.prototype.showFirstFreeHuAnim = function (e) {
    for (var t = 0; t < $DOUJI_config.DOUJI_config.w; ++t) {
      var o = this.resultNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        var n = o.getChildByName(i.toString());
        var r = n.getComponent($DOUJI_item.DOUJI_item);
        if (r.cardType == $DOUJI_config.DOUJI_config.item_type.it_scatter) {
          r.playScatterAnim(1);
          var c = cc.scaleTo(.2, 1.2);
          var a = cc.scaleTo(.2, 1);
          var l = cc.delayTime(.2);
          var s = cc.scaleTo(.15, 1.05);
          var d = cc.scaleTo(.15, 1);
          var u = cc.delayTime(.2);
          var p = cc.scaleTo(.2, 1.2);
          var h = cc.scaleTo(.2, 1);
          var f = cc.delayTime(.2);
          var y = cc.scaleTo(.15, 1.05);
          var v = cc.scaleTo(.15, 1);
          n.runAction(cc.sequence(c, a, l, s, d, u, p, h, f, y, v));
        }
      }
    }
    gAudio.playSound("sound/symScatterWin", S);
    this.scheduleOnce(function () {
      e();
    }, 2);
  };
  _ctor.prototype.playWinAnimPop = function (e, t, o) {
    undefined === o && (o = false);
    if (o) {
      t(false);
    } else {
      gAudio.pauseMusic();
      this.bigWinView.getComponent($DOUJI_BigWin.DOUJI_BigWin).endListener = t;
      var i = this.testServer.goldRate;
      this.bigWinView.getComponent($DOUJI_BigWin.DOUJI_BigWin).play(e / i, this.curBet / i);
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
        var n = cc.fadeTo(.1, 160);
        i.runAction(n);
      } else if (i.active) {
        n = cc.fadeTo(.1, 0);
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
  _ctor.prototype.enableRewardMask = function (e, t) {
    undefined === t && (t = 160);
    this.rewardMask.stopAllActions();
    this.rewardMask.active = true;
    if (e) {
      this.rewardMask.opacity = 0;
      var o = cc.fadeTo(this.isSpeed && !this.isFree ? .12 : .25, t);
      this.rewardMask.runAction(o);
    } else {
      this.rewardMask.opacity = 0;
    }
  };
  _ctor.prototype.dealReadyFree = function () {
    var e = this.testServer.resultMap[this.resultStep];
    this.checkFree2 = false;
    var t = 0;
    for (var o = 0; o < e.length; ++o) {
      var i = e[o];
      for (var n = 1; n < i.length; ++n) {
        i[n] == $DOUJI_config.DOUJI_config.item_type.it_scatter && t++;
      }
    }
    this.checkFree2 = 2 == t;
  };
  _ctor.prototype.checkRemove = function (e, t) {
    var o = this;
    var i = this.testServer.removeMap[e];
    if (!i) {
      return t();
    }
    this.dealReadyFree();
    var n;
    var r;
    var c;
    var a;
    var s;
    var d;
    var u = this.isSpeed && !this.isFree;
    this.enableRewardMask(true, 130);
    $DOUJI_config.DOUJI_config.h;
    this.testServer.showOther;
    var p = [];
    var h = [];
    var f = [];
    var y = [];
    for (var v = 0; v < $DOUJI_config.DOUJI_config.w; ++v) {
      var _ = 0;
      h.push({
        line: v,
        height: 0
      });
      for (var C = 0; C < this.lineCount; ++C) {
        var b = i[v][C];
        if (Boolean(b)) {
          y.push(b);
          var B = this.rollNode.children[v].getChildByName(C.toString());
          var I = B.getComponent($DOUJI_item.DOUJI_item);
          var w = this.resultNode.children[v].getChildByName(C.toString());
          var A = w.getComponent($DOUJI_item.DOUJI_item);
          B.active = false;
          w.active = true;
          A.setType(I.cardType);
          var O = {
            result: A,
            roll: I,
            x: v,
            y: C,
            sort: _,
            gold: I.isGold
          };
          p.push(O);
          if (I.cardType <= $DOUJI_config.DOUJI_config.item_type.it_wild) {
            _++;
            C > h[v].height && (h[v].height = C);
          }
        }
      }
      f.push(_);
    }
    y = Array.from(new Set(y));
    h.sort(function (e, t) {
      return t.line - e.line;
    });
    n = function () {
      o.addTopMul();
      o.setMulNum(o.mulIndex);
      o.playTopMulAnim();
      o.node.stopAllActions();
      r();
    };
    r = function () {
      var e = [];
      var n = [];
      var r = 0;
      for (var c = 0; c < $DOUJI_config.DOUJI_config.w; ++c) {
        var a = [];
        var l = [];
        var s = 0;
        for (var d = 0; d < o.lineCount; ++d) {
          var p = i[c][d];
          var f = Boolean(p);
          a.push(s);
          if (f) {
            o.rollNode.children[c].getChildByName(d.toString()).getComponent($DOUJI_item.DOUJI_item);
            if (o.resultNode.children[c].getChildByName(d.toString()).getComponent($DOUJI_item.DOUJI_item).cardType <= $DOUJI_config.DOUJI_config.item_type.it_wild) {
              l.push({
                x: c,
                y: d
              });
              s++;
            }
          }
        }
        s > r && (r = s);
        e.push(a);
        n.push(s);
        for (var y = 0; y < l.length; ++y) {
          var v = l[y];
          if (o.checkFree2) {
            e[v.x][v.y] = 0;
          } else {
            e[v.x][v.y] = s;
          }
        }
      }
      for (c = 0; c < n.length; c++) {
        n[c];
      }
      var _ = 0;
      var C = u ? .03 : .07;
      var b = u ? .07 : .1;
      var B = u ? .07 : .1;
      var I = u ? .07 : .1;
      var w = u ? .07 : .1;
      var A = function (t) {
        var r = h[t];
        var c = e[r.line];
        var a = o.rollNode.children[r.line];
        if (n[r.line] > 0) {
          var l = cc.delayTime(_ * C);
          var s = cc.callFunc(function () {
            for (var e = 0; e < c.length; ++e) {
              var t = a.getChildByName(e.toString());
              var n = c[e];
              if (n > 0) {
                var l = n * b;
                var s = n * $DOUJI_config.DOUJI_config.gh;
                var d = [cc.moveBy(l, 0, -s).easing(cc.easeIn(1.2)), cc.moveBy(B, 0, 20), cc.moveBy(I, 0, -20), cc.callFunc(function () {})];
                var u = i[r.line][e];
                var p = Boolean(u);
                var h = t.getComponent($DOUJI_item.DOUJI_item);
                var f = o.resultNode.children[r.line].getChildByName(e.toString()).getComponent($DOUJI_item.DOUJI_item).cardType;
                if (p && f <= $DOUJI_config.DOUJI_config.item_type.it_wild) {
                  var y = cc.delayTime(w);
                  d.unshift(y);
                }
                if (u || e > $DOUJI_config.DOUJI_config.h) {
                  h.cardType > $DOUJI_config.DOUJI_config.item_type.it_scatter && gAudio.playSound("sound/symWild", S);
                  h.cardType >= $DOUJI_config.DOUJI_config.item_type.it_scatter && (t.zIndex = 99);
                }
                t.runAction(cc.sequence(d));
              }
            }
          });
          var d = cc.sequence(l, s);
          a.runAction(d);
          _++;
        }
      };
      for (c = 0; c < h.length; ++c) {
        A(c);
      }
      var O = _ * C + r * I + B + I + w;
      var T = cc.delayTime(O);
      var D = cc.callFunc(function () {
        if (o.checkFree2) {
          N();
        } else {
          o.resultStep++;
          o.resetRoll();
          o.setResult(false);
          o.checkRemove(o.resultStep, t);
        }
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(T, D));
    };
    (function () {
      var e = u ? .01 : .05;
      var t = function (t) {
        var o = p[t].result;
        var i = cc.delayTime(t * e);
        var n = cc.callFunc(function () {
          o.playRewardAnimBelow(function () {
            p.length;
          });
        });
        var r = cc.sequence(i, n);
        o.node.runAction(r);
      };
      for (var i = 0; i < p.length; ++i) {
        t(i);
      }
      if (o.mulIndex > 1) {
        o.showWinCount("cur", o.testServer.curWin[o.resultStep], function () {
          o.flyRatio();
          o.scheduleOnce(function () {
            o.showWinCount("cur", o.testServer.curWin[o.resultStep]);
          }, .35);
        }, true, false, o.mulIndex);
      } else {
        o.showWinCount("cur", o.testServer.curWin[o.resultStep]);
      }
      o.myGold += o.testServer.curWin[o.resultStep];
      o.setGoldNum(l.bag, o.myGold, true);
      if (o.isFree) {
        o.freeTotalGet += o.testServer.curWin[o.resultStep];
        o.setGoldNum(l.get, o.freeTotalGet, true);
      } else {
        o.setGoldNum(l.get, o.testServer.getTotalWin(), true);
      }
    })();
    c = cc.delayTime(0);
    a = cc.callFunc(function () {
      gAudio.playSound("sound/symCollapsed", S);
      var e = function (e) {
        var t = p[e].result;
        t.playRewardAnimAbove(function () {
          t.node.active = false;
          var i = p[e].roll;
          if (i.cardType > $DOUJI_config.DOUJI_config.item_type.it_wild) {
            i.reset();
            i.setType(i.cardType - 10);
          } else {
            var r = p[e].sort;
            var c = (o.lineCount + r) * $DOUJI_config.DOUJI_config.gh + $DOUJI_config.DOUJI_config.gh / 2;
            i.node.y = c;
            i.node.zIndex = -r - 1;
            var a = o.testServer.resultMap[o.resultStep + 1];
            var l = p[e].x;
            var s = a[l][o.lineCount - f[l] + r];
            i.reset();
            i.setType(s);
            if (s >= $DOUJI_config.DOUJI_config.item_type.it_scatter) {
              i.node.zIndex = 99;
            } else {
              i.setAnimToNone();
            }
          }
          i.node.active = true;
          e == p.length - 1 && n();
          o.enableRewardMask(false);
        });
      };
      for (var t = 0; t < p.length; ++t) {
        e(t);
      }
    });
    s = cc.delayTime(1);
    d = cc.callFunc(function () {
      gAudio.playSound("sound/symCollapsed", S);
      o.enableRewardMask(false);
    });
    o.node.stopAllActions();
    o.node.runAction(cc.sequence(c, a, s, d));
    var N = function () {
      var e = $DOUJI_config.DOUJI_config;
      o.checkFree2 = false;
      o.winCount.active = false;
      o.rewardMask.active = true;
      o.rewardMask.opacity = 0;
      var t = cc.fadeTo(.1, 180);
      o.rewardMask.runAction(t);
      o.midTips.active = false;
      o.freeTopPar.node.active = true;
      o.freeTopPar.setAnimation(0, "loop", true);
      o.showSpeedShineAndSlogan(true);
      o.bgLight.node.active = false;
      gAudio.playSound("sound/heartbeatCrowd", S);
      var i = [];
      for (var n = 0; n < e.w; ++n) {
        var r = o.rollNode.getChildByName(n.toString());
        for (var c = 1; c < r.childrenCount; ++c) {
          var a = r.getChildByName(c.toString());
          if (a.getComponent($DOUJI_item.DOUJI_item).cardType == e.item_type.it_scatter) {
            var l = 0;
            0 != n && n != e.w - 1 || (l = 1);
            if (a.y >= (l + 1) * e.gh + e.gh / 2 - 20 && a.y <= 5 * e.gh + e.gh / 2 + 20) {
              var s = {
                roll: a,
                result: o.resultNode.getChildByName(n.toString()).getChildByName(c.toString())
              };
              i.push(s);
            }
          }
        }
      }
      var d = function (e) {
        var t = i[e].roll;
        var o = i[e].result;
        var n = t.getComponent($DOUJI_item.DOUJI_item);
        var r = o.getComponent($DOUJI_item.DOUJI_item);
        o.active = true;
        o.x = t.x;
        o.y = t.y;
        r.setType(n.cardType);
        r.playScatterAnim(4);
        for (var c = 0; c < 3; c++) {
          var a = cc.delayTime(2 * c);
          var l = cc.delayTime(.3);
          var s = cc.callFunc(function () {
            var e = cc.scaleTo(.25, 1.2);
            var t = cc.scaleTo(.2, 1).easing(cc.easeBackOut());
            var i = cc.callFunc(function () {
              r.playStarAni();
            });
            var n = cc.delayTime(.1);
            var c = cc.scaleTo(.15, 1.05);
            var a = cc.scaleTo(.15, 1);
            var l = cc.scaleTo(.15, 1.05);
            var s = cc.scaleTo(.15, 1);
            var d = cc.scaleTo(.15, 1.05);
            var u = cc.scaleTo(.15, 1);
            var p = cc.scaleTo(.15, 1.05);
            var h = cc.scaleTo(.15, 1);
            o.runAction(cc.sequence(e, t, i, n, c, a, l, s, d, u, p, h));
            gAudio.playSound("sound/heartbeatBounce", S);
          });
          t.runAction(cc.sequence(a, l, s));
        }
      };
      for (n = 0; n < i.length; n++) {
        d(n);
      }
      var u = cc.delayTime(6);
      var p = cc.fadeTo(.1, 0);
      var h = cc.callFunc(function () {
        o.enableResultNode(false);
        o.rewardMask.active = false;
        o.freeTopPar.node.active = false;
        T();
      });
      o.rewardMask.runAction(cc.sequence(u, p, h));
    };
    var T = function () {
      var e = [];
      var n = [];
      var r = 0;
      for (var c = 0; c < $DOUJI_config.DOUJI_config.w; ++c) {
        var a = [];
        var l = [];
        var s = 0;
        for (var d = 0; d < o.lineCount; ++d) {
          var p = i[c][d];
          var f = Boolean(p);
          a.push(0);
          if (f && o.resultNode.children[c].getChildByName(d.toString()).getComponent($DOUJI_item.DOUJI_item).cardType <= $DOUJI_config.DOUJI_config.item_type.it_wild) {
            l.push({
              x: c,
              y: d
            });
            s++;
          }
        }
        s > r && (r = s);
        e.push(a);
        n.push(s);
        for (var y = 0; y < l.length; ++y) {
          var v = l[y];
          e[v.x][v.y] = s;
        }
      }
      var _ = 0;
      var C = u ? .07 : .1;
      var b = u ? .07 : .1;
      var B = u ? .07 : .1;
      var I = u ? .07 : .1;
      var w = function (t) {
        var r = h[t];
        var c = e[r.line];
        var a = o.rollNode.children[r.line];
        if (n[r.line] > 0) {
          var l = cc.delayTime(.45 * _);
          var s = cc.callFunc(function () {
            for (var e = 0; e < c.length; ++e) {
              var t = a.getChildByName(e.toString());
              var n = c[e];
              if (n > 0) {
                gAudio.playSound("sound/heartbeatHeavyDrop", S);
                var l = n * C;
                var s = n * $DOUJI_config.DOUJI_config.gh;
                var d = [cc.moveBy(l, 0, -s).easing(cc.easeIn(1.2)), cc.moveBy(b, 0, 20), cc.moveBy(B, 0, -20), cc.callFunc(function () {})];
                var u = i[r.line][e];
                var p = Boolean(u);
                var h = t.getComponent($DOUJI_item.DOUJI_item);
                var f = o.resultNode.children[r.line].getChildByName(e.toString()).getComponent($DOUJI_item.DOUJI_item).cardType;
                if (p && f <= $DOUJI_config.DOUJI_config.item_type.it_wild) {
                  var y = cc.delayTime(I);
                  d.unshift(y);
                }
                if (u || e > $DOUJI_config.DOUJI_config.h) {
                  h.cardType > $DOUJI_config.DOUJI_config.item_type.it_scatter && gAudio.playSound("sound/symWild", S);
                  h.cardType >= $DOUJI_config.DOUJI_config.item_type.it_scatter && (t.zIndex = 99);
                }
                t.runAction(cc.sequence(d));
              }
            }
          });
          var d = cc.sequence(l, s);
          a.runAction(d);
          _++;
        }
      };
      for (c = h.length - 1; c >= 0; --c) {
        w(c);
      }
      var A = .45 * _ + r * B + b + B + I;
      var O = cc.delayTime(A);
      var N = cc.callFunc(function () {
        o.freeTopPar.node.active = false;
        o.showSpeedShineAndSlogan(false);
        o.rewardMask.active = false;
        o.resultStep++;
        o.resetRoll();
        o.setResult(false);
        o.checkRemove(o.resultStep, t);
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(O, N));
    };
  };
  _ctor.prototype.showFreeResult = function (e) {
    var t = this;
    gAudio.playMusic("sound/bgm_mg", S);
    this.freeResult.active = true;
    cc.find("free_result/freeSum", this.node).getComponent(cc.Label).string = "" + this.freeTotalCount;
    this.freeResult.opacity = 0;
    var o = this.freeResult.getChildByName("btn_anim");
    o.active = false;
    o.scale = 1;
    this.freeResult.getChildByName("bg").active = false;
    this.scheduleOnce(function () {
      t.freeResult.getChildByName("bg").active = true;
    }, 1);
    if (e > 0) {
      var i = cc.fadeTo(.3, 255);
      var n = this.freeResult.getChildByName("sure");
      n.active = false;
      var r = cc.callFunc(function () {
        gAudio.playSound("sound/bgm_totalwin_main", S);
        t.freeBottomCount.active = false;
        t.freeBottomCount.getChildByName("count").active = false;
        t.freeBottomCount.getChildByName("remaining_fs").active = false;
        t.freeBottomCount.getChildByName("last_fs").active = false;
        if (t.isAutoRoll) {
          t.autoBtn.node.active = true;
        } else {
          t.rollBtn.node.active = true;
          t.setOptBtnEnable(true);
        }
        t.btnState = d.idle;
        t.curGameState = s.ready;
        t.rollBtn.interactable = true;
        t.optBtns.active = true;
        t.goldInfo.getChildByName("bet").y = 195;
        t.goldInfo.getChildByName("reward").y = 195;
        t.goldInfo.getChildByName("gold").y = 195;
        t.setBgType("normal");
      });
      var c = cc.sequence(i, r);
      this.freeResult.stopAllActions();
      this.freeResult.runAction(c);
      var a = this.freeResult.getChildByName("bg_anim").getComponent(sp.Skeleton);
      a.setAnimation(0, "start", false);
      a.setCompleteListener(function () {
        a.setCompleteListener(null);
        a.setAnimation(0, "loop", true);
      });
      this.freeResult.getChildByName("count").getComponent(cc.Label).string = "0.00";
      var l = this.freeResult.getChildByName("count").getComponent($GoldRoll.GoldRoll);
      l.play(0, e / this.testServer.goldRate, 2.5);
      l.endCall = function () {
        n.active = true;
        o.active = true;
        var i = o.getComponent(sp.Skeleton);
        i.setAnimation(0, "button-start", false);
        i.setCompleteListener(function () {
          i.setCompleteListener(null);
          i.setAnimation(0, "button-loop", true);
        });
        t.onFreeResult = true;
        gAudio.stopSound("sound/bgm_totalwin_main");
        gAudio.playSound("sound/bgm_totalwin_end", S);
        var r = t.freeResult.getChildByName("count");
        cc.tween(r).to(.15, {
          scale: 1.2
        }).to(.15, {
          scale: 1
        }).start();
        cc.tween().by(.15, {
          position: cc.v2(0, 50)
        }).by(.15, {
          position: cc.v2(0, -50)
        }).clone(cc.find("free_result/freeSum", t.node)).start();
        var c = cc.delayTime(5);
        var a = cc.callFunc(function () {
          t.resultSureBtnCall(e);
        });
        t.freeResult.runAction(cc.sequence(c, a));
      };
    } else {
      this.freeBottomCount.active = false;
      this.freeBottomCount.getChildByName("count").active = false;
      this.freeBottomCount.getChildByName("remaining_fs").active = false;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      if (this.isAutoRoll) {
        this.autoBtn.node.active = true;
      } else {
        this.rollBtn.node.active = true;
        this.setOptBtnEnable(true);
      }
      this.btnState = d.idle;
      this.curGameState = s.ready;
      this.rollBtn.interactable = true;
      this.optBtns.active = true;
      this.goldInfo.getChildByName("bet").y = 195;
      this.goldInfo.getChildByName("reward").y = 195;
      this.goldInfo.getChildByName("gold").y = 195;
      this.resultSureBtnCall(e);
      this.setBgType("normal");
    }
  };
  _ctor.prototype.freeResultBtnCall = function () {
    var e = this;
    if (!this.onFreeResult) {
      this.onFreeResult = true;
      gAudio.stopSound("sound/bgm_totalwin_main");
      gAudio.playSound("sound/bgm_totalwin_end", S);
      this.freeResult.getChildByName("sure").active = true;
      var t = this.freeResult.getChildByName("btn_anim");
      t.active = true;
      var o = t.getComponent(sp.Skeleton);
      o.setAnimation(0, "button-start", false);
      o.setCompleteListener(function () {
        o.setCompleteListener(null);
        o.setAnimation(0, "button-loop", true);
      });
      var i = this.freeResult.getChildByName("count").getComponent($GoldRoll.GoldRoll);
      i.getComponent($GoldRoll.GoldRoll).pause();
      i.getComponent(cc.Label).string = this.freeTotalGet.toFixed(2);
      var n = this.freeResult.getChildByName("count");
      cc.tween(n).to(.15, {
        scale: 1.2
      }).to(.15, {
        scale: 1
      }).start();
      cc.tween().by(.15, {
        position: cc.v2(0, 100)
      }).by(.15, {
        position: cc.v2(0, -100)
      }).clone(cc.find("free_result/freeSum", this.node)).start();
      var r = cc.delayTime(5);
      var c = cc.callFunc(function () {
        e.resultSureBtnCall(e.freeTotalGet);
      });
      this.freeResult.runAction(cc.sequence(r, c));
    }
  };
  _ctor.prototype.playMidTips = function () {
    var e = this;
    for (var t = 0; t < this.midTips.childrenCount; ++t) {
      (r = this.midTips.children[t]).active = false;
      r.stopAllActions();
    }
    if (this.isFree) {
      n = undefined;
      (n = this.midTips.children[3]).active = true;
      o = n.getBoundingBox().width;
      i = n.parent.getBoundingBox().width;
      n.anchorX = 0;
      n.x = 32;
      c = cc.delayTime(2);
      a = cc.moveTo(o / i * 6, cc.v2(-o - 20, -2.5));
      l = cc.callFunc(function () {
        e.playMidTips();
      });
      n.runAction(cc.sequence(c, a, l));
    } else {
      var o;
      var i;
      var n = undefined;
      for (t = 0; t < this.midTips.childrenCount - 1; ++t) {
        var r;
        (r = this.midTips.children[t]).active = false;
        r.stopAllActions();
        if (this.tipShowIndexArr[this.midTipShowIndex] == t) {
          r.active = true;
          n = r;
        }
      }
      if ((o = n.getBoundingBox().width) < (i = n.parent.getBoundingBox().width)) {
        n.anchorX = .5;
        n.x = i / 2;
        this.scheduleOnce(function () {
          e.midTipShowIndex++;
          if (e.midTipShowIndex >= e.midTips.childrenCount - 1) {
            e.midTipShowIndex = 0;
            e.randomTipShowIndex();
          }
          e.playMidTips();
        }, 5.5);
      } else {
        n.anchorX = 0;
        n.x = 32;
        var c = cc.delayTime(2);
        var a = cc.moveTo(o / i * 6, cc.v2(-o - 20, -2.5));
        var l = cc.callFunc(function () {
          e.midTipShowIndex++;
          if (e.midTipShowIndex >= e.midTips.childrenCount - 1) {
            e.midTipShowIndex = 0;
            e.randomTipShowIndex();
          }
          e.playMidTips();
        });
        n.runAction(cc.sequence(c, a, l));
      }
    }
  };
  _ctor.prototype.randomTipShowIndex = function () {
    if (this.tipShowIndexArr.length <= 0) {
      for (var e = 0; e < this.midTips.childrenCount - 1; ++e) {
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
        this.btnState == d.roll && (this.continousClick = true);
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
        if (this.isAutoRoll || this.curGameState == s.roll) {
          break;
        }
        this.curBet = this.testServer.getNextBet(this.curBet, false);
        this.setGoldNum(l.bet, this.curBet);
        this.goldScaleAnim(this.goldInfo.getChildByName("bet").getChildByName("num"), this.curBet);
        this.testServer.curBetStage <= 0 && this.showTips("最小投注");
        break;
      case "add_bet":
        if (this.isAutoRoll || this.curGameState == s.roll) {
          break;
        }
        this.curBet = this.testServer.getNextBet(this.curBet, true);
        this.setGoldNum(l.bet, this.curBet);
        this.goldScaleAnim(this.goldInfo.getChildByName("bet").getChildByName("num"), this.curBet);
        this.testServer.curBetStage >= this.testServer.betCount.length - 1 && this.showTips("最大投注");
        break;
      case "auto":
        if (this.isAutoRoll || this.isFree) {
          break;
        }
        gAudio.playSound("sound/menu_icon_press");
        this.autoCount = 0;
        gUI.showLayer(gConfig.layer.auto, {
          color: $DOUJI_config.DOUJI_config.theme_color,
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
          color: $DOUJI_config.DOUJI_config.theme_color
        });
        break;
      case "show_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("menu");
        break;
      case "quit":
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.quit_game, {
          color: $DOUJI_config.DOUJI_config.theme_color,
          cb: function () {
            cc.find("mid/roll_root", o.node).removeComponent(cc.Mask);
            cc.find("mid/freeAnim", o.node).removeComponent(cc.Mask);
          }
        });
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
          color: $DOUJI_config.DOUJI_config.theme_color,
          sure: function (e) {
            o.curBet = e.total;
            o.setGoldNum(l.bet, e.total);
            o.goldScaleAnim(o.goldInfo.getChildByName("bet").getChildByName("num"));
          }
        });
        break;
      case "sound":
        gAudio.playSound("sound/menu_icon_press");
        var n = gAudio.getMusicVolume();
        var r = Boolean(n);
        gAudio.setMusicVolume(r ? 0 : 1);
        gAudio.setSoundVolume(r ? 0 : 1);
        var c = gAudio.getMusicVolume() > 0 ? "sound" : "ic_soundoff";
        gHelper.loadPic("texture/common/icons/" + c, this.menuBtns.getChildByName("sound").getChildByName("btn"));
        break;
      case "odds":
        gAudio.playSound("sound/menu_icon_press");
        var a = [];
        for (var u = 1; u <= 4; ++u) {
          a.push("image/odds/rule" + u);
        }
        gUI.showLayer(gConfig.layer.odds, {
          color: $DOUJI_config.DOUJI_config.theme_color,
          game: S,
          pics: a
        });
        break;
      case "rule":
        gAudio.playSound("sound/menu_icon_press");
        var p = [];
        for (u = 1; u <= 4; ++u) {
          p.push("image/rule/rule" + u);
        }
        gUI.showLayer(gConfig.layer.rule, {
          color: $DOUJI_config.DOUJI_config.theme_color,
          game: S,
          pics: p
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
          color: $DOUJI_config.DOUJI_config.theme_color,
          freeType: $DOUJI_config.DOUJI_config.item_type.it_scatter,
          mulConfig: $DOUJI_config.DOUJI_config.item_mul,
          custom: function (e) {
            gUI.showLayer("prefab/DOUJI_BetDetail", {
              goldRate: o.testServer.goldRate,
              mulConfig: $DOUJI_config.DOUJI_config.item_mul,
              freeType: $DOUJI_config.DOUJI_config.item_type.it_scatter,
              color: e.color,
              detailId: e.detailId,
              order: e.order,
              newMap: o.newRecordMap.bind(o),
              newItem: o.newRecordItem.bind(o)
            }, S);
          }
        });
        break;
      case "close_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("opt");
    }
  };
  _ctor.prototype.newRecordMap = function (e) {
    var t = cc.instantiate(this.recordMap);
    t.getComponent($DOUJI_recordMap.DOUJI_recordMap).init(e);
    return t;
  };
  _ctor.prototype.newRecordItem = function (e) {
    var t = cc.instantiate(this.recordItem);
    t.getComponent($DOUJI_recordItem.DOUJI_recordItem).setType(e);
    return t;
  };
  _ctor.prototype.autoStopClick = function () {
    var e = this;
    if (!this.isAutoFade) {
      var t = cc.fadeTo(.2, 0);
      var o = cc.callFunc(function () {
        e.isAutoRoll = false;
        e.autoCount = 0;
        e.autoBtn.node.active = false;
        e.rollBtn.node.active = !e.autoBtn.node.active;
        e.isAutoFade = false;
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
      var a = c ? -150 : 150;
      n.y = c ? r + a : r;
      n.opacity = c ? 0 : 255;
      var l = cc.moveTo(.17, cc.v2(n.x, n.y - a));
      var s = cc.fadeTo(.17, c ? 255 : 0);
      var d = cc.spawn(l, s);
      var u = cc.callFunc(function () {
        n.active = c;
        i == t.childrenCount - 1 && o && o();
      });
      var p = cc.sequence(d, u);
      n.runAction(p);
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
    if (e == l.bag) {
      i = "gold";
    } else if (e == l.bet) {
      i = "bet";
    } else {
      e == l.get && (i = "reward");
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
    var a = {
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
    for (var l in a) {
      var s = a[l];
      var d = this.menuBtns.getChildByName(l).getChildByName("btn").getComponent(cc.Button);
      d.node.color = s.color;
      d.normalColor = s.normal;
      d.pressedColor = s.press;
      d.hoverColor = s.hover;
      d.disabledColor = s.disable;
    }
  };
  _ctor.prototype.flyRatio = function () {
    if (1 != this.mulIndex) {
      var e = this.mulView.node;
      var t = cc.instantiate(e);
      var o = cc.find("bottom_tip/tip/dot", this.node);
      var i = o.parent.convertToWorldSpaceAR(o.position);
      t.parent = e;
      t.position = cc.v3(0, 0, 0);
      gAudio.playSound("sound/multiToInfobar", S);
      var n = e.convertToNodeSpaceAR(i);
      cc.tween(t).to(.1, {
        scale: 1.2,
        opacity: 200
      }).to(.3, {
        position: n
      }).delay(.1).parallel(cc.tween().to(.2, {
        scale: 1.8
      }), cc.tween().to(.2, {
        opacity: 0
      })).removeSelf().start();
    }
  };
  _ctor.prototype.showWinCount = function (e, t, o, i, n, r) {
    var c = this;
    undefined === i && (i = true);
    undefined === n && (n = false);
    undefined === r && (r = 0);
    t = (t / this.testServer.goldRate).toFixed(2);
    this.midTips.active = false;
    this.winCount.active = true;
    var a = this.winCount.getChildByName("cur_win");
    var l = this.winCount.getChildByName("total_win");
    a.active = "cur" == e;
    l.active = "total" == e;
    var s = this.winCount.getChildByName("count").getComponent(cc.Label);
    s.string = gHelper.addThousand(t);
    if (i) {
      this.winCount.scale = 0;
      var d = cc.scaleTo(.15, 1.2);
      var u = cc.scaleTo(.05, 1);
      this.winCount.runAction(cc.sequence(d, u));
      this.winGoldAnim.active = true;
      this.winGoldAnim.opacity = 255;
      var h = this.winGoldAnim.getChildByName("boom");
      var g = this.winGoldAnim.getChildByName("bg");
      g.opacity = 255;
      g.active = true;
      var m = cc.find("bottom_tip/tip/win_btn", this.node);
      m.off("click");
      var f = 5 * this.curBet;
      var y = 20 * this.curBet;
      if ("cur" == e) {
        g.opacity = 255;
        g.active = true;
        var v = this.testServer.getTotalWin();
        if (Number(v) >= f && this.curLevel < 2) {
          this.curLevel = 2;
          g.getComponent(sp.Skeleton).setAnimation(0, "V1-V2", false);
        } else if (2 == this.curLevel) {
          g.getComponent(sp.Skeleton).setAnimation(0, "V1-V2", false);
        } else {
          g.getComponent(sp.Skeleton).setAnimation(0, "V1", false);
        }
        h.active = true;
        h.opacity = 255;
        h.getComponent(sp.Skeleton).setAnimation(0, "ty-boom", false);
        if (r > 1) {
          var _ = (Number(t) / Number(r)).toFixed(2);
          s.string = gHelper.addThousand(_);
          a.active = false;
          gAudio.playSound("sound/prizeSmallwin", S);
        } else {
          a.active = true;
          gAudio.playSound("sound/prizeMultiwin", S);
        }
        this.scheduleOnce(function () {
          o && o();
        }, .3);
      } else if ("total" == e) {
        g.opacity = 255;
        g.active = true;
        if (Number(t) >= y) {
          this.curLevel = 3;
          g.getComponent(sp.Skeleton).setAnimation(0, "V3", false);
          gAudio.playSound("sound/prizeTotalwinInfobar", S);
          this.scheduleOnce(function () {
            o && o();
          }, 1);
        } else if (Number(t) >= f) {
          this.curLevel = 2;
          g.getComponent(sp.Skeleton).setAnimation(0, "V1-V2", false);
          h.active = true;
          h.opacity = 255;
          if (n) {
            gAudio.playSound("sound/prizeTotalwinInfobar", S);
            this.scheduleOnce(function () {
              o && o();
            }, 1);
          } else {
            h.getComponent(sp.Skeleton).setAnimation(0, "lianxu-boom2", true);
            var C = this.winCount.getChildByName("count").getComponent($GoldRoll.GoldRoll);
            C.play(0, t, 1.7);
            C.endCall = function () {
              h.getComponent(sp.Skeleton).setAnimation(0, "lianxu-boom", false);
              gAudio.stopSound("sound/prizeMedwinInfobarMain");
              gAudio.playSound("sound/prizeMedwinInfobarEnd", S);
              c.scheduleOnce(function () {
                o && o();
              }, .8);
            };
            gAudio.playSound("sound/prizeMedwinInfobarMain", S);
            m.on("click", function () {
              h.getComponent(sp.Skeleton).setAnimation(0, "lianxu-boom", false);
              C.pause();
              s.string = gHelper.addThousand(t);
              gAudio.stopSound("sound/prizeMedwinInfobarMain");
              gAudio.playSound("sound/prizeMedwinInfobarEnd", S);
              m.off("click");
              c.scheduleOnce(function () {
                o && o();
              }, .8);
            });
          }
        } else {
          h.active = true;
          h.opacity = 255;
          h.getComponent(sp.Skeleton).setAnimation(0, "ty-boom", false);
          gAudio.playSound("sound/prizeTotalwinInfobar", S);
          this.scheduleOnce(function () {
            o && o();
          }, 1);
        }
      }
    } else {
      o && o();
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
    this.rollBtn.node.active = !this.autoBtn.node.active;
    this.rollBtn.interactable = false;
    this.autoBtn.node.opacity = 0;
    this.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = this.autoCount.toString();
    var t = cc.fadeTo(.3, 255);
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
  _ctor.prototype.goldScaleAnim = function (e, t) {
    undefined === t && (t = 0);
    e.stopAllActions();
    var o = 1;
    if (t) {
      var i = this.betCountScale[t];
      i && (o += i);
    }
    o > 1.65 && (o = 1.65);
    var n = cc.scaleTo(.1, o);
    var r = cc.scaleTo(.1, .85);
    var c = cc.scaleTo(.1, 1).easing(cc.easeBounceInOut());
    var a = cc.scaleTo(.1, .95);
    var l = cc.scaleTo(.1, 1).easing(cc.easeBounceInOut());
    e.runAction(cc.sequence(n, r, c, a, l));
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
    o.color = $DOUJI_config.DOUJI_config.theme_color;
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
    var r = n.getChildByName("icon");
    r.active = i;
    if ("bag" == t) {
      gHelper.loadPic("texture/common/icons/wallet", r);
    } else if ("speed" == t) {
      var c = this.isSpeed ? "shandian" : "speed_off";
      gHelper.loadPic("texture/common/icons/" + c, r);
    }
    this.popTip.active = true;
    this.popTip.scale = 1.1;
    this.popTip.opacity = 255;
    var a = cc.scaleTo(.1, 1.25);
    var l = cc.scaleTo(.1, 1);
    var s = cc.delayTime(2);
    var d = cc.fadeTo(1, 0);
    var u = cc.callFunc(function () {
      o.popTip.active = false;
    });
    this.popTip.stopAllActions();
    this.popTip.runAction(cc.sequence(a, l, s, d, u));
  };
  _ctor.prototype.screenStopClick = function () {
    this.curGameState == s.roll && (this.needQuickStop = true);
  };
  _ctor.prototype.screenMulClick = function (e) {
    if (this.curGameState == s.ready && !this.isAutoRoll && !this.isFree) {
      var t = e.getLocationX();
      var o = e.getLocationY();
      var i = this.rollNode.convertToWorldSpaceAR(cc.v2(0, 0));
      var n = (cc.winSize.width - $DOUJI_config.DOUJI_config.gw * $DOUJI_config.DOUJI_config.w) / 2;
      if (!(o < i.y + $DOUJI_config.DOUJI_config.gh || o > i.y + $DOUJI_config.DOUJI_config.gh * ($DOUJI_config.DOUJI_config.h + 1) || t < n || t > cc.winSize.width - n)) {
        var r = Math.floor((t - n) / $DOUJI_config.DOUJI_config.gw);
        var c = r <= 2 ? "right" : "left";
        var a = 0;
        (r <= 0 || r >= $DOUJI_config.DOUJI_config.w - 1) && (a -= $DOUJI_config.DOUJI_config.gh / 2);
        var l = Math.floor((o - i.y - a) / $DOUJI_config.DOUJI_config.gh);
        if (!(r <= 0 || r >= $DOUJI_config.DOUJI_config.w - 1) || !(l <= 1 || l > 5)) {
          gAudio.playSound("sound/paytableClick", S);
          var d = this.rollNode.children[r].getChildByName("" + l).getComponent($DOUJI_item.DOUJI_item);
          var u = d.cardType;
          var p = "info_";
          u >= $DOUJI_config.DOUJI_config.item_type.it_scatter && (p = "hu_");
          p += c;
          var h = this.itemInfoView.getChildByName("bg");
          for (var f = 0; f < this.itemInfoView.childrenCount; ++f) {
            var y = this.itemInfoView.children[f];
            "bg" != y.name && (y.active = false);
          }
          if (!h.active) {
            h.active = true;
            h.opacity = 0;
            var v = cc.fadeTo(.15, 130);
            h.stopAllActions();
            h.runAction(v);
          }
          var _ = this.itemInfoView.getChildByName(p);
          _.active = true;
          if (u < $DOUJI_config.DOUJI_config.item_type.it_scatter) {
            var C = Object.keys($DOUJI_config.DOUJI_config.item_mul[u]);
            for (f = 0; f < C.length; ++f) {
              var b = C[f];
              _.getChildByName("count" + (C.length - f)).getComponent(cc.Label).string = b;
              _.getChildByName("mul" + (C.length - f)).getComponent(cc.Label).string = $DOUJI_config.DOUJI_config.item_mul[u][Number(b)];
            }
          } else {
            var B = _.children[0];
            var I = u == $DOUJI_config.DOUJI_config.item_type.it_scatter ? "3个夺宝符号可触发免费旋转。" : "百搭符号可替代除夺宝外的所有符号\n。";
            B.getComponent(cc.Label).string = I;
          }
          var w = _.getChildByName("card").getComponent($DOUJI_item.DOUJI_item);
          var A = "right" == c ? $DOUJI_config.DOUJI_config.gw / 2 + 18 : -$DOUJI_config.DOUJI_config.gw / 2 - 18;
          w.node.x = A;
          w.node.y = 0;
          w.reset();
          w.setType(u);
          this.scheduleOnce(function () {
            w.playCheck();
          }, .01);
          A = "right" == c ? -18 : $DOUJI_config.DOUJI_config.gw + 18;
          var O = r * $DOUJI_config.DOUJI_config.gw + n + A;
          var N = (l + 1) * $DOUJI_config.DOUJI_config.gh + i.y - $DOUJI_config.DOUJI_config.gh / 2 + a;
          var T = this.itemInfoView.convertToNodeSpaceAR(cc.v2(O, N));
          _.x = T.x;
          _.y = T.y;
          var D = cc.fadeTo(.15, 255);
          _.opacity = 0;
          _.stopAllActions();
          _.runAction(D);
          if (d.cardType < $DOUJI_config.DOUJI_config.item_type.it_scatter) {
            w.node.getChildByName("anim").getChildByName(Math.min(d.cardType, $DOUJI_config.DOUJI_config.item_type.it_wild).toString()).getComponent(sp.Skeleton).setAnimation(0, "spawn", false);
          } else {
            w.node.getChildByName("anim").getChildByName(Math.min(d.cardType, $DOUJI_config.DOUJI_config.item_type.it_wild).toString()).getComponent(sp.Skeleton).setAnimation(0, "idle", true);
          }
          w.node.getChildByName("bg").getChildByName("spec").active = false;
        }
      }
    }
  };
  _ctor.prototype.screenMulFade = function () {
    var e = function (e) {
      var o = t.itemInfoView.children[e];
      if ("long" != o.name) {
        var i = cc.fadeTo(.1, 0);
        var n = cc.callFunc(function () {
          o.active = false;
        });
        var r = cc.sequence(i, n);
        o.stopAllActions();
        o.runAction(r);
      }
    };
    var t = this;
    for (var o = 0; o < this.itemInfoView.childrenCount; ++o) {
      e(o);
    }
  };
  _ctor.prototype.showFreeAgain = function (e, t, o) {
    var i = this;
    this.freeAgain.active = true;
    this.freeAgain.opacity = 0;
    this.freeAgain.runAction(cc.fadeTo(.1, 255));
    gAudio.playSound("sound/fsExtraSpinPopup", S);
    this.rewardMask.stopAllActions();
    this.rewardMask.active = true;
    this.rewardMask.opacity = 0;
    this.rewardMask.runAction(cc.fadeTo(.1, 100));
    var n = this.freeAgain.getChildByName("anim1");
    var r = this.freeAgain.getChildByName("anim").getComponent(sp.Skeleton);
    r.setAnimation(0, "start", false);
    r.setCompleteListener(function () {
      r.setCompleteListener(null);
      r.setAnimation(0, "loop", true);
      var c = i.freeBottomCount.getChildByName("count");
      for (var a = 0; a < t; a++) {
        var l = .35 * (a + 1);
        var s = cc.delayTime(l);
        var d = cc.callFunc(function () {
          var o = c.getComponent(cc.Label).string;
          if (Number(o) < e + t) {
            c.getComponent(cc.Label).string = "" + (Number(o) + 1);
            n.active = true;
            n.getComponent(sp.Skeleton).setAnimation(0, "nb-boom", false);
            gAudio.playSound("sound/fsExtraSpinIncrease", S);
          }
        });
        var u = cc.scaleTo(.17, 1.2);
        var p = cc.scaleTo(.17, 1);
        c.runAction(cc.sequence(s, d, u, p));
      }
      var h = cc.delayTime(.35 * t + .4);
      var g = cc.callFunc(function () {
        i.freeAgain.active = false;
        var e = cc.fadeTo(.2, 0);
        var t = cc.callFunc(function () {
          i.rewardMask.active = false;
          o && o();
        });
        i.rewardMask.runAction(cc.sequence(e, t));
      });
      i.freeAgain.stopAllActions();
      i.freeAgain.runAction(cc.sequence(h, g));
    });
    var c = this.freeAgain.getChildByName("win");
    c.scale = 0;
    c.getChildByName("count").getComponent(cc.Label).string = t;
    c.stopAllActions();
    var a = cc.scaleTo(.1, 1);
    c.runAction(a);
  };
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rollNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "resultNode", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "goldInfo", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "menuBtns", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "optBtns", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedMask", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "rollItem", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "rollBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "rewardMask", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "speedAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeResult", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "mulView", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "freeTopPar", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "bgLight", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winGoldAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeBottomCount", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "cocks", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "midTips", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winCount", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "autoBtn", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "soundSmallTip", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "popTip", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "screenBtn", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "bigWinPrefab", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "itemInfoView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeAgain", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "netTip", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "recordMap", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "recordItem", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "betDetail", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "light1", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "light2", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($GameBase.GameBase);
exports.DOUJI_main = exp_DOUJI_main;