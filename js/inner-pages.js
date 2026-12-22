(function () {
    document.querySelectorAll('.faq-header').forEach(function (header) {
        header.addEventListener('click', function () {
            var item = header.parentElement;
            item.classList.toggle('active');
        });
    });

    var popup = document.getElementById('cookie-popup');
    var accept = document.getElementById('accept-cookie');
    if (popup && accept && !localStorage.getItem('cookieAccepted')) {
        popup.style.display = 'block';
    }
    if (accept) {
        accept.addEventListener('click', function () {
            popup.style.display = 'none';
            localStorage.setItem('cookieAccepted', 'true');
        });
    }
})();
