/* Music Trainer core namespace. Loaded first. Works in the browser and (minimally) in Node. */
(function (root) {
  var MT = root.MT || (root.MT = {});
  MT.modules = MT.modules || [];
  MT.registerModule = function (mod) {
    MT.modules.push(mod);
    return mod;
  };
  MT.allLessons = function () {
    var out = [];
    MT.modules.forEach(function (m, mi) {
      m.lessons.forEach(function (l, li) {
        l.moduleId = m.id; l.moduleTitle = m.title; l.moduleIndex = mi; l.index = li;
        out.push(l);
      });
    });
    return out;
  };
  MT.findLesson = function (id) {
    return MT.allLessons().filter(function (l) { return l.id === id; })[0] || null;
  };
  /* Tiny helpers shared by lesson data and the app. */
  MT.escapeHtml = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
})(typeof window !== 'undefined' ? window : globalThis);
