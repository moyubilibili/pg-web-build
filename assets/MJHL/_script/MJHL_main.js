var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MJHL_main = undefined;
var a;
var s;
var u;
var $Events = require("Events");
var $GoldRoll = require("GoldRoll");
var $GameBase = require("GameBase");
var $BigWin = require("BigWin");
var $MJHL_config = require("MJHL_config");
var $MJHL_item = require("MJHL_item");
var $MJHL_recordItem = require("MJHL_recordItem");
var $MJHL_recordMap = require("MJHL_recordMap");
var $TestServer = require("TestServer");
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
var S = $MJHL_config.MJHL_config.bundleName;
var exp_MJHL_main = function (e) {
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
    t.nMulView = null;
    t.fMulView = null;
    t.changeFreeLight = null;
    t.freeTopBg = null;
    t.freeTopPar = null;
    t.freeBottomPar = null;
    t.winGoldAnim = null;
    t.freeBottomCount = null;
    t.grayBg = null;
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
    t.recordMap = null;
    t.recordItem = null;
    t.testServer = new $TestServer.TestServer();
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
    t.fMulIndex = 0;
    t.onFreeFade = false;
    t.onResultFade = false;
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
    t.offSpeed = 0;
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
    t.mouseOnRoll = false;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.roomInfo = gPlayer.getInfo("roomInfo");
    this.setThemeColor($MJHL_config.MJHL_config.theme_color);
  };
  _ctor.prototype.init = function () {
    var e = this;
    var t = this.testServer;
    this.testServer.initEvent();
    var o = t.first_map;
    this.lineCount = $MJHL_config.MJHL_config.h + t.showOther;
    this.createRollView(this.rollNode, o);
    this.createRollView(this.resultNode, o);
    this.setThemeColor($MJHL_config.MJHL_config.theme_color);
    this.setGoldColor("roll_stop");
    this.showBtns("opt", false);
    this.setGoldNum(a.get, 0);
    this.rollNode.active = true;
    this.rollBtn.node.active = true;
    this.onBtnAction = false;
    this.rewardMask.active = false;
    this.speedMask.active = true;
    this.resultNode.active = true;
    this.freeView.active = false;
    this.checkFree = false;
    this.enableResultNode(false);
    this.nMulView.active = true;
    this.fMulView.active = false;
    this.changeFreeLight.node.active = false;
    this.setTopMul(this.nMulIndex);
    this.freeResult.active = false;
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
    gHelper.loadPic("image/common/" + n, this.menuBtns.getChildByName("sound").getChildByName("btn"), S);
    this.initItemInfoView();
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_ENTER, function () {
      e.mouseOnRoll = true;
    });
    this.rollBtn.node.on(cc.Node.EventType.MOUSE_LEAVE, function () {
      e.mouseOnRoll = false;
    });
  };
  _ctor.prototype.start = function () {
    gEvent.on($Events.GameEvent.UPD_USER, this.updateUserInfo, this);
    this.preData = gPlayer.getInfo("roomInfo");
    if (this.preData.free) {
      gAudio.playMusic("sound/bgm_bonus_loop", S);
    } else {
      gAudio.playMusic("sound/bgm_mg", S);
    }
    var e = this.testServer;
    this.preData.map && this.preData.map.length > 0 && e.initFirstMap(this.preData.map[this.preData.map.length - 1]);
    this.init();
    if (this.preData.free) {
      this.isFree = true;
      this.freeCount = this.preData.free;
      this.freeBottomCount.active = true;
      this.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = this.preData.free.toString();
      this.freeBottomPar.node.active = true;
      this.freeBottomPar.setAnimation(0, "mf_sxtx", true);
      this.freeTopPar.node.active = true;
      this.freeTopPar.setAnimation(0, "mf_sxtx", true);
      this.freeBottomCount.getChildByName("count").active = true;
      this.freeBottomCount.getChildByName("remaining_fs").active = true;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      this.rollBtn.node.active = false;
      this.autoBtn.node.active = false;
      this.optBtns.active = false;
      this.goldInfo.getChildByName("bet").y = 16;
      this.goldInfo.getChildByName("reward").y = 16;
      this.goldInfo.getChildByName("gold").y = 16;
      this.grayBg.active = false;
      this.setFreeTime(this.freeCount);
      this.nMulView.active = false;
      this.fMulView.active = true;
      var t = [2, 4, 6, 10];
      for (var o = 0; o < t.length; ++o) {
        if (this.preData.bonusMultiple == t[o]) {
          this.fMulIndex = o;
          break;
        }
      }
      this.fMulIndex = 0;
      this.setTopMul(this.fMulIndex);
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
      e.curBet = e.preData.curgrade * e.preData.curdouble * e.preData.base_arr[0];
      e.setGoldNum(a.bet, e.curBet);
      e.myGold = e.preData.gold;
      e.setGoldNum(a.bag, e.myGold);
      if (e.preData.free) {
        setTimeout(function () {
          e.freeCount--;
          e.setFreeTime(e.freeCount);
          e.rollBegin();
        }, 1e3);
        e.setGoldNum(a.get, e.preData.all_score);
      } else {
        e.setGoldNum(a.get, 0);
      }
    });
  };
  _ctor.prototype.createRollView = function (e, t) {
    var o = $MJHL_config.MJHL_config;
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
      c.width = $MJHL_config.MJHL_config.gw;
      var a = (cc.winSize.width - $MJHL_config.MJHL_config.gw * $MJHL_config.MJHL_config.w) / 2;
      if (a > 0 && (0 == r || r == $MJHL_config.MJHL_config.w - 1)) {
        c.width = $MJHL_config.MJHL_config.gw + a;
        c.x -= 0 == r ? a / 2 : -a / 2;
      }
      var s = this.speedAnim.children[r];
      s || ((s = cc.instantiate(this.speedAnim.children[0])).parent = this.speedAnim);
      s.x = l.x;
      s.active = false;
      for (var u = 0; u < this.lineCount; ++u) {
        var d = cc.instantiate(this.rollItem);
        d.parent = l;
        d.x = 0;
        d.y = u * o.gh + o.gh / 2;
        d.zIndex = this.lineCount - u - 1;
        d.name = "" + u;
        var h = d.getComponent($MJHL_item.MJHL_item);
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
          if (i[r] == $MJHL_config.MJHL_config.item_type.free && ++t >= 2) {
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
      for (var l = 0; l < $MJHL_config.MJHL_config.w; ++l) {
        this.rollSpeedIndex[l] = false;
      }
      this.checkFree = false;
    }
  };
  _ctor.prototype.updateMouseOnRoll = function () {
    var e = this.rollBtn.node.getChildByName("mouse_on");
    var t = this.mouseOnRoll && this.btnState == u.idle;
    e.active = t;
    t && e.getComponent(sp.Skeleton);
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
              gAudio.playSound("sound/1/roll_btn", S);
              t = this.testServer;
              o = this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string;
              this.curBet = Number(o) * t.goldRate;
              console.log("请求转动::::::", this.myGold, typeof this.myGold, this.curBet, typeof this.curBet);
              if (Number(this.myGold) < Number(this.curBet) && !this.isFree) {
                return this.showTips("钱包余额不足", "bag"), this.curGameState = s.ready, this.btnState = u.idle, this.rollBtn.interactable = true, this.autoCount > 0 && this.autoStopClick(), [2];
              } else {
                return [4, t.newResult(this.curBet, function () {
                  i.curGameState = s.roll;
                  if (!i.isFree) {
                    i.myGold -= i.curBet;
                    i.setGoldNum(a.bag, i.myGold);
                  }
                  var e = i.isSpeed && !i.isFree ? 0 : .15;
                  for (var t = 0; t < $MJHL_config.MJHL_config.w; ++t) {
                    i.rollTopIndex[t] = i.lineCount - 1;
                    i.rollStopIndex[t] = false;
                    i.rollCircle[t] = i.isSpeed && !i.isFree ? i.rollTotalCircle[t] - 1 : 0;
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
                        t.getComponent($MJHL_item.MJHL_item).setBlur(!(i.isSpeed && !i.isFree));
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
                      i.rollIndex == $MJHL_config.MJHL_config.w && (i.allOnRoll = true);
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
                    var f = i.winGoldAnim.getChildByName("bg");
                    if (i.winGoldAnim.active && f.active) {
                      var v = cc.fadeTo(.3, 0);
                      var y = cc.callFunc(function () {
                        f.active = false;
                        p();
                      });
                      f.stopAllActions();
                      f.runAction(cc.sequence(v, y));
                    } else {
                      p();
                    }
                  }
                  i.isFree || i.setGoldNum(a.get, 0);
                  i.itemInfoView.getChildByName("bg").active && i.screenMulFade();
                  i.preSpeed = i.isSpeed && !i.isFree;
                  gAudio.playSound("sound/1/roll_xipai", S, true);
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
    for (var e = 0; e < $MJHL_config.MJHL_config.w; ++e) {
      var t = this.rollNode.children[e];
      for (var o = 0; o < this.lineCount; ++o) {
        var i = t.getChildByName(o.toString());
        i.y = o * $MJHL_config.MJHL_config.gh + $MJHL_config.MJHL_config.gh / 2;
        i.zIndex = this.lineCount - o - 1;
        i.stopAllActions();
        i.getComponent($MJHL_item.MJHL_item).setBlur(false);
      }
    }
  };
  _ctor.prototype.quickStop = function () {
    if (!(this.isSpeed && !this.isFree)) {
      gAudio.playSound("sound/1/quick_down", S);
      this.resetRoll();
      this.setResult();
      this.rollEnd();
    }
  };
  _ctor.prototype.addTopMul = function () {
    if (this.isFree) {
      ++this.fMulIndex;
    } else {
      ++this.nMulIndex;
    }
    this.fMulIndex >= this.testServer.freeMul.length && (this.fMulIndex = this.testServer.freeMul.length - 1);
    this.nMulIndex >= this.testServer.normalMul.length && (this.nMulIndex = this.testServer.normalMul.length - 1);
  };
  _ctor.prototype.setTopMul = function (e) {
    var t = this.isFree ? this.fMulView : this.nMulView;
    for (var o = 0; o < t.childrenCount; ++o) {
      var i = o == e;
      t.children[o].getChildByName("light").active = i;
    }
  };
  _ctor.prototype.playTopMulAnim = function (e) {
    this.resetTopMulAnim();
    var t = (this.isFree ? this.fMulView : this.nMulView).children[e].getChildByName("anim");
    t.active = true;
    t.getComponent(sp.Skeleton).setAnimation(0, "beishu_tx", true);
    var o = this.isFree ? this.testServer.freeMul : this.testServer.normalMul;
    gAudio.playSound("sound/2/" + o[e] + "bei", S);
  };
  _ctor.prototype.resetTopMulAnim = function () {
    for (var e = 0; e < this.nMulView.childrenCount; ++e) {
      var t = this.nMulView.children[e];
      var o = this.fMulView.children[e];
      t.getChildByName("anim").active = false;
      o.getChildByName("anim").active = false;
    }
  };
  _ctor.prototype.showFreeTopMulAnim = function (e) {
    var t = this;
    this.fMulIndex = 0;
    this.freeTopBg.active = true;
    this.freeTopBg.opacity = 0;
    var o = cc.fadeTo(.5, 255);
    var i = cc.callFunc(function () {
      gAudio.playSound("sound/2/22-1", S);
      t.fMulView.active = true;
      var o = function (o) {
        var i = t.nMulView.children[o];
        i.active = true;
        var n = t.fMulView.children[o];
        n.active = true;
        n.opacity = 0;
        n.scale = 1.1;
        var r = n.getChildByName("light");
        r.active = true;
        var l = cc.delayTime(.3 * o);
        var c = cc.fadeTo(.3, 255);
        var a = cc.scaleTo(.3, 1);
        var s = cc.spawn(c, a);
        var u = cc.callFunc(function () {
          var l = n.getChildByName("anim");
          l.active = true;
          var c = l.getComponent(sp.Skeleton);
          c.setAnimation(0, "beishu_tx", false);
          c.setCompleteListener(function () {
            c.setCompleteListener(null);
            l.active = false;
            o == t.fMulView.childrenCount - 1 && e && e();
          });
          i.active = false;
          r.active = o == t.fMulIndex;
        });
        n.runAction(cc.sequence(l, s, u));
      };
      for (var i = 0; i < t.fMulView.childrenCount; ++i) {
        o(i);
      }
    });
    var n = cc.sequence(o, i);
    this.freeTopBg.runAction(n);
    this.changeFreeLight.node.active = true;
    this.changeFreeLight.setAnimation(0, "mf_db_guang", true);
    this.changeFreeLight.setCompleteListener(function () {
      t.changeFreeLight.setCompleteListener(null);
      t.changeFreeLight.node.active = false;
    });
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
  _ctor.prototype.updateSoundEffect = function (e) {
    if (this.curGameState == s.ready) {
      this.curSoundDelay += e;
      if (this.curSoundDelay > this.soundDelay) {
        this.curSoundDelay = 0;
        gAudio.playSound("sound/2/effect" + this.soundIndex, S);
        this.soundIndex++;
        this.soundIndex > 11 && (this.soundIndex = 1);
      }
    }
  };
  _ctor.prototype.playBtnStartAnim = function () {
    var e = this.rollBtn.node.getChildByName("start_anim");
    e.active = true;
    var t = e.getComponent(sp.Skeleton);
    t.setAnimation(0, "start", false);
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
        e == $MJHL_config.MJHL_config.w - 1 && gAudio.playSound("sound/1/quick_down", S);
      } else if (o) {
        if (e < $MJHL_config.MJHL_config.w - 1) {
          gAudio.playSound("sound/1/speed_stop", S);
        } else {
          gAudio.playSound("sound/1/final_speed_stop", S);
        }
      } else {
        gAudio.playSound("sound/1/line_down", S);
      }
      var i = false;
      if (e < $MJHL_config.MJHL_config.w - 1) {
        var n = e + 1;
        this.rollSpeedIndex[n] && (i = true);
      }
      if (i) {
        gAudio.playSound("sound/1/speed", S);
        n = e + 1;
        this.enableSpeedAnim(n, true);
        this.rollOnSpeed[n] = true;
        this.rollCircle[n] -= 5;
        this.rollStopIndex[n] = false;
        var r = this.rollTopIndex[n];
        this.offSpeed = .36;
        this.rollMoveSpeed[n] = 61 - r * ($MJHL_config.MJHL_config.gh / 61) * this.offSpeed;
        var l = this.rollNode.children[n];
        for (var c = 0; c < l.childrenCount; ++c) {
          l.getChildByName(c.toString()).getComponent($MJHL_item.MJHL_item).setBlur(false);
        }
      }
      var a = o ? .2 : .1;
      var s = this.rollNode.children[e];
      var u = function (n) {
        var r = s.getChildByName(n.toString());
        r.zIndex = d.lineCount - n - 1;
        var l = r.getComponent($MJHL_item.MJHL_item);
        var c = n * $MJHL_config.MJHL_config.gh + $MJHL_config.MJHL_config.gh / 2;
        o || (r.y = c);
        var u = function () {
          var c = e == $MJHL_config.MJHL_config.w - 1;
          r.getComponent($MJHL_item.MJHL_item).setBlur(false);
          if (l.cardType == $MJHL_config.MJHL_config.item_type.free && n > 0 && n < t.lineCount - 1) {
            gAudio.playSound("sound/1/hu_down", S);
            if (t.checkFree) {
              if (c) {
                (a = r.getComponent($MJHL_item.MJHL_item)).playHuDownAnim();
              } else {
                r.active = false;
                var a;
                var s = t.resultNode.children[e].getChildByName(n.toString());
                s.active = true;
                (a = s.getComponent($MJHL_item.MJHL_item)).setType(l.cardType);
                a.playHuDownAnim();
              }
            } else {
              (a = r.getComponent($MJHL_item.MJHL_item)).playHuDownAnim();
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
          var h = cc.moveTo(.1, cc.v2(r.x, r.y + 20));
          var p = cc.callFunc(function () {
            r.getComponent($MJHL_item.MJHL_item).setBlur(false);
          });
          var f = cc.moveTo(a, cc.v2(r.x, c));
          var v = cc.callFunc(function () {
            u();
          });
          var y = [h, p, f, v];
          o && (y = [f, v]);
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
      o.setAnimation(0, "start", false);
      o.setCompleteListener(function () {
        o.setCompleteListener(null);
        o.setAnimation(0, "loop", true);
      });
    } else {
      o.setAnimation(0, "end", false);
      o.setCompleteListener(function () {
        o.node.active = false;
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
  _ctor.prototype.update = function (e) {
    if (this.curGameState == s.roll) {
      var t = {};
      var o = this.getOnSpeedIndex();
      for (var i = 0; i < this.rollIndex; ++i) {
        var n = this.rollNode.children[i];
        var r = this.rollMoveSpeed[i];
        if (!this.rollOnStop[i]) {
          for (var l = 0; l < n.childrenCount; ++l) {
            (u = n.getChildByName(l.toString())).y -= r;
            var c = $MJHL_config.MJHL_config.gh / 2 - 20;
            if (u.y < c) {
              if (this.rollStopIndex[i] && 0 == l) {
                if (i <= o) {
                  this.itemStopAction(i);
                  break;
                }
                t[i] = u;
              } else {
                t[i] = u;
              }
            }
          }
        }
      }
      for (var a in t) {
        i = Number(a);
        n = this.rollNode.children[i];
        var u;
        var d = this.rollTopIndex[i];
        var h = n.getChildByName(d.toString());
        (u = t[i]).y = h.y + $MJHL_config.MJHL_config.gh;
        u.zIndex = h.zIndex - 1;
        var p = u.getComponent($MJHL_item.MJHL_item);
        if (++d > n.childrenCount - 1) {
          d = 0;
          if (!this.rollStopIndex[i]) {
            this.rollCircle[i]++;
            this.rollCircle[i] >= this.rollTotalCircle[i] && (this.rollStopIndex[i] = true);
          }
        }
        this.rollTopIndex[i] = d;
        if (this.rollStopIndex[i] && d >= 0 && d < $MJHL_config.MJHL_config.h + this.testServer.showOther) {
          var f = this.testServer.resultMap[this.resultStep][i][d];
          if (i > o) {
            p.randomType();
          } else {
            p.setType(f);
          }
        } else {
          p.randomType();
        }
      }
      for (i = 0; i < this.rollOnSpeed.length; ++i) {
        if (this.rollOnSpeed[i]) {
          this.rollMoveSpeed[i] -= this.offSpeed;
          this.rollMoveSpeed[i] < 6 && (this.rollMoveSpeed[i] = 6);
        }
      }
    }
    this.updateBtnState();
    this.updateSoundEffect(e);
    this.checkQuickStop();
    this.updateMouseOnRoll();
  };
  _ctor.prototype.checkQuickStop = function () {
    this.needQuickStop && this.allOnRoll && this.curGameState == s.roll && this.quickStop();
  };
  _ctor.prototype.showFreeView = function (e) {
    var t = this;
    gAudio.playMusic("sound/bgm_bonus_loop", S);
    gAudio.playSound("sound/1/getfree", S);
    this.freeView.active = true;
    this.freeView.opacity = 0;
    var o = cc.fadeTo(.5, 255);
    var i = this.freeView.getChildByName("sure");
    i.active = false;
    var n = this.freeView.getChildByName("btn_anim");
    n.active = false;
    var r = cc.callFunc(function () {
      n.active = true;
      i.active = true;
      (c = n.getComponent(sp.Skeleton)).setAnimation(0, "mf_butt_start_kaishi", false);
      c.setCompleteListener(function () {
        var e = 0;
        c.setCompleteListener(null);
        c.setCompleteListener(function () {
          if (++e >= 3) {
            c.setCompleteListener(null);
            t.freeSureBtnCall();
          }
        });
        c.setAnimation(0, "mf_butt_loop_kaishi", true);
      });
      t.freeBottomCount.active = true;
      t.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = e.toString();
      t.freeBottomPar.node.active = true;
      t.freeBottomPar.setAnimation(0, "mf_sxtx", true);
      t.freeTopPar.node.active = true;
      t.freeTopPar.setAnimation(0, "mf_sxtx", true);
      t.freeBottomCount.getChildByName("count").active = true;
      t.freeBottomCount.getChildByName("remaining_fs").active = true;
      t.freeBottomCount.getChildByName("last_fs").active = false;
      t.rollBtn.node.active = false;
      t.autoBtn.node.active = false;
      t.optBtns.active = false;
      t.goldInfo.getChildByName("bet").y = 16;
      t.goldInfo.getChildByName("reward").y = 16;
      t.goldInfo.getChildByName("gold").y = 16;
      t.grayBg.active = false;
    });
    var l = cc.sequence(o, r);
    this.freeView.stopAllActions();
    this.freeView.runAction(l);
    var c = this.freeView.getChildByName("bg_anim").getComponent(sp.Skeleton);
    c.setAnimation(0, "mf_xzjj", false);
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
  _ctor.prototype.freeSureBtnCall = function () {
    var e = this;
    if (!this.onFreeFade) {
      gAudio.playSound("sound/1/free_begin_sure", S);
      this.onFreeFade = true;
      this.freeView.getChildByName("btn_anim").active = false;
      var t = cc.fadeTo(.5, 0);
      var o = cc.callFunc(function () {
        e.freeView.active = false;
        e.onFreeFade = false;
        e.firstFree = false;
        e.showFreeTopMulAnim(function () {
          e.freeCount--;
          e.setFreeTime(e.freeCount);
          e.curGameState = s.ready;
          e.rollBegin();
        });
      });
      this.freeView.stopAllActions();
      this.freeView.runAction(cc.sequence(t, o));
    }
  };
  _ctor.prototype.resultSureBtnCall = function (e) {
    var t = this;
    if (!this.onResultFade) {
      gAudio.playSound("sound/1/free_result_sure", S);
      this.onResultFade = true;
      this.freeResult.getChildByName("btn_anim").active = false;
      var o = cc.fadeTo(e > 0 ? .5 : 0, 0);
      var i = cc.callFunc(function () {
        t.freeResult.active = false;
        t.onResultFade = false;
        t.firstFree = false;
        t.isFree = false;
        t.freeCount = 0;
        if (t.autoCount > 0) {
          t.enableAutoBtnAnim(true);
          t.isAutoRoll = true;
          t.autoCount--;
          t.autoBtn.node.children[0].getComponent(cc.Label).string = t.autoCount.toString();
          t.rollBegin();
        }
      });
      this.freeResult.stopAllActions();
      this.freeResult.runAction(cc.sequence(o, i));
    }
  };
  _ctor.prototype.setResult = function (e) {
    undefined === e && (e = true);
    var t = this.testServer;
    var o = t.resultMap[this.resultStep];
    for (var i = 0; i < $MJHL_config.MJHL_config.w; ++i) {
      var n = this.rollNode.children[i];
      var r = this.resultNode.children[i];
      for (var l = 0; l < $MJHL_config.MJHL_config.h + t.showOther; ++l) {
        var c = n.getChildByName(l.toString());
        c.zIndex = this.lineCount - l - 1;
        var a = o[i][l];
        var s = c.getComponent($MJHL_item.MJHL_item);
        s.setType(a);
        e && l > 0 && l < $MJHL_config.MJHL_config.h + t.showOther - 1 && s.playHuDownAnim();
        r.getChildByName(l.toString()).getComponent($MJHL_item.MJHL_item).setType(a);
      }
    }
  };
  _ctor.prototype.enableResultNode = function (e) {
    for (var t = 0; t < $MJHL_config.MJHL_config.w; ++t) {
      var o = this.resultNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        o.getChildByName(i.toString()).active = e;
      }
    }
  };
  _ctor.prototype.enableRollNode = function (e) {
    for (var t = 0; t < $MJHL_config.MJHL_config.w; ++t) {
      var o = this.rollNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        var n = o.getChildByName(i.toString());
        n.active = e;
        var r = n.getComponent($MJHL_item.MJHL_item);
        e && r.cardType == $MJHL_config.MJHL_config.item_type.free && r.setType($MJHL_config.MJHL_config.item_type.free);
      }
    }
  };
  _ctor.prototype.rollEnd = function () {
    var e = this;
    this.curSoundDelay = 4;
    this.soundIndex = 1;
    gAudio.stopSound("sound/1/roll_xipai");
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
    this.btnState = u.gray;
    var o = cc.delayTime(this.testServer.removeMap.length > 0 ? .2 : 0);
    var i = cc.callFunc(function () {
      e.checkRemove(e.resultStep, function () {
        cc.log("所有消除完成！");
        e.showResult();
      });
    });
    this.node.runAction(cc.sequence(o, i));
  };
  _ctor.prototype.showFirstFreeHuAnim = function (e) {
    for (var t = 0; t < $MJHL_config.MJHL_config.w; ++t) {
      var o = this.rollNode.children[t];
      for (var i = 0; i < this.lineCount; ++i) {
        var n = o.getChildByName(i.toString()).getComponent($MJHL_item.MJHL_item);
        n.cardType == $MJHL_config.MJHL_config.item_type.free && n.playHuDownAnim();
      }
    }
    gAudio.playSound("sound/2/mjhl", S);
    this.scheduleOnce(function () {
      e();
    }, 1.5);
  };
  _ctor.prototype.showResult = function () {
    var e = this;
    this.curGameState = s.result;
    var t = function () {
      e.resetTopMulAnim();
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
          e.fMulIndex = 0;
          e.setTopMul(e.fMulIndex);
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
          e.resetTopMulAll();
          e.autoCount--;
          e.autoBtn.node.children[0].getComponent(cc.Label).string = e.autoCount.toString();
          e.rollBegin();
        } else {
          console.log("------：：等待");
          e.btnState = u.idle;
          e.rollBtn.interactable = true;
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
    var i = 0;
    this.isFree && o.freeNum > this.freeCount && (i = o.freeNum - this.freeCount);
    if (o.freeNum > 0 && !this.isFree) {
      this.isFree = true;
      this.firstFree || (this.firstFree = true);
    }
    var n = this.freeCount;
    this.freeCount = o.freeNum;
    console.log("免费信息", n, i, o.freeNum);
    var r = this.testServer.getTotalWin(this.resultStep);
    if (r > 0) {
      this.playWinAnimPop(r, function () {
        e.showWinCount("total", r);
        if (i > 0) {
          e.showFreeAgain(n, i, function () {
            t();
          });
        } else {
          var o = .3;
          e.winGoldAnim.getChildByName("bg").active && (o = 1.1);
          e.scheduleOnce(t, o);
        }
      });
    } else if (i > 0) {
      this.showFreeAgain(n, i, function () {
        t();
      });
    } else {
      var l = 0;
      this.isSpeed && !this.isFree && (l = .4);
      this.scheduleOnce(t, l);
    }
  };
  _ctor.prototype.playWinAnimPop = function (e, t) {
    this.bigWinView.getComponent($BigWin.BigWin).endListener = t;
    var o = this.testServer.goldRate;
    this.bigWinView.getComponent($BigWin.BigWin).play(e / o, this.curBet / o);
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
    var n = this.isSpeed && !this.isFree;
    this.enableRewardMask(true);
    $MJHL_config.MJHL_config.h;
    this.testServer.showOther;
    var r = [];
    var l = [];
    var c = [];
    var s = [];
    for (var u = 0; u < $MJHL_config.MJHL_config.w; ++u) {
      var d = 0;
      l.push({
        line: u,
        height: 0
      });
      for (var h = 0; h < this.lineCount; ++h) {
        var p = i[u][h];
        if (Boolean(p)) {
          p <= 10 && s.push(p);
          var f = this.rollNode.children[u].getChildByName(h.toString());
          var v = f.getComponent($MJHL_item.MJHL_item);
          var y = this.resultNode.children[u].getChildByName(h.toString());
          var _ = y.getComponent($MJHL_item.MJHL_item);
          f.active = false;
          y.active = true;
          _.setType(v.cardType);
          _.setGold(v.isGold);
          var C = {
            result: _,
            roll: v,
            x: u,
            y: h,
            sort: d
          };
          r.push(C);
          if (!v.isGold) {
            d++;
            h > l[u].height && (l[u].height = h);
          }
        }
      }
      c.push(d);
    }
    var b;
    var B;
    var M;
    var w = Array.from(new Set(s));
    s = w;
    l.sort(function (e, t) {
      return t.line - e.line;
    });
    b = function () {
      var e = cc.delayTime(0);
      var t = cc.callFunc(function () {
        gAudio.playSound("sound/1/remove_gold", S);
        gAudio.playSound("1/remove_down", S);
        var e = function (e) {
          var t = r[e].result;
          t.playRewardAnim(2, function () {
            t.node.active = false;
            var i = r[e].roll;
            if (i.isGold) {
              i.reset();
              i.setType($MJHL_config.MJHL_config.item_type.baida);
            } else {
              var n = r[e].sort;
              var l = (o.lineCount + n) * $MJHL_config.MJHL_config.gh + $MJHL_config.MJHL_config.gh / 2;
              i.node.y = l;
              i.node.zIndex = -n - 1;
              var a = o.testServer.resultMap[o.resultStep + 1];
              var s = r[e].x;
              var u = a[s][o.lineCount - c[s] + n];
              i.reset();
              i.setType(u);
            }
            i.node.active = true;
            e == r.length - 1 && B();
          });
          t.playRemoveAnim(function () {});
        };
        for (var t = 0; t < r.length; ++t) {
          e(t);
        }
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(e, t));
    };
    B = function () {
      o.addTopMul();
      var e = o.isFree ? o.fMulIndex : o.nMulIndex;
      gAudio.playSound("sound/1/bei" + (e + 1) + "gold", S);
      o.setTopMul(e);
      o.playTopMulAnim(e);
      var t = cc.delayTime(0);
      var i = cc.callFunc(function () {
        M();
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(t, i));
    };
    M = function () {
      var e = [];
      var r = [];
      var c = 0;
      for (var a = 0; a < $MJHL_config.MJHL_config.w; ++a) {
        var s = [];
        var u = [];
        var d = 0;
        for (var h = 0; h < o.lineCount; ++h) {
          var p = i[a][h];
          var f = Boolean(p);
          s.push(d);
          if (f) {
            o.rollNode.children[a].getChildByName(h.toString()).getComponent($MJHL_item.MJHL_item);
            if (!o.resultNode.children[a].getChildByName(h.toString()).getComponent($MJHL_item.MJHL_item).isGold) {
              u.push({
                x: a,
                y: h
              });
              d++;
            }
          }
        }
        d > c && (c = d);
        e.push(s);
        r.push(d);
        for (var v = 0; v < u.length; ++v) {
          var y = u[v];
          e[y.x][y.y] = d;
        }
      }
      var _ = 0;
      var C = n ? .03 : .07;
      var b = n ? .07 : .1;
      var B = n ? .07 : .1;
      var S = n ? .07 : .1;
      var M = n ? .07 : .1;
      var w = function (t) {
        var n = l[t];
        var c = e[n.line];
        var a = o.rollNode.children[n.line];
        if (r[n.line] > 0) {
          var s = cc.delayTime(_ * C);
          var u = cc.callFunc(function () {
            for (var e = 0; e < c.length; ++e) {
              var t = a.getChildByName(e.toString());
              var r = c[e];
              if (r > 0) {
                var l = r * b;
                var s = r * $MJHL_config.MJHL_config.gh;
                var u = [cc.moveBy(l, 0, -s).easing(cc.easeIn(1)), cc.moveBy(B, 0, 20), cc.moveBy(S, 0, -20), cc.callFunc(function () {})];
                var d = i[n.line][e];
                var h = Boolean(d);
                var p = t.getComponent($MJHL_item.MJHL_item);
                var f = o.resultNode.children[n.line].getChildByName(e.toString()).getComponent($MJHL_item.MJHL_item).isGold;
                if (h && !f) {
                  var v = cc.delayTime(M);
                  u.unshift(v);
                }
                (d || e > $MJHL_config.MJHL_config.h) && p.cardType == $MJHL_config.MJHL_config.item_type.free && p.playHuDownAnim();
                t.runAction(cc.sequence(u));
              }
            }
          });
          var d = cc.sequence(s, u);
          a.runAction(d);
          _++;
        }
      };
      for (a = 0; a < l.length; ++a) {
        w(a);
      }
      var A = _ * C + c * S + B + S + M;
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
      var t = n ? .01 : .05;
      var i = function (i) {
        var n = r[i].result;
        var l = cc.delayTime(i * t);
        var c = cc.callFunc(function () {
          n.playRewardAnim(1, function () {
            if (i == r.length - 1) {
              o.enableRewardMask(false);
              e && e();
            }
          });
        });
        var a = cc.sequence(l, c);
        n.node.runAction(a);
      };
      for (var l = 0; l < r.length; ++l) {
        i(l);
      }
      var c = o.testServer.curWin[o.resultStep];
      o.myGold += c;
      o.setGoldNum(a.bag, o.myGold, true);
      gAudio.playSound("sound/1/gold", S);
      o.showWinCount("cur", o.testServer.curWin[o.resultStep]);
      if (o.isFree) {
        o.freeTotalGet += o.testServer.curWin[o.resultStep];
        o.setGoldNum(a.get, o.freeTotalGet, true);
      } else {
        o.setGoldNum(a.get, o.testServer.getTotalWin(o.resultStep), true);
      }
      gAudio.playSound("sound/1/reward1", S);
      if (s.length <= 2) {
        gAudio.playSound($MJHL_config.MJHL_config.item_sound[s[0]], S);
        o.scheduleOnce(function () {
          gAudio.playSound($MJHL_config.MJHL_config.item_sound[s[1]], S);
        }, .2);
      } else {
        var u = 1 == gHelper.random(1, 2);
        gAudio.playSound(u ? "sound/2/quanzhong_nan" : "sound/2/quanzhong", S);
      }
    })(b);
  };
  _ctor.prototype.showFreeResult = function (e) {
    var t = this;
    gAudio.playMusic("sound/bgm_mg", S);
    this.freeResult.active = true;
    this.freeResult.opacity = 0;
    if (e > 0) {
      gAudio.playSound("sound/1/freeresult1", S);
      var o = cc.fadeTo(.5, 255);
      var i = this.freeResult.getChildByName("sure");
      i.active = false;
      var n = this.freeResult.getChildByName("btn_anim");
      n.active = false;
      var r = cc.callFunc(function () {
        gAudio.playSound("sound/1/freeresult2", S);
        n.active = true;
        i.active = true;
        (c = n.getComponent(sp.Skeleton)).setAnimation(0, "mf_butt_start_lingjiang", false);
        c.setCompleteListener(function () {
          t.freeResult.getChildByName("bg_anim1").getComponent(sp.Skeleton).setAnimation(0, "mf_jiesuan_guang", false);
          var o = 0;
          c.setCompleteListener(null);
          c.setCompleteListener(function () {
            if (++o >= 3) {
              c.setCompleteListener(null);
              t.resultSureBtnCall(e);
            }
          });
          c.setAnimation(0, "mf_butt_loop_lingjiang", true);
        });
        t.freeBottomCount.active = false;
        t.freeBottomPar.node.active = false;
        t.freeTopPar.node.active = false;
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
        t.grayBg.active = true;
      });
      var l = cc.sequence(o, r);
      this.freeResult.stopAllActions();
      this.freeResult.runAction(l);
      var c = this.freeResult.getChildByName("bg_anim").getComponent(sp.Skeleton);
      c.setAnimation(0, "mf_jiesuan_bg", true);
      this.freeResult.getChildByName("count").getComponent(cc.Label).string = "0.00";
      this.freeResult.getChildByName("count").getComponent($GoldRoll.GoldRoll).play(0, e / this.testServer.goldRate, .8);
      this.resetTopMulAll();
    } else {
      this.resetTopMulAll();
      this.freeBottomCount.active = false;
      this.freeBottomPar.node.active = false;
      this.freeTopPar.node.active = false;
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
      this.grayBg.active = true;
      this.resultSureBtnCall(e);
    }
  };
  _ctor.prototype.resetTopMulAll = function () {
    this.nMulView.active = true;
    this.fMulView.active = false;
    this.nMulIndex = 0;
    this.fMulIndex = 0;
    this.setTopMul(this.nMulIndex);
    this.freeTopBg.active = false;
    this.resetTopMulAnim();
    for (var e = 0; e < this.fMulView.childrenCount; ++e) {
      this.fMulView.children[e].active = false;
      this.nMulView.children[e].active = true;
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
      e.x = 15;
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
          color: $MJHL_config.MJHL_config.theme_color,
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
          color: $MJHL_config.MJHL_config.theme_color
        });
        break;
      case "show_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("menu");
        break;
      case "quit":
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.quit_game, $MJHL_config.MJHL_config.theme_color);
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
          color: $MJHL_config.MJHL_config.theme_color,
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
        var r = Boolean(n);
        gAudio.setMusicVolume(r ? 0 : 1);
        gAudio.setSoundVolume(r ? 0 : 1);
        var l = gAudio.getMusicVolume() > 0 ? "Group" : "ic_soundoff";
        gHelper.loadPic("image/common/" + l, this.menuBtns.getChildByName("sound").getChildByName("btn"), S);
        break;
      case "odds":
        gAudio.playSound("sound/menu_icon_press");
        var c = [];
        for (var u = 1; u <= 5; ++u) {
          c.push("image/odds/rule" + u);
        }
        gUI.showLayer(gConfig.layer.odds, {
          pics: c,
          color: $MJHL_config.MJHL_config.theme_color,
          game: S
        });
        break;
      case "rule":
        gAudio.playSound("sound/menu_icon_press");
        var d = [];
        for (u = 1; u <= 4; ++u) {
          d.push("image/rule/rule" + u);
        }
        gUI.showLayer(gConfig.layer.rule, {
          pics: d,
          color: $MJHL_config.MJHL_config.theme_color,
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
          color: $MJHL_config.MJHL_config.theme_color,
          newMap: this.newRecordMap.bind(this),
          newItem: this.newRecordItem.bind(this),
          freeType: $MJHL_config.MJHL_config.item_type.free,
          mulConfig: $MJHL_config.MJHL_config.item_mul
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
        n.string = t;
      }
    } else {
      n.string = t;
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
    var r = this.winGoldAnim.getChildByName("boom");
    r.active = true;
    r.getComponent(sp.Skeleton).setAnimation(0, "lv_1", false);
    var l = this.winGoldAnim.getChildByName("bg");
    this.testServer.getTotalWin(this.resultStep) >= 5 * this.curBet && this.curLevel < 2 && (l.active || (this.curLevel = 2, l.opacity = 255, l.active = true, l.getComponent(sp.Skeleton).setAnimation(0, "lv_2", false)));
    if ("total" == e && l.active) {
      var c = l.getComponent(sp.Skeleton);
      c.setAnimation(0, "lv_3", false);
      gAudio.playSound("sound/1/gold", S);
      c.setCompleteListener(function () {
        c.setCompleteListener(null);
        o && o(l);
      });
      var a = this.winCount.getChildByName("count").getComponent($GoldRoll.GoldRoll);
      a.play(0, t, 1);
      a.endCall = function () {
        gAudio.stopSound("sound/1/total_win");
        gAudio.playSound("sound/1/18", S);
      };
      gAudio.playSound("sound/1/total_win", S);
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
    }
  };
  _ctor.prototype.readyAuto = function () {
    var e = this;
    this.setOptBtnEnable(false);
    this.autoBtn.node.active = true;
    this.rollBtn.interactable = false;
    this.autoBtn.node.opacity = 0;
    this.autoBtn.node.children[0].getComponent(cc.Label).string = this.autoCount.toString();
    var t = cc.fadeTo(.3, 255);
    var o = cc.delayTime(.3);
    var i = cc.callFunc(function () {
      e.enableAutoBtnAnim(true);
      e.isAutoRoll = true;
      e.resetTopMulAll();
      e.autoCount--;
      e.autoBtn.node.children[0].getComponent(cc.Label).string = e.autoCount.toString();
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
    gHelper.loadPic(t, e, S);
    t = this.isSpeed ? "image/common/turbo_shadow" : "image/common/speed_off";
    gHelper.loadPic(t, e.children[0], S);
    var o = this.optBtns.getChildByName("speed").getChildByName("anim");
    o.active = false;
    o.color = $MJHL_config.MJHL_config.theme_color;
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
    t.color = $MJHL_config.MJHL_config.theme_color;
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
      gHelper.loadPic("image/common/ic_wallet_open 1", r, S);
    } else if ("speed" == t) {
      var l = this.isSpeed ? "shandian" : "speed_off";
      gHelper.loadPic("image/common/" + l, r, S);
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
  _ctor.prototype.screenStopClick = function () {
    this.curGameState == s.roll && (this.needQuickStop = true);
  };
  _ctor.prototype.screenMulClick = function (e) {
    if (this.curGameState == s.ready && !this.isAutoRoll && !this.isFree) {
      var t = e.getLocationX();
      var o = e.getLocationY();
      var i = this.rollNode.convertToWorldSpaceAR(cc.v2(0, 0));
      var n = (cc.winSize.width - $MJHL_config.MJHL_config.gw * $MJHL_config.MJHL_config.w) / 2;
      if (!(o < i.y + $MJHL_config.MJHL_config.gh || o > i.y + $MJHL_config.MJHL_config.gh * ($MJHL_config.MJHL_config.h + 1) || t < n || t > cc.winSize.width - n)) {
        var r = Math.floor((t - n) / $MJHL_config.MJHL_config.gw);
        var l = r <= 2 ? "right" : "left";
        var c = Math.floor((o - i.y) / $MJHL_config.MJHL_config.gh);
        var a = this.rollNode.children[r].getChildByName("" + c).getComponent($MJHL_item.MJHL_item);
        var u = a.cardType;
        var d = "info_";
        u != $MJHL_config.MJHL_config.item_type.free && u != $MJHL_config.MJHL_config.item_type.baida || (d = "hu_");
        d += l;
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
        var y = this.itemInfoView.getChildByName(d);
        y.active = true;
        if (u != $MJHL_config.MJHL_config.item_type.free && u != $MJHL_config.MJHL_config.item_type.baida) {
          var _ = Object.keys($MJHL_config.MJHL_config.item_mul[u]);
          for (p = 0; p < _.length; ++p) {
            var C = _[p];
            y.getChildByName("count" + (_.length - p)).getComponent(cc.Label).string = C;
            y.getChildByName("mul" + (_.length - p)).getComponent(cc.Label).string = $MJHL_config.MJHL_config.item_mul[u][Number(C)];
          }
        } else {
          var b = y.children[0];
          var B = u == $MJHL_config.MJHL_config.item_type.free ? "3个夺宝符号可触发免费旋转" : "百搭符号可替代除夺宝符号外的所有符号";
          b.getComponent(cc.Label).string = B;
        }
        var S = y.getChildByName("card").getComponent($MJHL_item.MJHL_item);
        var M = "right" == l ? $MJHL_config.MJHL_config.gw / 2 + 9 : -$MJHL_config.MJHL_config.gw / 2 - 9;
        S.node.x = M;
        S.node.y = 0;
        S.reset();
        S.setType(u);
        S.setGold(a.isGold);
        M = "right" == l ? -9 : $MJHL_config.MJHL_config.gw + 9;
        var w = r * $MJHL_config.MJHL_config.gw + n + M;
        var A = (c + 1) * $MJHL_config.MJHL_config.gh + i.y - $MJHL_config.MJHL_config.gh / 2;
        var L = this.itemInfoView.convertToNodeSpaceAR(cc.v2(w, A));
        y.x = L.x;
        y.y = L.y;
        var N = cc.fadeTo(.15, 255);
        y.opacity = 0;
        y.stopAllActions();
        y.runAction(N);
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
    this.freeAgain.opacity = 255;
    var n = this.freeAgain.getChildByName("bg");
    n.opacity = 0;
    n.stopAllActions();
    n.runAction(cc.fadeTo(.1, 116));
    this.freeAgain.getChildByName("anim").getComponent(sp.Skeleton).setAnimation(0, "win_1", false);
    var r = this.freeBottomCount.getChildByName("count");
    var l = .8 / t;
    var c = cc.delayTime(l);
    var a = cc.callFunc(function () {
      var o = r.getComponent(cc.Label).string;
      Number(o) < e + t && (r.getComponent(cc.Label).string = "" + (Number(o) + 1));
    });
    var s = cc.sequence(c, a);
    var u = cc.repeatForever(s);
    r.stopAllActions();
    r.runAction(u);
    this.freeAgain.getChildByName("anim1").getComponent(sp.Skeleton).setAnimation(0, "win_2", false);
    var d = this.freeAgain.getChildByName("win");
    d.scale = 0;
    d.getChildByName("count").getComponent(cc.Label).string = t;
    d.stopAllActions();
    c = cc.delayTime(.2);
    var h = cc.scaleTo(.3, 1);
    d.runAction(cc.sequence(c, h));
    c = cc.delayTime(2.3);
    var p = cc.fadeTo(.1, 0);
    a = cc.callFunc(function () {
      r.stopAllActions();
      i.freeAgain.active = false;
      o();
    });
    this.freeAgain.stopAllActions();
    this.freeAgain.runAction(cc.sequence(c, p, a));
  };
  _ctor.prototype.newRecordMap = function (e) {
    var t = cc.instantiate(this.recordMap);
    t.getComponent($MJHL_recordMap.MJHL_recordMap).init(e);
    return t;
  };
  _ctor.prototype.newRecordItem = function (e) {
    var t = cc.instantiate(this.recordItem);
    t.getComponent($MJHL_recordItem.MJHL_recordItem).setType(e);
    return t;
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
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "nMulView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "fMulView", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "changeFreeLight", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeTopBg", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "freeTopPar", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "freeBottomPar", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "winGoldAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeBottomCount", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "grayBg", undefined);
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
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "recordMap", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "recordItem", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($GameBase.GameBase);
exports.MJHL_main = exp_MJHL_main;