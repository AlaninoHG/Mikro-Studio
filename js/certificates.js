/* Certificados que se muestran en la sección #certificados del portafolio.
   Para publicar uno, añade un objeto a `items` (máximo recomendado: 6):
     title        Nombre del certificado (obligatorio)
     issuer       Institución que lo emite (obligatorio)
     date         Fecha en formato 'AAAA-MM' (obligatorio)
     credentialId ID o código de la credencial (opcional)
     url          Enlace para verificarlo o verlo (opcional, http/https o ruta relativa)
     image        Miniatura, p. ej. 'assets/img/certificados/xxx.jpg' (opcional, 768x480)
     desc/descEn  Descripción breve que se muestra en la vista previa, en español e inglés (opcional)
     note/noteEn  Aviso bajo la ficha y en la vista previa, en español e inglés (opcional)
   Al pulsar una tarjeta se abre un visor con la imagen ampliada, la descripción y el enlace al documento.
   Con `items` vacío, la sección muestra el aviso "Certificados disponibles muy pronto".
   Las miniaturas están recortadas a 16:10 para encajar en la tarjeta sin cortes. */
window.AC_CERTIFICATES = {
  items: [
    {
      title: 'Aprende SQL',
      issuer: 'Midudev',
      date: '2026-12',
      credentialId: '5864b58c-ed8d-45ad-9d59-fe8e4f1f678d',
      url: 'https://certificados.midudev.com/5864b58c-ed8d-45ad-9d59-fe8e4f1f678d.pdf',
      image: 'assets/img/certificados/midudev-sql.jpg',
      desc: 'Curso de SQL en Midudev: consultas y filtros, agregación, creación de tablas, uniones, subconsultas y transacciones, con ejercicios y exámenes resueltos.',
      descEn: 'SQL course at Midudev: queries and filters, aggregation, table creation, joins, subqueries and transactions, with solved exercises and exams.'
    },
    {
      title: 'Curso completo de HTML, CSS y Javascript para convertirte en desarrollador front-end',
      issuer: 'Cursa',
      date: '2026-12',
      credentialId: '68bab2d9669a883665842d437852c889',
      url: 'assets/certificados/cursa-front-end.pdf',
      image: 'assets/img/certificados/cursa-front-end.jpg',
      desc: 'Formación completa de desarrollo front-end en Cursa: HTML, CSS y JavaScript, con 13 h 58 min de contenido y más de 125 páginas leídas.',
      descEn: 'Complete front-end development training at Cursa: HTML, CSS and JavaScript, with 13 h 58 min of content and over 125 pages read.'
    },
    {
      title: 'Aprende HTML y CSS desde cero',
      issuer: 'Cursa',
      date: '2026-12',
      credentialId: 'f6cb4ba7354a071ac5d8b2936a81377c',
      url: 'assets/certificados/cursa-html-css.pdf',
      image: 'assets/img/certificados/cursa-html-css.jpg',
      desc: 'Curso inicial de Cursa para maquetar desde cero: estructura HTML, estilos CSS y bases del diseño web, con 5 h 15 min de contenido.',
      descEn: 'Introductory Cursa course to build layouts from scratch: HTML structure, CSS styling and web design basics, with 5 h 15 min of content.'
    },
    {
      title: 'Webinar: ¿Arduino, ESP32, Raspberry Pi o STM32?',
      issuer: 'Makersagos Academia',
      date: '2026-12',
      credentialId: 'MK-4F3FA8FC',
      url: 'assets/certificados/makersagos-webinar.pdf',
      image: 'assets/img/certificados/makersagos-webinar.jpg',
      desc: 'Certificado de participación en el webinar de Makersagos Academia sobre microcontroladores y placas (Arduino, ESP32, Raspberry Pi y STM32) para electrónica e IoT.',
      descEn: 'Certificate of participation in the Makersagos Academia webinar on microcontrollers and boards (Arduino, ESP32, Raspberry Pi and STM32) for electronics and IoT.'
    },
    {
      title: 'Inteligencia Artificial para Ciberseguridad',
      issuer: 'Edutin Academy',
      date: '2026-01',
      note: 'El documento publicado tiene el número de identidad (DNI) oculto.',
      noteEn: 'The published document has the national ID number (DNI) hidden.',
      url: 'assets/certificados/edutin-ia-ciberseguridad.jpg',
      image: 'assets/img/certificados/edutin-ia-ciberseguridad.jpg',
      desc: 'Curso de 120 horas en Edutin Academy sobre cómo aplicar la inteligencia artificial a la ciberseguridad: detección de amenazas, análisis y defensa.',
      descEn: '120-hour course at Edutin Academy on applying artificial intelligence to cybersecurity: threat detection, analysis and defence.'
    }
  ]
};
