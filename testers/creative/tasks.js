// Every text has English (en) and Spanish (es): change both.
// Creative task sets. "id" is for our reports only; testers do not see it.
const ROLE_WELCOME = [
  { en: 'We recommend testing on a computer or laptop.', es: 'Te recomendamos hacer las pruebas desde un ordenador o portátil.' },
  { en: 'Have a few photos or videos ready to upload. Use only files you are happy for others to see.', es: 'Ten a mano algunas fotos o vídeos para subir. Usa solo archivos que no te importe que vean otras personas.' },
  { en: 'Folders and galleries have separate settings. The <b>folder</b> decides whether its content is released; the <b>gallery</b> decides how visitors find it and see it.', es: 'Las carpetas y las galerías tienen ajustes separados. La <b>carpeta</b> decide si su contenido se publica; la <b>galería</b> decide cómo lo encuentran y lo ven los visitantes.' },
];

const SETS = [
  { name: { en: 'Your folders', es: 'Tus carpetas' }, tasks: [
    { id: 'C1', text: { en: 'Accept one invitation from "Eventify (B)" and decline another.', es: 'Acepta una invitación de "Eventify (B)" y rechaza otra.' }, expect: { en: 'The invitations arrive after you sign up. You will find them in your dashboard and notifications.', es: 'Las invitaciones llegan después de registrarte. Las encontrarás en tu panel y en tus notificaciones.' } },
    { id: 'C2', text: { en: 'In "Upload Manager" or "Studio workspace", open the event you accepted, create a folder and upload photos and/or videos to it.', es: 'En "Gestor de subidas" o "Espacio de estudio", abre el evento que has aceptado, crea una carpeta y sube fotos y/o vídeos.' } },
    { id: 'C4', text: { en: 'Organize the folder:', es: 'Organiza la carpeta:' }, steps: [
      { en: 'Create two subfolders inside it and upload photos and/or videos to each one.', es: 'Crea dos subcarpetas dentro y sube fotos y/o vídeos a cada una.' },
      { en: 'Rename one of them (three dots → Rename).', es: 'Cambia el nombre de una (tres puntos → Renombrar).' },
      { en: 'Move a file from one subfolder to the other (three dots → Move).', es: 'Mueve un archivo de una subcarpeta a la otra (tres puntos → Mover).' },
    ] },
    { id: 'C6', text: { en: 'Change the status of your folders:', es: 'Cambia el estado de tus carpetas:' }, steps: [
      { en: 'On the main folder, go to the three dots → Folder settings, set the status to Published and save.', es: 'En la carpeta principal, ve a los tres puntos → Configuración de carpeta, pon el estado en Publicada y guarda.' },
      { en: 'Check that both subfolders are now Published too.', es: 'Comprueba que las dos subcarpetas también aparecen como Publicada.' },
      { en: 'In the settings of one subfolder, choose a different status: Draft or Scheduled. Check that only that subfolder changes.', es: 'En la configuración de una subcarpeta, elige otro estado: Borrador o Programada. Comprueba que solo cambia esa subcarpeta.' },
      { en: 'Go back to its settings and click "Use the parent folder\'s status".', es: 'Vuelve a su configuración y pulsa "Usar el estado de la carpeta madre".' },
    ], expect: { en: 'Subfolders follow the main folder until you give them their own status.', es: 'Las subcarpetas siguen a la carpeta principal hasta que les pones un estado propio.' } },
    { id: 'C7', text: { en: 'Create another main folder in the same event, upload a file to it and delete the folder (three dots → Delete).', es: 'Crea otra carpeta principal en el mismo evento, sube un archivo y elimina la carpeta (tres puntos → Eliminar).' }, expect: { en: 'You should see a message saying that the folder is offered to the event organizer, who can keep it. Subfolders are deleted directly.', es: 'Deberías ver un mensaje que dice que la carpeta se ofrece al organizador del evento, que puede conservarla. Las subcarpetas se eliminan directamente.' } },
    { id: 'C9', text: { en: 'Fill in your creative profile and portfolio in the "Public profile" tab of your dashboard.', es: 'Completa tu perfil de creativo y tu portfolio en la pestaña "Perfil público" de tu panel.' } },
  ] },
  { name: { en: 'Your galleries', es: 'Tus galerías' }, tasks: [
    {
      id: 'first', first: true,
      text: { en: 'First, prepare a folder with photos. Skip this if you already have one from set 1.', es: 'Primero, prepara una carpeta con fotos. Si ya tienes una del bloque 1, sáltate este paso.' },
      steps: [
        { en: 'In "Studio workspace", open an event you accepted and create a folder with two subfolders.', es: 'En "Espacio de estudio", abre un evento que hayas aceptado y crea una carpeta con dos subcarpetas.' },
        { en: 'Upload photos to both subfolders. You can add videos too.', es: 'Sube fotos a las dos subcarpetas. También puedes añadir vídeos.' },
        { en: 'On the main folder, go to the three dots → Folder settings and set the status to Published.', es: 'En la carpeta principal, ve a los tres puntos → Configuración de carpeta y pon el estado en Publicada.' },
      ],
      expect: { en: 'The main folder and both subfolders should show as Published.', es: 'La carpeta principal y las dos subcarpetas deben aparecer como Publicada.' },
    },
    { id: 'C10', text: { en: 'On the main folder, go to the three dots → Create gallery. In the "General" tab, choose a title, a cover image and a layout (Grid or Masonry), then save.', es: 'En la carpeta principal, ve a los tres puntos → Crear galería. En la pestaña "General", elige un título, una imagen de portada y un diseño (Cuadrícula o Mosaico), y guarda.' }, expect: { en: 'To see the result, go to the three dots → View Gallery. To change it later, go to the three dots → Edit gallery.', es: 'Para ver el resultado, ve a los tres puntos → Ver galería. Para cambiarla más adelante, ve a los tres puntos → Editar galería.' } },
    { id: 'C11', text: { en: 'Try both visibility options (three dots → Edit gallery → General → Visibility):', es: 'Prueba las dos opciones de visibilidad (tres puntos → Editar galería → General → Visibilidad):' }, steps: [
      { en: 'Choose "Private gallery" and save. Copy the share link and open it in a <b>private browser</b> window: the gallery should open.', es: 'Elige "Galería privada" y guarda. Copia el enlace para compartir y ábrelo en una <b>ventana privada del navegador</b>: la galería debería abrirse.' },
      { en: "Check that the gallery does not appear on the event's public page.", es: 'Comprueba que la galería no aparece en la página pública del evento.' },
      { en: 'Choose "Public Gallery" and save. Now it should appear there.', es: 'Elige "Galería pública" y guarda. Ahora sí debería aparecer.' },
    ] },
    { id: 'C12', text: { en: 'Check how the folder affects the gallery. Leave the gallery public:', es: 'Comprueba cómo afecta la carpeta a la galería. Deja la galería en pública:' }, steps: [
      { en: 'In the three dots → Folder settings, set the main folder to Draft. Visitors should no longer see the gallery.', es: 'En los tres puntos → Configuración de carpeta, pon la carpeta principal en Borrador. Los visitantes ya no deberían ver la galería.' },
      { en: 'Set the folder to Published again. The gallery should come back with the same title, cover and visibility.', es: 'Vuelve a poner la carpeta en Publicada. La galería debería volver con el mismo título, portada y visibilidad.' },
    ], expect: { en: 'A public gallery can only be seen while its folder is Published.', es: 'Una galería pública solo se ve mientras su carpeta está Publicada.' } },
    { id: 'C13', text: { en: 'In the folder settings of one subfolder, set the status to "Team only". Check that it disappears from the gallery but is still in your Studio.', es: 'En la configuración de carpeta de una subcarpeta, pon el estado en "Solo equipo". Comprueba que desaparece de la galería, pero sigue en tu Estudio.' }, expect: { en: 'When you finish, click "Use the parent folder\'s status" to show it again.', es: 'Al terminar, pulsa "Usar el estado de la carpeta madre" para que vuelva a mostrarse.' } },
    { id: 'C14', text: { en: 'In the main menu → Galleries, click the settings icon on your gallery. Change "Visitor Downloads" and "Watermark Protection", save, and check the gallery as a visitor.', es: 'En el menú principal → Galerías, pulsa el icono de configuración de tu galería. Cambia "Descargas de visitantes" y "Protección con marca de agua", guarda y mira la galería como visitante.' }, expect: { en: 'For example, choose "No Downloads" and check that a visitor cannot download a photo. The watermark can take a moment to appear.', es: 'Por ejemplo, elige "Sin descargas" y comprueba que un visitante no puede descargar una foto. La marca de agua puede tardar un poco en aparecer.' } },
    { id: 'C15', text: { en: 'Try the filters that visitors use to browse your gallery (three dots → Edit gallery → "Filters" tab):', es: 'Prueba los filtros con los que los visitantes exploran tu galería (tres puntos → Editar galería → pestaña "Filtros"):' }, steps: [
      { en: 'With "By folders", each subfolder becomes a filter option. Save and try them in the gallery.', es: 'Con "Por carpetas", cada subcarpeta es una opción de filtro. Guarda y pruébalas en la galería.' },
      { en: 'With "Own filters", create a filter (for example, Day or Category), add its options and assign your subfolders to them. Save and try it in the gallery.', es: 'Con "Filtros propios", crea un filtro (por ejemplo, Día o Categoría), añade sus opciones y asígnales tus subcarpetas. Guarda y pruébalo en la galería.' },
    ], expect: { en: 'Do the filters show the right photos each time?', es: '¿Muestran los filtros las fotos correctas en cada caso?' } },
  ] },
];
