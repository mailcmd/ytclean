// const window2 = window.wrappedJSObject;

Object.defineProperty(window, 'ytInitialPlayerResponse', {
  set: function(value) {
    console.log('[MSANTE] ytInitialPlayerResponse', value);
    value.adPlacements = [];
    value.playerAds = [];
    value.adSlots = [];
    value.adBreakHeartbeatParams = "";

    this._ytInitialPlayerResponse = value;
  },
  get: function() {
    return this._ytInitialPlayerResponse;
  },
  configurable: true
});

console.log('[MSANTE] Setter of ytInitialPlayerResponse added');

debbuger;

