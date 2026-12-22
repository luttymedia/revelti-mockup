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
    { id: 'O1', text: { en: 'Create an event from scratch and publish it.', es: 'Crea un evento desde cero y publícalo.' }, expect: { en: "You don't need to fill out all the fields: feel free to test what's optional and what's mandatory before publishing. The event stays saved as a draft until it passes the health check.", es: 'No hace falta rellenar todos los campos: puedes probar qué es opcional y qué es obligatorio antes de publicar. El evento se guarda como borrador hasta que supera la comprobación de estado.' } },
    { id: 'O2', text: { en: 'Add ticket types: one paid, and one using "Dynamic pricing" set up to increase in price <b>after 2 tickets</b> are sold. Check that the price goes up once those 2 tickets are sold.', es: 'Añade tipos de entrada: una de pago y otra usando "Precio dinámico" configurada para subir de precio <b>tras vender 2 entradas</b>. Comprueba que el precio sube cuando se venden esas 2 entradas.' }, expect: { en: 'Our automated test accounts will buy 2 tickets within a minute. Refresh the dashboard to see the updated stats.', es: 'Nuestras cuentas de prueba automáticas comprarán 2 entradas en menos de un minuto. Actualiza el panel para ver las estadísticas.' } },
    { id: 'O3', text: { en: 'Create a discount code named TESTPROMO (for an existing or new ticket type, with whatever conditions you want) and set its status to Active (not Draft).', es: 'Crea un código de descuento llamado TESTPROMO (para un tipo de entrada existente o nuevo, con las condiciones que quieras) y pon su estado en Activo (no Borrador).' }, expect: { en: 'Our automated test accounts will buy 2 tickets within a minute. Refresh the dashboard to see the updated stats.', es: 'Nuestras cuentas de prueba automáticas comprarán 2 entradas en menos de un minuto. Actualiza el panel para ver las estadísticas.' } },
    { id: 'O4', text: { en: 'Edit the published event (description, date, a ticket price). Check that the public page updates.', es: 'Edita el evento publicado (descripción, fecha, el precio de una entrada). Comprueba que la página pública se actualiza.' } },
    { id: 'O12', text: { en: 'In Settings → Organization profile, fill in your organizer profile: logo, banner, organization name and social links.', es: 'En Configuración → Perfil de la organización, completa tu perfil de organizador: logo, banner, nombre de la organización y redes sociales.' } },
  ] },
  { name: { en: 'Your audience', es: 'Tu público' }, tasks: [
    FIRST,
    { id: 'O5', text: { en: 'See who reacted to your event: check who is going or curious in "View public page → People" tab, and answer a question in the FAQ tab.', es: 'Mira quién ha reaccionado a tu evento: comprueba quién va o tiene interés en "Ver página pública → pestaña Personas", y responde a una pregunta en la pestaña FAQ.' }, expect: { en: 'Our automated test accounts will react to your event.', es: 'Nuestras cuentas de prueba automáticas reaccionarán a tu evento.' } },
    { id: 'O6', text: { en: 'Check that the tickets bought on your event appear in the sales report.', es: 'Comprueba que las entradas compradas para tu evento aparecen en el informe de ventas.' }, expect: { en: 'Our automated test accounts will buy tickets.', es: 'Nuestras cuentas de prueba automáticas comprarán entradas.' } },
    { id: 'O16', text: { en: 'In "Stats & Reports" within your event, check tickets sold, total collected, pricing & discounts, and detailed breakdown. Do they match your sales?', es: 'En "Estadísticas e informes" dentro de tu evento, revisa las entradas vendidas, el total recaudado, precios y descuentos, y el desglose detallado. ¿Coinciden con tus ventas?' } },
    { id: 'O21', text: { en: 'In Emails (from within your event → Emails, or from the main menu → Emails and selecting an event), check how many people each audience reaches.', es: 'En Emails (desde tu evento → Emails, o desde el menú principal → Emails seleccionando un evento), mira a cuántas personas llega cada audiencia.' } },
    { id: 'O22', text: { en: 'Create an email draft with several blocks (heading, text, image, button, event card) and save it. Send it if you want.', es: 'Crea un borrador de email con varios bloques (título, texto, imagen, botón, ficha del evento) y guárdalo. Envíalo si quieres.' } },
  ] },
  { name: { en: 'Your team', es: 'Tu equipo' }, tasks: [
    FIRST,
    { id: 'O7', text: { en: 'In event management → Collaborators, invite "Awesome Media (B)" to your event as a creative.', es: 'En la gestión del evento → Colaboradores, invita a "Awesome Media (B)" a tu evento como creativo.' }, expect: { en: 'They accept within a minute.', es: 'Acepta en menos de un minuto.' } },
    { id: 'O9', text: { en: 'Invite "We R Promos (B)" to your event as a promoter.', es: 'Invita a "We R Promos (B)" a tu evento como promotor.' }, expect: { en: 'They accept within a minute.', es: 'Acepta en menos de un minuto.' } },
    { id: 'O10', text: { en: 'Create a promo code called TESTPROMO with a commission for "We R Promos (B)", on a paid ticket. If TESTPROMO has already been used before, set it up with TESTPROMO2 instead.', es: 'Crea un código promocional llamado TESTPROMO, con comisión para "We R Promos (B)", en una entrada de pago. Si TESTPROMO ya se ha usado antes, configúralo como TESTPROMO2.' }, expect: { en: 'A test attendee buys a ticket with your code.', es: 'Un asistente de prueba compra una entrada con tu código.' } },
    { id: 'O11', text: { en: 'In "Stats & Reports → Promoter Performance", check that the sale shows the promo code and the commission.', es: 'En "Estadísticas e informes → Promotores", comprueba que la venta muestra el código promocional y la comisión.' } },
    { id: 'O8', text: { en: 'In your event\'s "Media" tab or "Media Management", look at the shared folders "Awesome Media (B)" added. Which ones can you see?', es: 'En la pestaña "Multimedia" o en "Gestión de multimedia" de tu evento, mira las carpetas compartidas que ha añadido "Awesome Media (B)". ¿Cuáles puedes ver?' }, expect: { en: 'Within another minute after accepting the invitation (Task 1), they create the shared folders "Demos" and "Main Coverage". Uploads can take a while.', es: 'Un minuto después de aceptar la invitación (Tarea 1), crean las carpetas compartidas "Demos" y "Main Coverage". La subida de archivos puede tardar un poco.' } },
  ] },
  { name: { en: 'Payouts', es: 'Cobros' }, tasks: [
    FIRST,
    { id: 'O18', text: { en: 'In the "Income" tab, set up payouts (Stripe Connect). Use made-up details or the test data buttons, never your real data.', es: 'En la pestaña "Ingresos", configura los cobros (Stripe Connect). Usa datos inventados o los botones de datos de prueba, nunca tus datos reales.' } },
    { id: 'O19', text: { en: 'Check what you can withdraw, then withdraw part of or as much as is available.', es: 'Comprueba cuánto puedes retirar y después retira una parte o todo lo que tengas disponible.' }, expect: { en: 'Part of your money takes some days to become available. Remember, not real money!', es: 'Parte del dinero tarda unos días en estar disponible. Recuerda: ¡no es dinero real!' } },
    { id: 'O20', text: { en: 'Look at your payout history.', es: 'Consulta tu historial de cobros.' } },
  ] },
  { name: { en: 'At the door', es: 'En la puerta' }, tasks: [
    FIRST,
    { id: 'O14', text: { en: 'You are door staff on your own events automatically. To try assigning someone else, add an attendee profile under your account (or use another account) and assign it as door staff from within the event → Collaborators.', es: 'En tus propios eventos ya eres personal de puerta automáticamente. Para probar a asignar a otra persona, añade un perfil de asistente en tu cuenta (o usa otra cuenta) y asígnalo como personal de puerta desde tu evento → Colaboradores.' } },
    { id: 'D2', text: { en: "Look up an attendee's ticket by name, buyer or ticket ID.", es: 'Busca la entrada de un asistente por nombre, comprador o ID de la entrada.' }, expect: { en: 'You can find this in the event management → Tickets → Sales analytics.', es: 'Lo encontrarás en la gestión del evento → Entradas → Analítica de ventas.' } },
    { id: 'D1', text: { en: 'From the hamburger menu → Open door access, find your event in the door staff view.', es: 'Desde el menú hamburguesa → Abrir control de acceso, busca tu evento en la vista de personal de puerta.' } },
    { id: 'D3', text: { en: "Check someone in by scanning a ticket's QR code (you need a ticket shown on another screen).", es: 'Registra la entrada de alguien escaneando el código QR (necesitas una entrada abierta en otra pantalla).' }, expect: { en: 'Need a ticket to scan? You can buy one for your own event as a guest using the simulated card, without activating an attendee profile.', es: '¿Necesitas una entrada para escanear? Puedes comprar una para tu propio evento como invitado con la tarjeta simulada, sin activar el perfil de asistente.' } },
    { id: 'D4', text: { en: 'Check in a ticket by choosing it by hand, then try to check in the same ticket again.', es: 'Registra una entrada eligiéndola a mano y después intenta registrar la misma otra vez.' }, expect: { en: 'You can try any of these names: Charlotte, Paco, Walt.', es: 'Puedes probar con cualquiera de estos nombres: Charlotte, Paco, Walt.' } },
    { id: 'D5', text: { en: 'Undo a check-in.', es: 'Deshaz un registro de entrada.' } },
    { id: 'D6', text: { en: 'Record a sale paid at the door in cash.', es: 'Anota una venta pagada en efectivo en la puerta.' } },
    { id: 'D7', text: { en: 'Read the recent check-ins list. Does it match what you did?', es: 'Revisa la lista de registros recientes. ¿Coincide con lo que has hecho?' } },
    { id: 'O15', text: { en: 'Remove the door staff you assigned and check that they lose access.', es: 'Quita al personal de puerta que asignaste y comprueba que pierde el acceso.' } },
  ] },
];
