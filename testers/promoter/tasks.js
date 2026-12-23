// Every text has English (en) and Spanish (es): change both.
// Promoter task sets. "id" is for our reports only; testers do not see it.
const ROLE_WELCOME = [
  { en: 'Please test on your phone if you can. A computer or tablet is fine too.', es: 'Si puedes, haz las pruebas desde el móvil. Un ordenador o una tablet también valen.' },
  { en: 'For payouts, use made-up details or the test data buttons. Never type a real bank account.', es: 'Para los cobros, usa datos inventados o los botones de datos de prueba. No escribas nunca una cuenta bancaria real.' },
];

const SETS = [
  { name: { en: 'Your code', es: 'Tu código' }, tasks: [
    { id: 'P1', text: { en: 'Accept one invitation from "Eventify (B)" and decline another.', es: 'Acepta una invitación de "Eventify (B)" y rechaza otra.' }, expect: { en: 'The invitations arrive after you sign up.', es: 'Las invitaciones llegan después de registrarte.' } },
    { id: 'P2', text: { en: 'Find the events you accepted and read their details.', es: 'Busca los eventos que has aceptado y lee sus detalles.' } },
    { id: 'P3', text: { en: 'Go to "My promotions" and find the promo code given to you for an event. Please do not change its text: it must remain the same so our test accounts can purchase the discounted tickets.', es: 'Ve a "Mis promociones" y busca el código promocional que te han dado para un evento. Por favor, no cambies su texto: debe seguir igual para que nuestras cuentas de prueba puedan comprar las entradas con descuento.' }, expect: { en: 'The code is created shortly after you accept.', es: 'El código se crea poco después de aceptar.' } },
    { id: 'P4', text: { en: 'Check your sales totals and commission.', es: 'Revisa el total de tus ventas y tu comisión.' }, expect: { en: 'A test attendee buys a ticket with your code within a minute or so.', es: 'Un asistente de prueba compra una entrada con tu código en un minuto más o menos.' } },
    { id: 'P9', text: { en: 'Fill in your promoter profile and notification settings.', es: 'Completa tu perfil de promotor y los ajustes de notificaciones.' } },
  ] },
  { name: { en: 'Your money', es: 'Tu dinero' }, tasks: [
    { id: 'first', first: true, text: { en: 'First, accept an invitation and check that you have a sale with your code (set 1). Skip this if you already have one.', es: 'Primero, acepta una invitación y comprueba que tienes una venta con tu código (bloque 1). Si ya la tienes, sáltate este paso.' } },
    { id: 'P5', text: { en: 'Set up payouts (Stripe Connect). Use made-up details or the test data buttons.', es: 'Configura los cobros (Stripe Connect). Usa datos inventados o los botones de datos de prueba.' } },
    { id: 'P6', text: { en: 'Choose how you are paid for an event: Stripe Connect or outside Revelti.', es: 'Elige cómo cobrar por un evento: con Stripe Connect o fuera de Revelti.' } },
    { id: 'P7', text: { en: 'Check your earned, withdrawn and withdrawable balance, then withdraw.', es: 'Revisa tu saldo ganado, retirado y disponible para retirar, y haz una retirada.' } },
    { id: 'P8', text: { en: 'Report a payment you received outside Revelti. Use a made-up amount.', es: 'Registra un pago que hayas recibido fuera de Revelti. Usa un importe inventado.' } },
  ] },
];
