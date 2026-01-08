// Only run on review-payment.html
if (window.location.pathname.includes('review-payment.html')) {

    // Language translations for review-payment.html
    const translations = {
        DE: {
            "reviewTitle": "Bestellung überprüfen",
            "reviewSubtitle": "Überprüfen und bestätigen Sie Ihre Bestellung",
            "step-indicator": "Schritt 3 von 4",
            "orderSummary": "Bestellübersicht",
            "selectedZone": "Ausgewählte Zone:",
            "selectedTicket": "Ausgewählter Fahrschein:",
            "pricePerUnit": "Preis pro Stück:",
            "quantity": "Anzahl",
            "totalAmount": "Gesamtpreis:",
            "back": "Zurück",
            "proceedPayment": "Zur Zahlung",
            "footer-copyright": "© 2026 BVG. Alle Rechte vorbehalten.",
            "footer-contact": "Kundenservice: 030 19449 | www.bvg.de",
            "footer-agb": "AGB",
            "footer-privacy": "Datenschutz",
            "footer-help": "Hilfe",
            // Ticket type translations
            "singleRide": "Einzelfahrt",
            "dayPass": "Tageskarte",
            "sevenDayPass": "7-Tageskarte",
            "monthlyPass": "Monatskarte"
        },
        EN: {
            "reviewTitle": "Review Order",
            "reviewSubtitle": "Review and confirm your order",
            "step-indicator": "Step 3 of 4",
            "orderSummary": "Order Summary",
            "selectedZone": "Selected Zone:",
            "selectedTicket": "Selected Ticket:",
            "pricePerUnit": "Price per Unit:",
            "quantity": "Quantity",
            "totalAmount": "Total Amount:",
            "back": "Back",
            "proceedPayment": "Proceed to Payment",
            "footer-copyright": "© 2026 BVG. All rights reserved.",
            "footer-contact": "Customer Service: 030 19449 | www.bvg.de",
            "footer-agb": "Terms",
            "footer-privacy": "Privacy",
            "footer-help": "Help",
            // Ticket type translations
            "singleRide": "Single Ride",
            "dayPass": "Day Pass",
            "sevenDayPass": "7-Day Pass",
            "monthlyPass": "Monthly Pass"
        },
        FR: {
            "reviewTitle": "Vérifier la commande",
            "reviewSubtitle": "Vérifiez et confirmez votre commande",
            "step-indicator": "Étape 3 sur 4",
            "orderSummary": "Résumé de la commande",
            "selectedZone": "Zone sélectionnée:",
            "selectedTicket": "Billet sélectionné:",
            "pricePerUnit": "Prix par unité:",
            "quantity": "Quantité",
            "totalAmount": "Montant total:",
            "back": "Retour",
            "proceedPayment": "Procéder au paiement",
            "footer-copyright": "© 2026 BVG. Tous droits réservés.",
            "footer-contact": "Service clientèle: 030 19449 | www.bvg.de",
            "footer-agb": "CGV",
            "footer-privacy": "Confidentialité",
            "footer-help": "Aide",
            // Ticket type translations
            "singleRide": "Trajet unique",
            "dayPass": "Pass journée",
            "sevenDayPass": "Pass 7 jours",
            "monthlyPass": "Pass mensuel"
        },
        ES: {
            "reviewTitle": "Revisar pedido",
            "reviewSubtitle": "Revise y confirme su pedido",
            "step-indicator": "Paso 3 de 4",
            "orderSummary": "Resumen del pedido",
            "selectedZone": "Zona seleccionada:",
            "selectedTicket": "Billete seleccionado:",
            "pricePerUnit": "Precio por unidad:",
            "quantity": "Cantidad",
            "totalAmount": "Importe total:",
            "back": "Atrás",
            "proceedPayment": "Proceder al pago",
            "footer-copyright": "© 2026 BVG. Todos los derechos reservados.",
            "footer-contact": "Servicio al cliente: 030 19449 | www.bvg.de",
            "footer-agb": "Términos",
            "footer-privacy": "Privacidad",
            "footer-help": "Ayuda",
            // Ticket type translations
            "singleRide": "Viaje único",
            "dayPass": "Pase diario",
            "sevenDayPass": "Pase de 7 días",
            "monthlyPass": "Pase mensual"
        }
    };

    // Language switching functionality
    let currentLanguage = localStorage.getItem('selectedLanguage') || 'DE';

    // Function to update UI based on selected language
    function updateLanguage(lang) {
        currentLanguage = lang;
        localStorage.setItem('selectedLanguage', lang);

        // Update all elements with data-i18n attributes
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[lang] && translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });

        // Re-render order summary with new language
        populateOrderSummary();

        // Highlight active language button
        const languageButtons = document.querySelectorAll('.languages button');
        languageButtons.forEach(btn => btn.classList.remove('active'));
        const activeBtn = Array.from(languageButtons).find(btn => btn.getAttribute('data-lang') === lang);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
    }

    // Global state object
    const state = {
        zone: 'Keine Zone ausgewählt',
        ticketType: 'Kein Fahrschein ausgewählt',
        basePrice: 0, // Immutable base ticket price
        unitPrice: 0, // For display consistency
        quantity: 1,
        total: 0,
        addOns: {}
    };

    // Function to load data from localStorage
    function loadTicketData() {
        const ticketData = localStorage.getItem('ticketData');
        if (ticketData) {
            const data = JSON.parse(ticketData);
            state.zone = data.zone || 'Keine Zone ausgewählt';
            state.ticketType = data.ticketType || 'Kein Fahrschein ausgewählt';
            state.basePrice = data.ticketPrice || 0; // Immutable base ticket price
            state.unitPrice = state.basePrice; // For display consistency
            state.addOns = data.addOns || {};
            // Total will be recalculated in updateTotalPrice
        }
    }

    // Function to populate order summary
    function populateOrderSummary() {
        document.getElementById('summary-zone').textContent = state.zone;
        // Translate ticket type if it's a key, otherwise use as-is
        const ticketDisplay = translations[currentLanguage] && translations[currentLanguage][state.ticketType]
            ? translations[currentLanguage][state.ticketType]
            : state.ticketType;
        document.getElementById('summary-ticket').textContent = ticketDisplay;

        // Always show "Price per Unit" with the base ticket price
        const priceLabelElement = document.querySelector('[data-i18n="pricePerUnit"]');
        priceLabelElement.setAttribute('data-i18n', 'pricePerUnit');
        document.getElementById('summary-unit-price').textContent = `€${state.unitPrice.toFixed(2)}`;

        // Update the label text
        if (translations[currentLanguage] && translations[currentLanguage][priceLabelElement.getAttribute('data-i18n')]) {
            priceLabelElement.textContent = translations[currentLanguage][priceLabelElement.getAttribute('data-i18n')];
        }

        updateTotalPrice();
    }

    // Function to update total price
    function updateTotalPrice() {
        state.total = state.basePrice * state.quantity;
        document.getElementById('total-amount').textContent = `€${state.total.toFixed(2)}`;
    }

    // Function to update quantity display
    function updateQuantityDisplay() {
        document.getElementById('quantity-display').textContent = state.quantity;
        updateTotalPrice();
        populateOrderSummary(); // Update price label and value based on new quantity
        updateProceedButton();
    }

    // Function to update proceed button state
    function updateProceedButton() {
        const proceedBtn = document.getElementById('proceed-payment');
        if (proceedBtn) {
            proceedBtn.disabled = state.quantity < 1 || state.unitPrice <= 0;
        }
    }

    // Function to handle quantity increase
    function increaseQuantity() {
        state.quantity++;
        updateQuantityDisplay();
    }

    // Function to handle quantity decrease
    function decreaseQuantity() {
        if (state.quantity > 1) {
            state.quantity--;
            updateQuantityDisplay();
        }
    }

    // Initialize page when DOM is loaded
    document.addEventListener('DOMContentLoaded', () => {
        // Load ticket data from localStorage
        loadTicketData();

        // Initialize with saved language
        updateLanguage(currentLanguage);

        // Populate order summary
        populateOrderSummary();

        // Add event listeners to language buttons
        const languageButtons = document.querySelectorAll('.languages button');
        languageButtons.forEach(button => {
            button.addEventListener('click', () => {
                const lang = button.textContent.trim();
                updateLanguage(lang);
            });
        });

        // Event listeners for quantity buttons
        const decreaseBtn = document.getElementById('decrease-qty');
        if (decreaseBtn) {
            decreaseBtn.addEventListener('click', decreaseQuantity);
        }

        const increaseBtn = document.getElementById('increase-qty');
        if (increaseBtn) {
            increaseBtn.addEventListener('click', increaseQuantity);
        }

        // Event listeners for navigation buttons
        const backBtn = document.getElementById('back-to-details');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                window.location.href = 'ticket-details.html';
            });
        }

        const proceedBtn = document.getElementById('proceed-payment');
        if (proceedBtn) {
            proceedBtn.addEventListener('click', () => {
                if (state.quantity >= 1 && state.unitPrice > 0) {
                    // Store final order data
                    const finalData = {
                        ...state,
                        timestamp: new Date().toISOString()
                    };
                    localStorage.setItem('finalOrderData', JSON.stringify(finalData));
                    // Navigate to payment method selection page
                    window.location.href = 'payment-method.html';
                }
            });
        }

        // Initialize UI
        updateQuantityDisplay();
        updateProceedButton();
    });

} // End of review-payment.html check
