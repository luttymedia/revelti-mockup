// Every text has English (en) and Spanish (es): change both.
// Organizer task sets. "id" is for our reports only; testers do not see it.
const ROLE_WELCOME = [
  { en: 'We recommend testing on a computer or laptop.', es: 'Te recomendamos hacer las pruebas desde un ordenador o portátil.' },
  { en: 'To pay, use the card <b>4242 4242 4242 4242</b>, any future date and any 3 digits. Never type a real card.', es: 'Para pagar, usa la tarjeta <b>4242 4242 4242 4242</b>, cualquier fecha futura y 3 dígitos cualesquiera. No escribas nunca una tarjeta real.' },
  { en: 'For payouts, use made-up details or the test data buttons. Never type a real bank account.', es: 'Para los cobros, usa datos inventados o los botones de datos de prueba. No escribas nunca una cuenta bancaria real.' },
];

const FIRST = {
  id: 'first', first: true,
  text: { en: 'First, publish an event with a paid ticket. Skip this if you already have one.', es: 'Primero, publica un evento con una entrada de pago. Si ya tienes uno, sáltate este paso.' },
  expect: { en: 'Our test attendees react to a new event within a minute or so.', es: 'Nuestros asistentes de prueba reaccionan a un evento nuevo en un minuto más o menos.' },
};

const SETS = [
  { name: { en: 'Your event', es: 'Tu evento' }, tasks: [
    { id: 'O1', text: { en: 'Create an event from scratch and publish it.', es: 'Crea un evento desde cero y publícalo.' } },
    { id: 'O2', text: { en: 'Add ticket types: one free, one paid, and one with two releases (Early bird for the first 2 tickets, then Regular at a higher price). Check that the price goes up once the early ones are sold.', es: 'Añade tipos de entrada: una gratuita, una de pago y una con dos tandas (Early bird para las 2 primeras entradas y después Regular, más cara). Comprueba que el precio sube cuando se venden las primeras.' }, expect: { en: 'Our automated test accounts buy tickets on new events.', es: 'Nuestras cuentas de prueba automáticas compran entradas en los eventos nuevos.' } },
    { id: 'O3', text: { en: 'Create a discount code for one ticket type. Name it TESTPROMO.', es: 'Crea un código de descuento para un tipo de entrada. Llámalo TESTPROMO.' } },
    { id: 'O4', text: { en: 'Edit the published event (description, date, a ticket price). Check that the public page updates.', es: 'Edita el evento publicado (descripción, fecha, el precio de una entrada). Comprueba que la página pública se actualiza.' } },
    { id: 'O12', text: { en: 'Fill in your organizer profile: logo, banner, handle and social links.', es: 'Completa tu perfil de organizador: logo, banner, nombre de usuario y redes sociales.' } },
  ] },
  { name: { en: 'Your audience', es: 'Tu público' }, tasks: [
    FIRST,
    { id: 'O5', text: { en: 'See who reacted to your event: going, curious, followers and questions. Answer a question.', es: 'Mira quién ha reaccionado a tu evento: "Voy", "Me Interesa", seguidores y preguntas. Responde a una pregunta.' }, expect: { en: 'Our automated test accounts will react to your event.', es: 'Nuestras cuentas de prueba automáticas reaccionarán a tu evento.' } },
    { id: 'O6', text: { en: 'Check that the tickets bought on your event appear in the sales report.', es: 'Comprueba que las entradas compradas para tu evento aparecen en el informe de ventas.' }, expect: { en: 'Our automated test accounts will buy tickets.', es: 'Nuestras cuentas de prueba automáticas comprarán entradas.' } },
    { id: 'O16', text: { en: 'Check your balances: earned, reserved, transferred and available. Do they match your sales?', es: 'Revisa tus saldos: ganado, reservado, transferido y disponible. ¿Coinciden con tus ventas?' }, expect: { en: 'Some money is available straight away; the rest stays pending. Remember, not real money!', es: 'Parte del dinero está disponible al momento y el resto queda pendiente. Recuerda: ¡no es dinero real!' } },
    { id: 'O21', text: { en: 'In email campaigns, check how many people each audience reaches.', es: 'En las campañas de email, mira a cuántas personas llega cada audiencia.' } },
    { id: 'O22', text: { en: 'Create an email draft with several blocks (heading, text, image, button, event card) and save it. Send it if you want.', es: 'Crea un borrador de email con varios bloques (título, texto, imagen, botón, ficha del evento) y guárdalo. Envíalo si quieres.' } },
  ] },
  { name: { en: 'Your team', es: 'Tu equipo' }, tasks: [
    FIRST,
    { id: 'O7', text: { en: 'Invite "Awesome Media (B)" to your event as a creative.', es: 'Invita a "Awesome Media (B)" a tu evento como creativo.' }, expect: { en: 'They accept within a minute.', es: 'Acepta en menos de un minuto.' } },
    { id: 'O8', text: { en: 'Look at the folders "Awesome Media (B)" added. Which ones can you see?', es: 'Mira las carpetas que ha añadido "Awesome Media (B)". ¿Cuáles puedes ver?' }, expect: { en: 'The "Promo" draft should be hidden from you. Uploads can take a while.', es: 'El borrador "Promo" no debería ser visible para ti. La subida de archivos puede tardar un poco.' } },
    { id: 'O9', text: { en: 'Invite "We R Promos (B)" to your event as a promoter.', es: 'Invita a "We R Promos (B)" a tu evento como promotor.' }, expect: { en: 'They accept within a minute.', es: 'Acepta en menos de un minuto.' } },
    { id: 'O10', text: { en: 'Create a promo code called TESTPROMO with a commission for "We R Promos (B)", on a paid ticket. If this event already has a TESTPROMO code, use a new event.', es: 'Crea un código promocional llamado TESTPROMO, con comisión para "We R Promos (B)", en una entrada de pago. Si este evento ya tiene un código TESTPROMO, usa un evento nuevo.' }, expect: { en: 'A test attendee buys a ticket with your code.', es: 'Un asistente de prueba compra una entrada con tu código.' } },
    { id: 'O11', text: { en: 'Check that the sale shows the promo code and the commission.', es: 'Comprueba que la venta muestra el código promocional y la comisión.' } },
  ] },
  { name: { en: 'Payouts', es: 'Cobros' }, tasks: [
    FIRST,
    { id: 'O18', text: { en: 'Set up payouts (Stripe Connect). Use made-up details or the test data buttons, never your real data.', es: 'Configura los cobros (Stripe Connect). Usa datos inventados o los botones de datos de prueba, nunca tus datos reales.' } },
    { id: 'O19', text: { en: 'Check what you can withdraw and when the rest arrives, then withdraw your available balance.', es: 'Mira cuánto puedes retirar y cuándo llega el resto, y después retira tu saldo disponible.' }, expect: { en: 'Part of your money takes some days to become available. Remember, not real money!', es: 'Parte del dinero tarda unos días en estar disponible. Recuerda: ¡no es dinero real!' } },
    { id: 'O20', text: { en: 'Look at your payout history.', es: 'Consulta tu historial de cobros.' } },
  ] },
  { name: { en: 'At the door', es: 'En la puerta' }, tasks: [
    FIRST,
    { id: 'O14', text: { en: 'You are door staff on your own events automatically. To try assigning someone else, add an attendee profile under your account (or use another account) and assign it as door staff.', es: 'En tus propios eventos ya eres personal de puerta automáticamente. Para probar a asignar a otra persona, añade un perfil de asistente en tu cuenta (o usa otra cuenta) y asígnalo como personal de puerta.' } },
    { id: 'D1', text: { en: 'Find your event in the door staff view.', es: 'Busca tu evento en la vista de personal de puerta.' } },
    { id: 'D2', text: { en: "Look up an attendee's ticket by name, buyer or ticket ID.", es: 'Busca la entrada de un asistente por nombre, comprador o ID de la entrada.' }, expect: { en: 'You can find this in the event management → Tickets → Sales analytics.', es: 'Lo encontrarás en la gestión del evento → Entradas → Analítica de ventas.' } },
    { id: 'D3', text: { en: "Check someone in by scanning a ticket's QR code (you need a ticket shown on another screen).", es: 'Registra la entrada de alguien escaneando el código QR (necesitas una entrada abierta en otra pantalla).' } },
    { id: 'D4', text: { en: 'Check in a ticket by choosing it by hand, then try to check in the same ticket again.', es: 'Registra una entrada eligiéndola a mano y después intenta registrar la misma otra vez.' } },
    { id: 'D5', text: { en: 'Undo a check-in.', es: 'Deshaz un registro de entrada.' } },
    { id: 'D6', text: { en: 'Record a sale paid at the door in cash.', es: 'Anota una venta pagada en efectivo en la puerta.' } },
    { id: 'D7', text: { en: 'Read the recent check-ins list. Does it match what you did?', es: 'Revisa la lista de registros recientes. ¿Coincide con lo que has hecho?' } },
    { id: 'O15', text: { en: 'Remove the door staff you assigned and check that they lose access.', es: 'Quita al personal de puerta que asignaste y comprueba que pierde el acceso.' } },
  ] },
];
