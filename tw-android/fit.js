// Android app: lay the editor out at a phone-friendly size and let the WebView scale it to the screen.
// Keep the numbers in sync with PHONE_MIN_WIDTH / PHONE_MIN_HEIGHT in src/lib/tw-phone-mode.js.
(function () {
    var MIN_WIDTH = 800;
    var MIN_HEIGHT = 480;
    function apply() {
        var a = Math.min(screen.width, screen.height);
        var b = Math.max(screen.width, screen.height);
        var land = window.matchMedia('(orientation: landscape)').matches;
        var aspect = land ? b / a : a / b;
        var w = Math.max(MIN_WIDTH, Math.ceil(MIN_HEIGHT * aspect));
        var m = document.querySelector('meta[name=viewport]');
        if (!m) {
            m = document.createElement('meta');
            m.name = 'viewport';
            document.head.appendChild(m);
        }
        m.content = 'width=' + w + ', user-scalable=no';
    }
    apply();
    window.addEventListener('resize', apply);
    window.addEventListener('orientationchange', apply);
})();
