
/* ============================================================
   STRUCTURE DETAIL TOGGLE
   Version: 2.0 Advanced

   FEATURES:
   01. Open / Close
   02. Accessibility support
   03. ARIA state management
   04. Safe DOM updates
   05. Error handling
   06. State synchronization
   ============================================================ */


/* ============================================================
   01. CONFIGURATION
   ============================================================ */

const DETAIL_TOGGLE_CONFIG = {
    openText: 'Yopish',
    closedText: 'Batafsil',

    openArrow: '▲',
    closedArrow: '▼',

    openClass: 'open'
};


/* ============================================================
   02. TOGGLE DETAIL
   ============================================================ */

function toggleDetail(id) {

    try {

        // ID tekshiruvi
        if (
            typeof id !== 'string' &&
            typeof id !== 'number'
        ) {
            console.warn('toggleDetail: ID noto‘g‘ri.');
            return false;
        }

        const detailId = `detail-${id}`;
        const buttonId = `btn-${id}`;

        const detail = document.getElementById(detailId);
        const button = document.getElementById(buttonId);

        // Elementlar mavjudligini tekshirish
        if (!detail || !button) {

            console.warn(
                'Detail yoki button topilmadi:',
                { detailId, buttonId }
            );

            return false;
        }

        // Hozirgi holat
        const isOpen = detail.classList.contains(
            DETAIL_TOGGLE_CONFIG.openClass
        );

        // Yangi holat
        const shouldOpen = !isOpen;

        // Detail holatini o‘zgartirish
        detail.classList.toggle(
            DETAIL_TOGGLE_CONFIG.openClass,
            shouldOpen
        );

        // Button holatini o‘zgartirish
        button.classList.toggle(
            DETAIL_TOGGLE_CONFIG.openClass,
            shouldOpen
        );

        // Accessibility
        button.setAttribute(
            'aria-expanded',
            String(shouldOpen)
        );

        button.setAttribute(
            'aria-controls',
            detailId
        );

        // Button matnini yangilash
        const arrow = document.createElement('span');

        arrow.className = 'arrow';

        arrow.textContent = shouldOpen
            ? DETAIL_TOGGLE_CONFIG.openArrow
            : DETAIL_TOGGLE_CONFIG.closedArrow;

        button.replaceChildren(
            arrow,
            document.createTextNode(
                shouldOpen
                    ? ` ${DETAIL_TOGGLE_CONFIG.openText}`
                    : ` ${DETAIL_TOGGLE_CONFIG.closedText}`
            )
        );

        return shouldOpen;

    } catch (error) {

        console.error(
            'toggleDetail xatoligi:',
            error
        );

        return false;

    }

}


/* ============================================================
   03. CLOSE DETAIL
   ============================================================ */

function closeDetail(id) {

    const detail = document.getElementById(`detail-${id}`);
    const button = document.getElementById(`btn-${id}`);

    if (!detail || !button) return false;

    detail.classList.remove(
        DETAIL_TOGGLE_CONFIG.openClass
    );

    button.classList.remove(
        DETAIL_TOGGLE_CONFIG.openClass
    );

    button.setAttribute('aria-expanded', 'false');

    button.setAttribute(
        'aria-controls',
        `detail-${id}`
    );

    const arrow = document.createElement('span');

    arrow.className = 'arrow';
    arrow.textContent = DETAIL_TOGGLE_CONFIG.closedArrow;

    button.replaceChildren(
        arrow,
        document.createTextNode(
            ` ${DETAIL_TOGGLE_CONFIG.closedText}`
        )
    );

    return true;

}


/* ============================================================
   04. OPEN DETAIL
   ============================================================ */

function openDetail(id) {

    const detail = document.getElementById(`detail-${id}`);
    const button = document.getElementById(`btn-${id}`);

    if (!detail || !button) return false;

    detail.classList.add(
        DETAIL_TOGGLE_CONFIG.openClass
    );

    button.classList.add(
        DETAIL_TOGGLE_CONFIG.openClass
    );

    button.setAttribute('aria-expanded', 'true');

    button.setAttribute(
        'aria-controls',
        `detail-${id}`
    );

    const arrow = document.createElement('span');

    arrow.className = 'arrow';
    arrow.textContent = DETAIL_TOGGLE_CONFIG.openArrow;

    button.replaceChildren(
        arrow,
        document.createTextNode(
            ` ${DETAIL_TOGGLE_CONFIG.openText}`
        )
    );

    return true;

}


/* ============================================================
   05. CHECK DETAIL STATE
   ============================================================ */

function isDetailOpen(id) {

    const detail = document.getElementById(`detail-${id}`);

    if (!detail) return false;

    return detail.classList.contains(
        DETAIL_TOGGLE_CONFIG.openClass
    );

}


/* ============================================================
   END OF STRUCTURE DETAIL TOGGLE
   ============================================================ */
