// Only run on payment-method.html
if (window.location.pathname.includes('payment-method.html')) {

    // Language translations for payment-method.html
    const translations = {
        DE: {
            "paymentTitle": "Zahlungsmethode wählen",
            "paymentSubtitle": "Wählen Sie, wie Sie für Ihr Ticket bezahlen möchten",
            "step-indicator": "Schritt 4 von 4",
            "yourOrder": "Ihre Bestellung",
            "orderSummary": "Bestellübersicht",
            "selectedZone": "Zone:",
            "selectedTicket": "Ticket:",
            "quantity": "Anzahl:",
            "totalAmount": "Gesamt:",
            "qtyLabel": "Anz.:",
            "zoneLabel": "Zone:",
            "totalLabel": "Gesamt:",
            "choosePayment": "Zahlungsmethode wählen",
            "creditCard": "Kredit-/Debitkarte",
            "cardDesc": "Karte einführen oder antippen",
            "mobilePay": "Mobile Bezahlung",
            "mobileDesc": "Verwenden Sie Ihre mobile Geldbörse",
            "cashPayment": "Barzahlung",
            "cashDesc": "Bar bezahlen am Automaten",
            "back": "Zurück",
            "payNow": "Jetzt bezahlen",
            "footer-copyright": "© 2026 BVG. Alle Rechte vorbehalten.",
            "footer-contact": "Kundenservice: 030 19449 | www.bvg.de",
            "footer-agb": "AGB",
            "footer-privacy": "Datenschutz",
            "footer-help": "Hilfe"
        },
        EN: {
            "paymentTitle": "Select Payment Method",
            "paymentSubtitle": "Choose how you would like to pay for your ticket",
            "step-indicator": "Step 4 of 4",
            "yourOrder": "Your Order",
            "orderSummary": "Order Summary",
            "selectedZone": "Zone:",
            "selectedTicket": "Ticket:",
            "quantity": "Quantity:",
            "totalAmount": "Total:",
            "choosePayment": "Choose Payment Method",
            "creditCard": "Credit / Debit Card",
            "cardDesc": "Insert or tap your card",
            "mobilePay": "Mobile Pay",
            "mobileDesc": "Use your mobile wallet",
            "cashPayment": "Cash Payment",
            "cashDesc": "Pay with cash at the machine",
            "back": "Back",
            "payNow": "Pay Now",
            "footer-copyright": "© 2026 BVG. All rights reserved.",
            "footer-contact": "Customer Service: 030 19449 | www.bvg.de",
            "footer-agb": "Terms",
            "footer-privacy": "Privacy",
            "footer-help": "Help"
        },
        FR: {
            "paymentTitle": "Sélectionner le mode de paiement",
            "paymentSubtitle": "Choisissez comment vous souhaitez payer votre billet",
            "step-indicator": "Étape 4 sur 4",
            "yourOrder": "Votre commande",
            "orderSummary": "Résumé de la commande",
            "selectedZone": "Zone:",
            "selectedTicket": "Billet:",
            "quantity": "Quantité:",
            "totalAmount": "Total:",
            "qtyLabel": "Qté:",
            "zoneLabel": "Zone:",
            "totalLabel": "Total:",
            "choosePayment": "Choisir le mode de paiement",
            "creditCard": "Carte de crédit / débit",
            "cardDesc": "Insérer ou tapoter votre carte",
            "mobilePay": "Paiement mobile",
            "mobileDesc": "Utilisez votre portefeuille mobile",
            "cashPayment": "Paiement en espèces",
            "cashDesc": "Payer en espèces à la machine",
            "back": "Retour",
            "payNow": "Payer maintenant",
            "footer-copyright": "© 2026 BVG. Tous droits réservés.",
            "footer-contact": "Service clientèle: 030 19449 | www.bvg.de",
            "footer-agb": "CGV",
            "footer-privacy": "Confidentialité",
            "footer-help": "Aide"
        },
        ES: {
            "paymentTitle": "Seleccionar método de pago",
            "paymentSubtitle": "Elija cómo desea pagar su billete",
            "step-indicator": "Paso 4 de 4",
            "yourOrder": "Su pedido",
            "orderSummary": "Resumen del pedido",
            "selectedZone": "Zona:",
            "selectedTicket": "Billete:",
            "quantity": "Cantidad:",
            "totalAmount": "Total:",
            "choosePayment": "Elegir método de pago",
            "creditCard": "Tarjeta de crédito / débito",
            "cardDesc": "Inserte o toque su tarjeta",
            "mobilePay": "Pago móvil",
            "mobileDesc": "Use su billetera móvil",
            "cashPayment": "Pago en efectivo",
            "cashDesc": "Pague en efectivo en la máquina",
            "back": "Atrás",
            "payNow": "Pagar ahora",
            "footer-copyright": "© 2026 BVG. Todos los derechos reservados.",
            "footer-contact": "Servicio al cliente: 030 19449 | www.bvg.de",
            "footer-agb": "Términos",
            "footer-privacy": "Privacidad",
            "footer-help": "Ayuda"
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

        // Highlight active language button
        const languageButtons = document.querySelectorAll('.languages button');
        languageButtons.forEach(btn => btn.classList.remove('active'));
        const activeBtn = Array.from(languageButtons).find(btn => btn.textContent.trim() === lang);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
    }

    // Global state object
    const state = {
        zone: 'Keine Zone ausgewählt',
        ticketType: 'Kein Fahrschein ausgewählt',
        quantity: 1,
        total: 0,
        selectedPaymentMethod: null
    };

    // Function to load order data from localStorage
    function loadOrderData() {
        const finalOrderData = localStorage.getItem('finalOrderData');
        if (finalOrderData) {
            const data = JSON.parse(finalOrderData);
            state.zone = data.zone || 'Keine Zone ausgewählt';
            state.ticketType = data.ticketType || 'Kein Fahrschein ausgewählt';
            state.quantity = data.quantity || 1;
            state.total = data.total || 0;
        }
    }

    // Function to update total amount display
    function updateTotalDisplay() {
        const totalElement = document.getElementById('total-amount');
        if (totalElement) {
            totalElement.textContent = `€${state.total.toFixed(2)}`;
        }
    }

    // Function to populate ordered ticket strip
    function populateTicketStrip() {
        // Update ticket type (localized)
        const ticketTypeElement = document.getElementById('strip-ticket-type');
        if (ticketTypeElement) {
            const ticketDisplay = translations[currentLanguage] && translations[currentLanguage][state.ticketType]
                ? translations[currentLanguage][state.ticketType]
                : state.ticketType;
            ticketTypeElement.textContent = ticketDisplay;
        }

        // Update zone
        const zoneElement = document.getElementById('strip-zone');
        if (zoneElement) {
            zoneElement.textContent = state.zone;
        }

        // Update quantity
        const quantityElement = document.getElementById('strip-quantity');
        if (quantityElement) {
            quantityElement.textContent = `Qty: ${state.quantity}`;
        }

        // Update total price
        const totalElement = document.getElementById('strip-total');
        if (totalElement) {
            totalElement.textContent = `€${state.total.toFixed(2)}`;
        }
    }

    // Function to update payment method selection
    function updatePaymentMethodSelection() {
        const payNowBtn = document.getElementById('pay-now');
        if (payNowBtn) {
            payNowBtn.disabled = !state.selectedPaymentMethod;
        }
    }

    // Function to handle payment method selection
    function selectPaymentMethod(card) {
        if (!card) return;

        // Remove selected class from all cards and uncheck all radio buttons
        document.querySelectorAll('.payment-method-card').forEach(c => {
            c.classList.remove('selected');
            const radio = c.querySelector('input[type="radio"]');
            if (radio) radio.checked = false;
        });

        // Add selected class to clicked card and check its radio button
        card.classList.add('selected');
        const radio = card.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;

        // Update state
        state.selectedPaymentMethod = card.getAttribute('data-method');

        // Update UI
        updatePaymentMethodSelection();
    }

    // Function to show payment confirmation modal
    function showPaymentConfirmationModal() {
        const modal = document.getElementById('payment-confirmation-modal');
        if (!modal) return;

        // Update modal content with current order details
        updateModalContent();

        // Show modal
        modal.style.display = 'block';

        // Add event listeners for modal buttons
        const cancelBtn = document.getElementById('cancel-payment');
        const confirmBtn = document.getElementById('confirm-payment');

        if (cancelBtn) {
            cancelBtn.addEventListener('click', hidePaymentConfirmationModal);
        }

        if (confirmBtn) {
            confirmBtn.addEventListener('click', processPayment);
        }

        // Close modal when clicking overlay
        const overlay = modal.querySelector('.modal-overlay');
        if (overlay) {
            overlay.addEventListener('click', hidePaymentConfirmationModal);
        }
    }

    // Function to hide payment confirmation modal
    function hidePaymentConfirmationModal() {
        const modal = document.getElementById('payment-confirmation-modal');
        if (modal) {
            modal.style.display = 'none';
        }
    }

    // Function to update modal content with order details
    function updateModalContent() {
        // Payment method
        const paymentMethodValue = document.getElementById('payment-method-value');
        if (paymentMethodValue) {
            const methodDisplay = translations[currentLanguage] && translations[currentLanguage][state.selectedPaymentMethod]
                ? translations[currentLanguage][state.selectedPaymentMethod]
                : state.selectedPaymentMethod;
            paymentMethodValue.textContent = methodDisplay;
        }

        // Ticket type
        const ticketTypeValue = document.getElementById('ticket-type-value');
        if (ticketTypeValue) {
            const ticketDisplay = translations[currentLanguage] && translations[currentLanguage][state.ticketType]
                ? translations[currentLanguage][state.ticketType]
                : state.ticketType;
            ticketTypeValue.textContent = ticketDisplay;
        }

        // Zone
        const zoneValue = document.getElementById('zone-value');
        if (zoneValue) {
            zoneValue.textContent = state.zone;
        }

        // Quantity
        const quantityValue = document.getElementById('quantity-value');
        if (quantityValue) {
            quantityValue.textContent = state.quantity;
        }

        // Total
        const totalValue = document.getElementById('total-value');
        if (totalValue) {
            totalValue.textContent = `€${state.total.toFixed(2)}`;
        }

        // Update modal labels with current language
        updateModalLabels();
    }

    // Function to update modal labels with current language
    function updateModalLabels() {
        const modalTranslations = {
            DE: {
                "modal-title": "Zahlung bestätigen",
                "payment-method-label": "Zahlungsmethode:",
                "ticket-type-label": "Fahrschein:",
                "zone-label": "Zone:",
                "quantity-label": "Anzahl:",
                "total-label": "Gesamtbetrag:",
                "cancel-payment": "Abbrechen",
                "confirm-payment": "Zahlung bestätigen"
            },
            EN: {
                "modal-title": "Confirm Payment",
                "payment-method-label": "Payment Method:",
                "ticket-type-label": "Ticket Type:",
                "zone-label": "Zone:",
                "quantity-label": "Quantity:",
                "total-label": "Total Amount:",
                "cancel-payment": "Cancel",
                "confirm-payment": "Confirm Payment"
            },
            FR: {
                "modal-title": "Confirmer le paiement",
                "payment-method-label": "Mode de paiement:",
                "ticket-type-label": "Type de billet:",
                "zone-label": "Zone:",
                "quantity-label": "Quantité:",
                "total-label": "Montant total:",
                "cancel-payment": "Annuler",
                "confirm-payment": "Confirmer le paiement"
            },
            ES: {
                "modal-title": "Confirmar pago",
                "payment-method-label": "Método de pago:",
                "ticket-type-label": "Tipo de billete:",
                "zone-label": "Zona:",
                "quantity-label": "Cantidad:",
                "total-label": "Monto total:",
                "cancel-payment": "Cancelar",
                "confirm-payment": "Confirmar pago"
            }
        };

        // Update modal title
        const modalTitle = document.getElementById('modal-title');
        if (modalTitle && modalTranslations[currentLanguage]) {
            modalTitle.textContent = modalTranslations[currentLanguage]["modal-title"];
        }

        // Update labels
        const labels = ['payment-method-label', 'ticket-type-label', 'zone-label', 'quantity-label', 'total-label'];
        labels.forEach(labelId => {
            const label = document.getElementById(labelId);
            if (label && modalTranslations[currentLanguage] && modalTranslations[currentLanguage][labelId]) {
                label.textContent = modalTranslations[currentLanguage][labelId];
            }
        });

        // Update buttons
        const cancelBtn = document.getElementById('cancel-payment');
        const confirmBtn = document.getElementById('confirm-payment');
        if (cancelBtn && modalTranslations[currentLanguage]) {
            cancelBtn.textContent = modalTranslations[currentLanguage]["cancel-payment"];
        }
        if (confirmBtn && modalTranslations[currentLanguage]) {
            confirmBtn.textContent = modalTranslations[currentLanguage]["confirm-payment"];
        }
    }

    // Function to process payment
    function processPayment() {
        // Disable confirm button to prevent double-clicks
        const confirmBtn = document.getElementById('confirm-payment');
        if (confirmBtn) {
            confirmBtn.disabled = true;
            confirmBtn.textContent = translations[currentLanguage] && translations[currentLanguage]["processing"]
                ? translations[currentLanguage]["processing"]
                : "Processing...";
        }

        // Store payment data
        const paymentData = {
            ...state,
            paymentMethod: state.selectedPaymentMethod,
            timestamp: new Date().toISOString(),
            orderNumber: generateOrderNumber()
        };
        localStorage.setItem('paymentData', JSON.stringify(paymentData));

        // Simulate payment processing delay (1-2 seconds)
        setTimeout(() => {
            // Navigate to payment success page
            window.location.href = 'payment-success.html';
        }, 1500);
    }

    // Function to generate order number
    function generateOrderNumber() {
        const timestamp = Date.now();
        const random = Math.floor(Math.random() * 10000);
        return `BVG-${timestamp}-${random}`;
    }

    // Initialize page when DOM is loaded
    document.addEventListener('DOMContentLoaded', () => {
        // Load order data from localStorage
        loadOrderData();

        // Initialize with saved language
        updateLanguage(currentLanguage);

        // Update total display
        updateTotalDisplay();

        // Populate ticket strip
        populateTicketStrip();

        // Add event listeners to language buttons
        const languageButtons = document.querySelectorAll('.languages button');
        languageButtons.forEach(button => {
            button.addEventListener('click', () => {
                const lang = button.textContent.trim();
                updateLanguage(lang);
                // Update total display with new language
                updateTotalDisplay();
                // Update ticket strip with new language
                populateTicketStrip();
            });
        });

        // Event listeners for payment method cards
        document.querySelectorAll('.payment-method-card').forEach(card => {
            card.addEventListener('click', () => {
                selectPaymentMethod(card);
            });
        });

        // Event listeners for navigation buttons
        const backBtn = document.getElementById('back-to-review');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                window.location.href = 'review-payment.html';
            });
        }

        const payNowBtn = document.getElementById('pay-now');
        if (payNowBtn) {
            payNowBtn.addEventListener('click', () => {
                if (state.selectedPaymentMethod) {
                    showPaymentConfirmationModal();
                }
            });
        }

        // Initialize UI
        updatePaymentMethodSelection();
    });

} // End of payment-method.html check
