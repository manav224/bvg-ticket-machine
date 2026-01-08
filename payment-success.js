// Only run on payment-success.html
if (window.location.pathname.includes('payment-success.html')) {

    // Language translations for payment-success.html (consistent with other pages)
    const translations = {
        DE: {
            headerTitle: "Zahlung erfolgreich",
            successTitle: "Zahlung erfolgreich",
            successSubtitle: "Ihre Zahlung wurde erfolgreich verarbeitet",
            orderHeading: "Ihre Bestellung",
            zoneLabel: "Zone:",
            ticketLabel: "Fahrschein:",
            quantityLabel: "Anzahl:",
            validLabel: "Gültig bis:",
            totalLabel: "Gesamt bezahlt:",
            printMessage: "Ihr Ticket wird gedruckt. Bitte warten...",
            newOrderBtn: "Neue Bestellung",
            footerCopyright: "© 2026 BVG. Alle Rechte vorbehalten.",
            footerContact: "Kundenservice: 030 19449 | www.bvg.de",
            footerAGB: "AGB",
            footerPrivacy: "Datenschutz",
            footerHelp: "Hilfe",
            // Ticket type translations
            "Single": "Einzelfahrt",
            "Day": "Tageskarte",
            "Week": "Wochenkarte",
            "Month": "Monatskarte"
        },
        EN: {
            headerTitle: "Payment Successful",
            successTitle: "Payment Successful",
            successSubtitle: "Your payment has been processed successfully",
            orderHeading: "Your Order",
            zoneLabel: "Zone:",
            ticketLabel: "Ticket:",
            quantityLabel: "Quantity:",
            validLabel: "Valid Until:",
            totalLabel: "Total Paid:",
            printMessage: "Your physical ticket is being printed. Please wait...",
            newOrderBtn: "New Order",
            footerCopyright: "© 2026 BVG. All rights reserved.",
            footerContact: "Customer Service: 030 19449 | www.bvg.de",
            footerAGB: "Terms",
            footerPrivacy: "Privacy",
            footerHelp: "Help",
            // Ticket type translations
            "Single": "Single",
            "Day": "Day",
            "Week": "Week",
            "Month": "Month"
        },
        FR: {
            headerTitle: "Paiement réussi",
            successTitle: "Paiement réussi",
            successSubtitle: "Votre paiement a été traité avec succès",
            orderHeading: "Votre commande",
            zoneLabel: "Zone:",
            ticketLabel: "Billet:",
            quantityLabel: "Quantité:",
            validLabel: "Valable jusqu'au:",
            totalLabel: "Total payé:",
            printMessage: "Votre billet est en cours d'impression. Veuillez patienter...",
            newOrderBtn: "Nouvelle commande",
            footerCopyright: "© 2026 BVG. Tous droits réservés.",
            footerContact: "Service clientèle: 030 19449 | www.bvg.de",
            footerAGB: "CGV",
            footerPrivacy: "Confidentialité",
            footerHelp: "Aide",
            // Ticket type translations
            "Single": "Simple",
            "Day": "Journalier",
            "Week": "Hebdomadaire",
            "Month": "Mensuel"
        },
        ES: {
            headerTitle: "Pago realizado",
            successTitle: "Pago realizado",
            successSubtitle: "Su pago ha sido procesado exitosamente",
            orderHeading: "Su pedido",
            zoneLabel: "Zona:",
            ticketLabel: "Billete:",
            quantityLabel: "Cantidad:",
            validLabel: "Válido hasta:",
            totalLabel: "Total pagado:",
            printMessage: "Su billete se está imprimiendo. Por favor espere...",
            newOrderBtn: "Nuevo pedido",
            footerCopyright: "© 2026 BVG. Todos los derechos reservados.",
            footerContact: "Servicio al cliente: 030 19449 | www.bvg.de",
            footerAGB: "Términos",
            footerPrivacy: "Privacidad",
            footerHelp: "Ayuda",
            // Ticket type translations
            "Single": "Sencillo",
            "Day": "Diario",
            "Week": "Semanal",
            "Month": "Mensual"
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
        const activeBtn = Array.from(languageButtons).find(btn => btn.getAttribute('data-lang') === lang);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }

        // Re-render order data with new language
        renderOrderData();
    }

    // Function to load order data from localStorage
    function loadOrderData() {
        const paymentData = localStorage.getItem('paymentData');
        if (paymentData) {
            return JSON.parse(paymentData);
        }
        return null;
    }

    // Function to calculate valid until date based on ticket type
    function calculateValidUntil(ticketType) {
        const now = new Date();
        let validUntil = new Date(now);

        // Simple logic based on ticket type
        if (ticketType.includes('Single') || ticketType.includes('Einzelfahrt')) {
            // Single ride - valid for 2 hours
            validUntil.setHours(now.getHours() + 2);
        } else if (ticketType.includes('Day') || ticketType.includes('Tageskarte')) {
            // Day ticket - valid until end of day
            validUntil.setHours(23, 59, 59, 999);
        } else if (ticketType.includes('Week') || ticketType.includes('Wochenkarte')) {
            // Week ticket - valid for 7 days
            validUntil.setDate(now.getDate() + 7);
        } else {
            // Default - valid for 1 day
            validUntil.setDate(now.getDate() + 1);
        }

        return validUntil.toLocaleDateString(currentLanguage === 'DE' ? 'de-DE' : currentLanguage === 'FR' ? 'fr-FR' : currentLanguage === 'ES' ? 'es-ES' : 'en-GB', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Function to render order data
    function renderOrderData() {
        const orderData = loadOrderData();
        if (!orderData) {
            // If no order data, redirect to start
            window.location.href = 'index.html';
            return;
        }

        // Generate order number
        const orderNumber = `#BVG-2026-${Date.now().toString().slice(-6)}`;
        document.getElementById('order-number').textContent = orderNumber;

        // Update order details
        document.getElementById('success-zone').textContent = orderData.zone;
        document.getElementById('success-quantity').textContent = orderData.quantity;
        document.getElementById('success-total').textContent = `€${orderData.total.toFixed(2)}`;

        // Update ticket type (localized)
        const ticketTypeElement = document.getElementById('success-ticket-type');
        if (ticketTypeElement) {
            const ticketDisplay = translations[currentLanguage] && translations[currentLanguage][orderData.ticketType]
                ? translations[currentLanguage][orderData.ticketType]
                : orderData.ticketType;
            ticketTypeElement.textContent = ticketDisplay;
        }

        // Calculate and display valid until date
        const validUntil = calculateValidUntil(orderData.ticketType);
        document.getElementById('valid-until').textContent = validUntil;
    }

    // Function to reset application state
    function resetApplication() {
        // Clear all localStorage data
        localStorage.removeItem('selectedTransport');
        localStorage.removeItem('selectedZone');
        localStorage.removeItem('selectedTicketType');
        localStorage.removeItem('selectedQuantity');
        localStorage.removeItem('finalOrderData');
        localStorage.removeItem('paymentData');

        // Redirect to first page
        window.location.href = 'index.html';
    }

    // Initialize page when DOM is loaded
    document.addEventListener('DOMContentLoaded', () => {
        // Initialize with saved language
        updateLanguage(currentLanguage);

        // Render order data
        renderOrderData();

        // Add event listeners to language buttons
        const languageButtons = document.querySelectorAll('.languages button');
        languageButtons.forEach(button => {
            button.addEventListener('click', () => {
                const lang = button.getAttribute('data-lang');
                updateLanguage(lang);
            });
        });

        // Add event listener to new order button
        const newOrderBtn = document.getElementById('new-order-btn');
        if (newOrderBtn) {
            newOrderBtn.addEventListener('click', resetApplication);
        }
    });

} // End of payment-success.html check
