/* ======================================================
   SEASONAL.JS - date-driven banners
   ------------------------------------------------------
   The Happy New Year banner shows by itself from 1 January 2027
   for seven days, using the visitor's own clock. There is no remote
   control of any kind.

   The wording is NOT in this file and must not be written here.
   It goes into the #site-banner element in each page's HTML, which
   sits directly under <body>, above the site header.

   How it behaves:
   - Inside the seven days, and only if #site-banner actually has
     content, the banner is revealed and <html> gets .is-new-year.
   - Outside the window, or while #site-banner is empty, nothing is
     shown and no class is added. That is the state today: the slot
     exists, the dates are set, the wording is still being approved.
   - Adding the approved wording to #site-banner is the only change
     needed to switch it on.
====================================================== */
(function () {
    var BANNERS = {
        newYear: {
            from: '2027-01-01',   // first day it appears
            days: 7               // he confirmed it runs for seven days
        }
    };

    function localMidnight(isoDate) {
        var parts = isoDate.split('-');
        return new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]), 0, 0, 0);
    }

    function inWindow(banner) {
        var now = new Date();
        var start = localMidnight(banner.from);
        var end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + banner.days);
        return now >= start && now < end;
    }

    function hasContent(el) {
        if (!el) return false;
        if (el.textContent && el.textContent.trim() !== '') return true;
        return el.children.length > 0;
    }

    function apply() {
        var root = document.documentElement;
        var slot = document.getElementById('site-banner');
        if (!slot) return;

        var show = inWindow(BANNERS.newYear) && hasContent(slot);
        slot.hidden = !show;
        if (show) {
            root.classList.add('is-new-year');
        } else {
            root.classList.remove('is-new-year');
        }
    }

    apply();

    // A tab left open across midnight should not sit on yesterday's answer.
    try {
        var now = new Date();
        var nextMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 5);
        window.setTimeout(apply, nextMidnight - now);
    } catch (e) { /* no timer: the page keeps its first answer */ }
})();
