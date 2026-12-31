(function () {
    function init() {
        var links = document.querySelectorAll('sup.fn a[href^="#"]');
        if (!links.length) return;

        links.forEach(function (a) {
            if (a.dataset.fnBound === '1') return;
            a.dataset.fnBound = '1';
            var id = a.getAttribute('href').substring(1);
            var fn = document.getElementById(id);
            if (!fn) return;
            a.style.cursor = 'help';

            // 获取脚注HTML内容（去掉回链）
            var html = fn.innerHTML.replace(/<a[^>]*aria-label="[^"]*跳转到[^"]*"[^>]*>.*?<\/a>\s*$/, '').trim();

            var tip = document.createElement('span');
            tip.className = 'fn-tooltip';
            tip.innerHTML = html;
            tip.style.cssText = 'display:none;position:fixed;z-index:99999;background:var(--bs-white,#fff);color:var(--bs-body-color,#333);padding:10px 16px;border-radius:8px;font-size:0.82rem;max-width:min(380px,calc(100vw - 24px));line-height:1.6;border:1px solid var(--bs-border-color,#ddd);box-shadow:0 4px 16px rgba(0,0,0,0.16);word-break:break-word;';
            tip.querySelectorAll('a').forEach(function (la) { la.target = '_blank'; la.rel = 'noopener noreferrer'; });
            document.body.appendChild(tip);

            var hideTimer;
            function showTip() {
                clearTimeout(hideTimer);
                var r = a.getBoundingClientRect();
                tip.style.display = 'block';
                var tipW = tip.offsetWidth || Math.min(380, window.innerWidth - 24);
                var left = Math.max(12, Math.min(r.left, window.innerWidth - tipW - 12));
                var top = r.bottom + 6;
                if (top + tip.offsetHeight > window.innerHeight - 12) {
                    top = Math.max(12, r.top - tip.offsetHeight - 6);
                }
                tip.style.left = left + 'px';
                tip.style.top = top + 'px';
            }
            function hideTip() {
                hideTimer = setTimeout(function () { tip.style.display = 'none'; }, 150);
            }

            a.addEventListener('mouseenter', showTip);
            a.addEventListener('mouseleave', hideTip);
            a.addEventListener('focus', showTip);
            a.addEventListener('blur', hideTip);
            tip.addEventListener('mouseenter', showTip);
            tip.addEventListener('mouseleave', hideTip);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();
