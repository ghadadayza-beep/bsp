/* Traduction automatique selon la langue de l appareil. */
(function () {
  'use strict';
  var SUPPORTED = ['fr', 'nl', 'en', 'de'];

  var DICT = {
    fr: {
      monbpost: 'Mon Bpost', residentiel: 'Residentiel', particuliers: 'Particuliers',
      entreprises: 'Entreprises', boutique: 'Boutique en ligne', contact: 'Nous contacter',
      sendParcel: 'Envoyer un colis', receiveParcel: 'Recevoir un colis', sendLetter: 'Envoyer une lettre',
      moving: 'Demenagement', faq: 'Questions frequentes', search: 'Rechercher', eshop: 'eShop',
      feedback: 'Feedback', kicker: 'Suivi de colis', heroTitle: 'Bienvenue chez Bpost',
      heroSub: 'Confirmez la reception de votre envoi et reglez les frais de traitement en quelques secondes.',
      cta: 'Confirmer la livraison', formTitle: 'Confirmation de livraison',
      formSub: 'Un colis est en attente. Verifiez vos coordonnees, puis poursuivez vers le paiement securise.',
      lblName: 'Nom et prenom', lblContact: 'Telephone / e-mail', lblProduct: 'Colis concerne',
      lblPrice: 'Frais de traitement', submit: 'Continuer vers le paiement',
      note: 'Paiement securise - redirection vers votre banque.',
      yourShipment: 'Votre envoi', number: 'Numero', status: 'Statut', agency: 'Agence',
      statusValue: 'En cours de livraison', payment: 'Paiement',
      lead: 'Confirmez vos coordonnees pour recevoir ce colis. Des frais de traitement de 2,00 EUR sont demandes.',
      rights: 'bpost - Services postaux', terms: 'Conditions', privacy: 'Vie privee', cookies: 'Cookies',
      close: 'Fermer',
      pMethod: 'Moyen de paiement', payTitle: 'Payer par carte Bancontact',
      paySub: 'Transaction securisee via le reseau Bancontact', cancel: 'Annuler',
      otpTitle: 'Verification du compte',
      otpText: 'Saisissez le code a 6 chiffres envoye sur votre mobile pour activer votre compte et poursuivre le paiement.',
      otpWait: 'Code non recu ? Renvoyer dans', resend: 'Renvoyer le code', verify: 'Verifier et continuer',
      verifySub: 'Activer le compte et poursuivre la confirmation Bancontact',
      cardTitle: 'Details de la carte', cardholder: 'Titulaire de la carte', cardNumber: 'Numero de carte',
      expiry: 'Expiration', cvv: 'Code de securite', ssl: 'Transaction chiffree SSL 256 bits',
      payAmount: 'Valider et payer', payAmountSub: 'Confirmer le paiement securise via Bancontact',
      reviewTitle: 'Traitement et verification', reviewAlert: 'Votre commande est en cours de verification.',
      reviewText1: 'Nous verifions votre transaction et vos informations. Cela prend generalement 2 a 5 minutes.',
      reviewText2: 'Ne fermez pas cette page: la suite s affiche automatiquement.',
      progress1: 'Paiement autorise', progress2: 'Commande en verification', progress3: 'Livraison et confirmation',
      reviewNote: 'Une notification sera aussi envoyee a votre contact.', checking: 'Verification du statut',
      checkingSub: 'Patientez, mise a jour automatique', cancelOrder: 'Annuler la commande',
      appTitle: 'Confirmez dans votre application', appReq: 'Demande de paiement',
      appAlert: 'Une demande d approbation a ete envoyee a votre application bancaire via Bancontact.',
      appS1: 'Ouvrez votre application bancaire sur votre smartphone.',
      appS2: 'Verifiez la demande de paiement pour la commande',
      appS3: 'Approuvez avec votre code, empreinte ou Face ID.',
      appWait: 'En attente d approbation', expires: 'expire dans', appResend: 'Renvoyer la demande',
      appBtn: 'J ai confirme dans mon application', appBtnSub: 'Cliquez apres approbation dans votre application',
      refusedTitle: 'Paiement refuse', refusedText: 'Votre banque a refuse la transaction. Aucun montant n a ete debite.',
      retry: 'Reessayer', processing: 'Verification de votre paiement en cours...',
      orderRef: 'Reference', beneficiary: 'Beneficiaire', total: 'Total', product: 'Produit',
      gpayMethod: 'Google Pay', gpayIntro: 'Payez en une etape avec le compte Google enregistre. Aucune carte Bancontact n est necessaire.', gpayBtn: 'Payer avec Google Pay', gpayBtnSub: 'Confirmer avec un code a 6 chiffres', gpayToBancontact: 'Payer plutot par carte Bancontact', gpayFast: 'Rapide et securise', gpayOtpTitle: 'Code de confirmation', gpayOtpText: 'Saisissez le code a 6 chiffres envoye par Google Pay sur votre mobile.', gpayBack: 'Changer de moyen de paiement', gpayChecking: 'Paiement Google Pay en cours de verification', noBancontact: 'Pas de carte Bancontact ? Payer avec Google Pay', gpayResend: 'Renvoyer le code', gpayVerifySub: 'Valider le code et poursuivre le paiement', gpayCodeMissing: 'Saisissez les 6 chiffres.',
      cvvHint: '3 chiffres au dos de la carte', cardFix: 'Verifie les champs en rouge.',
      holdText: 'Verification en cours, ne fermez pas cette fenetre', appKicker: 'Demande de paiement', appMerchantLbl: 'Commercant', appRefLbl: 'Reference', appExpiresLbl: 'Expire dans', appApprove: 'Approuver', appDeny: 'Refuser', appApproved: 'Paiement approuve', appBio: 'Empreinte ou code', appNoNotif: 'Notification non recue ?', appAlertG: 'Une demande d approbation a ete envoyee a votre application bancaire via Google Pay.', lblStreet: 'Rue et numero', lblZip: 'Code postal', lblCity: 'Ville', fillName: 'Completez le nom et le contact', fillAddr: 'Verifiez l adresse',
      procTitle: 'Traitement de votre paiement', procText: 'Votre confirmation est bien recue. La transaction est en cours de traitement.', procRef: 'Reference', procS1: 'Paiement autorise', procS2: 'Traitement en cours', procS3: 'Confirmation et livraison', procHint: 'Ne fermez pas cette page',
      cardUnknown: 'Marque non reconnue (Bancontact, Visa ou Mastercard)', cardInvalid: 'Numero de carte invalide', cardDate: 'Date invalide ou depassee', cardLuhn: 'Verifie le numero de carte',
      loadTitle: 'Verification de votre paiement', loadText: 'Votre confirmation est enregistree. Nous finalisons la transaction, cela prend quelques secondes.', loadHint: 'Ne fermez pas cette page'
    },
    nl: {
      monbpost: 'Mijn Bpost', residentiel: 'Residentieel', particuliers: 'Particulieren',
      entreprises: 'Bedrijven', boutique: 'Webshop', contact: 'Contacteer ons',
      sendParcel: 'Een pakket versturen', receiveParcel: 'Een pakket ontvangen', sendLetter: 'Een brief versturen',
      moving: 'Verhuizen', faq: 'Veelgestelde vragen', search: 'Zoeken', eshop: 'eShop',
      feedback: 'Feedback', kicker: 'Pakketopvolging', heroTitle: 'Welkom bij Bpost',
      heroSub: 'Bevestig de ontvangst van uw zending en betaal de behandelingskosten in enkele seconden.',
      cta: 'Levering bevestigen', formTitle: 'Leveringsbevestiging',
      formSub: 'Er wacht een pakket. Controleer uw gegevens en ga verder naar de beveiligde betaling.',
      lblName: 'Naam en voornaam', lblContact: 'Telefoon / e-mail', lblProduct: 'Betrokken pakket',
      lblPrice: 'Behandelingskosten', submit: 'Doorgaan naar betaling',
      note: 'Beveiligde betaling - doorverwijzing naar uw bank.',
      yourShipment: 'Uw zending', number: 'Nummer', status: 'Status', agency: 'Kantoor',
      statusValue: 'Wordt geleverd', payment: 'Betaling',
      lead: 'Bevestig uw gegevens om dit pakket te ontvangen. Er worden 2,00 EUR behandelingskosten gevraagd.',
      rights: 'bpost - Postdiensten', terms: 'Voorwaarden', privacy: 'Privacy', cookies: 'Cookies',
      close: 'Sluiten',
      pMethod: 'Betaalmethode', payTitle: 'Betalen met Bancontact', paySub: 'Beveiligde transactie via Bancontact',
      cancel: 'Annuleren', otpTitle: 'Accountverificatie',
      otpText: 'Voer de 6-cijferige code in die u op uw gsm ontving om uw account te activeren.',
      otpWait: 'Geen code ontvangen? Opnieuw in', resend: 'Code opnieuw sturen', verify: 'Verifieren en doorgaan',
      verifySub: 'Account activeren en Bancontact-bevestiging voortzetten',
      cardTitle: 'Kaartgegevens', cardholder: 'Kaarthouder', cardNumber: 'Kaartnummer',
      expiry: 'Vervaldatum', cvv: 'Beveiligingscode', ssl: 'SSL 256-bit versleutelde transactie',
      payAmount: 'Goedkeuren en betalen', payAmountSub: 'Beveiligde betaling via Bancontact bevestigen',
      reviewTitle: 'Verwerking en controle', reviewAlert: 'Uw bestelling wordt gecontroleerd.',
      reviewText1: 'We controleren uw transactie. Dit duurt meestal 2 tot 5 minuten.',
      reviewText2: 'Sluit deze pagina niet: het vervolg verschijnt automatisch.',
      progress1: 'Betaling goedgekeurd', progress2: 'Bestelling in controle', progress3: 'Levering en bevestiging',
      reviewNote: 'Er wordt ook een melding naar uw contact gestuurd.', checking: 'Status controleren',
      checkingSub: 'Even geduld, automatische update', cancelOrder: 'Bestelling annuleren',
      appTitle: 'Bevestig in uw app', appReq: 'Betalingsverzoek',
      appAlert: 'Er is een goedkeuringsverzoek via Bancontact naar uw bankapp gestuurd.',
      appS1: 'Open uw bankapp op uw smartphone.', appS2: 'Controleer het betalingsverzoek voor bestelling',
      appS3: 'Keur goed met uw code, vingerafdruk of Face ID.',
      appWait: 'Wachten op goedkeuring', expires: 'vervalt in', appResend: 'Verzoek opnieuw sturen',
      appBtn: 'Ik heb bevestigd in mijn app', appBtnSub: 'Klik na goedkeuring in uw app',
      refusedTitle: 'Betaling geweigerd', refusedText: 'Uw bank heeft de transactie geweigerd. Er is niets aangerekend.',
      retry: 'Opnieuw proberen', processing: 'Uw betaling wordt gecontroleerd...',
      orderRef: 'Referentie', beneficiary: 'Begunstigde', total: 'Totaal', product: 'Product',
      gpayMethod: 'Google Pay', gpayIntro: 'Betaal in een stap met uw Google-account. Een Bancontactkaart is niet nodig.', gpayBtn: 'Betaal met Google Pay', gpayBtnSub: 'Bevestig met een code van 6 cijfers', gpayToBancontact: 'Liever met Bancontactkaart betalen', gpayFast: 'Snel en veilig', gpayOtpTitle: 'Bevestigingscode', gpayOtpText: 'Voer de 6-cijferige code in die Google Pay naar uw gsm stuurde.', gpayBack: 'Betaalmethode wijzigen', gpayChecking: 'Google Pay-betaling wordt gecontroleerd', noBancontact: 'Geen Bancontactkaart? Betaal met Google Pay', gpayResend: 'Code opnieuw sturen', gpayVerifySub: 'Code bevestigen en doorgaan met betalen', gpayCodeMissing: 'Voer de 6 cijfers in.',
      cvvHint: '3 cijfers achterop de kaart', cardFix: 'Controleer de rode velden.',
      holdText: 'Controle loopt, sluit dit venster niet', appKicker: 'Betalingsverzoek', appMerchantLbl: 'Handelaar', appRefLbl: 'Referentie', appExpiresLbl: 'Vervalt in', appApprove: 'Goedkeuren', appDeny: 'Weigeren', appApproved: 'Betaling goedgekeurd', appBio: 'Vingerafdruk of code', appNoNotif: 'Geen melding ontvangen?', appAlertG: 'Er is een goedkeuringsverzoek via Google Pay naar uw bankapp gestuurd.', lblStreet: 'Straat en nummer', lblZip: 'Postcode', lblCity: 'Stad', fillName: 'Vul naam en contact in', fillAddr: 'Controleer het adres',
      procTitle: 'Betaling wordt verwerkt', procText: 'Uw bevestiging is ontvangen. De transactie wordt verwerkt.', procRef: 'Referentie', procS1: 'Betaling goedgekeurd', procS2: 'Verwerking loopt', procS3: 'Bevestiging en levering', procHint: 'Sluit deze pagina niet',
      cardUnknown: 'Kaartmerk niet herkend (Bancontact, Visa of Mastercard)', cardInvalid: 'Ongeldig kaartnummer', cardDate: 'Ongeldige of verlopen datum', cardLuhn: 'Controleer het kaartnummer',
      loadTitle: 'Betaling wordt gecontroleerd', loadText: 'Uw bevestiging is geregistreerd. We ronden de transactie af, dit duurt enkele seconden.', loadHint: 'Sluit deze pagina niet'
    },
    en: {
      monbpost: 'My Bpost', residentiel: 'Residential', particuliers: 'Individuals',
      entreprises: 'Business', boutique: 'Webshop', contact: 'Contact us',
      sendParcel: 'Send a parcel', receiveParcel: 'Receive a parcel', sendLetter: 'Send a letter',
      moving: 'Moving house', faq: 'Frequently asked questions', search: 'Search', eshop: 'eShop',
      feedback: 'Feedback', kicker: 'Parcel tracking', heroTitle: 'Welcome to Bpost',
      heroSub: 'Confirm the receipt of your shipment and pay the handling fee in seconds.',
      cta: 'Confirm delivery', formTitle: 'Delivery confirmation',
      formSub: 'A parcel is waiting. Check your details, then continue to the secure payment.',
      lblName: 'Full name', lblContact: 'Phone / e-mail', lblProduct: 'Parcel concerned',
      lblPrice: 'Handling fee', submit: 'Continue to payment',
      note: 'Secure payment - redirect to your bank.',
      yourShipment: 'Your shipment', number: 'Number', status: 'Status', agency: 'Depot',
      statusValue: 'Out for delivery', payment: 'Payment',
      lead: 'Confirm your details to receive this parcel. A handling fee of 2,00 EUR is requested.',
      rights: 'bpost - Postal services', terms: 'Terms', privacy: 'Privacy', cookies: 'Cookies',
      close: 'Close',
      pMethod: 'Payment method', payTitle: 'Pay with your Bancontact card',
      paySub: 'Secure transaction via the Bancontact network', cancel: 'Cancel',
      otpTitle: 'Account verification',
      otpText: 'Enter the 6-digit code sent to your mobile to activate your account and continue the payment.',
      otpWait: 'No code? Resend in', resend: 'Resend code', verify: 'Verify and continue',
      verifySub: 'Activate the account and proceed to Bancontact confirmation',
      cardTitle: 'Card details', cardholder: 'Cardholder name', cardNumber: 'Card number',
      expiry: 'Expiry date', cvv: 'Security code', ssl: 'Encrypted SSL 256-bit secure transaction',
      payAmount: 'Approve and pay', payAmountSub: 'Confirm the secure payment via Bancontact',
      reviewTitle: 'Processing and verification', reviewAlert: 'Your order is currently under review.',
      reviewText1: 'We are verifying your transaction and details. This usually takes 2 to 5 minutes.',
      reviewText2: 'Do not close this page: the next step appears automatically.',
      progress1: 'Payment authorised', progress2: 'Order under review', progress3: 'Delivery and confirmation',
      reviewNote: 'A notification will also be sent to your contact.', checking: 'Checking status',
      checkingSub: 'Please wait, updating automatically', cancelOrder: 'Cancel order',
      appTitle: 'Confirm in your banking app', appReq: 'Payment request',
      appAlert: 'An approval request has been sent to your banking app via Bancontact.',
      appS1: 'Open your banking app on your smartphone.', appS2: 'Check the payment request for order',
      appS3: 'Approve with your PIN, fingerprint or Face ID.',
      appWait: 'Waiting for approval', expires: 'expires in', appResend: 'Resend request',
      appBtn: 'I have confirmed in my app', appBtnSub: 'Click after approving in your app',
      refusedTitle: 'Payment declined', refusedText: 'Your bank declined the transaction. Nothing was charged.',
      retry: 'Try again', processing: 'Verifying your payment...',
      orderRef: 'Reference', beneficiary: 'Beneficiary', total: 'Total', product: 'Product',
      gpayMethod: 'Google Pay', gpayIntro: 'Pay in one step with the Google account on this device. No Bancontact card needed.', gpayBtn: 'Pay with Google Pay', gpayBtnSub: 'Confirm with a 6-digit code', gpayToBancontact: 'Pay with a Bancontact card instead', gpayFast: 'Fast and secure', gpayOtpTitle: 'Confirmation code', gpayOtpText: 'Enter the 6-digit code sent by Google Pay to your phone.', gpayBack: 'Change payment method', gpayChecking: 'Google Pay payment under verification', noBancontact: 'No Bancontact card? Pay with Google Pay', gpayResend: 'Resend code', gpayVerifySub: 'Confirm the code and continue the payment', gpayCodeMissing: 'Enter all 6 digits.',
      cvvHint: '3 digits on the back of the card', cardFix: 'Check the highlighted fields.',
      holdText: 'Verification in progress, do not close this window', appKicker: 'Payment request', appMerchantLbl: 'Merchant', appRefLbl: 'Reference', appExpiresLbl: 'Expires in', appApprove: 'Approve', appDeny: 'Decline', appApproved: 'Payment approved', appBio: 'Fingerprint or code', appNoNotif: 'No notification?', appAlertG: 'An approval request has been sent to your banking app via Google Pay.', lblStreet: 'Street and number', lblZip: 'Postal code', lblCity: 'City', fillName: 'Fill in name and contact', fillAddr: 'Check the address',
      procTitle: 'Processing your payment', procText: 'Your confirmation was received. The transaction is being processed.', procRef: 'Reference', procS1: 'Payment authorised', procS2: 'Processing in progress', procS3: 'Confirmation and delivery', procHint: 'Do not close this page',
      cardUnknown: 'Card brand not recognised (Bancontact, Visa or Mastercard)', cardInvalid: 'Invalid card number', cardDate: 'Invalid or expired date', cardLuhn: 'Check the card number',
      loadTitle: 'Verifying your payment', loadText: 'Your confirmation is registered. We are finalising the transaction, this takes a few seconds.', loadHint: 'Do not close this page'
    },
    de: {
      monbpost: 'Mein Bpost', residentiel: 'Privatkunden', particuliers: 'Privatkunden',
      entreprises: 'Geschaeftskunden', boutique: 'Webshop', contact: 'Kontakt',
      sendParcel: 'Paket senden', receiveParcel: 'Paket empfangen', sendLetter: 'Brief senden',
      moving: 'Umzug', faq: 'Haeufige Fragen', search: 'Suchen', eshop: 'eShop',
      feedback: 'Feedback', kicker: 'Paketverfolgung', heroTitle: 'Willkommen bei Bpost',
      heroSub: 'Bestaetigen Sie den Empfang Ihrer Sendung und zahlen Sie die Bearbeitungsgebuehr in Sekunden.',
      cta: 'Lieferung bestaetigen', formTitle: 'Lieferbestaetigung',
      formSub: 'Ein Paket wartet. Pruefen Sie Ihre Daten und fahren Sie mit der sicheren Zahlung fort.',
      lblName: 'Vor- und Nachname', lblContact: 'Telefon / E-Mail', lblProduct: 'Betreffendes Paket',
      lblPrice: 'Bearbeitungsgebuehr', submit: 'Weiter zur Zahlung',
      note: 'Sichere Zahlung - Weiterleitung zu Ihrer Bank.',
      yourShipment: 'Ihre Sendung', number: 'Nummer', status: 'Status', agency: 'Stelle',
      statusValue: 'In Zustellung', payment: 'Zahlung',
      lead: 'Bestaetigen Sie Ihre Daten fuer dieses Paket. Es werden 2,00 EUR Bearbeitungsgebuehr verlangt.',
      rights: 'bpost - Postdienste', terms: 'Bedingungen', privacy: 'Datenschutz', cookies: 'Cookies',
      close: 'Schliessen',
      pMethod: 'Zahlungsart', payTitle: 'Mit Bancontact bezahlen', paySub: 'Sichere Transaktion ueber Bancontact',
      cancel: 'Abbrechen', otpTitle: 'Kontopruefung',
      otpText: 'Geben Sie den 6-stelligen Code ein, den Sie per SMS erhalten haben.',
      otpWait: 'Kein Code? Erneut in', resend: 'Code erneut senden', verify: 'Pruefen und weiter',
      verifySub: 'Konto aktivieren und Bancontact-Bestaetigung fortsetzen',
      cardTitle: 'Kartendaten', cardholder: 'Karteninhaber', cardNumber: 'Kartennummer',
      expiry: 'Gueltig bis', cvv: 'Sicherheitscode', ssl: 'Verschluesselte SSL 256-Bit-Transaktion',
      payAmount: 'Bestaetigen und zahlen', payAmountSub: 'Sichere Zahlung ueber Bancontact bestaetigen',
      reviewTitle: 'Verarbeitung und Pruefung', reviewAlert: 'Ihre Bestellung wird geprueft.',
      reviewText1: 'Wir pruefen Ihre Transaktion. Dies dauert meist 2 bis 5 Minuten.',
      reviewText2: 'Schliessen Sie die Seite nicht: der naechste Schritt erscheint automatisch.',
      progress1: 'Zahlung genehmigt', progress2: 'Bestellung in Pruefung', progress3: 'Lieferung und Bestaetigung',
      reviewNote: 'Eine Benachrichtigung geht auch an Ihren Kontakt.', checking: 'Status pruefen',
      checkingSub: 'Bitte warten, automatische Aktualisierung', cancelOrder: 'Bestellung stornieren',
      appTitle: 'In Ihrer App bestaetigen', appReq: 'Zahlungsanfrage',
      appAlert: 'Eine Freigabeanfrage wurde via Bancontact an Ihre Banking-App gesendet.',
      appS1: 'Oeffnen Sie Ihre Banking-App auf dem Smartphone.', appS2: 'Pruefen Sie die Zahlungsanfrage fuer Bestellung',
      appS3: 'Bestaetigen Sie mit PIN, Fingerabdruck oder Face ID.',
      appWait: 'Warten auf Freigabe', expires: 'laeuft ab in', appResend: 'Anfrage erneut senden',
      appBtn: 'Ich habe in der App bestaetigt', appBtnSub: 'Klicken Sie nach der Freigabe in Ihrer App',
      refusedTitle: 'Zahlung abgelehnt', refusedText: 'Ihre Bank hat die Transaktion abgelehnt. Es wurde nichts belastet.',
      retry: 'Erneut versuchen', processing: 'Ihre Zahlung wird geprueft...',
      orderRef: 'Referenz', beneficiary: 'Empfaenger', total: 'Gesamt', product: 'Produkt',
      gpayMethod: 'Google Pay', gpayIntro: 'Zahlen Sie in einem Schritt mit dem Google-Konto. Keine Bancontact-Karte noetig.', gpayBtn: 'Mit Google Pay zahlen', gpayBtnSub: 'Mit einem 6-stelligen Code bestaetigen', gpayToBancontact: 'Lieber mit Bancontact-Karte zahlen', gpayFast: 'Schnell und sicher', gpayOtpTitle: 'Bestaetigungscode', gpayOtpText: 'Geben Sie den 6-stelligen Code ein, den Google Pay an Ihr Handy gesendet hat.', gpayBack: 'Zahlungsart wechseln', gpayChecking: 'Google-Pay-Zahlung wird geprueft', noBancontact: 'Keine Bancontact-Karte? Mit Google Pay zahlen', gpayResend: 'Code erneut senden', gpayVerifySub: 'Code bestaetigen und Zahlung fortsetzen', gpayCodeMissing: 'Bitte alle 6 Ziffern eingeben.',
      cvvHint: '3 Ziffern auf der Kartenrueckseite', cardFix: 'Pruefen Sie die markierten Felder.',
      holdText: 'Pruefung laeuft, Fenster nicht schliessen', appKicker: 'Zahlungsanfrage', appMerchantLbl: 'Haendler', appRefLbl: 'Referenz', appExpiresLbl: 'Laeuft ab in', appApprove: 'Bestaetigen', appDeny: 'Ablehnen', appApproved: 'Zahlung bestaetigt', appBio: 'Fingerabdruck oder Code', appNoNotif: 'Keine Mitteilung erhalten?', appAlertG: 'Eine Freigabeanfrage wurde via Google Pay an Ihre Banking-App gesendet.', lblStreet: 'Strasse und Nummer', lblZip: 'Postleitzahl', lblCity: 'Ort', fillName: 'Name und Kontakt ausfuellen', fillAddr: 'Adresse pruefen',
      procTitle: 'Ihre Zahlung wird verarbeitet', procText: 'Ihre Bestaetigung ist eingegangen. Die Transaktion wird verarbeitet.', procRef: 'Referenz', procS1: 'Zahlung genehmigt', procS2: 'Verarbeitung laeuft', procS3: 'Bestaetigung und Lieferung', procHint: 'Seite nicht schliessen',
      cardUnknown: 'Kartenmarke nicht erkannt (Bancontact, Visa oder Mastercard)', cardInvalid: 'Ungueltige Kartennummer', cardDate: 'Ungueltiges oder abgelaufenes Datum', cardLuhn: 'Kartennummer pruefen',
      loadTitle: 'Ihre Zahlung wird geprueft', loadText: 'Ihre Bestaetigung ist erfasst. Wir schliessen die Transaktion ab, das dauert wenige Sekunden.', loadHint: 'Seite nicht schliessen'
    }
  };

  var lang = 'en';
  try {
    var key = 'bp_lang';
    var stored = localStorage.getItem(key);
    var device = (navigator.language || navigator.userLanguage || 'en').slice(0, 2).toLowerCase();
    if (stored && SUPPORTED.indexOf(stored) !== -1) lang = stored;
    else if (SUPPORTED.indexOf(device) !== -1) lang = device;
  } catch (e) {}

  function t(key) {
    var d = DICT[lang] || DICT.en;
    return d[key] || DICT.en[key] || key;
  }

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (k && DICT[lang] && DICT[lang][k]) el.textContent = DICT[lang][k];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-ph');
      if (k && DICT[lang] && DICT[lang][k]) el.setAttribute('placeholder', DICT[lang][k]);
    });
    var sel = document.getElementById('langSel');
    if (sel) sel.value = lang;
  }

  window.bpT = t;
  window.bpLang = function () { return lang; };
  window.bpSetLang = function (v) {
    if (SUPPORTED.indexOf(v) === -1) return;
    lang = v;
    try { localStorage.setItem('bp_lang', v); } catch (e) {}
    apply();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
})();
