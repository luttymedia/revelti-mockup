// Every text has English (en) and Spanish (es): change both.
// Attendee task sets. "id" is for our reports only; testers do not see it.
const ROLE_WELCOME = [
  { en: 'Please test on your phone if you can. A computer or tablet is fine too.', es: 'Si puedes, haz las pruebas desde el móvil. Un ordenador o una tablet también valen.' },
  { en: 'To pay, use the card <b>4242 4242 4242 4242</b>, any future date and any 3 digits. Never type a real card.', es: 'Para pagar, usa la tarjeta <b>4242 4242 4242 4242</b>, cualquier fecha futura y 3 dígitos cualesquiera. No escribas nunca una tarjeta real.' },
];

const SETS = [
  { name: { en: 'Look around', es: 'Explora' }, tasks: [
    { id: 'A1', text: { en: 'Go to the Discover tab/page, search or filter events by city or dance style, and open one event. Do the details look right?', es: 'Ve a la pestaña/página Descubrir, busca o filtra eventos por ciudad o estilo de baile y abre uno. ¿Está bien la información?' } },
    { id: 'A2', text: { en: 'Try the translate button inside an event (English to Spanish, or the other way round). Does the translation make sense?', es: 'Prueba el botón de traducir dentro de un evento (de inglés a español o al revés). ¿Se entiende la traducción?' } },
    { id: 'A3', text: { en: 'Mark an event "going" or "curious" and follow it. Check that it appears on your profile.', es: 'Marca un evento como "Voy" o "Me Interesa" y síguelo. Comprueba que aparece en tu perfil.' } },
    { id: 'A4', text: { en: 'Ask the organizer "Eventify (B)" a question on one of their events (Info → FAQ).', es: 'Haz una pregunta al organizador "Eventify (B)" en uno de sus eventos (Información → Preguntas frecuentes).' }, expect: { en: 'For example, on "Sunset Salsa & Bachata Festival" or "Sensual Bachata Masterclass Weekend". They answer within a minute, and you will be notified in your dashboard and notifications.', es: 'Por ejemplo, en "Sunset Salsa & Bachata Festival" o "Sensual Bachata Masterclass Weekend". Responde en menos de un minuto y recibirás un aviso en tu panel y en tus notificaciones.' } },
    { id: 'A5', text: { en: 'Send a connection request to "Paco Ortiz (B)" and/or "Charlotte Fring (B)". Also, "Walt Gray (B)" will send you an invitation: accept or decline it (your choice).', es: 'Envía una solicitud de conexión a "Paco Ortiz (B)" y/o "Charlotte Fring (B)". Además, "Walt Gray (B)" te enviará una invitación: acéptala o recházala (tú eliges).' }, expect: { en: 'Paco will accept your request; Charlotte won\'t (hers will stay pending).', es: 'Paco aceptará tu solicitud; Charlotte no (la suya se quedará pendiente).' } },
    { id: 'A12', text: { en: 'Leave a review on a past event (filter by date or name). You do not need a ticket.', es: 'Deja una reseña en un evento pasado (filtra por fecha o por nombre). No necesitas entrada.' }, expect: { en: 'If you write a review on "International Latin Dance Congress 2026" or "Social de Kizomba y Zouk", the organizer will reply within a minute.', es: 'Si escribes una reseña en "International Latin Dance Congress 2026" o "Social de Kizomba y Zouk", el organizador responderá en menos de un minuto.' } },
    { id: 'A13', text: { en: 'Open a public event gallery, for example on "Mediterranean Sensual Bachata Escape 2027", and download a photo.', es: 'Abre la galería pública de un evento, por ejemplo la de "Mediterranean Sensual Bachata Escape 2027", y descarga una foto.' } },
    { id: 'A14', text: { en: 'Edit your profile: photo, bio and privacy settings. Check how it looks to others.', es: 'Edita tu perfil: foto, biografía y ajustes de privacidad. Comprueba cómo lo ven los demás.' } },
  ] },
  { name: { en: 'Tickets', es: 'Entradas' }, tasks: [
    { id: 'A6', text: { en: 'Get the free ticket for "Noche de Salsa en la Playa". Check the confirmation and the ticket.', es: 'Consigue la entrada gratuita de "Noche de Salsa en la Playa". Revisa la confirmación y la entrada.' } },
    {
      id: 'A7',
      text: { en: 'Buy tickets for "Sunset Salsa & Bachata Festival" in one order:', es: 'Compra entradas para "Sunset Salsa & Bachata Festival" en un mismo pedido:' },
      steps: [
        { en: 'Select two different ticket types (for example, Full Pass and Saturday Night Party).', es: 'Selecciona dos tipos de entrada distintos (por ejemplo, Full Pass y Saturday Night Party).' },
        { en: 'Apply the discount code SUNSET10 and check that the price updates as expected.', es: 'Aplica el código de descuento SUNSET10 y comprueba que el precio cambia como debería.' },
        { en: 'Complete the payment with the test card (4242 4242 4242 4242, any future date and any 3 digits).', es: 'Completa el pago con la tarjeta de prueba (4242 4242 4242 4242, cualquier fecha futura y 3 dígitos cualesquiera).' },
      ],
      expect: { en: 'If any step fails, mark KO and note which step (cart, discount, or payment).', es: 'Si falla algún paso, marca KO e indica en las notas cuál falló (carrito, descuento o pago).' },
    },
    { id: 'A10', text: { en: 'Find your tickets again: view one, look at its QR code, download it and add it to your phone wallet.', es: 'Vuelve a buscar tus entradas: abre una, mira su código QR, descárgala y añádela a la cartera (Wallet) del móvil.' } },
    { id: 'A11', text: { en: 'Try to buy a ticket for a past event. You should not be able to do it.', es: 'Intenta comprar una entrada para un evento pasado. No deberías poder.' }, expect: { en: 'For example, "International Latin Dance Congress 2026" or "Social de Kizomba y Zouk".', es: 'Por ejemplo, "International Latin Dance Congress 2026" o "Social de Kizomba y Zouk".' } },
  ] },
];
