// Only run on ticket-details.html
if (window.location.pathname.includes('ticket-details.html')) {

    // Language translations for ticket-details.html
    const translations = {
        DE: {
            "headerTitle": "Fahrschein kaufen",
            "headerSubtitle": "Wählen Sie Ihren Tarifbereich",
            "step-indicator": "Schritt 2 von 4",
            "selected-fare-zone": "Ausgewählter Tarifbereich",
            "no-zone-selected": "Keine Zone ausgewählt",
            "choose-ticket-type": "Fahrschein Typ wählen",
            "select-duration": "Wählen Sie die Dauer, für die Ihr Fahrschein gültig sein soll",
            "singleRide": "Einzelfahrt",
            "singleDesc": "Gültig für eine Fahrt",
            "dayPass": "Tageskarte",
            "dayDesc": "Gültig für 24 Stunden",
            "sevenDayPass": "7-Tage-Karte",
            "weekDesc": "Gültig für 7 Tage",
            "monthlyPass": "Monatskarte",
            "monthDesc": "Gültig für 30 Tage",
            "shortTripTicket": "Kurzstrecken-Ticket",
            "shortTripDesc": "Gültig für kurze Fahrten (z.B. bis zu 3 Haltestellen)",
            "reducedFareTicket": "Ermäßigte Fahrkarte",
            "reducedFareDesc": "Ermäßigte Option (Schüler / Kinder)",
            "groupDayPass": "Gruppen-Tageskarte",
            "groupDayDesc": "Gültig für bis zu 5 gemeinsam reisende Personen",
            "offPeakDayPass": "Niedertarif-Tageskarte",
            "offPeakDayDesc": "Günstigeres Ticket nur außerhalb der Hauptverkehrszeiten nutzbar",
            "optional-add-ons": "Optionale Zusätze",
            "bicycle-transport": "Fahrradmitnahme",
            "total": "Gesamt: €",
            "back": "Zurück",
            "proceed": "Zur Kasse",
            "footer-copyright": "© 2026 BVG. Alle Rechte vorbehalten.",
            "footer-contact": "Kundenservice: 030 19449 | www.bvg.de",
            "footer-agb": "AGB",
            "footer-privacy": "Datenschutz",
            "footer-help": "Hilfe"
        },
        EN: {
            "headerTitle": "Buy Ticket",
            "headerSubtitle": "Select your fare zone",
            "step-indicator": "Step 2 of 4",
            "selected-fare-zone": "Selected Fare Zone",
            "no-zone-selected": "No zone selected",
            "choose-ticket-type": "Choose Ticket Type",
            "select-duration": "Select the duration your ticket should be valid for",
            "singleRide": "Single Ride",
            "singleDesc": "Valid for one journey",
            "dayPass": "Day Pass",
            "dayDesc": "Valid for 24 hours",
            "sevenDayPass": "7-Day Pass",
            "weekDesc": "Valid for 7 days",
            "monthlyPass": "Monthly Pass",
            "monthDesc": "Valid for 30 days",
            "shortTripTicket": "Short Trip Ticket",
            "shortTripDesc": "Valid for short journeys (e.g. up to 3 stops)",
            "reducedFareTicket": "Reduced Fare Ticket",
            "reducedFareDesc": "Discounted option (students / children)",
            "groupDayPass": "Group Day Pass",
            "groupDayDesc": "Valid for up to 5 people travelling together",
            "offPeakDayPass": "Off-Peak Day Pass",
            "offPeakDayDesc": "Cheaper ticket usable only during non-peak hours",
            "optional-add-ons": "Optional Add-ons",
            "bicycle-transport": "Bicycle Transport",
            "total": "Total: €",
            "back": "Back",
            "proceed": "Proceed to Payment",
            "footer-copyright": "© 2026 BVG. All rights reserved.",
            "footer-contact": "Customer Service: 030 19449 | www.bvg.de",
            "footer-agb": "Terms",
            "footer-privacy": "Privacy",
            "footer-help": "Help"
        },
        FR: {
            "headerTitle": "Acheter un billet",
            "headerSubtitle": "Sélectionnez votre zone tarifaire",
            "step-indicator": "Étape 2 sur 4",
            "selected-fare-zone": "Zone tarifaire sélectionnée",
            "no-zone-selected": "Aucune zone sélectionnée",
            "choose-ticket-type": "Choisir le type de billet",
            "select-duration": "Sélectionnez la durée de validité de votre billet",
            "singleRide": "Voyage simple",
            "singleDesc": "Valable pour un voyage",
            "dayPass": "Carte journalière",
            "dayDesc": "Valable 24 heures",
            "sevenDayPass": "Carte 7 jours",
            "weekDesc": "Valable 7 jours",
            "monthlyPass": "Carte mensuelle",
            "monthDesc": "Valable 30 jours",
            "shortTripTicket": "Billet Voyage Court",
            "shortTripDesc": "Valable pour les trajets courts (par ex. jusqu'à 3 arrêts)",
            "reducedFareTicket": "Billet Tarif Réduit",
            "reducedFareDesc": "Option réduite (étudiants / enfants)",
            "groupDayPass": "Carte Journalière Groupe",
            "groupDayDesc": "Valable pour jusqu'à 5 personnes voyageant ensemble",
            "offPeakDayPass": "Carte Journalière Heures Creuses",
            "offPeakDayDesc": "Billet moins cher utilisable uniquement en heures creuses",
            "optional-add-ons": "Options supplémentaires",
            "bicycle-transport": "Transport de vélo",
            "total": "Total: €",
            "back": "Retour",
            "proceed": "Procéder au paiement",
            "footer-copyright": "© 2026 BVG. Tous droits réservés.",
            "footer-contact": "Service clientèle: 030 19449 | www.bvg.de",
            "footer-agb": "CGV",
            "footer-privacy": "Confidentialité",
            "footer-help": "Aide"
        },
        ES: {
            "headerTitle": "Comprar billete",
            "headerSubtitle": "Seleccione su zona tarifaria",
            "step-indicator": "Paso 2 de 4",
            "selected-fare-zone": "Zona tarifaria seleccionada",
            "no-zone-selected": "Ninguna zona seleccionada",
            "choose-ticket-type": "Elegir tipo de billete",
            "select-duration": "Seleccione la duración de validez de su billete",
            "singleRide": "Viaje sencillo",
            "singleDesc": "Válido para un viaje",
            "dayPass": "Billete diario",
            "dayDesc": "Válido 24 horas",
            "sevenDayPass": "Billete 7 días",
            "weekDesc": "Válido 7 días",
            "monthlyPass": "Abono mensual",
            "monthDesc": "Válido 30 días",
            "shortTripTicket": "Billete Viaje Corto",
            "shortTripDesc": "Válido para viajes cortos (ej. hasta 3 paradas)",
            "reducedFareTicket": "Billete Tarifa Reducida",
            "reducedFareDesc": "Opción con descuento (estudiantes / niños)",
            "groupDayPass": "Pase Diario Grupo",
            "groupDayDesc": "Válido para hasta 5 personas viajando juntas",
            "offPeakDayPass": "Pase Diario Horas Valle",
            "offPeakDayDesc": "Billete más barato utilizable solo en horas valle",
            "optional-add-ons": "Complementos opcionales",
            "bicycle-transport": "Transporte de bicicleta",
            "total": "Total: €",
            "back": "Atrás",
            "proceed": "Continuar",
            "footer-copyright": "© 2026 BVG. Todos los derechos reservados.",
            "footer-contact": "Servicio al cliente: 030 19449 | www.bvg.de",
            "footer-agb": "Términos",
            "footer-privacy": "Privacidad",
            "footer-help": "Ayuda"
        }
    };

    // Ticket configuration with prices
    const ticketConfig = {
        single: 3.00,
        day: 8.00,
        week: 30.00,
        month: 80.00,
        shortTrip: 2.00,
        reduced: 2.50,
        groupDay: 20.00,
        offPeak: 6.00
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

        // Update ticket description and selected zone display if a ticket is selected
        if (state.selectedTicket) {
            updateTicketDescription(state.selectedTicket);
            updateSelectedZoneDisplay();
        }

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
        selectedTicket: null,
        ticketPrice: 0,
        addOns: {
            bicycle: false
        }
    };

    // Function to update selected zone and ticket display
    function updateSelectedZoneDisplay() {
        const zoneDisplay = document.getElementById('selected-zone-display');
        const selectedZone = localStorage.getItem('selectedZone') || 'A';
        if (zoneDisplay) {
            if (state.selectedTicket) {
                const ticketCard = document.querySelector(`[data-ticket="${state.selectedTicket}"]`);
                if (ticketCard) {
                    const ticketName = translations[currentLanguage][ticketCard.getAttribute('data-ticket-name')];
                    const ticketDesc = translations[currentLanguage][`${state.selectedTicket}Desc`];
                    zoneDisplay.textContent = `${ticketName} - ${ticketDesc}`;
                }
            } else {
                zoneDisplay.textContent = translations[currentLanguage]['no-zone-selected'];
            }
        }
    }

    // Function to update ticket description
    function updateTicketDescription(ticketType) {
        const ticketDescription = document.getElementById('ticket-description');
        if (ticketDescription) {
            ticketDescription.textContent = translations[currentLanguage][`${ticketType}Desc`];
        }
    }

    // Function to update total price
    function updateTotalPrice() {
        const totalElement = document.getElementById('total-price');
        if (totalElement) {
            const total = state.ticketPrice + (state.addOns.bicycle ? 2.20 : 0);
            totalElement.textContent = translations[currentLanguage]['total'] + total.toFixed(2);
        }
    }

    // Function to update continue button
    function updateContinueButton() {
        const continueBtn = document.getElementById('continue-btn');
        if (continueBtn) {
            continueBtn.disabled = !state.selectedTicket;
        }
    }

    // Function to handle ticket selection
    function selectTicket(card) {
        if (!card) return;

        // Remove selected class from all cards and uncheck all radio buttons
        document.querySelectorAll('.ticket-option-card').forEach(c => {
            c.classList.remove('selected');
            const radio = c.querySelector('input[type="radio"]');
            if (radio) radio.checked = false;
        });

        // Add selected class to clicked card and check its radio button
        card.classList.add('selected');
        const radio = card.querySelector('input[type="radio"]');
        if (radio) radio.checked = true;

        // Update state
        state.selectedTicket = card.getAttribute('data-ticket');
        state.ticketPrice = parseFloat(card.getAttribute('data-ticket-price'));

        // Update UI
        updateSelectedZoneDisplay();
        updateTicketDescription(state.selectedTicket);
        updateTotalPrice();
        updateContinueButton();
    }

    // Function to handle add-on change
    function handleAddOnChange(event) {
        const checkbox = event.target;
        if (checkbox) {
            state.addOns.bicycle = checkbox.checked;
            updateTotalPrice();
        }
    }

    // Initialize page when DOM is loaded
    document.addEventListener('DOMContentLoaded', () => {
        // Set ticket prices from config
        document.querySelectorAll('.ticket-option-card').forEach(card => {
            const ticketType = card.getAttribute('data-ticket');
            if (ticketConfig[ticketType]) {
                card.setAttribute('data-ticket-price', ticketConfig[ticketType]);
            }
        });

        // Initialize with saved language
        updateLanguage(currentLanguage);

        // Add event listeners to language buttons
        const languageButtons = document.querySelectorAll('.languages button');
        languageButtons.forEach(button => {
            button.addEventListener('click', () => {
                const lang = button.getAttribute('data-lang');
                updateLanguage(lang);
            });
        });

        // Event listeners for ticket cards
        document.querySelectorAll('.ticket-option-card').forEach(card => {
            card.addEventListener('click', () => {
                selectTicket(card);
            });
        });

        // Event listener for bicycle addon
        const bicycleAddon = document.getElementById('bicycle-addon');
        if (bicycleAddon) {
            bicycleAddon.addEventListener('change', handleAddOnChange);
        }

        // Event listeners for navigation buttons
        const backBtn = document.getElementById('back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                window.location.href = 'index.html';
            });
        }

        const continueBtn = document.getElementById('continue-btn');
        if (continueBtn) {
            continueBtn.addEventListener('click', () => {
                if (state.selectedTicket) {
                    const total = state.ticketPrice + (state.addOns.bicycle ? 2.20 : 0);
                    const selectedZone = localStorage.getItem('selectedZone') || 'A';
                    const ticketCard = document.querySelector(`[data-ticket="${state.selectedTicket}"]`);
                    const ticketTypeKey = ticketCard ? ticketCard.getAttribute('data-ticket-name') : state.selectedTicket;
                    // Store data in localStorage
                    const data = {
                        zone: selectedZone,
                        ticketType: ticketTypeKey,
                        ticketPrice: state.ticketPrice,
                        addOns: state.addOns,
                        total: parseFloat(total.toFixed(2))
                    };
                    localStorage.setItem('ticketData', JSON.stringify(data));
                    // Navigate to review & payment page
                    window.location.href = 'review-payment.html';
                }
            });
        }

        // Initialize UI
        updateSelectedZoneDisplay();
        updateTotalPrice();
        updateContinueButton();
    });

} // End of ticket-details.html check
