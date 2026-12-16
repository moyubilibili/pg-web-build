Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.AudioMgr = undefined;
var exp_AudioMgr = function () {
  function _ctor() {
    this.musicVolume = 1;
    this.soundVolume = 1;
    this.curBgMusicUrl = null;
    this.soundUrl = {};
    this.init();
  }
  _ctor.prototype.playMusic = function (e, t) {
    var n = this;
    if (this.curBgMusicUrl != e) {
      this.curBgMusicUrl = e;
      gRes.loadRes(e, null, null, function (t, i) {
        if (t) {
          console.error("背景音乐加载失败", e);
        } else if (n.curBgMusicUrl == e) {
          cc.audioEngine.isMusicPlaying() && cc.audioEngine.stopMusic();
          cc.audioEngine.playMusic(i, true);
        }
      }, t);
    }
  };
  _ctor.prototype.playSound = function (e, t, n) {
    var i = this;
    undefined === n && (n = false);
    gRes.loadRes(e, null, null, function (t, o) {
      if (!t) {
        i.soundUrl[e] = cc.audioEngine.play(o, n, i.soundVolume);
        cc.audioEngine.setFinishCallback(i.soundUrl[e], function () {
          delete i.soundUrl[e];
        });
      }
    }, t);
  };
  _ctor.prototype.stopSound = function (e) {
    return !!this.soundUrl[e] && (cc.audioEngine.stop(this.soundUrl[e]), delete this.soundUrl[e], true);
  };
  _ctor.prototype.stopAllSound = function () {
    for (var e in this.soundUrl) {
      this.stopSound(e);
    }
  };
  _ctor.prototype.stopMusic = function () {
    this.curBgMusicUrl = null;
    cc.audioEngine.isMusicPlaying() && cc.audioEngine.stopMusic();
  };
  _ctor.prototype.pauseMusic = function () {
    cc.audioEngine.isMusicPlaying() && cc.audioEngine.pauseMusic();
  };
  _ctor.prototype.resumeMusic = function () {
    cc.audioEngine.resumeMusic();
  };
  _ctor.prototype.init = function () {
    if (null === cc.sys.localStorage.getItem("MusicVolume")) {
      cc.sys.localStorage.setItem("MusicVolume", this.musicVolume);
      cc.sys.localStorage.setItem("SoundVolume", this.soundVolume);
    } else {
      this.musicVolume = parseFloat(cc.sys.localStorage.getItem("MusicVolume"));
      this.soundVolume = parseFloat(cc.sys.localStorage.getItem("SoundVolume"));
    }
    cc.audioEngine.setMusicVolume(this.musicVolume);
    cc.audioEngine.setEffectsVolume(this.soundVolume);
  };
  _ctor.prototype.setMusicVolume = function (e) {
    this.musicVolume = parseFloat(e.toFixed(1));
    this.musicVolume === parseFloat(cc.sys.localStorage.getItem("MusicVolume")) || cc.sys.localStorage.setItem("MusicVolume", this.musicVolume);
    cc.audioEngine.setMusicVolume(this.musicVolume);
  };
  _ctor.prototype.getMusicVolume = function () {
    return this.musicVolume;
  };
  _ctor.prototype.setSoundVolume = function (e) {
    this.soundVolume = parseFloat(e.toFixed(1));
    this.soundVolume === parseFloat(cc.sys.localStorage.getItem("SoundVolume")) || cc.sys.localStorage.setItem("SoundVolume", this.soundVolume);
    cc.audioEngine.setEffectsVolume(this.soundVolume);
    for (var t in this.soundUrl) {
      if (Object.prototype.hasOwnProperty.call(this.soundUrl, t)) {
        var n = this.soundUrl[t];
        cc.audioEngine.setVolume(n, this.soundVolume);
      }
    }
  };
  _ctor.prototype.getSoundVolume = function () {
    return this.soundVolume;
  };
  return _ctor;
}();
exports.AudioMgr = exp_AudioMgr;