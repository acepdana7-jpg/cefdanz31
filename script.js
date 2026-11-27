const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.nav-links');
const dialogs = document.querySelectorAll('.menu-dialog');

if (menuButton && menu) {
    const closeMenu = () => {
        menu.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open navigation menu');
    };

    menuButton.addEventListener('click', () => {
        const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
        menuButton.setAttribute('aria-expanded', String(!isExpanded));
        menuButton.setAttribute(
            'aria-label',
            isExpanded ? 'Open navigation menu' : 'Close navigation menu'
        );
        menu.classList.toggle('is-open', !isExpanded);
    });

    menu.addEventListener('click', (event) => {
        if (!(event.target instanceof Element)) {
            return;
        }

        const trigger = event.target.closest('[data-dialog]');
        if (trigger) {
            const dialog = document.getElementById(trigger.getAttribute('data-dialog'));
            if (dialog && typeof dialog.showModal === 'function' && !dialog.open) {
                dialog.showModal();
            }
            closeMenu();
        } else if (event.target.closest('a')) {
            closeMenu();
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            dialogs.forEach((dialog) => {
                if (dialog.open) {
                    dialog.close();
                }
            });
            closeMenu();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 760) {
            closeMenu();
        }
    });
}

dialogs.forEach((dialog) => {
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
});

document.documentElement.classList.add('js-ready');
