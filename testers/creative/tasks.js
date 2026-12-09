// Every text has English (en) and Spanish (es): change both.
// Creative task set. "id" is for our reports only; testers do not see it.
const ROLE_WELCOME = [
  { en: 'We recommend testing on a computer or laptop.', es: 'Te recomendamos hacer las pruebas desde un ordenador o portátil.' },
  { en: 'Have a few photos ready to upload. Use only pictures you are happy for others to see.', es: 'Ten a mano algunas fotos para subir. Usa solo imágenes que no te importe que vean otras personas.' },
];

const SETS = [
  { name: { en: 'Your work', es: 'Tu trabajo' }, tasks: [
    { id: 'C1', text: { en: 'Accept one invitation from "Eventify (B)" and decline another.', es: 'Acepta una invitación de "Eventify (B)" y rechaza otra.' }, expect: { en: 'The invitations arrive after you sign up.', es: 'Las invitaciones llegan después de registrarte.' } },
    { id: 'C2', text: { en: 'On the event you accepted, create a folder and upload photos.', es: 'En el evento que has aceptado, crea una carpeta y sube fotos.' } },
    { id: 'C3', text: { en: 'Turn a folder into a public gallery, then make it private. Check what an attendee would see each time.', es: 'Convierte una carpeta en una galería pública y después ponla en privado. Comprueba en cada caso qué vería un asistente.' } },
    { id: 'C4', text: { en: 'Organize your subfolders and rename one.', es: 'Organiza tus subcarpetas y cambia el nombre a una.' } },
    { id: 'C7', text: { en: 'Delete a folder that is attached to an event.', es: 'Borra una carpeta vinculada a un evento.' }, expect: { en: 'The organizer is offered the folder.', es: 'Al organizador se le ofrece quedarse con la carpeta.' } },
    { id: 'C9', text: { en: 'Fill in your creative profile and portfolio.', es: 'Completa tu perfil de creativo y tu portfolio.' } },
  ] },
];
