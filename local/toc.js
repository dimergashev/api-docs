/* Right TOC: every click scrolls the clicked heading to the top of the
   reading area, even when the page is too short for that (a bottom spacer
   makes the room). Mintlify's own handler skipped some clicks. */
(function () {
  var GAP = 32; // air between the header and the heading
  function headerBottom() {
    var n = document.getElementById('navbar');
    return n ? n.getBoundingClientRect().bottom : 64;
  }
  // Own highlight: Mintlify's scrollspy marks the last item once the page
  // bottom is reached, so after a click on an upper item the wrong one
  // stayed maroon. The current item is the last heading that has reached
  // the top of the reading area; right after a click it is the clicked one.
  var lockId = null, lockTimer = null;
  function links() {
    return Array.prototype.slice.call(document.querySelectorAll('#table-of-contents-content a[href^="#"]'));
  }
  function mark(id) {
    links().forEach(function (l) {
      var on = decodeURIComponent(l.getAttribute('href').slice(1)) === id;
      if (on) l.setAttribute('data-sk-active', 'true');
      else l.removeAttribute('data-sk-active');
    });
  }
  function spy() {
    if (lockId) { mark(lockId); return; }
    var line = headerBottom() + GAP + 80, cur = null;
    links().forEach(function (l) {
      var h = document.getElementById(decodeURIComponent(l.getAttribute('href').slice(1)));
      if (!h) return;
      if (cur === null || h.getBoundingClientRect().top <= line) cur = h.id;
    });
    mark(cur);
  }
  window.addEventListener('scroll', function () {
    if (lockId) {
      clearTimeout(lockTimer);
      lockTimer = setTimeout(function () { lockId = null; }, 150);
    }
    spy();
  }, { passive: true });
  // Mintlify re-renders the list (hydration, navigation): keep the mark.
  new MutationObserver(function () {
    var need = links().some(function (l) { return l.hasAttribute('data-sk-active'); });
    if (!need) spy();
  }).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('load', spy);
  document.addEventListener('DOMContentLoaded', spy);
  // Unlock only on a real user scroll, not on the scroll we started.
  ['wheel', 'touchstart', 'keydown'].forEach(function (t) {
    window.addEventListener(t, function () { lockId = null; }, { passive: true });
  });

  document.addEventListener('click', function (e) {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('#table-of-contents-content a[href^="#"]');
    if (!a) return;
    var id = decodeURIComponent(a.getAttribute('href').slice(1));
    var h = document.getElementById(id);
    if (!h) return;
    e.preventDefault();
    e.stopPropagation();
    // The spacer goes inside the content column: the sticky TOC lives in
    // the same row, so it stays on screen while the extra room scrolls.
    var box = document.getElementById('content-area') || document.body;
    box.style.paddingBottom = '';
    var top = h.getBoundingClientRect().top + window.scrollY - headerBottom() - GAP;
    var room = document.documentElement.scrollHeight - window.innerHeight;
    if (top > room) box.style.paddingBottom = Math.ceil(top - room) + 'px';
    if (location.hash !== '#' + id) history.replaceState(history.state, '', '#' + id);
    lockId = id;
    clearTimeout(lockTimer);
    lockTimer = setTimeout(function () { lockId = null; }, 1500);
    mark(id);
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }, true);
})();
