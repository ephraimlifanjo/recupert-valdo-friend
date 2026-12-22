(function () {
    var formBoldEndpoint = 'https://formbold.com/s/9m5ql';

    async function submitWeb3Form(form) {
        var submitButton = form.querySelector('[type="submit"]');
        var status = form.querySelector('.form-status');

        if (submitButton) {
            submitButton.disabled = true;
        }
        if (status) {
            status.textContent = 'Envoi en cours...';
            status.classList.remove('text-danger', 'text-success');
        }

        try {
            var web3Error;
            var web3Failed = false;
            try {
                var response = await fetch(form.action, {
                    method: 'POST',
                    body: new FormData(form),
                    headers: { Accept: 'application/json' }
                });
                var result = await response.json();

                if (!response.ok || result.success !== true) {
                    throw new Error(result.message || 'Web3Forms refused the submission.');
                }
            } catch (error) {
                web3Error = error;
                web3Failed = true;
            }

            if (web3Failed) {
                if (status) {
                    status.textContent = 'Le service principal est indisponible. Tentative via le service de secours...';
                }

                try {
                    var fallbackData = new FormData(form);
                    fallbackData.delete('access_key');
                    var fallbackResponse = await fetch(formBoldEndpoint, {
                        method: 'POST',
                        body: fallbackData,
                        headers: { Accept: 'application/json' }
                    });

                    if (!fallbackResponse.ok) {
                        throw new Error('FormBold returned HTTP ' + fallbackResponse.status + '.');
                    }
                } catch (fallbackError) {
                    if (status) {
                        status.textContent = 'L’envoi a échoué avec les deux services. Veuillez réessayer.';
                        status.classList.add('text-danger');
                    }
                    console.error('Web3Forms and FormBold submissions failed.', web3Error, fallbackError);
                    return;
                }
            }

            form.reset();
            if (status) {
                status.textContent = 'Merci ! Votre demande a bien été envoyée.';
                status.classList.add('text-success');
            }
            window.location.href = 'success.html';
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
            }
        }
    }

    window.submitWeb3Form = submitWeb3Form;

    document.querySelectorAll('form[data-web3forms]').forEach(function (form) {
        form.addEventListener('submit', function (event) {
            event.preventDefault();
            submitWeb3Form(form);
        });
    });
})();
