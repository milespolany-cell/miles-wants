// Off claude.ai, the "I bought this" list is kept in Firebase Firestore (free).
// Paste the config from Firebase console > Project settings > Your apps > Web app.
window.WANTS_FIREBASE = {
  apiKey: "AIzaSyCM173YguzsMBCFa58WQ8TN_Xp6r73bJtE",
  authDomain: "miles-wants.firebaseapp.com",
  projectId: "miles-wants",
  appId: "1:71761147711:web:ccfeb90ac21fed5a5b458a"
};

(function () {
  if (window.claude && window.claude.use) return; // running on claude.ai: use its built-in database
  var cfg = window.WANTS_FIREBASE;
  var ready = cfg && cfg.projectId && cfg.apiKey !== "PASTE_ME";
  function load(src) {
    return new Promise(function (ok, bad) {
      var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = bad;
      document.head.appendChild(s);
    });
  }
  var dbPromise = null;
  window.claude = {
    use: function (name) {
      if (name !== "db" || !ready) return Promise.resolve(null);
      dbPromise = dbPromise || load("vendor/firebase-app-compat.js")
        .then(function () { return load("vendor/firebase-firestore-compat.js"); })
        .then(function () { firebase.initializeApp(cfg); return firebase.firestore(); });
      return dbPromise;
    }
  };
})();
