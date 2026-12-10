const filter = document.getElementById('status-filter');

filter.addEventListener('change', function () {

    const selectedStatus = this.value;

    const cards = document.querySelectorAll('.service-card');

    cards.forEach(card => {

        const cardStatus = card.dataset.status;

        if (
            selectedStatus === 'All' ||
            selectedStatus === cardStatus
        ) {

            card.style.display = 'block';

        } else {

            card.style.display = 'none';

        }

    });

});


const form = document.getElementById('incident-form');

form.addEventListener('submit', function (e) {

    e.preventDefault();

    const service =
        document.getElementById('service').value;

    const summary =
        document.getElementById('summary')
        .value
        .trim();

    const message =
        document.getElementById('message');

    if (service === '') {

        message.style.color = 'red';
        message.textContent =
            'Please select a service.';

        return;
    }

    if (summary.length < 10) {

        message.style.color = 'red';
        message.textContent =
            'Summary must be at least 10 characters.';

        return;
    }

    if (summary.length > 120) {

        message.style.color = 'red';
        message.textContent =
            'Summary cannot exceed 120 characters.';

        return;
    }

    message.style.color = 'green';

    message.textContent =
        `✅ Demo report accepted for ${service}`;

    form.reset();

});


function updateTime() {

    const clock =
        document.getElementById('clock');

    if (clock) {

        clock.textContent =
            'Last Updated: ' +
            new Date().toLocaleString();

    }
}

updateTime();

setInterval(updateTime, 1000);
