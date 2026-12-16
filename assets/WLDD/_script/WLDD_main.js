var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.WLDD_main = undefined;
var a;
var s;
var u;
var $Events = require("Events");
var $GoldRoll = require("GoldRoll");
var $GameBase = require("GameBase");
var $WLDD_BigWin = require("WLDD_BigWin");
var $WLDD_config = require("WLDD_config");
var $WLDD_item = require("WLDD_item");
var $WLDD_TestServer = require("WLDD_TestServer");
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
var B = $WLDD_config.WLDD_config.bundleName;
var exp_WLDD_main = function (e) {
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
    t.freeAgain = null;
    t.pointAni = null;
    t.wheel = null;
    t.wheelBlur = null;
    t.wheelLizi = null;
    t.wheelLight = null;
    t.wheelMul = null;
    t.freeCandle = null;
    t.freeBg = null;
    t.freeMidBg = null;
    t.freeBottomBg = null;
    t.curMul = null;
    t.candlefire = null;
    t.midLight1 = null;
    t.midLight2 = null;
    t.midKuang = null;
    t.testServer = new $WLDD_TestServer.WLDD_TestServer();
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
    t.btnState = u.idle;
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
    t.soundIndex = 1;
    t.soundDelay = 8;
    t.curSoundDelay = 4;
    t.isSpeed = false;
    t.preSpeed = false;
    t.needQuickStop = false;
    t.allOnRoll = false;
    t.bigWinView = null;
    t.preData = null;
    t.roomInfo = null;
    t.freeTotalGet = 0;
    t.lastIsWin = false;
    t.muls = [0, 1, 2, 3, 4, 5];
    t.mulpos = [cc.v2(-140, 88), cc.v2(0, 167), cc.v2(140, 88), cc.v2(140, -75), cc.v2(0, -157), cc.v2(-140, -75)];
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.roomInfo = gPlayer.getInfo("roomInfo");
    this.setThemeColor($WLDD_config.WLDD_config.theme_color);
  };
  _ctor.prototype.init = function () {
    var e = this.testServer;
    this.testServer.initEvent();
    var t = e.first_map;
    this.lineCount = $WLDD_config.WLDD_config.h + e.showOther;
    this.createRollView(this.rollNode, t);
    this.createRollView(this.resultNode, t);
    this.setThemeColor($WLDD_config.WLDD_config.theme_color);
    this.setGoldColor("roll_stop");
    this.showBtns("opt", false);
    this.setGoldNum(a.get, 0);
    this.freeBottomBg.active = false;
    this.wheelBlur.active = false;
    this.wheelLizi.active = false;
    this.wheelLight.active = false;
    this.freeCandle.active = false;
    this.freeBg.active = false;
    this.freeMidBg.active = false;
    this.midLight1.node.active = false;
    this.midLight2.node.active = false;
    this.midKuang.active = false;
    this.rollNode.active = true;
    this.rollBtn.node.active = true;
    this.onBtnAction = false;
    this.rewardMask.active = false;
    this.speedMask.active = true;
    this.resultNode.active = true;
    this.freeView.active = false;
    this.checkFree = false;
    this.enableResultNode(false);
    this.setTopMul(this.nMulIndex);
    this.freeResult.active = false;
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
    var i = o ? "Group" : "ic_soundoff";
    gHelper.loadPic("image/common/" + i, this.menuBtns.getChildByName("sound").getChildByName("btn"), B);
    this.initItemInfoView();
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnRoll, this);
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveRoll, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_ENTER, this.mouseOnAuto, this);
    this.autoBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, this.mouseLeaveAuto, this);
  };
  _ctor.prototype.start = function () {
    gEvent.on($Events.GameEvent.UPD_USER, this.updateUserInfo, this);
    this.preData = gPlayer.getInfo("roomInfo");
    if (this.preData.free) {
      gAudio.playMusic("sound/bgm_fs", B);
    } else {
      gAudio.playMusic("sound/bgm_mg", B);
    }
    var e = this.testServer;
    this.preData && this.preData.map && this.preData.map.length > 0 && e.initFirstMap(this.preData.map[this.preData.map.length - 1]);
    this.init();
    if (this.preData.free) {
      this.isFree = true;
      this.freeCount = this.preData.free;
      this.freeTotalCount = this.roomInfo.all_free;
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
      this.nMulIndex = Number(this.preData.win_double) - 1;
      this.resetTopMul(this.nMulIndex);
      this.freeBottomBg.active = true;
      this.freeBg.active = true;
      this.freeMidBg.active = true;
      this.freeCandle.active = true;
      this.wheel.setAnimation(0, "free_wheel", true);
      this.candlefire.setAnimation(0, "free_mode", true);
    } else {
      this.wheel.setAnimation(0, "normal_wheel", true);
      this.candlefire.setAnimation(0, "normal_mode", true);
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
    var o = $WLDD_config.WLDD_config;
    var i = -Math.floor(o.w / 2) * o.gw;
    var n = o.w % 2 == 0 ? o.gw / 2 : 0;
    for (var r = 0; r < o.w; ++r) {
      this.rollTopIndex[r] = this.lineCount - 1;
      this.rollStopIndex[r] = false;
      this.rollCircle[r] = 0;
      this.rollOnStop[r] = false;
      this.rollSpeedIndex[r] = false;
      this.rollOnSpeed[r] = false;
      this.rollMoveSpeed[r] = 57;
      this.rollTotalCircle[r] = 4;
      var l = new cc.Node(r.toString());
      l.parent = e;
      l.y = 0;
      l.x = i + r * o.gw + n;
      var c = this.speedMask.children[r];
      c || ((c = cc.instantiate(this.speedMask.children[0])).parent = this.speedMask);
      c.active = false;
      c.x = l.x;
      c.width = $WLDD_config.WLDD_config.gw;
      var a = (cc.winSize.width - $WLDD_config.WLDD_config.gw * $WLDD_config.WLDD_config.w) / 2;
      if (a > 0 && (0 == r || r == $WLDD_config.WLDD_config.w - 1)) {
        c.width = $WLDD_config.WLDD_config.gw + a;
        c.x -= 0 == r ? a / 2 : -a / 2;
      }
      var s = this.speedAnim.children[r];
      s || ((s = cc.instantiate(this.speedAnim.children[0])).parent = this.speedAnim);
      s.x = l.x + (r >= 2 ? 15 : 0);
      s.active = false;
      for (var u = 0; u < this.lineCount; ++u) {
        var d = cc.instantiate(this.rollItem);
        d.parent = l;
        d.x = 0;
        d.y = u * o.gh + o.gh / 2;
        d.zIndex = this.lineCount - u - 1;
        d.name = "" + u;
        var h = d.getComponent($WLDD_item.WLDD_item);
        if (u < t[r].length) {
          h.setType(t[r][u]);
        } else {
          h.randomType();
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
  _ctor.prototype.dealSpeedRollIndex = function () {
    if (!this.isSpeed || this.isFree) {
      var e = this.testServer.resultMap[this.resultStep];
      this.checkFree = false;
      var t = 0;
      var o = e.length;
      for (l = 0; l < e.length - 1; ++l) {
        var i = e[l];
        var n = false;
        for (var r = 1; r < i.length - 1; ++r) {
          if (i[r] == $WLDD_config.WLDD_config.item_type.free && ++t >= 2) {
            o = l + 1;
            n = true;
            break;
          }
        }
        if (n) {
          break;
        }
      }
      for (l = 0; l < e.length; ++l) {
        n = l >= o;
        this.rollSpeedIndex[l] = n;
        n && (this.checkFree = true);
      }
    } else {
      for (var l = 0; l < $WLDD_config.WLDD_config.w; ++l) {
        this.rollSpeedIndex[l] = false;
      }
      this.checkFree = false;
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
              gAudio.playSound("sound/rollbtn", B);
              t = this.testServer;
              o = this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string;
              this.curBet = Number(o) * t.goldRate;
              console.log("dddddd:::-------:::", this.myGold, typeof this.myGold, this.curBet, typeof this.curBet);
              if (Number(this.myGold) < Number(this.curBet) && !this.isFree) {
                return this.showTips("钱包余额不足", "bag"), this.curGameState = s.ready, this.btnState = u.idle, this.rollBtn.interactable = true, this.autoCount > 0 && this.autoStopClick(), [2];
              } else {
                return this.showFreeMidAnim(), [4, t.newResult(this.curBet, function () {
                  i.curGameState = s.roll;
                  if (!i.isFree) {
                    i.myGold -= i.curBet;
                    i.setGoldNum(a.bag, i.myGold);
                  }
                  var e = i.isSpeed && !i.isFree ? 0 : .15;
                  for (var t = 0; t < $WLDD_config.WLDD_config.w; ++t) {
                    i.rollTopIndex[t] = i.lineCount - 1;
                    i.rollStopIndex[t] = false;
                    if (i.lastIsWin && i.isFree || i.firstFree) {
                      i.rollCircle[t] = -5;
                    } else if (i.isSpeed && !i.isFree) {
                      i.rollCircle[t] = i.rollTotalCircle[t] - 1;
                    } else {
                      i.rollCircle[t] = 0;
                    }
                    i.rollOnStop[t] = false;
                    i.rollSpeedIndex[t] = false;
                    i.rollOnSpeed[t] = false;
                    i.rollMoveSpeed[t] = i.isSpeed && !i.isFree ? 90 : 57;
                    var o = i.rollNode.children[t];
                    var n = t * e;
                    var r = function (e) {
                      var t = o.getChildByName(e.toString());
                      var r = cc.delayTime(n);
                      var l = cc.moveBy(.12, cc.v2(0, 40)).easing(cc.easeOut(1));
                      var c = cc.callFunc(function () {
                        t.getComponent($WLDD_item.WLDD_item).setBlur(!(i.isSpeed && !i.isFree));
                        t.stopAllActions();
                      });
                      var a = cc.sequence(r, l, c);
                      t.stopAllActions();
                      t.runAction(a);
                    };
                    for (var l = 0; l < o.childrenCount; ++l) {
                      r(l);
                    }
                    var c = n + .12;
                    var d = cc.delayTime(c);
                    var h = cc.callFunc(function () {
                      i.rollIndex++;
                      i.rollIndex == $WLDD_config.WLDD_config.w && (i.allOnRoll = true);
                    });
                    o.stopAllActions();
                    o.runAction(cc.sequence(d, h));
                  }
                  i.rollNode.active = true;
                  i.rollIndex = 0;
                  i.resultStep = 0;
                  i.enableResultNode(false);
                  i.dealSpeedRollIndex();
                  i.btnState = u.roll;
                  i.isAutoRoll || i.playBtnStartAnim();
                  var p = function () {
                    i.winCount.active = false;
                    i.winGoldAnim.active = false;
                    i.midTips.active = true;
                    i.randomTipShowIndex();
                    i.playMidTips();
                  };
                  if (!i.midTips.active) {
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
                  i.itemInfoView.getChildByName("bg").active && i.screenMulFade();
                  i.preSpeed = i.isSpeed && !i.isFree;
                  gAudio.playSound("sound/rolling", B, true);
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
  _ctor.prototype.resetRoll = function () {
    for (var e = 0; e < $WLDD_config.WLDD_config.w; ++e) {
      var t = this.rollNode.children[e];
      for (var o = 0; o < this.lineCount; ++o) {
        var i = t.getChildByName(o.toString());
        i.y = o * $WLDD_config.WLDD_config.gh + $WLDD_config.WLDD_config.gh / 2;
        i.zIndex = this.lineCount - o - 1;
        i.stopAllActions();
        i.getComponent($WLDD_item.WLDD_item).setBlur(false);
      }
    }
  };
  _ctor.prototype.quickStop = function () {
    if (!(this.isSpeed && !this.isFree)) {
      gAudio.playSound("sound/quickdown");
      this.resetRoll();
      this.setResult();
      this.rollEnd();
    }
  };
  _ctor.prototype.addTopMul = function () {
    ++this.nMulIndex;
  };
  _ctor.prototype.setTopMul = function (e) {
    if (0 == e) {
      for (var t = 0; t < this.wheelMul.childrenCount; t++) {
        var o = this.wheelMul.children[t].getComponent(cc.Label);
        var i = this.muls[t];
        o.string = 0 == i ? "∞" : "x" + i;
      }
    } else {
      var n = (e - 1) % 6;
      this.wheelMul.children[n].getComponent(cc.Label).string = "x" + (e + 5);
    }
  };
  _ctor.prototype.resetTopMul = function (e) {
    this.curMul.string = "x" + (e + 1);
    for (var t = 0; t < this.wheelMul.childrenCount; t++) {
      var o = (t + 6 - e % 6) % 6;
      var i = e + o;
      this.wheelMul.children[t].getComponent(cc.Label).string = 0 == i ? "∞" : "x" + i;
      this.wheelMul.children[t].x = this.mulpos[o].x;
      this.wheelMul.children[t].y = this.mulpos[o].y;
    }
  };
  _ctor.prototype.playTopMulAnim = function (e) {
    var t = this;
    this.curMul.node.active = false;
    var o = cc.rotateBy(.3, -60);
    var i = cc.callFunc(function () {
      t.curMul.string = "x" + (e + 1);
      t.curMul.node.active = true;
      var o = e > 5 ? 5 : e;
      t.wheelLight.active = true;
      t.wheelLizi.active = true;
      var i = t.wheelLight.getComponent(sp.Skeleton);
      var n = t.wheelLizi.getComponent(sp.Skeleton);
      i.setAnimation(0, "animation", false);
      i.setCompleteListener(function () {
        i.setCompleteListener(null);
        t.wheelLight.active = false;
      });
      n.setAnimation(0, "animation", false);
      n.setCompleteListener(function () {
        n.setCompleteListener(null);
        t.wheelLizi.active = false;
      });
      gAudio.playSound("sound/mul" + o, B);
    });
    this.wheel.node.runAction(cc.sequence(o, i));
    for (var n = 0; n < this.wheelMul.childrenCount; n++) {
      var r = (n + 6 - e % 6) % 6;
      var l = cc.moveTo(.3, this.mulpos[r]);
      this.wheelMul.children[n].runAction(l);
    }
    gAudio.playSound("sound/wheelroll", B);
  };
  _ctor.prototype.resetTopMulAll = function () {
    var e = this;
    if (0 != this.nMulIndex) {
      this.wheelBlur.active = true;
      var t = cc.rotateBy(.3, 360);
      var o = cc.callFunc(function () {
        e.wheelBlur.active = false;
      });
      this.wheelBlur.runAction(cc.sequence(t, o));
      this.nMulIndex = 0;
      this.setTopMul(this.nMulIndex);
      this.curMul.string = "x1";
      for (var i = 0; i < this.wheelMul.childrenCount; i++) {
        this.wheelMul.children[i].x = this.mulpos[i].x;
        this.wheelMul.children[i].y = this.mulpos[i].y;
      }
    }
  };
  _ctor.prototype.showFreeMidAnim = function () {
    var e = this;
    if (this.lastIsWin && this.isFree || this.firstFree) {
      gAudio.playSound("sound/freespin", B);
      this.midLight1.node.active = true;
      this.midLight2.node.active = true;
      this.midLight1.setAnimation(0, "animation", false);
      this.midLight1.setCompleteListener(function () {
        e.midLight1.setCompleteListener(null);
        e.midLight1.node.active = false;
      });
      this.midLight2.setAnimation(0, "animation", false);
      this.midLight2.setCompleteListener(function () {
        e.midLight2.setCompleteListener(null);
        e.midLight2.node.active = false;
      });
      for (var t = 0; t < this.speedMask.childrenCount; ++t) {
        if (2 != t) {
          var o = this.speedMask.children[t];
          o.active = true;
          o.opacity = 0;
          var i = cc.fadeTo(.25, 160);
          o.runAction(i);
        }
      }
      this.midKuang.active = true;
      for (t = 0; t < this.midKuang.childrenCount; t++) {
        this.midKuang.children[t].opacity = 0;
      }
      var n = cc.delayTime(.9);
      var r = cc.callFunc(function () {
        var t = function (t) {
          var o = e.midKuang.children[t];
          o.active = true;
          o.scale = 2;
          var i = cc.delayTime(.25 * t);
          var n = cc.fadeTo(.1, 110);
          var r = cc.scaleTo(.1, .7);
          var l = cc.fadeTo(.1, 255);
          var c = cc.delayTime(.15);
          var a = cc.fadeTo(.5, 0);
          var s = cc.callFunc(function () {
            if (t == e.midKuang.childrenCount - 1) {
              var o = function (t) {
                if (2 != t) {
                  var o = e.speedMask.children[t];
                  o.opacity = 160;
                  var i = cc.delayTime(.3);
                  var n = cc.fadeTo(.35, 0);
                  var r = cc.callFunc(function () {
                    o.active = false;
                  });
                  o.runAction(cc.sequence(i, n, r));
                }
              };
              for (var i = 0; i < e.speedMask.childrenCount; ++i) {
                o(i);
              }
            }
          });
          o.runAction(cc.sequence(i, n, cc.spawn(r, l), c, a, s));
        };
        for (var o = 0; o < e.midKuang.childrenCount; o++) {
          t(o);
        }
      });
      this.midKuang.runAction(cc.sequence(n, r));
    }
  };
  _ctor.prototype.updateBtnState = function () {
    var e = u;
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
    var e = this.rollBtn.node.getComponent(sp.Skeleton);
    e.setAnimation(0, "anniu_click", false);
    e.setCompleteListener(function () {
      e.setCompleteListener(null);
      e.setAnimation(0, "stop", true);
    });
  };
  _ctor.prototype.itemStopAction = function (e) {
    var t = this;
    if (!this.rollOnStop[e]) {
      var o = this.rollSpeedIndex[e];
      this.rollOnStop[e] = true;
      if (this.preSpeed) {
        e == $WLDD_config.WLDD_config.w - 1 && gAudio.playSound("sound/quickdown", B);
      } else if (o) {
        e < $WLDD_config.WLDD_config.w - 1 && gAudio.playSound("sound/speedstop", B);
      } else {
        gAudio.playSound("sound/linedown", B);
      }
      var i = false;
      if (e < $WLDD_config.WLDD_config.w - 1) {
        var n = e + 1;
        this.rollSpeedIndex[n] && (i = true);
      }
      if (i) {
        gAudio.playSound("sound/speed", B);
        n = e + 1;
        this.enableSpeedAnim(n, true);
        this.rollOnSpeed[n] = true;
        this.rollCircle[n] -= 4;
        this.rollStopIndex[n] = false;
        var r = this.rollTopIndex[n];
        this.offSpeed = .38;
        this.rollMoveSpeed[n] = 53 - r * ($WLDD_config.WLDD_config.gh / 53) * this.offSpeed;
        var l = this.rollNode.children[n];
        for (var c = 0; c < l.childrenCount; ++c) {
          l.getChildByName(c.toString()).getComponent($WLDD_item.WLDD_item).setBlur(false);
        }
      }
      var a = o ? .2 : .1;
      var s = this.rollNode.children[e];
      var u = function (n) {
        var r = s.getChildByName(n.toString());
        r.zIndex = d.lineCount - n - 1;
        var l = r.getComponent($WLDD_item.WLDD_item);
        var c = n * $WLDD_config.WLDD_config.gh + $WLDD_config.WLDD_config.gh / 2;
        o || (r.y = c);
        var u = function () {
          var c = e == $WLDD_config.WLDD_config.w - 1;
          r.getComponent($WLDD_item.WLDD_item).setBlur(false);
          if (l.cardType == $WLDD_config.WLDD_config.item_type.free && n > 0 && n < t.lineCount - 1) {
            gAudio.playSound("sound/freedown", B);
            if (t.checkFree) {
              if (c) {
                (a = r.getComponent($WLDD_item.WLDD_item)).playWildDownAnim(1);
              } else {
                r.active = false;
                var a;
                var s = t.resultNode.children[e].getChildByName(n.toString());
                s.active = true;
                (a = s.getComponent($WLDD_item.WLDD_item)).setType(l.cardType);
                a.playWildDownAnim(1);
              }
            } else {
              (a = r.getComponent($WLDD_item.WLDD_item)).playWildDownAnim(1);
            }
          }
          if (n == t.lineCount - 1) {
            if (o) {
              !c && t.enableSpeedMask(e, true);
              t.enableSpeedAnim(e, false);
              t.rollOnSpeed[e] = false;
            } else if (i) {
              for (var u = e; u >= 0; --u) {
                t.enableSpeedMask(u, true);
              }
            }
            c && t.rollEnd();
          }
        };
        if (d.preSpeed) {
          u();
        } else {
          var h = cc.moveTo(.1, cc.v2(r.x, r.y + 10));
          var p = cc.callFunc(function () {
            r.getComponent($WLDD_item.WLDD_item).setBlur(false);
          });
          var g = cc.moveTo(a, cc.v2(r.x, c));
          var v = cc.callFunc(function () {
            u();
          });
          var y = [h, p, g, v];
          o && (y = [g, v]);
          r.runAction(cc.sequence(y));
        }
      };
      var d = this;
      for (var h = 0; h < this.lineCount; ++h) {
        u(h);
      }
    }
  };
  _ctor.prototype.enableSpeedAnim = function (e, t) {
    var o = this.speedAnim.children[e].getComponent(sp.Skeleton);
    o.node.active = true;
    if (t) {
      o.setAnimation(0, "animation", true);
    } else {
      o.node.active = false;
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
      var t = this.getOnSpeedIndex();
      for (var o = 0; o < this.rollIndex; ++o) {
        var i = this.rollNode.children[o];
        var n = this.rollMoveSpeed[o];
        if (!this.rollOnStop[o]) {
          for (var r = 0; r < i.childrenCount; ++r) {
            (a = i.getChildByName(r.toString())).y -= n;
            var l = $WLDD_config.WLDD_config.gh / 2 - 20;
            if (a.y < l) {
              if (this.rollStopIndex[o] && 0 == r) {
                if (o <= t) {
                  this.itemStopAction(o);
                  break;
                }
                e[o] = a;
              } else {
                e[o] = a;
              }
            }
          }
        }
      }
      for (var c in e) {
        o = Number(c);
        i = this.rollNode.children[o];
        var a;
        var u = this.rollTopIndex[o];
        var d = i.getChildByName(u.toString());
        (a = e[o]).y = d.y + $WLDD_config.WLDD_config.gh;
        a.zIndex = d.zIndex - 1;
        var h = a.getComponent($WLDD_item.WLDD_item);
        if (++u > i.childrenCount - 1) {
          u = 0;
          if (!this.rollStopIndex[o]) {
            this.rollCircle[o]++;
            this.rollCircle[o] >= this.rollTotalCircle[o] && (this.rollStopIndex[o] = true);
          }
        }
        this.rollTopIndex[o] = u;
        if (this.rollStopIndex[o] && u >= 0 && u < $WLDD_config.WLDD_config.h + this.testServer.showOther) {
          var p = this.testServer.resultMap[this.resultStep][o][u];
          if (o > t) {
            h.randomType();
            this.isFree && 2 == o && h.setGold(true);
          } else {
            h.setType(p);
          }
        } else {
          h.randomType();
          this.isFree && 2 == o && h.setGold(true);
        }
      }
      for (o = 0; o < this.rollOnSpeed.length; ++o) {
        if (this.rollOnSpeed[o]) {
          this.rollMoveSpeed[o] -= this.offSpeed;
          this.rollMoveSpeed[o] < 6 && (this.rollMoveSpeed[o] = 6);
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
    gAudio.playMusic("sound/bgm_fs", B);
    gAudio.playSound("sound/freein", B);
    this.freeView.active = true;
    this.freeView.opacity = 0;
    var o = cc.fadeTo(.5, 255);
    var i = this.freeView.getChildByName("sure");
    i.active = false;
    var n = this.freeView.getChildByName("btn_anim");
    n.active = false;
    var r = this.freeView.getChildByName("count");
    var l = this.freeView.getChildByName("freespin_won");
    var c = this.freeView.getChildByName("freature_loading");
    r.scale = 0;
    l.scale = 0;
    c.scale = 0;
    var a = cc.callFunc(function () {
      n.active = true;
      i.active = true;
      var o = n.getComponent(sp.Skeleton);
      o.setAnimation(0, "button_in", false);
      o.setCompleteListener(function () {
        o.setCompleteListener(null);
        o.setAnimation(0, "button_idle", true);
      });
      var a = cc.scaleTo(.3, 1);
      r.runAction(a);
      a = cc.scaleTo(.3, 1);
      l.runAction(a);
      a = cc.scaleTo(.3, 1);
      var s = cc.delayTime(.3);
      c.runAction(cc.sequence(s, a));
      t.freeBottomCount.active = true;
      t.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = e.toString();
      t.freeBottomCount.getChildByName("count").active = true;
      t.freeBottomCount.getChildByName("remaining_fs").active = true;
      t.freeBottomCount.getChildByName("last_fs").active = false;
      t.candlefire.setAnimation(0, "free_mode", true);
      t.wheel.setAnimation(0, "free_wheel", true);
      t.freeBg.active = true;
      t.freeMidBg.active = true;
      t.freeBottomBg.active = true;
      t.freeCandle.active = true;
      t.rollBtn.node.active = false;
      t.autoBtn.node.active = false;
      t.optBtns.active = false;
      t.goldInfo.getChildByName("bet").y = -45;
      t.goldInfo.getChildByName("reward").y = -45;
      t.goldInfo.getChildByName("gold").y = -45;
    });
    var s = cc.delayTime(8);
    var u = cc.callFunc(function () {
      t.freeSureBtnCall();
    });
    var d = cc.sequence(o, a, s, u);
    this.freeView.stopAllActions();
    this.freeView.runAction(d);
    var h = this.freeView.getChildByName("bg_anim").getComponent(sp.Skeleton);
    h.setAnimation(0, "start_in", false);
    h.setCompleteListener(function () {
      h.setCompleteListener(null);
      h.setAnimation(0, "start_idle", false);
    });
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
    gAudio.playMusic("sound/bgm_mg", B);
    this.freeResult.active = true;
    this.freeResult.opacity = 0;
    this.candlefire.setAnimation(0, "normal_mode", true);
    this.wheel.setAnimation(0, "normal_wheel", true);
    this.freeBg.active = false;
    this.freeMidBg.active = false;
    this.freeBottomBg.active = false;
    this.freeCandle.active = false;
    if (e > 0) {
      gAudio.playSound("sound/bgm_totalwin_main", B);
      gAudio.pauseMusic();
      var o = cc.fadeTo(.3, 255);
      var i = this.freeResult.getChildByName("sure");
      i.active = false;
      var n = this.freeResult.getChildByName("midNode");
      n.scale = 0;
      var r = this.freeResult.getChildByName("btn_anim");
      r.active = false;
      n.getChildByName("freeCount").getComponent(cc.Label).string = "" + this.freeTotalCount;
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
        t.btnState = u.idle;
        t.setOptBtnEnable(true);
        t.optBtns.active = true;
        t.goldInfo.getChildByName("bet").y = 195;
        t.goldInfo.getChildByName("reward").y = 195;
        t.goldInfo.getChildByName("gold").y = 195;
      });
      var c = cc.sequence(o, l);
      this.freeResult.stopAllActions();
      this.freeResult.runAction(c);
      var a = this.freeResult.getChildByName("bg_anim").getComponent(sp.Skeleton);
      a.setAnimation(0, "end_in", false);
      this.freeResult.getChildByName("bg_anim2").getComponent(sp.Skeleton).setAnimation(0, "end_idle", true);
      var d = n.getChildByName("count");
      d.getComponent(cc.Label).string = "0.00";
      var p = d.getComponent($GoldRoll.GoldRoll);
      p.play(0, e / this.testServer.goldRate, 4);
      p.endCall = function () {
        gAudio.stopSound("sound/bgm_totalwin_main");
        gAudio.playSound("sound/bgm_totalwin_end", B);
        r.active = true;
        i.active = true;
        var o = r.getComponent(sp.Skeleton);
        o.setAnimation(0, "button_in", false);
        o.setCompleteListener(function () {
          o.setCompleteListener(null);
          o.setAnimation(0, "button_idle", false);
        });
        var n = cc.scaleTo(.2, 1.2);
        var l = cc.scaleTo(.2, 1);
        d.runAction(cc.sequence(n, l));
        a.setAnimation(0, "end_end", false);
        var c = cc.delayTime(8);
        var s = cc.callFunc(function () {
          gAudio.stopSound("sound/bgm_totalwin_end");
          gAudio.resumeMusic();
          t.resultSureBtnCall(e);
        });
        i.runAction(cc.sequence(c, s));
      };
      this.resetTopMulAll();
    } else {
      this.resetTopMulAll();
      this.freeBottomCount.active = false;
      this.freeBottomCount.getChildByName("count").active = false;
      this.freeBottomCount.getChildByName("remaining_fs").active = false;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      this.rollBtn.node.active = true;
      this.isAutoRoll && (this.autoBtn.node.active = true);
      this.curGameState = s.ready;
      this.rollBtn.interactable = true;
      this.btnState = u.idle;
      this.setOptBtnEnable(true);
      this.optBtns.active = true;
      this.goldInfo.getChildByName("bet").y = 195;
      this.goldInfo.getChildByName("reward").y = 195;
      this.goldInfo.getChildByName("gold").y = 195;
      this.resultSureBtnCall(e);
    }
  };
  _ctor.prototype.freeSureBtnCall = function () {
    var e = this;
    if (!this.onFreeFade) {
      gAudio.playSound("sound/freebutton", B);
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
      gAudio.playSound("sound/freebutton", B);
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
      gAudio.playSound("sound/bgm_totalwin_end", B);
      this.onFreeResult = true;
      var t = this.freeResult.getChildByName("sure");
      var o = this.freeResult.getChildByName("btn_anim");
      var i = this.freeResult.getChildByName("midNode").getChildByName("count");
      var n = this.freeResult.getChildByName("bg_anim").getComponent(sp.Skeleton);
      var r = i.getComponent($GoldRoll.GoldRoll);
      r.getComponent($GoldRoll.GoldRoll).pause();
      r.getComponent(cc.Label).string = this.freeTotalGet.toFixed(2);
      o.active = true;
      t.active = true;
      var l = o.getComponent(sp.Skeleton);
      l.setAnimation(0, "button_in", false);
      l.setCompleteListener(function () {
        l.setCompleteListener(null);
        l.setAnimation(0, "button_idle", false);
      });
      var c = cc.scaleTo(.2, 1.2);
      var a = cc.scaleTo(.2, 1);
      i.runAction(cc.sequence(c, a));
      n.setAnimation(0, "end_end", false);
      var s = cc.delayTime(8);
      var u = cc.callFunc(function () {
        gAudio.stopSound("sound/bgm_totalwin_end");
        gAudio.resumeMusic();
        e.resultSureBtnCall(e.freeTotalGet);
      });
      t.runAction(cc.sequence(s, u));
    }
  };
  _ctor.prototype.setResult = function (e) {
    undefined === e && (e = true);
    var t = this.testServer;
    var o = t.resultMap[this.resultStep];
    for (var i = 0; i < $WLDD_config.WLDD_config.w; ++i) {
      var n = this.rollNode.children[i];
      var r = this.resultNode.children[i];
      for (var l = 0; l < $WLDD_config.WLDD_config.h + t.showOther; ++l) {
        var c = n.getChildByName(l.toString());
        c.zIndex = this.lineCount - l - 1;
        var a = o[i][l];
        var s = c.getComponent($WLDD_item.WLDD_item);
        s.setType(a);
        e && l > 0 && l < $WLDD_config.WLDD_config.h + t.showOther - 1 && s.playWildDownAnim(this.checkFree ? 3 : 2);
        r.getChildByName(l.toString()).getComponent($WLDD_item.WLDD_item).setType(a);
      }
    }
  };
  _ctor.prototype.enableResultNode = function (e) {
    for (var t = 0; t < $WLDD_config.WLDD_config.w; ++t) {
      var o = this.resultNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        o.getChildByName(i.toString()).active = e;
      }
    }
  };
  _ctor.prototype.enableRollNode = function (e) {
    for (var t = 0; t < $WLDD_config.WLDD_config.w; ++t) {
      var o = this.rollNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        var n = o.getChildByName(i.toString());
        n.active = e;
        var r = n.getComponent($WLDD_item.WLDD_item);
        e && r.cardType == $WLDD_config.WLDD_config.item_type.free && r.setType($WLDD_config.WLDD_config.item_type.free);
      }
    }
  };
  _ctor.prototype.rollEnd = function () {
    var e = this;
    this.curSoundDelay = 4;
    this.soundIndex = 1;
    gAudio.stopSound("sound/rolling");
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
    this.btnState = u.gray;
    var o = cc.delayTime(this.testServer.removeMap.length > 0 ? .2 : 0);
    var i = cc.callFunc(function () {
      e.checkRemove(e.resultStep, function () {
        e.showResult();
      });
    });
    this.node.runAction(cc.sequence(o, i));
  };
  _ctor.prototype.showFirstFreeHuAnim = function (e) {
    for (var t = 0; t < $WLDD_config.WLDD_config.w; ++t) {
      var o = this.rollNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        var n = o.getChildByName(i.toString()).getComponent($WLDD_item.WLDD_item);
        n.cardType == $WLDD_config.WLDD_config.item_type.free && n.playWildDownAnim(3);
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
          e.curGameState = s.ready;
          e.freeCount--;
          e.setFreeTime(e.freeCount);
          e.rollBegin();
        } else {
          e.scheduleOnce(function () {
            e.showFreeResult(e.freeTotalGet);
          }, .5);
        }
      } else {
        e.curGameState = s.ready;
        if (e.autoCount > 0) {
          e.resetTopMulAll();
          e.autoCount--;
          e.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = e.autoCount.toString();
          e.rollBegin();
        } else {
          e.btnState = u.idle;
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
    this.lastIsWin = r > 0;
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
      this.scheduleOnce(t, .2);
    }
  };
  _ctor.prototype.playWinAnimPop = function (e, t) {
    this.bigWinView.getComponent($WLDD_BigWin.WLDD_BigWin).endListener = t;
    var o = this.testServer.goldRate;
    this.bigWinView.getComponent($WLDD_BigWin.WLDD_BigWin).play(e / o, this.curBet / o);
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
        i.opacity = 160;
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
  _ctor.prototype.checkRemove = function (e, t) {
    var o = this;
    var i = this.testServer.removeMap[e];
    if (!i) {
      return t();
    }
    var n;
    var r;
    var l;
    var c = this.isSpeed && !this.isFree;
    this.enableRewardMask(true);
    $WLDD_config.WLDD_config.h;
    this.testServer.showOther;
    var s = [];
    var u = [];
    var d = [];
    var h = [];
    for (var p = 0; p < $WLDD_config.WLDD_config.w; ++p) {
      var g = 0;
      u.push({
        line: p,
        height: 0
      });
      for (var v = 0; v < this.lineCount; ++v) {
        var y = i[p][v];
        if (Boolean(y >= 0)) {
          y <= 10 && h.push(y);
          var C = this.rollNode.children[p].getChildByName(v.toString());
          var _ = C.getComponent($WLDD_item.WLDD_item);
          var b = this.resultNode.children[p].getChildByName(v.toString());
          var S = b.getComponent($WLDD_item.WLDD_item);
          C.active = false;
          b.active = true;
          S.setType(_.cardType);
          S.setGold(_.isGold);
          var D = {
            result: S,
            roll: _,
            x: p,
            y: v,
            sort: g
          };
          s.push(D);
          if (!_.isGold) {
            g++;
            v > u[p].height && (u[p].height = v);
          }
        }
      }
      d.push(g);
    }
    h = Array.from(new Set(h));
    u.sort(function (e, t) {
      return t.line - e.line;
    });
    n = function () {
      var e = cc.delayTime(0);
      var t = cc.callFunc(function () {
        gAudio.playSound("sound/icon_boom", B);
        var e = function (e) {
          var t = s[e].result;
          t.playRewardAnim(2, function () {
            t.node.active = false;
            var i = s[e].roll;
            if (i.isGold) {
              i.reset();
              i.setType($WLDD_config.WLDD_config.item_type.baida);
              i.playWildChangeAnim();
              gAudio.playSound("sound/icon_change_wd", B);
            } else {
              var n = s[e].sort;
              var l = (o.lineCount + n) * $WLDD_config.WLDD_config.gh + $WLDD_config.WLDD_config.gh / 2;
              i.node.y = l;
              i.node.zIndex = -n - 1;
              var c = o.testServer.resultMap[o.resultStep + 1];
              var a = s[e].x;
              var u = c[a][o.lineCount - d[a] + n];
              i.reset();
              i.setType(u);
            }
            i.node.active = true;
            e == s.length - 1 && r();
          });
        };
        for (var t = 0; t < s.length; ++t) {
          e(t);
        }
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(e, t));
    };
    r = function () {
      o.addTopMul();
      var e = o.nMulIndex;
      gAudio.playSound("sound/1/bei" + (e + 1) + "gold", B);
      o.playTopMulAnim(e);
      o.setTopMul(e);
      var t = cc.delayTime(.3);
      var i = cc.callFunc(function () {
        l();
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(t, i));
    };
    l = function () {
      var e = [];
      var n = [];
      var r = 0;
      for (var l = 0; l < $WLDD_config.WLDD_config.w; ++l) {
        var a = [];
        var s = [];
        var d = 0;
        for (var h = 0; h < o.lineCount; ++h) {
          var p = i[l][h];
          var g = Boolean(p >= 0);
          a.push(d);
          if (g) {
            o.rollNode.children[l].getChildByName(h.toString()).getComponent($WLDD_item.WLDD_item);
            if (!o.resultNode.children[l].getChildByName(h.toString()).getComponent($WLDD_item.WLDD_item).isGold) {
              s.push({
                x: l,
                y: h
              });
              d++;
            }
          }
        }
        d > r && (r = d);
        e.push(a);
        n.push(d);
        for (var v = 0; v < s.length; ++v) {
          var y = s[v];
          e[y.x][y.y] = d;
        }
      }
      var C = 0;
      var _ = c ? .03 : .07;
      var B = c ? .07 : .1;
      var b = c ? .07 : .1;
      var S = c ? .07 : .1;
      var D = c ? .07 : .1;
      var w = function (t) {
        var r = u[t];
        var l = e[r.line];
        var c = o.rollNode.children[r.line];
        if (n[r.line] > 0) {
          var a = cc.delayTime(C * _);
          var s = cc.callFunc(function () {
            for (var e = 0; e < l.length; ++e) {
              var t = c.getChildByName(e.toString());
              var n = l[e];
              if (n > 0) {
                var a = n * B;
                var s = n * $WLDD_config.WLDD_config.gh;
                var u = [cc.moveBy(a, 0, -s).easing(cc.easeIn(1)), cc.moveBy(b, 0, 20), cc.moveBy(S, 0, -20), cc.callFunc(function () {})];
                var d = i[r.line][e];
                var h = Boolean(d >= 0);
                t.getComponent($WLDD_item.WLDD_item);
                var p = o.resultNode.children[r.line].getChildByName(e.toString()).getComponent($WLDD_item.WLDD_item).isGold;
                if (h && !p) {
                  var g = cc.delayTime(D);
                  u.unshift(g);
                }
                t.runAction(cc.sequence(u));
              }
            }
          });
          var d = cc.sequence(a, s);
          c.runAction(d);
          C++;
        }
      };
      for (l = 0; l < u.length; ++l) {
        w(l);
      }
      var A = C * _ + r * S + b + S + D;
      var L = cc.delayTime(A);
      var N = cc.callFunc(function () {
        o.resultStep++;
        o.resetRoll();
        o.setResult(false);
        o.checkRemove(o.resultStep, t);
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(L, N));
    };
    (function (e) {
      var t = function (t) {
        var i = s[t].result;
        var n = cc.delayTime(0 * t);
        var r = cc.callFunc(function () {
          i.playRewardAnim(1, function () {
            if (t == s.length - 1) {
              o.enableRewardMask(false);
              e && e();
            }
          });
        });
        var l = cc.sequence(n, r);
        i.node.runAction(l);
      };
      for (var i = 0; i < s.length; ++i) {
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
    })(n);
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
      e.x = 31;
      var l = cc.delayTime(2);
      var c = cc.moveTo(n / r * 6, cc.v2(-n - 20, 0));
      var a = cc.callFunc(function () {
        t.midTipShowIndex++;
        if (t.midTipShowIndex >= t.midTips.childrenCount) {
          t.midTipShowIndex = 0;
          t.randomTipShowIndex();
        }
        t.playMidTips();
      });
      e.runAction(cc.sequence(l, c, a));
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
        this.resetTopMulAll();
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
          color: $WLDD_config.WLDD_config.theme_color,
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
          color: $WLDD_config.WLDD_config.theme_color
        });
        break;
      case "show_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("menu");
        break;
      case "quit":
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.quit_game, $WLDD_config.WLDD_config.theme_color);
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
          color: $WLDD_config.WLDD_config.theme_color,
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
        var l = Boolean(n);
        var c = Boolean(r);
        gAudio.setMusicVolume(l ? 0 : 1);
        gAudio.setSoundVolume(c ? 0 : 1);
        var u = gAudio.getMusicVolume() > 0 ? "Group" : "ic_soundoff";
        gHelper.loadPic("image/common/" + u, this.menuBtns.getChildByName("sound").getChildByName("btn"), B);
        break;
      case "odds":
        gAudio.playSound("sound/menu_icon_press");
        var d = [];
        for (var h = 1; h <= 3; ++h) {
          d.push("image/setting2/peifu/" + h);
        }
        gUI.showLayer(gConfig.layer.odds, {
          pics: d,
          color: $WLDD_config.WLDD_config.theme_color,
          game: B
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
          color: $WLDD_config.WLDD_config.theme_color,
          game: B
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
          color: $WLDD_config.WLDD_config.theme_color,
          freeType: $WLDD_config.WLDD_config.item_type.free,
          mulConfig: $WLDD_config.WLDD_config.item_mul,
          custom: function (e) {
            gUI.showLayer("prefab/WLDD_BetDetail", {
              goldRate: o.testServer.goldRate,
              mulConfig: $WLDD_config.WLDD_config.item_mul,
              freeType: $WLDD_config.WLDD_config.item_type.free,
              color: e.color,
              detailId: e.detailId,
              order: e.order
            }, B);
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
      var t = cc.fadeTo(.3, 0);
      var o = cc.callFunc(function () {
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
      var l = "show" == e;
      var c = l ? -150 : 150;
      n.y = l ? r + c : r;
      n.opacity = l ? 0 : 255;
      var a = cc.moveTo(.17, cc.v2(n.x, n.y - c));
      var s = cc.fadeTo(.17, l ? 255 : 0);
      var u = cc.spawn(a, s);
      var d = cc.callFunc(function () {
        n.active = l;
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
    for (var l = 0; l < r.node.childrenCount; ++l) {
      r.node.children[l].color = i.color;
    }
    i = o.add;
    (r = (n = this.optBtns.getChildByName("add")).getChildByName("btn").getComponent(cc.Button)).node.color = i.color;
    r.normalColor = i.normal;
    r.pressedColor = i.press;
    r.hoverColor = i.hover;
    r.disabledColor = i.disable;
    for (l = 0; l < r.node.childrenCount; ++l) {
      r.node.children[l].color = i.color;
    }
    i = o.menu;
    (r = (n = this.optBtns.getChildByName("menu")).getChildByName("btn").getComponent(cc.Button)).node.color = i.color;
    r.normalColor = i.normal;
    r.pressedColor = i.press;
    r.hoverColor = i.hover;
    r.disabledColor = i.disable;
    for (l = 0; l < r.node.childrenCount; ++l) {
      r.node.children[l].color = i.color;
    }
    i = o.auto;
    (r = (n = this.optBtns.getChildByName("auto")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (l = 0; l < r.node.childrenCount; ++l) {
      r.node.children[l].color = e;
    }
    i = o.speed;
    (r = (n = this.optBtns.getChildByName("speed")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (l = 0; l < r.node.childrenCount; ++l) {
      r.node.children[l].color = e;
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
  _ctor.prototype.showWinCount = function (e, t, o) {
    t = (t / this.testServer.goldRate).toFixed(2);
    this.midTips.active = false;
    this.winCount.active = true;
    var i = this.winCount.getChildByName("cur_win");
    var n = this.winCount.getChildByName("total_win");
    i.active = "cur" == e;
    n.active = "total" == e;
    this.winCount.getChildByName("count").getComponent(cc.Label).string = "" + t;
    this.winGoldAnim.active = true;
    this.winGoldAnim.opacity = 255;
    var r = this.winGoldAnim.getChildByName("bg");
    r.opacity = 255;
    r.active = true;
    var l = this.testServer.getTotalWin(this.resultStep);
    var c = r.getComponent(sp.Skeleton);
    var a = 5 * this.curBet;
    if ("cur" == e) {
      if (l >= a) {
        c.setAnimation(0, "yfk2_in", false);
      } else {
        c.setAnimation(0, "yfk1_in", false);
      }
      var s = gHelper.random(1, 7);
      gAudio.playSound("sound/win" + s, B);
      gAudio.playSound("sound/getreward", B);
    }
    if ("total" == e) {
      if (l >= a) {
        c.setAnimation(0, "yfk3_in", false);
      } else {
        c.setAnimation(0, "yfk1_in", false);
      }
      if (l >= 3 * this.curBet && l <= 5 * this.curBet) {
        var u = this.winCount.getChildByName("count").getComponent($GoldRoll.GoldRoll);
        u.play(0, t, 1);
        u.endCall = function () {
          gAudio.stopSound("sound/totalwin1");
          gAudio.playSound("sound/totalwin2", B);
          o && o(r);
        };
        gAudio.playSound("sound/totalwin1", B);
      } else {
        o && o(r);
        gAudio.playSound("sound/totalwin", B);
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
    gHelper.loadPic(t, e, B);
    t = this.isSpeed ? "image/common/turbo_shadow" : "image/common/speed_off";
    gHelper.loadPic(t, e.children[0], B);
    var o = this.optBtns.getChildByName("speed").getChildByName("anim");
    o.active = false;
    o.color = $WLDD_config.WLDD_config.theme_color;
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
    t.color = $WLDD_config.WLDD_config.theme_color;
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
      gHelper.loadPic("image/common/ic_wallet_open 1", r, B);
    } else if ("speed" == t) {
      var l = this.isSpeed ? "shandian" : "speed_off";
      gHelper.loadPic("image/common/" + l, r, B);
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
      var n = (cc.winSize.width - $WLDD_config.WLDD_config.gw * $WLDD_config.WLDD_config.w) / 2;
      if (!(o < i.y + $WLDD_config.WLDD_config.gh || o > i.y + $WLDD_config.WLDD_config.gh * ($WLDD_config.WLDD_config.h + 1) || t < n || t > cc.winSize.width - n)) {
        gAudio.playSound("sound/cardclick", B);
        var r = Math.floor((t - n) / $WLDD_config.WLDD_config.gw);
        var l = r <= 2 ? "right" : "left";
        var c = Math.floor((o - i.y) / $WLDD_config.WLDD_config.gh);
        var a = this.rollNode.children[r].getChildByName("" + c).getComponent($WLDD_item.WLDD_item);
        var u = a.cardType;
        var d = "info_";
        u != $WLDD_config.WLDD_config.item_type.free && u != $WLDD_config.WLDD_config.item_type.baida || (d = "hu_");
        d += l;
        var h = this.itemInfoView.getChildByName("bg");
        for (var p = 0; p < this.itemInfoView.childrenCount; ++p) {
          var g = this.itemInfoView.children[p];
          "bg" != g.name && (g.active = false);
        }
        if (!h.active) {
          h.active = true;
          h.opacity = 0;
          var v = cc.fadeTo(.15, 130);
          h.stopAllActions();
          h.runAction(v);
        }
        var y = this.itemInfoView.getChildByName(d);
        y.active = true;
        if (u != $WLDD_config.WLDD_config.item_type.free && u != $WLDD_config.WLDD_config.item_type.baida) {
          var C = Object.keys($WLDD_config.WLDD_config.item_mul[u]);
          for (p = 0; p < C.length; ++p) {
            var _ = C[p];
            y.getChildByName("count" + (C.length - p)).getComponent(cc.Label).string = _;
            y.getChildByName("mul" + (C.length - p)).getComponent(cc.Label).string = $WLDD_config.WLDD_config.item_mul[u][Number(_)];
          }
        } else {
          var b = y.children[0];
          var S = u == $WLDD_config.WLDD_config.item_type.free ? "3个夺宝符号可触发免费旋转。" : "百搭符号可替代除夺宝符号外的所有符号。";
          b.getComponent(cc.Label).string = S;
        }
        var D = y.getChildByName("card").getComponent($WLDD_item.WLDD_item);
        var w = "right" == l ? $WLDD_config.WLDD_config.gw / 2 + 15 : -$WLDD_config.WLDD_config.gw / 2 - 15;
        D.node.x = w;
        D.node.y = 0;
        D.reset();
        D.setType(u);
        D.setGold(a.isGold);
        w = "right" == l ? -15 : $WLDD_config.WLDD_config.gw + 15;
        var A = r * $WLDD_config.WLDD_config.gw + n + w;
        var L = (c + 1) * $WLDD_config.WLDD_config.gh + i.y - $WLDD_config.WLDD_config.gh / 2;
        var N = this.itemInfoView.convertToNodeSpaceAR(cc.v2(A, L));
        y.x = N.x;
        y.y = N.y;
        var T = cc.fadeTo(.15, 255);
        y.opacity = 0;
        y.stopAllActions();
        y.runAction(T);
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
      var r = cc.sequence(i, n);
      o.stopAllActions();
      o.runAction(r);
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
    gAudio.playSound("sound/freeagain", B);
    this.freeAgain.runAction(cc.fadeTo(.1, 255));
    var n = this.freeAgain.getChildByName("anim1");
    n.active = false;
    var r = this.freeAgain.getChildByName("win");
    r.scale = 0;
    r.getChildByName("count").getComponent(cc.Label).string = t;
    r.stopAllActions();
    r.runAction(cc.scaleTo(.3, 1));
    var l = this.freeAgain.getChildByName("anim").getComponent(sp.Skeleton);
    l.setAnimation(0, "animation1", false);
    l.setCompleteListener(function () {
      l.setCompleteListener(null);
      l.setAnimation(0, "animation2", true);
      var c = i.freeBottomCount.getChildByName("count");
      var a = 0;
      for (var s = 0; s < t; s++) {
        var u = .2 * (s + 1);
        a += u;
        var d = cc.delayTime(u);
        var h = cc.moveTo(.1, cc.v2(c.x, c.y - 10));
        var p = cc.moveTo(.1, cc.v2(c.x, c.y));
        var g = cc.callFunc(function () {
          var o = c.getComponent(cc.Label).string;
          if (Number(o) < e + t) {
            c.getComponent(cc.Label).string = "" + (Number(o) + 1);
            n.active = true;
            n.getComponent(sp.Skeleton).setAnimation(0, "animation", false);
            n.getComponent(sp.Skeleton).setCompleteListener(function () {
              n.getComponent(sp.Skeleton).setCompleteListener(null);
              n.active = false;
            });
            gAudio.playSound("sound/freeagainnum", B);
          }
        });
        c.runAction(cc.sequence(d, cc.spawn(cc.sequence(h, p), g)));
      }
      var m = cc.delayTime(a + .3);
      var f = cc.callFunc(function () {
        l.setAnimation(0, "animation3", false);
        l.setCompleteListener(function () {
          i.freeAgain.active = false;
          o && o();
        });
        r.runAction(cc.scaleTo(.3, 0));
      });
      i.freeAgain.stopAllActions();
      i.freeAgain.runAction(cc.sequence(m, f));
    });
  };
  _ctor.prototype.newRecordMap = function () {};
  _ctor.prototype.newRecordItem = function () {};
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
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeAgain", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "pointAni", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "wheel", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "wheelBlur", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "wheelLizi", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "wheelLight", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "wheelMul", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeCandle", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeBg", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeMidBg", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeBottomBg", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "curMul", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "candlefire", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "midLight1", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "midLight2", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "midKuang", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($GameBase.GameBase);
exports.WLDD_main = exp_WLDD_main;