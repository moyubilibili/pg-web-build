var i;
var cc__extends = __extends;
var cc__decorate = __decorate;
var cc__awaiter = __awaiter;
var cc__generator = __generator;
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.SJCZ_main = undefined;
var l;
var s;
var u;
var $Events = require("Events");
var $GoldRoll = require("GoldRoll");
var $GameBase = require("GameBase");
var $SJCZ_BigWin = require("SJCZ_BigWin");
var $SJCZ_config = require("SJCZ_config");
var $SJCZ_data = require("SJCZ_data");
var $SJCZ_item = require("SJCZ_item");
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
})(u || (u = {}));
var B = $SJCZ_config.SJCZ_config.bundleName;
var exp_SJCZ_main = function (e) {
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
    t.soundSmallTip = null;
    t.popTip = null;
    t.screenBtn = null;
    t.bigWinPrefab = null;
    t.itemInfoView = null;
    t.freeAgain = null;
    t.netTip = null;
    t.lineAnim = null;
    t.lineId = null;
    t.freeAgainCount = null;
    t.bottom2 = null;
    t.duobaoAni = null;
    t.normalbg = null;
    t.freebg = null;
    t.betDetail = null;
    t.man = null;
    t.freeman = null;
    t.mulNode = null;
    t.beishuFrame = null;
    t.testServer = new $SJCZ_data.SJCZ_data();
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
    t.onFreeResult = false;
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
    t.preDataNomal = null;
    t.continousClick = false;
    t.onFreeSelect = false;
    t.isSpeedBegin = false;
    t.betCountScale = {};
    t.womenState = "idle_01";
    t.womenIdleTime = {
      max: 4,
      cur: 0
    };
    t.soundMulSwitch = false;
    t.BigPrize = true;
    t.checkFree2 = false;
    t.isPlaySound = false;
    t.freeTotalGet = 0;
    t.freeTotalCount = 0;
    return t;
  }
  cc__extends(_ctor, e);
  _ctor.prototype.onLoad = function () {
    this.setThemeColor($SJCZ_config.SJCZ_config.theme_color);
  };
  _ctor.prototype.init = function () {
    var e = this.testServer;
    this.testServer.initEvent();
    var t = e.first_map;
    this.lineCount = $SJCZ_config.SJCZ_config.h + e.showOther;
    this.createRollView(this.rollNode, t);
    this.createRollView(this.resultNode, t);
    this.setThemeColor($SJCZ_config.SJCZ_config.theme_color);
    this.setGoldColor("roll_stop");
    this.showBtns("opt", false);
    this.setGoldNum(l.get, 0);
    this.man.setAnimation(0, "idle", true);
    this.man.node.active = true;
    this.freeman.node.active = false;
    this.normalbg.setAnimation(0, "idle", true);
    this.normalbg.node.active = true;
    this.freebg.node.active = false;
    this.duobaoAni.node.active = false;
    cc.find("bottom_bg/bottom2", this.node).active = false;
    this.itemInfoView.active = true;
    this.rollNode.active = true;
    this.rollBtn.node.active = true;
    this.onBtnAction = false;
    this.rewardMask.active = false;
    this.speedMask.active = true;
    this.resultNode.active = true;
    this.freeView.active = false;
    this.checkFree = false;
    this.enableResultNode(false);
    this.freeResult.active = false;
    this.midTips.active = true;
    this.winCount.active = false;
    this.autoBtn.node.active = false;
    this.popTip.active = false;
    this.freeAgain.active = false;
    this.randomTipShowIndex();
    this.playMidTips();
    this.resetLineNode();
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
    gEvent.on($Events.GameEvent.UPD_USER, this.updateUserInfo, this);
    this.preData = gPlayer.getInfo("roomInfo");
    if (this.preData.free) {
      gAudio.playMusic("sound/bgm_bonus", B);
    } else {
      gAudio.playMusic("sound/bgm_mg", B);
    }
    var e = this.testServer;
    this.preData.map && this.preData.map.length > 0 && e.initFirstMap(this.preData.map[this.preData.map.length - 1]);
    this.init();
    if (this.preData.free) {
      this.btnState = u.gray;
      this.isFree = true;
      this.freeCount = this.preData.free;
      this.freeTotalCount = this.preData.all_free;
      this.freeBottomCount.active = true;
      this.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = this.preData.free.toString();
      this.freeBottomCount.getChildByName("count2").active = true;
      this.freeBottomCount.getChildByName("count2").opacity = 0;
      this.freeBottomCount.getChildByName("count").active = true;
      this.freeBottomCount.getChildByName("count").opacity = 255;
      this.freeBottomCount.getChildByName("remaining_fs").active = true;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      this.rollBtn.node.active = false;
      this.autoBtn.node.active = false;
      this.optBtns.active = false;
      this.goldInfo.getChildByName("bet").y = 6;
      this.goldInfo.getChildByName("reward").y = 6;
      this.goldInfo.getChildByName("gold").y = 6;
      this.normalbg.node.active = false;
      this.freebg.node.active = true;
      this.freebg.setAnimation(0, "animation", true);
      cc.find("bottom_bg/bottom2", this.node).active = true;
      cc.find("bottom_bg/reel2", this.node).active = true;
      cc.find("mid/freebg", this.node).active = true;
      this.setFreeTime(this.freeCount, false);
      this.man.node.active = false;
      this.freeman.node.active = true;
      this.freeman.setCompleteListener(null);
      this.freeman.setAnimation(0, "idle", true);
      this.mulNode.getChildByName("freebg").active = true;
      this.mulNode.getChildByName("bg2").active = true;
      var t = this.testServer.freeMul;
      for (var o = 0; o < t.length; ++o) {
        if (this.preData.bonusMultiple == t[o]) {
          this.fMulIndex = o;
          break;
        }
      }
      this.setTopMul(this.fMulIndex);
    } else {
      t = this.testServer.normalMul;
      for (o = 0; o < t.length; ++o) {
        if (0 == t[o]) {
          this.nMulIndex = o;
          break;
        }
      }
      this.setTopMul(this.nMulIndex);
    }
    this.initBetPanel();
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
      e.curBet = e.preData.curgrade * e.preData.curdouble * e.preData.base_arr[0];
      e.setGoldNum(l.bet, e.curBet);
      e.myGold = e.preData.gold;
      e.setGoldNum(l.bag, e.myGold);
      if (e.preData.free) {
        e.freeTotalGet = e.preData.all_score;
        e.setGoldNum(l.get, e.preData.all_score);
        setTimeout(function () {
          e.freeCount--;
          e.setFreeTime(e.freeCount, true);
          e.rollBegin();
        }, 1e3);
        e.setGoldNum(l.get, e.preData.all_score);
      } else {
        e.setGoldNum(l.get, 0);
      }
    });
  };
  _ctor.prototype.createRollView = function (e, t) {
    var o = $SJCZ_config.SJCZ_config;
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
      var a = new cc.Node(r.toString());
      a.parent = e;
      a.y = 0;
      a.x = i + r * o.gw + n;
      a.zIndex = o.w - r;
      var c = this.speedMask.children[r];
      c || ((c = cc.instantiate(this.speedMask.children[0])).parent = this.speedMask);
      c.active = false;
      c.x = a.x;
      c.width = $SJCZ_config.SJCZ_config.gw;
      var l = (cc.winSize.width - $SJCZ_config.SJCZ_config.gw * $SJCZ_config.SJCZ_config.w) / 2;
      if (l > 0 && (0 == r || r == $SJCZ_config.SJCZ_config.w - 1)) {
        c.width = $SJCZ_config.SJCZ_config.gw + l;
        c.x -= 0 == r ? l / 2 : -l / 2;
      }
      var s = this.speedAnim.children[r];
      s || ((s = cc.instantiate(this.speedAnim.children[0])).parent = this.speedAnim);
      s.x = a.x - 6;
      s.active = false;
      for (var u = 0; u < this.lineCount; ++u) {
        var d = cc.instantiate(this.rollItem);
        d.parent = a;
        d.x = 0;
        d.y = u * o.gh + o.gh / 2;
        d.zIndex = this.lineCount - u - 1;
        d.name = "" + u;
        var h = d.getComponent($SJCZ_item.SJCZ_item);
        if (u < t[r].length) {
          h.setType(t[r][u]);
          u < this.lineCount && h.playIdle();
        } else {
          h.randomType(r);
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
      for (a = 0; a < e.length - 1; ++a) {
        var i = e[a];
        var n = false;
        for (var r = 1; r < i.length - 1; ++r) {
          if (i[r] == $SJCZ_config.SJCZ_config.item_type.free && ++t >= 2) {
            o = a + 1;
            n = true;
            break;
          }
        }
        if (n) {
          break;
        }
      }
      for (a = 0; a < e.length; ++a) {
        n = a >= o;
        this.rollSpeedIndex[a] = n;
        n && (this.checkFree = true);
      }
    } else {
      for (var a = 0; a < $SJCZ_config.SJCZ_config.w; ++a) {
        this.rollSpeedIndex[a] = false;
      }
      this.checkFree = false;
    }
  };
  _ctor.prototype.updateMouseOnRoll = function () {};
  _ctor.prototype.mouseOnRoll = function () {
    var e = this.rollBtn.node.getChildByName("mouse_on");
    var t = this.btnState == u.idle;
    e.active = t;
    t && e.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
  };
  _ctor.prototype.mouseLeaveRoll = function () {
    var e = this.rollBtn.node.getChildByName("mouse_on");
    e.active = false;
    e.stopAllActions();
  };
  _ctor.prototype.mouseOnAuto = function () {
    var e = this.autoBtn.node.getChildByName("mouse_on");
    var t = this.autoCount > 0;
    e.active = t;
    t && e.getComponent(sp.Skeleton).setAnimation(0, "idle", true);
  };
  _ctor.prototype.mouseLeaveAuto = function () {
    var e = this.autoBtn.node.getChildByName("mouse_on");
    e.active = false;
    e.stopAllActions();
  };
  _ctor.prototype.rollBegin = function () {
    return cc__awaiter(this, undefined, undefined, function () {
      var e;
      var t;
      var o;
      var i;
      var n;
      var r = this;
      return cc__generator(this, function (a) {
        switch (a.label) {
          case 0:
            if ((e = this.curGameState) == s.roll) {
              this.needQuickStop = true;
              return [2];
            } else if (e != s.ready) {
              return [2];
            } else {
              this.curGameState = s.wait;
              this.BigPrize = false;
              this.duobaoAni.node.active = false;
              gAudio.playSound("sound/spinBtn", B);
              t = this.testServer;
              o = this.goldInfo.getChildByName("bet").getChildByName("num").getComponent(cc.Label).string;
              this.curBet = Number(o) * t.goldRate;
              console.log("请求转动:::", this.myGold, typeof this.myGold, this.curBet, typeof this.curBet);
              i = function (e) {
                r.curGameState = s.roll;
                if (!(r.isFree || e)) {
                  r.myGold -= r.curBet;
                  r.setGoldNum(l.bag, r.myGold);
                }
                var t = r.isSpeed && !r.isFree ? 0 : .15;
                for (var o = 0; o < $SJCZ_config.SJCZ_config.w; ++o) {
                  r.rollTopIndex[o] = r.lineCount - 1;
                  r.rollStopIndex[o] = false;
                  r.rollCircle[o] = r.isSpeed && !r.isFree ? r.rollTotalCircle[o] - 2 : 0;
                  r.rollOnStop[o] = false;
                  r.rollSpeedIndex[o] = false;
                  r.rollOnSpeed[o] = false;
                  r.rollMoveSpeed[o] = r.isSpeed && !r.isFree ? 80 : 50;
                  var i = r.rollNode.getChildByName(o.toString());
                  var n = o * t;
                  var a = function (e) {
                    var t = i.getChildByName(e.toString());
                    var o = cc.delayTime(n);
                    var r = cc.moveBy(.12, cc.v2(0, 40)).easing(cc.easeOut(1));
                    var a = cc.callFunc(function () {
                      t.getComponent($SJCZ_item.SJCZ_item).setBlur(true);
                      t.stopAllActions();
                    });
                    var c = cc.sequence(o, r, a);
                    t.stopAllActions();
                    t.runAction(c);
                  };
                  for (var c = 0; c < i.childrenCount; ++c) {
                    a(c);
                  }
                  var d = n + .12;
                  var h = cc.delayTime(d);
                  var p = cc.callFunc(function () {
                    r.rollIndex++;
                    r.rollIndex == $SJCZ_config.SJCZ_config.w && (r.allOnRoll = true);
                  });
                  i.stopAllActions();
                  i.runAction(cc.sequence(h, p));
                }
                r.isPlaySound = false;
                r.rollNode.active = true;
                r.rollIndex = 0;
                r.resultStep = 0;
                r.enableResultNode(false);
                r.btnState = u.roll;
                if (!r.isFree) {
                  if (r.isAutoRoll) {
                    r.playAutoStartAnim();
                  } else {
                    r.playBtnStartAnim();
                  }
                }
                var m = function () {
                  r.winCount.active = false;
                  r.winGoldAnim.active = false;
                  r.midTips.active = true;
                  r.randomTipShowIndex();
                  r.playMidTips();
                  r.soundMulSwitch = !r.soundMulSwitch;
                };
                if (!r.midTips.active) {
                  var f = r.winGoldAnim.getChildByName("bg");
                  if (r.winGoldAnim.active && f.active) {
                    var C = cc.fadeTo(.3, 0);
                    var y = cc.callFunc(function () {
                      f.active = false;
                      m();
                    });
                    f.stopAllActions();
                    f.runAction(cc.sequence(C, y));
                  } else {
                    m();
                  }
                }
                r.isFree || r.setGoldNum(l.get, 0);
                r.itemInfoView.getChildByName("bg").active && r.screenMulFade();
                r.continousClick = false;
                r.preSpeed = r.isSpeed && !r.isFree;
                var S = r.isFree ? "sound/fsReelLoop" : "sound/spinReelspinLoop";
                gAudio.playSound(S, B, true);
              };
              n = function () {
                r.curGameState = s.ready;
              };
              return [4, t.newResult(this.curBet, i, n)];
            }
          case 1:
            if (!a.sent()) {
              if (this.isFree) {
                setTimeout(function () {
                  r.setFreeTime(r.freeCount, true);
                  r.rollBegin();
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
    for (var e = 0; e < $SJCZ_config.SJCZ_config.w; ++e) {
      var t = this.rollNode.getChildByName(e.toString());
      for (var o = 0; o < this.lineCount; ++o) {
        var i = t.getChildByName(o.toString());
        i.y = o * $SJCZ_config.SJCZ_config.gh + $SJCZ_config.SJCZ_config.gh / 2;
        i.zIndex = this.lineCount - o - 1;
        i.stopAllActions();
        i.getComponent($SJCZ_item.SJCZ_item).setBlur(false);
      }
    }
  };
  _ctor.prototype.quickStop = function () {
    if (!(this.isSpeed && !this.isFree || this.isFree)) {
      gAudio.playSound("sound/1/quick_down", B);
      this.resetRoll();
      this.setResult(true);
      this.rollEnd();
    }
  };
  _ctor.prototype.addTopMul = function () {
    var e = this;
    var t = this.testServer;
    var o = this.isFree ? this.fMulIndex : this.nMulIndex;
    if (this.isFree) {
      ++this.fMulIndex;
    } else {
      ++this.nMulIndex;
    }
    if (this.isFree) {
      this.fMulIndex >= t.freeMul.length && (this.fMulIndex = t.freeMul.length - 1);
    } else {
      this.nMulIndex >= t.normalMul.length && (this.nMulIndex = t.normalMul.length - 1);
    }
    var i;
    var n = this.isFree ? this.fMulIndex : this.nMulIndex;
    i = 0 == o ? "win1" : 1 == o || 2 == o ? "win2" : "win3";
    this.playManAnim([i, "idle"]);
    this.scheduleOnce(function () {
      var t = e.mulNode.getChildByName("mask");
      var i = e.mulNode.getChildByName("freemask");
      t.active = !e.isFree;
      i.active = e.isFree;
      var r = e.isFree ? i : t;
      var a = e.mulNode.getChildByName("mul");
      var c = e.isFree ? e.testServer.freeMul : e.testServer.normalMul;
      var l = e.mulNode.getChildByName("light").children[n];
      l.active = true;
      l.getComponent(sp.Skeleton).setAnimation(0, "com_bian", false);
      l.getComponent(sp.Skeleton).setCompleteListener(function () {
        l.getComponent(sp.Skeleton).setCompleteListener(null);
        l.active = false;
      });
      var s = r.children[n];
      s.active = true;
      var u = cc.fadeTo(.2, 90);
      var d = cc.callFunc(function () {
        var t = a.children[n];
        var o = e.beishuFrame.getSpriteFrame("X" + c[n] + "B");
        t.getComponent(cc.Sprite).spriteFrame = o;
        t.opacity = 150;
        t.scale = .8;
        var i = cc.scaleTo(.1, 1);
        var r = cc.fadeTo(.1, 255);
        var l = cc.callFunc(function () {
          t.opacity = 10;
          var o = cc.fadeTo(.1, 255);
          var i = cc.callFunc(function () {
            t.opacity = 255;
            e.setTopMul(n);
          });
          s.runAction(cc.sequence(o, i));
        });
        t.runAction(cc.sequence(cc.spawn(i, r), l));
      });
      s.runAction(cc.sequence(u, d));
      o < 3 && e.scheduleOnce(function () {
        r.children[o].active = false;
        e.scheduleOnce(function () {
          var t = e.mulNode.getChildByName("mul");
          var i = e.isFree ? e.testServer.freeMul : e.testServer.normalMul;
          var n = e.beishuFrame.getSpriteFrame("X" + i[o] + "G");
          t.children[o].getComponent(cc.Sprite).spriteFrame = n;
        }, .1);
      }, .07);
    }, .5);
    var r = this.isFree ? "voxBonus" : "voxMg";
    r += 1 == n ? 1 == gHelper.random(1, 2) ? "Small01" : "Small02" : 1 == gHelper.random(1, 2) ? "Big01" : "Big02";
    gAudio.playSound("sound/" + r, B);
  };
  _ctor.prototype.setTopMul = function (e) {
    var t = this.mulNode.getChildByName("mask");
    var o = this.mulNode.getChildByName("freemask");
    t.active = !this.isFree;
    o.active = this.isFree;
    var i = this.isFree ? o : t;
    for (var n = 0; n < 4; n++) {
      i.children[n].active = n == e;
    }
    e > 0 && gAudio.playSound("sound/multiplierLevelUp" + e, B);
    var r = this.mulNode.getChildByName("mul");
    var a = this.isFree ? this.testServer.freeMul : this.testServer.normalMul;
    for (n = 0; n < 4; ++n) {
      var c = "X" + a[n] + "B";
      var l = this.beishuFrame.getSpriteFrame(c);
      var s = this.beishuFrame.getSpriteFrame("X" + a[n] + "G");
      r.children[n].getComponent(cc.Sprite).spriteFrame = n == e ? l : s;
    }
  };
  _ctor.prototype.resetTopMulAll = function (e) {
    var t = this;
    undefined === e && (e = false);
    var o = this.isFree ? this.fMulIndex : this.nMulIndex;
    this.nMulIndex = 0;
    this.fMulIndex = 0;
    if (!e && o > 0) {
      var i = this.mulNode.getChildByName("mask");
      var n = this.mulNode.getChildByName("freemask");
      i.active = !this.isFree;
      n.active = this.isFree;
      var r = this.isFree ? n : i;
      var a = this.mulNode.getChildByName("mul");
      var c = this.isFree ? this.testServer.freeMul : this.testServer.normalMul;
      this.scheduleOnce(function () {
        var e = a.children[0];
        var o = t.beishuFrame.getSpriteFrame("X" + c[0] + "B");
        e.getComponent(cc.Sprite).spriteFrame = o;
        e.opacity = 90;
        e.scale = .8;
        var i = cc.scaleTo(.1, 1);
        var n = cc.fadeTo(.1, 255);
        var l = cc.callFunc(function () {
          e.opacity = 10;
          var o = cc.fadeTo(.1, 255);
          var i = cc.callFunc(function () {
            e.opacity = 255;
            t.setTopMul(t.nMulIndex);
          });
          s.runAction(cc.sequence(o, i));
        });
        e.runAction(cc.sequence(cc.spawn(i, n), l));
        var s = r.children[0];
        s.active = true;
        s.opacity = 0;
        var u = cc.fadeTo(.25, 255);
        s.runAction(u);
      }, .2);
      this.scheduleOnce(function () {
        var e = a.children[0];
        var i = t.beishuFrame.getSpriteFrame("X" + c[0] + "G");
        e.getComponent(cc.Sprite).spriteFrame = i;
        var n = r.children[o];
        var l = cc.fadeTo(.25, 0);
        var s = cc.callFunc(function () {
          n.active = false;
          n.opacity = 255;
        });
        n.runAction(cc.sequence(l, s));
      }, .07);
      var l = this.mulNode.getChildByName("light").children[o];
      l.active = true;
      l.getComponent(sp.Skeleton).setAnimation(0, "com_huizhuan", false);
      l.getComponent(sp.Skeleton).setCompleteListener(function () {
        l.getComponent(sp.Skeleton).setCompleteListener(null);
        l.active = false;
      });
    }
  };
  _ctor.prototype.showFreeTopMulAnim = function (e) {
    var t = this;
    this.man.node.active = false;
    this.freeman.node.active = true;
    this.fMulIndex = 0;
    gAudio.playSound("sound/freespinWheelPowerUp", B);
    this.playManAnim(["spawn", "idle"]);
    var o = this.testServer.normalMul;
    var i = this.testServer.freeMul;
    var n = this.mulNode.getChildByName("mul");
    var r = this.mulNode.getChildByName("tempmul");
    var a = this.mulNode.getChildByName("mask");
    var c = this.mulNode.getChildByName("freemask");
    a.active = false;
    c.active = true;
    r.active = false;
    for (var l = 0; l < 4; l++) {
      c.children[l].active = true;
      c.children[l].opacity = 0;
    }
    n.children[0].opacity = 0;
    c.children[0].opacity = 255;
    this.scheduleOnce(function () {
      var a = cc.scaleTo(.15, 1.1);
      var l = cc.callFunc(function () {
        t.mulNode.getChildByName("bg2").active = true;
      });
      var s = cc.scaleTo(.55, 1.2);
      var u = cc.scaleTo(.2, .9);
      var d = cc.scaleTo(.07, 1);
      t.mulNode.runAction(cc.sequence(a, l, s, u, d));
      var h = t.mulNode.getChildByName("light");
      var p = function (e) {
        var t = h.children[e];
        t.active = true;
        var o = cc.delayTime(.17 * e);
        var i = cc.callFunc(function () {
          var e = t.getComponent(sp.Skeleton);
          e.setAnimation(0, "com_bian", false);
          e.setCompleteListener(function () {
            e.setCompleteListener(null);
            t.active = false;
          });
        });
        t.runAction(cc.sequence(o, i));
      };
      for (var m = 0; m < 4; m++) {
        p(m);
      }
      var g = function (e) {
        var r = cc.delayTime(.17 * e);
        var a = cc.callFunc(function () {
          e < 3 && (n.children[e + 1].getComponent(cc.Sprite).spriteFrame = t.beishuFrame.getSpriteFrame("X" + o[e + 1] + "B"));
          n.children[e].opacity = 150;
          n.children[e].scale = 1.7;
          n.children[e].getComponent(cc.Sprite).spriteFrame = 0 == e ? t.beishuFrame.getSpriteFrame("X" + i[e] + "B") : t.beishuFrame.getSpriteFrame("X" + i[e]);
        });
        var c = cc.fadeTo(.01, 255);
        var l = cc.scaleTo(.3, .9);
        var s = cc.scaleTo(.07, 1);
        n.children[e].runAction(cc.sequence(r, a, c, l, s));
      };
      for (m = 0; m < 4; m++) {
        g(m);
      }
      var f = function (o) {
        var a = cc.delayTime(.17 * o + .07);
        var l = cc.fadeTo(.17, 255);
        var s = cc.callFunc(function () {
          if (2 == o) {
            t.mulNode.getChildByName("freebg").active = true;
            c.children[1].opacity = 0;
            c.children[2].opacity = 0;
            var a = cc.delayTime(.07);
            var l = cc.callFunc(function () {
              c.children[1].opacity = 255;
              c.children[2].opacity = 255;
              c.children[3].opacity = 0;
            });
            var s = cc.delayTime(.07);
            var u = cc.callFunc(function () {
              c.children[3].opacity = 255;
            });
            var d = cc.delayTime(.1);
            var h = cc.callFunc(function () {
              var o = function (o) {
                var a = cc.fadeTo(.17, 0);
                var l = cc.delayTime(.04);
                var s = cc.fadeTo(.01, 255);
                var u = cc.delayTime(.04);
                var d = cc.callFunc(function () {
                  c.children[o].active = false;
                  if (3 == o) {
                    r.active = true;
                    var a = function (o) {
                      var a = cc.fadeTo(.2, 10);
                      var c = cc.callFunc(function () {
                        n.children[o].opacity = 255;
                        n.children[o].getComponent(cc.Sprite).spriteFrame = t.beishuFrame.getSpriteFrame("X" + i[o] + "G");
                      });
                      var l = cc.delayTime(.04);
                      var s = cc.callFunc(function () {
                        n.children[o].getComponent(cc.Sprite).spriteFrame = t.beishuFrame.getSpriteFrame("X" + i[o]);
                      });
                      var u = cc.delayTime(.04);
                      var d = cc.callFunc(function () {
                        n.children[o].getComponent(cc.Sprite).spriteFrame = t.beishuFrame.getSpriteFrame("X" + i[o] + "G");
                        if (3 == o) {
                          r.active = false;
                          e && e();
                        }
                      });
                      n.children[o].runAction(cc.sequence(a, c, l, s, u, d));
                    };
                    for (var l = 1; l < 4; l++) {
                      a(l);
                    }
                  }
                });
                c.children[o].runAction(cc.sequence(a, l, s, u, d));
              };
              for (var a = 1; a < 4; a++) {
                o(a);
              }
            });
            c.children[1].runAction(cc.sequence(a, l, s, u, d, h));
          }
        });
        c.children[o + 1].runAction(cc.sequence(a, l, s));
      };
      for (m = 0; m < 3; m++) {
        f(m);
      }
    }, .2);
  };
  _ctor.prototype.updateBtnState = function () {
    var e = u;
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
      r = 18;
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
        gAudio.playSound("sound/2/effect" + this.soundIndex, B);
        this.soundIndex++;
        this.soundIndex > 11 && (this.soundIndex = 1);
      }
    }
  };
  _ctor.prototype.playBtnStartAnim = function () {
    var e = this.rollBtn.node.getChildByName("start_anim1");
    e.active = true;
    var t = e.getComponent(sp.Skeleton);
    t.setAnimation(0, "dianji-xia", false);
    t.setCompleteListener(function () {
      t.setCompleteListener(null);
      e.active = false;
    });
    var o = this.rollBtn.node.getChildByName("start_anim2");
    o.active = true;
    var i = e.getComponent(sp.Skeleton);
    i.setAnimation(0, "dianji-shang", false);
    i.setCompleteListener(function () {
      i.setCompleteListener(null);
      o.active = false;
    });
    this.rollBtn.node.getChildByName("bg").runAction(cc.rotateBy(1, -1080));
  };
  _ctor.prototype.playAutoStartAnim = function () {
    var e = this.autoBtn.node.getChildByName("start_anim1");
    e.active = true;
    var t = e.getComponent(sp.Skeleton);
    t.setAnimation(0, "dianji-xia", false);
    t.setCompleteListener(function () {
      t.setCompleteListener(null);
      e.active = false;
    });
    var o = this.autoBtn.node.getChildByName("start_anim2");
    o.active = true;
    var i = e.getComponent(sp.Skeleton);
    i.setAnimation(0, "dianji-shang", false);
    i.setCompleteListener(function () {
      i.setCompleteListener(null);
      o.active = false;
    });
    this.autoBtn.node.getChildByName("sb_button").runAction(cc.rotateBy(1, -1080));
  };
  _ctor.prototype.itemStopAction = function (e) {
    var t = this;
    if (!this.rollOnStop[e]) {
      var o = this.rollSpeedIndex[e];
      this.rollOnStop[e] = true;
      if (this.preSpeed) {
        e == $SJCZ_config.SJCZ_config.w - 1 && gAudio.playSound("sound/spinReelQuickstop", B);
      } else {
        gAudio.playSound("sound/spinReelStop" + e, B);
      }
      var i = false;
      if (e < $SJCZ_config.SJCZ_config.w - 1) {
        var n = e + 1;
        this.rollSpeedIndex[n] && (i = true);
      }
      if (i) {
        gAudio.playSound("sound/fsStart", B);
        n = e + 1;
        this.enableSpeedAnim(n, true);
        this.rollOnSpeed[n] = true;
        var r = 5;
        this.rollTopIndex[n] > 4 && (r = 6);
        this.rollCircle[n] -= r;
        this.rollStopIndex[n] = false;
        var a = this.rollNode.getChildByName(n.toString());
        for (var c = 0; c < a.childrenCount; ++c) {
          a.getChildByName(c.toString()).getComponent($SJCZ_item.SJCZ_item).setBlur(false);
        }
      }
      var l = this.rollNode.getChildByName(e.toString());
      var s = function (n) {
        var r = l.getChildByName(n.toString());
        r.zIndex = u.lineCount - n - 1;
        var a = r.getComponent($SJCZ_item.SJCZ_item);
        var c = n * $SJCZ_config.SJCZ_config.gh + $SJCZ_config.SJCZ_config.gh / 2;
        o || (r.y = c);
        var s = function () {
          var c = e == $SJCZ_config.SJCZ_config.w - 1;
          r.getComponent($SJCZ_item.SJCZ_item).setBlur(false);
          if (a.cardType == $SJCZ_config.SJCZ_config.item_type.free) {
            if (n > 0 && n < t.lineCount) {
              if (t.checkFree) {
                if (c) {
                  r.getComponent($SJCZ_item.SJCZ_item).playSpecial();
                } else {
                  r.active = false;
                  var l = t.resultNode.getChildByName(e.toString()).getChildByName(n.toString());
                  l.active = true;
                  (s = l.getComponent($SJCZ_item.SJCZ_item)).setType(a.cardType);
                  s.playSpecial();
                  r.getComponent($SJCZ_item.SJCZ_item).playIdle();
                }
              } else {
                r.getComponent($SJCZ_item.SJCZ_item).playSpecial();
              }
            }
            if (t.isSpeed) {
              if (!t.isPlaySound) {
                t.isPlaySound = true;
                gAudio.playSound("sound/symbolScatter", B);
              }
            } else {
              gAudio.playSound("sound/symbolScatter", B);
            }
          } else if (a.cardType == $SJCZ_config.SJCZ_config.item_type.baida) {
            if (n > 0 && n < t.lineCount) {
              if (t.isSpeed) {
                if (!t.isPlaySound) {
                  t.isPlaySound = true;
                  gAudio.playSound("sound/symbolWild", B);
                }
              } else {
                gAudio.playSound("sound/symbolWild", B);
              }
            }
          } else {
            var s;
            (s = r.getComponent($SJCZ_item.SJCZ_item)).playSpecial();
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
        if (u.preSpeed) {
          s();
        } else {
          var d = cc.moveTo(.05, cc.v2(r.x, r.y + -20));
          var h = cc.callFunc(function () {
            r.getComponent($SJCZ_item.SJCZ_item).setBlur(false);
          });
          var p = cc.moveTo(.05, cc.v2(r.x, c));
          var m = cc.callFunc(function () {
            s();
          });
          var f = [d, h, p, m];
          o && (f = [p, m]);
          r.runAction(cc.sequence(f));
        }
      };
      var u = this;
      for (var d = 0; d < this.lineCount; ++d) {
        s(d);
      }
    }
  };
  _ctor.prototype.enableSpeedAnim = function (e, t) {
    var o = this.speedAnim.children[e].getComponent(sp.Skeleton);
    o.node.opacity = 255;
    o.node.active = true;
    o.node.stopAllActions();
    if (t) {
      o.setCompleteListener(null);
      o.setAnimation(0, "animation", true);
    } else {
      gHelper.fadeTo(.2, 0, o.node, function () {
        o.node.opacity = 255;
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
        var n = this.rollNode.getChildByName(i.toString());
        var r = this.rollMoveSpeed[i];
        if (!this.rollOnStop[i]) {
          for (var a = 0; a < n.childrenCount; ++a) {
            (l = n.getChildByName(a.toString())).y -= r;
            var c = $SJCZ_config.SJCZ_config.gh / 2 - 20;
            if (l.y < c) {
              if (this.rollStopIndex[i] && 0 == a) {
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
          n = this.rollNode.getChildByName(i.toString());
          var l;
          var u = this.rollTopIndex[i];
          var d = n.getChildByName(u.toString());
          (l = t[i]).y = d.y + $SJCZ_config.SJCZ_config.gh;
          l.zIndex = d.zIndex - 1;
          var h = l.getComponent($SJCZ_item.SJCZ_item);
          if (++u > n.childrenCount - 1) {
            u = 0;
            if (!this.rollStopIndex[i]) {
              this.rollCircle[i]++;
              this.rollCircle[i] >= this.rollTotalCircle[i] && (this.rollStopIndex[i] = true);
            }
          }
          this.rollTopIndex[i] = u;
          if (this.rollStopIndex[i] && u >= 0 && u < $SJCZ_config.SJCZ_config.h + this.testServer.showOther) {
            var p = this.testServer.resultMap[this.resultStep][i][u];
            h.hideAllAnim();
            if (i > o) {
              h.randomType(i);
            } else {
              h.setType(p);
            }
          } else {
            h.hideAllAnim();
            h.randomType(i);
          }
        }
      }
      for (i = 0; i < this.rollOnSpeed.length; ++i) {
        if (this.rollOnSpeed[i]) {
          this.rollMoveSpeed[i] -= .36;
          this.rollMoveSpeed[i] < 6 && (this.rollMoveSpeed[i] = 6);
        }
      }
    }
    this.updateBtnState();
    this.updateSoundEffect(e);
    this.checkQuickStop();
    this.updateMouseOnRoll();
    this.checkRemoveShake(e);
    this.updateWomenIdle(e);
  };
  _ctor.prototype.checkRemoveShake = function () {};
  _ctor.prototype.itemShake = function (e) {
    for (var t = 0; t < $SJCZ_config.SJCZ_config.w; ++t) {
      var o = this.rollNode.getChildByName(t.toString());
      var i = this.resultNode.getChildByName(t.toString());
      for (var n = 0; n < this.lineCount; ++n) {
        var r = o.getChildByName(n.toString());
        var a = i.getChildByName(n.toString());
        if (r.active) {
          var c = r.getComponent($SJCZ_item.SJCZ_item);
          if (e) {
            c.shakeStart();
          } else {
            c.shakeStop();
          }
        }
        if (a.active) {
          c = a.getComponent($SJCZ_item.SJCZ_item);
          if (e) {
            c.shakeStart();
          } else {
            c.shakeStop();
          }
        }
      }
    }
  };
  _ctor.prototype.checkQuickStop = function () {
    if (this.needQuickStop && this.allOnRoll) {
      this.allOnRoll = false;
      if (this.curGameState == s.roll) {
        this.quickStop();
        if ("idle" != this.womenState) {
          this.womenState = "idle";
          this.playManAnim(["idle"]);
        }
      }
    }
  };
  _ctor.prototype.showFreeView = function (e) {
    var t = this;
    gAudio.playMusic("sound/bgm_bonus", B);
    this.freeView.active = true;
    this.freeView.opacity = 255;
    var o = this.freeView.getChildByName("sure");
    o.active = false;
    var i = this.freeView.getChildByName("btn_anim");
    i.active = false;
    var n = this.freeView.getChildByName("count").getComponent(cc.Label);
    n.string = e.toString();
    n.node.opacity = 0;
    var r = this.freeView.getChildByName("bonus_loading_text");
    r.active = true;
    r.opacity = 0;
    var a = this.freeView.getChildByName("prog");
    a.active = true;
    cc.Tween.stopAllByTarget(a);
    a.getComponent(cc.Label).string = "0";
    a.opacity = 0;
    var c = this.freeView.getChildByName("bg_anim").getComponent(sp.Skeleton);
    c.setAnimation(0, "mianfei-start", false);
    c.setCompleteListener(function () {
      c.setCompleteListener(null);
      c.setAnimation(0, "mianfei-loop", true);
    });
    var l = cc.delayTime(1);
    var s = cc.callFunc(function () {
      var c = a.getChildByName("quan");
      c.stopAllActions();
      c.runAction(cc.repeatForever(cc.rotateBy(1, 360)));
      a.opacity = 255;
      var l = a.getComponent($GoldRoll.GoldRoll);
      l.play(0, 99, 2, true);
      l.endCall = function () {
        a.opacity = 0;
        i.active = true;
        var e = i.getComponent(sp.Skeleton);
        e.setAnimation(0, "butteon-start", false);
        e.setCompleteListener(function () {
          e.setCompleteListener(null);
          e.setAnimation(0, "butteon-loop", true);
          o.active = true;
        });
      };
      cc.tween(n.node).to(.6, {
        opacity: 255
      }).start();
      cc.tween(r).to(.6, {
        opacity: 255
      }).start();
      t.freeBottomCount.active = true;
      t.freeBottomCount.getChildByName("count").active = true;
      t.freeBottomCount.getChildByName("count").opacity = 255;
      t.freeBottomCount.getChildByName("count2").active = true;
      t.freeBottomCount.getChildByName("count2").opacity = 0;
      t.freeBottomCount.getChildByName("remaining_fs").active = true;
      t.freeBottomCount.getChildByName("last_fs").active = false;
      t.rollBtn.node.active = false;
      t.autoBtn.node.active = false;
      t.optBtns.active = false;
      t.goldInfo.getChildByName("bet").y = 6;
      t.goldInfo.getChildByName("reward").y = 6;
      t.goldInfo.getChildByName("gold").y = 6;
      t.normalbg.node.active = false;
      t.freebg.node.active = true;
      t.freebg.setAnimation(0, "animation", true);
      t.man.node.active = false;
      t.freeman.node.active = true;
      t.freeman.clearTracks();
      t.freeman.setToSetupPose();
      t.freeman.setCompleteListener(null);
      t.freeman.setAnimation(0, "idle_firstload", true);
      cc.find("bottom_bg/bottom2", t.node).active = true;
      cc.find("bottom_bg/reel2", t.node).active = true;
      cc.find("mid/freebg", t.node).active = true;
      t.winCount.active = false;
      t.midTips.active = false;
      t.setFreeTime(e, false);
    });
    var u = cc.delayTime(6);
    var d = cc.callFunc(function () {
      t.freeSureBtnCall();
    });
    var p = cc.sequence(l, s, u, d);
    this.freeView.stopAllActions();
    this.freeView.runAction(p);
  };
  _ctor.prototype.setFreeTime = function (e, t) {
    var o = this;
    if (e >= 1) {
      this.freeBottomCount.getChildByName("count").active = true;
      this.freeBottomCount.getChildByName("count2").active = true;
      this.freeBottomCount.getChildByName("count2").opacity = 0;
      this.freeBottomCount.getChildByName("remaining_fs").active = true;
      this.freeBottomCount.getChildByName("last_fs").active = false;
    } else {
      this.freeBottomCount.getChildByName("count").active = false;
      this.freeBottomCount.getChildByName("count2").active = false;
      this.freeBottomCount.getChildByName("remaining_fs").active = false;
      this.freeBottomCount.getChildByName("last_fs").active = true;
    }
    if (t && e > 0) {
      this.bottom2.setAnimation(0, "diban", false);
      var i = this.freeBottomCount.getChildByName("count");
      var n = this.freeBottomCount.getChildByName("count2");
      i.active = true;
      n.active = true;
      i.getComponent(cc.Label).string = (e + 1).toString();
      n.getComponent(cc.Label).string = e.toString();
      i.opacity = 255;
      n.opacity = 0;
      var r = cc.moveTo(.15, cc.v2(190, 182));
      var a = cc.moveTo(.15, cc.v2(190, 135));
      var c = cc.fadeTo(.15, 200);
      var l = cc.fadeTo(.15, 100);
      var s = cc.fadeTo(.1, 0);
      var u = cc.scaleTo(.15, 1.1);
      var d = cc.scaleTo(.15, 1);
      i.runAction(cc.sequence(cc.spawn(r, c), cc.spawn(a, l, u), cc.spawn(s, d)));
      var h = cc.moveTo(.15, cc.v2(190, 182));
      var p = cc.moveTo(.15, cc.v2(190, 135));
      var m = cc.fadeTo(.15, 50);
      var g = cc.fadeTo(.15, 200);
      var f = cc.fadeTo(.15, 255);
      var v = cc.scaleTo(.15, 1.1);
      var C = cc.scaleTo(.15, 1);
      var y = cc.callFunc(function () {
        cc.find("bottom_bg/bottom2/ani", o.node).getComponent(sp.Skeleton).setAnimation(0, "lizi", false);
      });
      n.runAction(cc.sequence(cc.spawn(h, m), cc.spawn(p, g, v), y, cc.spawn(f, C)));
    } else {
      this.freeBottomCount.getChildByName("count").getComponent(cc.Label).string = e.toString();
    }
  };
  _ctor.prototype.freeSureBtnCall = function () {
    var e = this;
    if (!this.onFreeFade) {
      gAudio.playSound("sound/freespinStartBtn", B);
      this.onFreeFade = true;
      this.freeView.getChildByName("btn_anim").getComponent(sp.Skeleton).setAnimation(0, "butteon-stop", false);
      var t = cc.fadeTo(.1, 0);
      var o = cc.callFunc(function () {
        e.freeView.active = false;
        e.onFreeFade = false;
        e.scheduleOnce(function () {
          e.showFreeTopMulAnim(function () {
            e.firstFree = false;
            e.freeCount--;
            e.setFreeTime(e.freeCount, true);
            e.curGameState = s.ready;
            e.rollBegin();
          });
        }, 1.5);
      });
      this.freeView.stopAllActions();
      this.freeView.runAction(cc.sequence(t, o));
    }
  };
  _ctor.prototype.resultSureBtnCall = function () {
    var e = this;
    if (!this.onResultFade) {
      gAudio.playSound("sound/freespinCollectBtn", B);
      this.onResultFade = true;
      var t = this.freeResult.getChildByName("btn_anim");
      this.isFree = false;
      this.mulNode.getChildByName("freebg").active = false;
      this.mulNode.getChildByName("bg2").active = false;
      var o = this.freeTotalGet;
      if (o <= 0) {
        t.active = false;
        var i = cc.fadeTo(0, 0);
        var n = cc.callFunc(function () {
          e.freeResult.active = false;
          e.onResultFade = false;
          e.unscheduleAllCallbacks();
          e.firstFree = false;
          e.isFree = false;
          e.freeCount = 0;
          e.onFreeResult = false;
          gAudio.resumeMusic();
          gAudio.playMusic("sound/bgm_mg", B);
          e.setTopMul(0);
          if (e.autoCount > 0) {
            e.enableAutoBtnAnim(true);
            e.isAutoRoll = true;
            e.autoCount--;
            e.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = e.autoCount.toString();
            e.rollBegin();
          }
        });
        this.freeResult.stopAllActions();
        this.freeResult.runAction(cc.sequence(i, n));
      } else {
        gAudio.playSound("sound/1/free_result_sure", B);
        var r = t.getComponent(sp.Skeleton);
        r.setAnimation(0, "butteon-stop", false);
        r.setCompleteListener(function () {
          e.autoBtn.interactable = false;
          var t = cc.fadeTo(0, 0);
          var i = cc.callFunc(function () {
            e.freeResult.active = false;
            e.onResultFade = false;
            e.unscheduleAllCallbacks();
            e.firstFree = false;
            e.isFree = false;
            e.freeCount = 0;
            e.onFreeResult = false;
            gAudio.resumeMusic();
            gAudio.playMusic("sound/bgm_mg", B);
            e.setTopMul(0);
            e.showWinCount("total", o, function () {
              if (e.autoCount > 0) {
                e.autoBtn.interactable = true;
                e.enableAutoBtnAnim(true);
                e.isAutoRoll = true;
                e.autoCount--;
                e.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = e.autoCount.toString();
                e.rollBegin();
              }
            });
          });
          e.freeResult.stopAllActions();
          e.freeResult.runAction(cc.sequence(t, i));
          r.setCompleteListener(null);
        });
      }
    }
  };
  _ctor.prototype.setResult = function () {
    var e = this.testServer;
    var t = e.resultMap[this.resultStep];
    for (var o = 0; o < $SJCZ_config.SJCZ_config.w; ++o) {
      var i = this.rollNode.getChildByName(o.toString());
      var n = this.resultNode.getChildByName(o.toString());
      for (var r = 0; r < $SJCZ_config.SJCZ_config.h + e.showOther; ++r) {
        var a = i.getChildByName(r.toString());
        a.zIndex = this.lineCount - r - 1;
        var c = t[o][r];
        a.getComponent($SJCZ_item.SJCZ_item).setType(c);
        n.getChildByName(r.toString()).getComponent($SJCZ_item.SJCZ_item).setType(c);
      }
    }
  };
  _ctor.prototype.enableResultNode = function (e) {
    for (var t = 0; t < $SJCZ_config.SJCZ_config.w; ++t) {
      var o = this.resultNode.getChildByName(t.toString());
      for (var i = 0; i < this.lineCount; ++i) {
        var n = o.getChildByName(i.toString());
        n.active = e;
        n.getComponent($SJCZ_item.SJCZ_item).reset();
      }
    }
  };
  _ctor.prototype.enableRollNode = function (e) {
    for (var t = 0; t < $SJCZ_config.SJCZ_config.w; ++t) {
      var o = this.rollNode.getChildByName(t.toString());
      for (var i = 0; i < this.lineCount; ++i) {
        var n = o.getChildByName(i.toString());
        n.active = e;
        i > 0 && i < this.lineCount && n.getComponent($SJCZ_item.SJCZ_item);
      }
    }
  };
  _ctor.prototype.rollEnd = function () {
    var e = this;
    this.curSoundDelay = 4;
    this.soundIndex = 1;
    gAudio.stopSound("sound/fsStart");
    gAudio.stopSound("sound/fsReelLoop");
    gAudio.stopSound("sound/spinReelspinLoop");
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
  _ctor.prototype.showResult = function (e) {
    var t = this;
    undefined === e && (e = false);
    this.curGameState = s.result;
    var o = function () {
      t.curLevel = 1;
      t.testServer.clear();
      if (t.firstFree) {
        console.log("------：：第一次中免费");
        t.showFirstFreeHuAnim(function () {
          t.freeTotalGet = 0;
          t.setGoldNum(l.get, t.freeTotalGet, false);
          t.showFreeView(t.freeCount);
        });
      } else if (t.isFree) {
        if (t.freeCount > 0) {
          console.log("------：：免费继续");
          t.curGameState = s.ready;
          t.fMulIndex = 0;
          t.setTopMul(t.fMulIndex);
          t.freeCount--;
          t.setFreeTime(t.freeCount, true);
          t.rollBegin();
        } else {
          console.log("------：：免费结算");
          t.scheduleOnce(function () {
            t.showFreeResult();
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
          t.btnState = u.idle;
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
    if (i.freeNum > 0 && !this.isFree) {
      this.isFree = true;
      this.firstFree || (this.firstFree = true);
    }
    var r = this.freeCount;
    this.freeCount = i.free;
    console.log("免费信息:", r, n, i.free);
    this.firstFree || this.resetTopMulAll(e);
    var a = this.testServer.getTotalWin(this.resultStep);
    if (a > 0) {
      this.BigPrize = e;
      this.showWinCount("total", a, function () {
        t.playWinAnimPop(a, function () {
          gAudio.resumeMusic();
          if (n > 0) {
            t.showFreeAgain(r, n, function () {
              o();
            });
          } else {
            var e = .3;
            t.winGoldAnim.getChildByName("bg").active && (e = 1.1);
            t.scheduleOnce(o, e);
          }
        }, e);
      });
    } else if (n > 0) {
      this.showFreeAgain(r, n, function () {
        o();
      });
    } else {
      this.scheduleOnce(o, .7);
    }
  };
  _ctor.prototype.showFirstFreeHuAnim = function (e) {
    for (var t = 0; t < $SJCZ_config.SJCZ_config.w; ++t) {
      var o = this.rollNode.getChildByName(t.toString());
      for (var i = 0; i < this.lineCount; ++i) {
        var n = o.getChildByName(i.toString()).getComponent($SJCZ_item.SJCZ_item);
        n.cardType == $SJCZ_config.SJCZ_config.item_type.free && n.playWin();
      }
    }
    this.duobaoAni.node.active = true;
    this.duobaoAni.setAnimation(0, "animation", true);
    gAudio.playSound("sound/transEnterBonus", B);
    this.scheduleOnce(function () {
      e();
    }, 1.5);
  };
  _ctor.prototype.playWinAnimPop = function (e, t, o) {
    undefined === o && (o = false);
    if (o) {
      t(false);
    } else {
      gAudio.pauseMusic();
      this.bigWinView.getComponent($SJCZ_BigWin.SJCZ_BigWin).endListener = t;
      var i = this.testServer.goldRate;
      this.bigWinView.getComponent($SJCZ_BigWin.SJCZ_BigWin).play(e / i, this.curBet / i);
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
  _ctor.prototype.dealReadyFree = function () {
    var e = this.testServer.resultMap[this.resultStep];
    this.checkFree2 = false;
    var t = 0;
    for (var o = 0; o < e.length; ++o) {
      var i = e[o];
      for (var n = 1; n < i.length - 1; ++n) {
        i[n] == $SJCZ_config.SJCZ_config.item_type.free && t++;
      }
    }
    this.checkFree2 = t >= 2;
  };
  _ctor.prototype.checkRemove = function (e, t) {
    var o = this;
    var i = this.testServer.removeMap[e];
    if (!i) {
      return t();
    }
    this.dealReadyFree();
    var n = this.isSpeed && !this.isFree;
    this.enableRewardMask(true);
    $SJCZ_config.SJCZ_config.h;
    this.testServer.showOther;
    var r = [];
    var a = [];
    var c = [];
    var s = [];
    for (var u = 0; u < $SJCZ_config.SJCZ_config.w; ++u) {
      var d = 0;
      a.push({
        line: u,
        height: 0
      });
      for (var h = 0; h < this.lineCount; ++h) {
        var p = i[u][h];
        if (Boolean(p >= 0)) {
          s.push(p);
          var m = this.rollNode.getChildByName(u.toString()).getChildByName(h.toString());
          var f = m.getComponent($SJCZ_item.SJCZ_item);
          var C = this.resultNode.getChildByName(u.toString()).getChildByName(h.toString());
          var y = C.getComponent($SJCZ_item.SJCZ_item);
          m.active = false;
          C.active = true;
          y.setType(f.cardType);
          var S = {
            result: y,
            roll: f,
            x: u,
            y: h,
            sort: d,
            gold: f.isGold
          };
          r.push(S);
          if (!f.isGold) {
            d++;
            h > a[u].height && (a[u].height = h);
          }
        }
      }
      c.push(d);
    }
    var b;
    var _;
    var N;
    var A = Array.from(new Set(s));
    s = A;
    a.sort(function (e, t) {
      return t.line - e.line;
    });
    b = function () {
      var e = cc.delayTime(0);
      var t = cc.callFunc(function () {
        for (var e = 0; e < r.length; ++e) {
          r[e].result.node.active = false;
          var t = r[e].roll;
          if (t.isGold) {
            t.reset();
            t.setType($SJCZ_config.SJCZ_config.item_type.baida);
          } else {
            var i = r[e].sort;
            var n = (o.lineCount + i) * $SJCZ_config.SJCZ_config.gh + $SJCZ_config.SJCZ_config.gh / 2;
            t.node.y = n;
            t.node.zIndex = -i - 1;
            var a = o.testServer.resultMap[o.resultStep + 1];
            var l = r[e].x;
            var s = a[l][o.lineCount - c[l] + i];
            t.reset();
            t.setType(s);
          }
          t.node.active = true;
          e == r.length - 1 && _();
        }
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(e, t));
    };
    _ = function () {
      o.addTopMul();
      var e = o.isFree ? o.fMulIndex : o.nMulIndex;
      gAudio.playSound("sound/1/bei" + (e + 1) + "gold", B);
      var t = cc.delayTime(.3);
      var i = cc.callFunc(function () {
        N();
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(t, i));
    };
    N = function () {
      gAudio.playSound("sound/symbolFall", B);
      var e = [];
      var r = [];
      var c = 0;
      for (var l = 0; l < $SJCZ_config.SJCZ_config.w; ++l) {
        var s = [];
        var u = [];
        var d = 0;
        for (var h = 0; h < o.lineCount; ++h) {
          var p = i[l][h];
          var m = Boolean(p >= 0);
          s.push(d);
          if (m) {
            o.rollNode.getChildByName(l.toString()).getChildByName(h.toString()).getComponent($SJCZ_item.SJCZ_item);
            if (!o.resultNode.getChildByName(l.toString()).getChildByName(h.toString()).getComponent($SJCZ_item.SJCZ_item).isGold) {
              u.push({
                x: l,
                y: h
              });
              d++;
            }
          }
        }
        d > c && (c = d);
        e.push(s);
        r.push(d);
        for (var f = 0; f < u.length; ++f) {
          var C = u[f];
          if (o.checkFree2) {
            e[C.x][C.y] = 0;
          } else {
            e[C.x][C.y] = d;
          }
        }
      }
      var y = 0;
      var S = n ? .03 : .07;
      var b = [30, 50, 70];
      var _ = function (t) {
        var n = a[t];
        var c = e[n.line];
        var l = o.rollNode.getChildByName(n.line.toString());
        if (r[n.line] > 0) {
          var s = cc.delayTime(y * S);
          var u = cc.callFunc(function () {
            o.checkFree2;
            var e = c.length;
            for (var t = 0; t < e; ++t) {
              var r = l.getChildByName(t.toString());
              var a = c[t];
              if (a > 0) {
                var s = .1 * a;
                var u = a * $SJCZ_config.SJCZ_config.gh;
                var d = [cc.moveBy(s, 0, -u).easing(cc.easeIn(1.2)), cc.moveBy(.1, 0, b[t - 1]), cc.moveBy(.1, 0, -b[t - 1]), cc.moveBy(.05, 0, b[t - 1] / 2), cc.moveBy(.05, 0, -b[t - 1] / 2), cc.callFunc(function () {})];
                var h = i[n.line][t];
                var p = Boolean(h >= 0);
                r.getComponent($SJCZ_item.SJCZ_item);
                var m = o.resultNode.getChildByName(n.line.toString()).getChildByName(t.toString()).getComponent($SJCZ_item.SJCZ_item).isGold;
                if (p && !m) {
                  var f = cc.delayTime(.1);
                  d.unshift(f);
                }
                r.runAction(cc.sequence(d));
              }
            }
          });
          var d = cc.sequence(s, u);
          l.runAction(d);
          y++;
        }
      };
      for (l = 0; l < a.length; ++l) {
        _(l);
      }
      var N = function () {
        o.resultStep++;
        o.resetRoll();
        o.setResult(false);
        var e = o.testServer;
        e.resultMap[o.resultStep];
        for (var i = 0; i < $SJCZ_config.SJCZ_config.w; ++i) {
          var n = o.rollNode.getChildByName(i.toString());
          o.resultNode.getChildByName(i.toString());
          for (var r = 0; r < $SJCZ_config.SJCZ_config.h + e.showOther; ++r) {
            n.getChildByName(r.toString()).getComponent($SJCZ_item.SJCZ_item).playIdle();
          }
        }
        o.checkRemove(o.resultStep, t);
      };
      var A = 0.30000000000000004 + y * S + .1 * c + .3;
      var T = cc.delayTime(A);
      var F = cc.callFunc(function () {
        if (o.checkFree2) {
          w();
        } else {
          N();
        }
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(T, F));
    };
    (function (e) {
      gAudio.playSound("sound/prizeWinStart", B);
      var t = function (t) {
        r[t].result.playRewardAnim(function () {
          if (t == r.length - 1) {
            o.enableRewardMask(false);
            var e = o.testServer.curWin[o.resultStep];
            o.myGold += e;
            o.setGoldNum(l.bag, o.myGold, true);
            o.resetLineNode();
            gAudio.playSound("sound/prizeWinEnd", B);
            o.showWinCount("cur", o.testServer.curWin[o.resultStep]);
            if (o.isFree) {
              o.freeTotalGet += o.testServer.curWin[o.resultStep];
              o.setGoldNum(l.get, o.freeTotalGet, true);
            } else {
              o.setGoldNum(l.get, o.testServer.getTotalWin(o.resultStep), true);
            }
            if (s.length <= 2) {
              gAudio.playSound($SJCZ_config.SJCZ_config.item_sound[s[0]], B);
              o.scheduleOnce(function () {
                gAudio.playSound($SJCZ_config.SJCZ_config.item_sound[s[1]], B);
              }, .2);
            } else {
              var i = 1 == gHelper.random(1, 2);
              gAudio.playSound(i ? "sound/2/quanzhong_nan" : "sound/2/quanzhong", B);
            }
            var n = o.isFree ? o.fMulIndex : o.nMulIndex;
            if ((o.isFree ? o.testServer.freeMul : o.testServer.normalMul)[n] > 1) {
              var a = o.mulNode.getChildByName("light").children[n];
              a.active = true;
              a.getComponent(sp.Skeleton).setAnimation(0, "com_light", false);
              var c = o.mulNode.getChildByName("mul").children[n];
              var u = cc.delayTime(.2);
              var d = cc.scaleTo(.17, 1.3);
              var h = cc.scaleTo(.17, 1);
              var p = cc.callFunc(function () {
                var e = cc.fadeTo(.2, 0);
                var t = cc.callFunc(function () {
                  a.active = false;
                  a.opacity = 255;
                });
                a.runAction(cc.sequence(e, t));
              });
              c.runAction(cc.sequence(u, d, h, p));
            }
          }
        }, function () {
          e();
        });
      };
      for (var i = 0; i < r.length; ++i) {
        t(i);
      }
      if (o.testServer.curResult.line) {
        var n = o.testServer.curResult.line[o.resultStep];
        var a = Object.keys(n);
        for (i = 0; i < a.length; ++i) {
          var c = Number(a[i]) + 1;
          o.showLineAnim(c);
        }
      }
    })(b);
    var w = function () {
      o.checkFree2 = false;
      o.duobaoAni.node.active = true;
      o.duobaoAni.setAnimation(0, "animation", true);
      T();
    };
    var T = function () {
      var e = [];
      var n = [];
      var r = 0;
      for (var c = 0; c < $SJCZ_config.SJCZ_config.w; ++c) {
        var l = [];
        var s = [];
        var u = 0;
        for (var d = 0; d < o.lineCount; ++d) {
          var h = i[c][d];
          var p = Boolean(h);
          l.push(0);
          if (p) {
            o.rollNode.children[c].getChildByName(d.toString()).getComponent($SJCZ_item.SJCZ_item);
            if (!o.resultNode.children[c].getChildByName(d.toString()).getComponent($SJCZ_item.SJCZ_item).isGold) {
              s.push({
                x: c,
                y: d
              });
              u++;
            }
          }
        }
        u > r && (r = u);
        e.push(l);
        n.push(u);
        for (var m = 0; m < s.length; ++m) {
          var f = s[m];
          e[f.x][f.y] = u;
        }
      }
      var C = 0;
      var y = [70, 50, 30];
      var S = function (t) {
        var r = a[t];
        var c = e[r.line];
        var l = o.rollNode.getChildByName(r.line.toString());
        if (n[r.line] > 0) {
          var s = cc.delayTime(.3 * C);
          var u = cc.callFunc(function () {
            var e = gHelper.random(0, 3);
            gAudio.playSound("sound/symbolFallSingle" + e, B);
            for (var t = 0; t < c.length; ++t) {
              var n = l.getChildByName(t.toString());
              var a = c[t];
              if (a > 0) {
                var s = .1 * a;
                var u = a * $SJCZ_config.SJCZ_config.gh;
                var d = [cc.moveBy(s, 0, -u).easing(cc.easeIn(1.2)), cc.moveBy(.1, 0, y[t - 1]), cc.moveBy(.1, 0, -y[t - 1]), cc.moveBy(.05, 0, y[t - 1] / 2), cc.moveBy(.05, 0, -y[t - 1] / 2), cc.callFunc(function () {})];
                var h = i[r.line][t];
                var p = Boolean(h);
                n.getComponent($SJCZ_item.SJCZ_item);
                var m = o.resultNode.getChildByName(r.line.toString()).getChildByName(t.toString()).getComponent($SJCZ_item.SJCZ_item).isGold;
                if (p && !m) {
                  var f = cc.delayTime(.1);
                  d.unshift(f);
                }
                n.runAction(cc.sequence(d));
              }
            }
          });
          var d = cc.sequence(s, u);
          l.stopAllActions();
          l.runAction(d);
          C++;
        }
      };
      for (c = a.length - 1; c >= 0; --c) {
        S(c);
      }
      var b = function () {
        o.duobaoAni.node.active = false;
        o.resultStep++;
        o.resetRoll();
        o.setResult(false);
        var e = o.testServer;
        e.resultMap[o.resultStep];
        for (var i = 0; i < $SJCZ_config.SJCZ_config.w; ++i) {
          var n = o.rollNode.getChildByName(i.toString());
          o.resultNode.getChildByName(i.toString());
          for (var r = 0; r < $SJCZ_config.SJCZ_config.h + e.showOther; ++r) {
            n.getChildByName(r.toString()).getComponent($SJCZ_item.SJCZ_item).playIdle();
          }
        }
        o.checkRemove(o.resultStep, t);
      };
      var _ = 0.30000000000000004 + .3 * C + .1 * r + .3;
      var N = cc.delayTime(_);
      var A = cc.callFunc(function () {
        b();
      });
      o.node.stopAllActions();
      o.node.runAction(cc.sequence(N, A));
    };
  };
  _ctor.prototype.showFreeResult = function () {
    var e = this;
    this.freeResult.active = true;
    this.freeResult.opacity = 255;
    var t = this.freeResult.getChildByName("node");
    t.scale = 0;
    this.freeResult.getChildByName("node").getChildByName("count").getComponent(cc.Label).string = "0.00";
    this.freeResult.getChildByName("bg").active = false;
    this.scheduleOnce(function () {
      e.freeResult.getChildByName("bg").active = true;
    }, 1);
    var o = this.freeTotalGet;
    if (o > 0) {
      var i = this.freeResult.getChildByName("sure");
      i.active = false;
      var n = this.freeResult.getChildByName("btn_anim");
      n.active = false;
      var r = this.freeResult.getChildByName("tw_bg").getComponent(sp.Skeleton);
      r.setCompleteListener(null);
      r.setAnimation(0, "mianfei-start", false);
      r.setCompleteListener(function () {
        r.setCompleteListener(null);
        r.setAnimation(0, "mianfei-loop", true);
      });
      var a = cc.callFunc(function () {
        gAudio.pauseMusic();
        gAudio.playSound("sound/bgm_totalwin", B);
        var r = cc.delayTime(.35);
        var a = cc.scaleTo(.2, 1);
        t.runAction(cc.sequence(r, a));
        var c = cc.callFunc(function () {
          var t = e.freeResult.getChildByName("node").getChildByName("count").getComponent($GoldRoll.GoldRoll);
          t.play(0, o / e.testServer.goldRate, 2);
          t.endCall = function () {
            e.onFreeResult = true;
            gAudio.stopSound("sound/bgm_totalwin");
            gAudio.playSound("sound/bgm_totalwin_end", B);
            i.active = true;
            i.opacity = 255;
            i.scale = 1;
            n.active = true;
            n.opacity = 255;
            n.scale = 1;
            var t = n.getComponent(sp.Skeleton);
            t.setAnimation(0, "butteon-start", false);
            t.setCompleteListener(function () {
              t.setCompleteListener(null);
              t.setAnimation(0, "butteon-loop", true);
              e.scheduleOnce(function () {
                gAudio.stopSound("sound/bgm_totalwin_end");
                e.resultSureBtnCall();
              }, 6);
            });
          };
        });
        t.runAction(cc.sequence(r, c));
        e.freeBottomCount.active = false;
        e.freeBottomCount.getChildByName("count2").active = false;
        e.freeBottomCount.getChildByName("count").active = false;
        e.freeBottomCount.getChildByName("remaining_fs").active = false;
        e.freeBottomCount.getChildByName("last_fs").active = false;
        if (e.isAutoRoll) {
          e.autoBtn.node.active = true;
        } else {
          e.rollBtn.node.active = true;
          e.setOptBtnEnable(true);
          e.btnState = u.idle;
        }
        e.curGameState = s.ready;
        e.rollBtn.interactable = true;
        e.optBtns.active = true;
        e.goldInfo.getChildByName("bet").y = 195;
        e.goldInfo.getChildByName("reward").y = 195;
        e.goldInfo.getChildByName("gold").y = 195;
        e.normalbg.setAnimation(0, "idle", true);
        e.normalbg.node.active = true;
        e.freebg.node.active = false;
        e.man.node.active = true;
        e.freeman.node.active = false;
        e.man.setAnimation(0, "idle", true);
        cc.find("bottom_bg/bottom2", e.node).active = false;
        cc.find("bottom_bg/reel2", e.node).active = false;
        cc.find("mid/freebg", e.node).active = false;
      });
      this.freeResult.stopAllActions();
      this.freeResult.runAction(a);
    } else {
      this.freeBottomCount.active = false;
      this.freeBottomCount.getChildByName("count2").active = false;
      this.freeBottomCount.getChildByName("count").active = false;
      this.freeBottomCount.getChildByName("remaining_fs").active = false;
      this.freeBottomCount.getChildByName("last_fs").active = false;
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
      this.goldInfo.getChildByName("bet").y = 195;
      this.goldInfo.getChildByName("reward").y = 195;
      this.goldInfo.getChildByName("gold").y = 195;
      this.normalbg.setAnimation(0, "idle", true);
      this.normalbg.node.active = true;
      this.freebg.node.active = false;
      this.man.node.active = true;
      this.freeman.node.active = false;
      this.man.setAnimation(0, "idle", true);
      cc.find("bottom_bg/bottom2", this.node).active = false;
      cc.find("bottom_bg/reel2", this.node).active = false;
      cc.find("mid/freebg", this.node).active = false;
      this.resultSureBtnCall();
    }
  };
  _ctor.prototype.freeResultBtnCall = function () {
    var e = this;
    if (!this.onFreeResult) {
      gAudio.stopSound("sound/bgm_totalwin");
      gAudio.playSound("sound/bgm_totalwin_end", B);
      this.onFreeResult = true;
      var t = this.freeTotalGet;
      var o = this.freeResult.getChildByName("sure");
      var i = this.freeResult.getChildByName("btn_anim");
      var n = this.freeResult.getChildByName("node").getChildByName("count").getComponent($GoldRoll.GoldRoll);
      n.getComponent($GoldRoll.GoldRoll).pause();
      n.getComponent(cc.Label).string = t.toFixed(2);
      o.active = true;
      o.opacity = 255;
      o.scale = 1;
      i.active = true;
      i.opacity = 255;
      i.scale = 1;
      var r = i.getComponent(sp.Skeleton);
      r.setAnimation(0, "butteon-start", false);
      r.setCompleteListener(function () {
        r.setCompleteListener(null);
        r.setAnimation(0, "butteon-loop", true);
        e.scheduleOnce(function () {
          gAudio.stopSound("sound/bgm_totalwin_end");
          e.resultSureBtnCall();
        }, 6);
      });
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
      var a = cc.delayTime(2);
      var c = cc.moveTo(n / r * 6, cc.v2(-n - 20, 0));
      var l = cc.callFunc(function () {
        t.midTipShowIndex++;
        if (t.midTipShowIndex >= t.midTips.childrenCount) {
          t.midTipShowIndex = 0;
          t.randomTipShowIndex();
        }
        t.playMidTips();
      });
      e.runAction(cc.sequence(a, c, l));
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
          color: $SJCZ_config.SJCZ_config.theme_color,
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
          color: $SJCZ_config.SJCZ_config.theme_color
        });
        break;
      case "show_menu":
        gAudio.playSound("sound/menu_icon_press");
        this.showBtns("menu");
        break;
      case "quit":
        gAudio.playSound("sound/menu_icon_press");
        gUI.showLayer(gConfig.layer.quit_game, $SJCZ_config.SJCZ_config.theme_color);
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
          color: $SJCZ_config.SJCZ_config.theme_color,
          title3: "投注线",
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
        var r = gAudio.getSoundVolume();
        var a = Boolean(n);
        var c = Boolean(r);
        gAudio.setMusicVolume(a ? 0 : 1);
        gAudio.setSoundVolume(c ? 0 : 1);
        var d = gAudio.getMusicVolume() > 0 ? "sound" : "ic_soundoff";
        gHelper.loadPic("texture/common/icons/" + d, this.menuBtns.getChildByName("sound").getChildByName("btn"));
        break;
      case "odds":
        gAudio.playSound("sound/menu_icon_press");
        var h = [];
        for (var p = 1; p <= 3; ++p) {
          h.push("image/odds/rule" + p);
        }
        gUI.showLayer(gConfig.layer.odds, {
          pics: h,
          color: $SJCZ_config.SJCZ_config.theme_color,
          game: B
        });
        break;
      case "rule":
        gAudio.playSound("sound/menu_icon_press");
        var m = [];
        for (p = 1; p <= 4; ++p) {
          m.push("image/rule/rule" + p);
        }
        gUI.showLayer(gConfig.layer.rule, {
          pics: m,
          color: $SJCZ_config.SJCZ_config.theme_color,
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
          color: $SJCZ_config.SJCZ_config.theme_color,
          mulConfig: $SJCZ_config.SJCZ_config.item_mul,
          freeType: $SJCZ_config.SJCZ_config.item_type.free,
          custom: function (e) {
            gUI.showLayer("prefab/SJCZ_BetDetail", {
              freeType: $SJCZ_config.SJCZ_config.item_type.free,
              goldRate: o.testServer.goldRate,
              mulConfig: $SJCZ_config.SJCZ_config.item_mul,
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
      this.autoBtn.node.getChildByName("start_anim1").active = false;
      this.autoBtn.node.getChildByName("start_anim2").active = false;
      this.rollBtn.node.getChildByName("start_anim1").active = false;
      this.rollBtn.node.getChildByName("start_anim2").active = false;
      var t = cc.fadeTo(0, 0);
      var o = cc.callFunc(function () {
        e.rollBtn.node.active = true;
        e.isAutoRoll = false;
        e.autoCount = 0;
        e.autoBtn.node.active = false;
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
      var r = n.pre_y;
      isNaN(Number(r)) && (r = n.pre_y = n.y);
      var a = "show" == e;
      var c = a ? -150 : 150;
      n.y = a ? r + c : r;
      n.opacity = a ? 0 : 255;
      var l = cc.moveTo(.17, cc.v2(n.x, n.y - c));
      var s = cc.fadeTo(.17, a ? 255 : 0);
      var u = cc.spawn(l, s);
      var d = cc.callFunc(function () {
        n.active = a;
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
    for (var a = 0; a < r.node.childrenCount; ++a) {
      r.node.children[a].color = i.color;
    }
    i = o.add;
    (r = (n = this.optBtns.getChildByName("add")).getChildByName("btn").getComponent(cc.Button)).node.color = i.color;
    r.normalColor = i.normal;
    r.pressedColor = i.press;
    r.hoverColor = i.hover;
    r.disabledColor = i.disable;
    for (a = 0; a < r.node.childrenCount; ++a) {
      r.node.children[a].color = i.color;
    }
    i = o.menu;
    (r = (n = this.optBtns.getChildByName("menu")).getChildByName("btn").getComponent(cc.Button)).node.color = i.color;
    r.normalColor = i.normal;
    r.pressedColor = i.press;
    r.hoverColor = i.hover;
    r.disabledColor = i.disable;
    for (a = 0; a < r.node.childrenCount; ++a) {
      r.node.children[a].color = i.color;
    }
    i = o.auto;
    (r = (n = this.optBtns.getChildByName("auto")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (a = 0; a < r.node.childrenCount; ++a) {
      r.node.children[a].color = e;
    }
    i = o.speed;
    (r = (n = this.optBtns.getChildByName("speed")).getChildByName("btn").getComponent(cc.Button)).node.color = e;
    for (a = 0; a < r.node.childrenCount; ++a) {
      r.node.children[a].color = e;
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
    for (var l in c) {
      var s = c[l];
      var u = this.menuBtns.getChildByName(l).getChildByName("btn").getComponent(cc.Button);
      u.node.color = s.color;
      u.normalColor = s.normal;
      u.pressedColor = s.press;
      u.hoverColor = s.hover;
      u.disabledColor = s.disable;
    }
  };
  _ctor.prototype.showWinCount = function (e, t, o, i) {
    var n = this;
    undefined === i && (i = true);
    t = (t / this.testServer.goldRate).toFixed(2);
    this.midTips.active = false;
    this.winCount.active = true;
    var r = this.winCount.getChildByName("cur_win");
    var a = this.winCount.getChildByName("total_win");
    r.active = "cur" == e;
    a.active = "total" == e;
    var c = this.winCount.getChildByName("count").getComponent(cc.Label);
    c.string = gHelper.addThousand(t);
    if (i) {
      this.winGoldAnim.active = true;
      this.winGoldAnim.opacity = 255;
      var l = this.winGoldAnim.getChildByName("boom");
      l.active = true;
      l.getComponent(sp.Skeleton).setAnimation(0, "ty-boom", false);
      var s = this.winGoldAnim.getChildByName("bg");
      var u = 3.5 * this.curBet;
      var d = 20 * this.curBet;
      if ("total" == e) {
        if (Number(t) >= d) {
          this.curLevel = 3;
          s.opacity = 255;
          s.active = true;
          s.getComponent(sp.Skeleton).setAnimation(0, "v3", false);
          if (this.BigPrize) {
            gAudio.playSound("sound/prizeTotalWin", B);
            this.scheduleOnce(function () {
              o && o();
            }, 1);
          } else {
            var p = this.winCount.getChildByName("count").getComponent($GoldRoll.GoldRoll);
            gAudio.playSound("sound/prizeMediumWinCounting", B);
            p.play(0, t, .6);
            p.endCall = function () {
              gAudio.playSound("sound/prizeMediumWinCountingEnd", B);
              gAudio.stopSound("sound/prizeMediumWinCounting");
              n.scheduleOnce(function () {
                o && o();
              }, 1);
            };
          }
        } else if (Number(t) >= u) {
          this.curLevel = 2;
          s.opacity = 255;
          s.active = true;
          s.getComponent(sp.Skeleton).setAnimation(0, "v2", false);
          if (this.BigPrize) {
            gAudio.playSound("sound/prizeTotalWin", B);
            this.scheduleOnce(function () {
              o && o();
            }, 1);
          } else {
            p = this.winCount.getChildByName("count").getComponent($GoldRoll.GoldRoll);
            gAudio.playSound("sound/prizeMediumWinCounting", B);
            p.play(0, t, .6);
            p.endCall = function () {
              gAudio.playSound("sound/prizeMediumWinCountingEnd", B);
              gAudio.stopSound("sound/prizeMediumWinCounting");
              n.scheduleOnce(function () {
                o && o();
              }, 1);
            };
          }
        } else {
          gAudio.playSound("sound/prizeTotalWin", B);
          this.scheduleOnce(function () {
            o && o();
          }, 1);
        }
        this.BigPrize = false;
      } else {
        var m = this.isFree ? this.fMulIndex : this.nMulIndex;
        var g = this.testServer;
        var f = (this.isFree ? g.freeMul : g.normalMul)[m];
        if (f > 1) {
          r.active = false;
          var v = (Number(t) / Number(f)).toFixed(2);
          c.string = gHelper.addThousand(v);
          this.scheduleOnce(function () {
            n.showMulAnim(f, r, function () {
              c.string = gHelper.addThousand(t);
              n.scheduleOnce(function () {
                o && o();
              }, 1);
            });
          }, .1);
        } else {
          c.string = gHelper.addThousand(t);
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
    this.autoBtn.interactable = false;
    this.rollBtn.interactable = false;
    this.autoBtn.node.opacity = 0;
    this.autoBtn.node.getChildByName("count").getComponent(cc.Label).string = this.autoCount.toString();
    var t = cc.fadeTo(0, 255);
    var o = cc.delayTime(0);
    var i = cc.callFunc(function () {
      e.autoBtn.interactable = true;
      e.enableAutoBtnAnim(true);
      e.rollBtn.node.active = false;
      e.rollBtn.node.opacity = 255;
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
    var a = cc.scaleTo(.1, 1).easing(cc.easeBounceInOut());
    var c = cc.scaleTo(.1, 1.15);
    var l = cc.scaleTo(.1, 1).easing(cc.easeBounceInOut());
    e.runAction(cc.sequence(n, r, a, c, l));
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
    o.color = $SJCZ_config.SJCZ_config.theme_color;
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
  _ctor.prototype.enableAutoBtnAnim = function (e) {
    var t = this.optBtns.getChildByName("auto").getChildByName("anim");
    t.active = e;
    t.color = $SJCZ_config.SJCZ_config.theme_color;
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
    r.color = $SJCZ_config.SJCZ_config.theme_color;
    if ("bag" == t) {
      gHelper.loadPic("texture/common/icons/wallet", r);
    } else if ("speed" == t) {
      var a = this.isSpeed ? "shandian" : "speed_off";
      gHelper.loadPic("texture/common/icons/" + a, r);
    }
    this.popTip.active = true;
    this.popTip.scale = 1.1;
    this.popTip.opacity = 255;
    var c = cc.scaleTo(.1, 1.25);
    var l = cc.scaleTo(.1, 1);
    var s = cc.delayTime(2);
    var u = cc.fadeTo(1, 0);
    var d = cc.callFunc(function () {
      o.popTip.active = false;
    });
    this.popTip.stopAllActions();
    this.popTip.runAction(cc.sequence(c, l, s, u, d));
  };
  _ctor.prototype.screenStopClick = function () {
    this.curGameState == s.roll && (this.needQuickStop = true);
  };
  _ctor.prototype.screenMulClick = function (e) {
    if (this.curGameState == s.ready && !this.isAutoRoll && !this.isFree) {
      var t = e.getLocationX();
      var o = e.getLocationY();
      var i = this.rollNode.convertToWorldSpaceAR(cc.v2(0, 0));
      var n = (cc.winSize.width - $SJCZ_config.SJCZ_config.gw * $SJCZ_config.SJCZ_config.w) / 2;
      if (!(o < i.y + $SJCZ_config.SJCZ_config.gh || o > i.y + $SJCZ_config.SJCZ_config.gh * ($SJCZ_config.SJCZ_config.h + 1) || t < n || t > cc.winSize.width - n)) {
        var r = Math.floor((t - n) / $SJCZ_config.SJCZ_config.gw);
        var a = r <= 2 ? "right" : "left";
        var c = Math.floor((o - i.y) / $SJCZ_config.SJCZ_config.gh);
        var l = this.rollNode.getChildByName(r.toString()).getChildByName("" + c).getComponent($SJCZ_item.SJCZ_item).cardType;
        var u = "info_";
        l != $SJCZ_config.SJCZ_config.item_type.free && l != $SJCZ_config.SJCZ_config.item_type.baida || (u = "hu_");
        u += a;
        var d = this.itemInfoView.getChildByName("bg");
        for (var h = 0; h < this.itemInfoView.childrenCount; ++h) {
          var p = this.itemInfoView.children[h];
          "bg" != p.name && (p.active = false);
        }
        if (!d.active) {
          d.active = true;
          d.opacity = 0;
          var m = cc.fadeTo(.15, 130);
          d.stopAllActions();
          d.runAction(m);
        }
        var f = this.itemInfoView.getChildByName(u);
        f.active = true;
        if (l != $SJCZ_config.SJCZ_config.item_type.free && l != $SJCZ_config.SJCZ_config.item_type.baida) {
          var C = Object.keys($SJCZ_config.SJCZ_config.item_mul[l]);
          for (h = 0; h < C.length; ++h) {
            var y = C[h];
            f.getChildByName("count" + (C.length - h)).getComponent(cc.Label).string = y;
            f.getChildByName("mul" + (C.length - h)).getComponent(cc.Label).string = $SJCZ_config.SJCZ_config.item_mul[l][Number(y)];
          }
        } else {
          var S = f.children[0];
          var b = l == $SJCZ_config.SJCZ_config.item_type.free ? "当3个或更多夺宝符号出现在卷轴的任意位置时，免费旋转模式将被触发。" : "百搭符号可替代除夺宝符号外的所有符号。";
          S.getComponent(cc.Label).string = b;
          S.color = cc.color(251, 189, 33);
        }
        gAudio.playSound("sound/payoutClick", B);
        var _ = f.getChildByName("card").getComponent($SJCZ_item.SJCZ_item);
        var N = "right" == a ? $SJCZ_config.SJCZ_config.gw / 2 : -$SJCZ_config.SJCZ_config.gw / 2;
        _.node.x = N;
        _.node.y = 0;
        _.reset();
        _.setType(l);
        _.playCheck();
        N = "right" == a ? 0 : $SJCZ_config.SJCZ_config.gw;
        var A = r * $SJCZ_config.SJCZ_config.gw + n + N;
        var w = (c + 1) * $SJCZ_config.SJCZ_config.gh + i.y - $SJCZ_config.SJCZ_config.gh / 2;
        var T = this.itemInfoView.convertToNodeSpaceAR(cc.v2(A, w));
        f.x = T.x;
        f.y = T.y;
        var F = cc.fadeTo(.15, 255);
        f.opacity = 0;
        f.stopAllActions();
        f.runAction(F);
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
    gAudio.playSound("sound/freespinWon", B);
    this.freeAgain.active = true;
    this.freeAgain.opacity = 255;
    this.freeAgain.scale = 1;
    this.freeAgain.getChildByName("bg").opacity = 0;
    this.freeAgain.getChildByName("anim").getComponent(sp.Skeleton).setAnimation(0, "mf-start", false);
    var n = this.freeBottomCount.getChildByName("count");
    var r = this.freeBottomCount.getChildByName("count2");
    if (0 == e) {
      this.freeBottomCount.getChildByName("remaining_fs").active = true;
      this.freeBottomCount.getChildByName("last_fs").active = false;
      n.active = true;
      n.getComponent(cc.Label).string = e.toString();
    }
    var a = function (t) {
      var o = cc.delayTime(.2 * t);
      var i = cc.callFunc(function () {
        n.active = true;
        r.active = true;
        n.getComponent(cc.Label).string = (e + t).toString();
        r.getComponent(cc.Label).string = (e + t + 1).toString();
        n.opacity = 255;
        r.opacity = 0;
        n.y = 135;
        r.y = 135;
        var o = cc.moveTo(.17, cc.v2(190, 163));
        var i = cc.fadeTo(.17, 150);
        var a = cc.callFunc(function () {
          n.opacity = 0;
        });
        n.runAction(cc.sequence(cc.spawn(o, i), a));
        var c = cc.fadeTo(.17, 255);
        r.runAction(c);
        gAudio.playSound("sound/freespinNumberUp", B);
      });
      c.freeBottomCount.runAction(cc.sequence(o, i));
    };
    var c = this;
    for (var l = 0; l < t; l++) {
      a(l);
    }
    this.freeAgainCount.string = t;
    var s = cc.delayTime(.2 * t + .2);
    var u = cc.fadeTo(.5, 0);
    var d = cc.scaleTo(.5, 0);
    var h = cc.callFunc(function () {
      i.freeAgain.active = false;
      o();
    });
    this.freeAgain.stopAllActions();
    this.freeAgain.runAction(cc.sequence(s, cc.spawn(u, d), h));
  };
  _ctor.prototype.resetLineNode = function () {
    for (var e = 0; e < this.lineAnim.childrenCount; ++e) {
      this.lineAnim.children[e].active = false;
    }
    for (e = 0; e < this.lineId.childrenCount; ++e) {
      this.lineId.children[e].active = false;
    }
  };
  _ctor.prototype.showLineAnim = function (e, t) {
    var o = this.lineAnim.getChildByName("" + e);
    o.active = true;
    o.getComponent(sp.Skeleton).setAnimation(0, "" + e, false);
    o.getComponent(sp.Skeleton).setCompleteListener(function () {
      o.getComponent(sp.Skeleton).setCompleteListener(null);
      o.active = false;
      i.active = false;
    });
    this.scheduleOnce(function () {
      t && t();
    }, .3);
    var i = this.lineId.getChildByName("l" + e);
    i.active = true;
  };
  _ctor.prototype.playManAnim = function (e, t, o) {
    var i = this;
    var n = function (r) {
      if (!(r > e.length - 1)) {
        var a = i.man.node.active ? i.man : i.freeman;
        var c = r == e.length - 1;
        a.setAnimation(0, e[r], c);
        i.womenState = e[r];
        a.setCompleteListener(null);
        a.setCompleteListener(function () {
          a.setCompleteListener(null);
          0 == r && t && t();
          ++r == e.length - 1 && o && o();
          n(r);
        });
      }
    };
    n(0);
  };
  _ctor.prototype.updateWomenIdle = function (e) {
    if ("idle" == this.womenState) {
      this.womenIdleTime.cur += e;
      if (this.womenIdleTime.cur > this.womenIdleTime.max && !this.firstFree) {
        this.womenIdleTime.cur = 0;
        var t = 1 == gHelper.random(1, 2) ? "idle" : "idle2";
        this.playManAnim([t, "idle"]);
      }
    } else {
      this.womenIdleTime.cur = 0;
    }
  };
  _ctor.prototype.showMulAnim = function (e, t, o) {
    gAudio.playSound("sound/prizeWinMultiply", B);
    var i = cc.find("bottom_tip/mul_anim", this.node);
    i.opacity = 255;
    i.active = true;
    i.scale = .2;
    i.children[1].getComponent(cc.Label).string = e;
    var n = cc.scaleTo(.4, 2.5);
    var r = cc.fadeTo(.4, 30);
    var a = cc.callFunc(function () {
      i.active = false;
      t.active = true;
      o();
    });
    var c = cc.delayTime(.5);
    var l = cc.sequence(cc.spawn(n, r), a, c);
    i.runAction(l);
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
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "soundSmallTip", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "popTip", undefined);
  cc__decorate([ccp_property(cc.Button)], _ctor.prototype, "screenBtn", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "bigWinPrefab", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "itemInfoView", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "freeAgain", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "netTip", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "lineAnim", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "lineId", undefined);
  cc__decorate([ccp_property(cc.Label)], _ctor.prototype, "freeAgainCount", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "bottom2", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "duobaoAni", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "normalbg", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "freebg", undefined);
  cc__decorate([ccp_property(cc.Prefab)], _ctor.prototype, "betDetail", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "man", undefined);
  cc__decorate([ccp_property(sp.Skeleton)], _ctor.prototype, "freeman", undefined);
  cc__decorate([ccp_property(cc.Node)], _ctor.prototype, "mulNode", undefined);
  cc__decorate([ccp_property(cc.SpriteAtlas)], _ctor.prototype, "beishuFrame", undefined);
  return cc__decorate([ccp_ccclass], _ctor);
}($GameBase.GameBase);
exports.SJCZ_main = exp_SJCZ_main;