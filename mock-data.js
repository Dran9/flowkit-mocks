(function () {
  const tags = {
    intent: ['info_taller', 'precio', 'horario', 'ubicacion', 'metodologia'],
    sentiment: ['positivo', 'neutral', 'duda', 'friccion'],
    objection: ['sin_tiempo', 'sin_dinero', 'miedo_exposicion'],
    stage: ['new', 'qualifying', 'negotiating', 'converted', 'dormant'],
    behavior: ['responde_rapido', 'curioso', 'silencioso', 'recurrente', 'avisar_prox'],
    quality: ['lead_caliente', 'lead_frio', 'sin_nombre']
  };

  const workshops = [
    {
      id: 'w-101',
      name: 'Constelaciones Familiares — Abril',
      date: '2026-04-06',
      startTime: '15:30',
      endTime: '19:30',
      status: 'completado',
      venue: 'Estudio Adhyatma Yoga',
      venueAddress: 'Calle José Quezada #14, Cochabamba',
      mapsUrl: 'https://maps.app.goo.gl/r3Rfu9pyxS6akArW9',
      seatsTotal: 25,
      seatsTaken: 21,
      constelarPrice: 250,
      participarPrice: 150,
      hashtags: ['#constelacionesfamiliares', '#sanacionfamiliar', '#cochabamba'],
      copy:
        'Reservas e inscripciones por WhatsApp. Costos: 250 Bs. constelar / 150 Bs. participar. Domingo 6 de abril, 15:30 a 19:30 en Estudio Adhyatma Yoga.',
      expenses: [
        { category: 'venue', amount: 500 },
        { category: 'coffee_break', amount: 150 },
        { category: 'ads', amount: 280 }
      ]
    },
    {
      id: 'w-102',
      name: 'Constelaciones Familiares — Mayo',
      date: '2026-05-10',
      startTime: '15:30',
      endTime: '19:30',
      status: 'inscripciones_abiertas',
      venue: 'Estudio Adhyatma Yoga',
      venueAddress: 'Calle José Quezada #14, Cochabamba',
      mapsUrl: 'https://maps.app.goo.gl/r3Rfu9pyxS6akArW9',
      seatsTotal: 26,
      seatsTaken: 12,
      constelarPrice: 250,
      participarPrice: 150,
      hashtags: ['#constelar', '#bienestaremocional', '#danielmaclean'],
      copy:
        'Taller abierto: Constelaciones Familiares con Daniel MacLean. 250 Bs. constelar / 150 Bs. participar. Domingo 10 de mayo, Cochabamba.',
      expenses: [
        { category: 'venue', amount: 500 },
        { category: 'materiales', amount: 70 }
      ]
    },
    {
      id: 'w-103',
      name: 'Constelaciones Familiares — Junio',
      date: '2026-06-14',
      startTime: '16:00',
      endTime: '20:00',
      status: 'borrador',
      venue: 'Sala Prana',
      venueAddress: 'Av. América Oeste #921, Cochabamba',
      mapsUrl: 'https://maps.app.goo.gl/7g65Hk2mRTVFf29g8',
      seatsTotal: 24,
      seatsTaken: 0,
      constelarPrice: 260,
      participarPrice: 160,
      hashtags: ['#familia', '#procesointerior', '#cochabamba'],
      copy:
        'Borrador: Taller de junio. Pendiente de validar venue y cupos.',
      expenses: []
    }
  ];

  const leads = [
    {
      id: 'l-001',
      name: 'María Fernanda Rodríguez',
      phone: '59172133445',
      email: 'maria.rodriguez@email.com',
      city: 'Cochabamba',
      waName: 'María F. Rodríguez',
      nameQuality: 'nombre_completo',
      label: 'cliente',
      status: 'converted',
      score: 92,
      channel: 'whatsapp',
      lastContact: '2026-04-14T19:42:00',
      tags: [
        { category: 'intent', value: 'precio' },
        { category: 'sentiment', value: 'positivo' },
        { category: 'stage', value: 'converted' },
        { category: 'quality', value: 'lead_caliente' }
      ],
      notes: 'Pagó 250 Bs. sin fricción. Solicita aviso del próximo taller.',
      ltv: 500
    },
    {
      id: 'l-002',
      name: 'Carlos Eduardo Aramayo',
      phone: '59177322414',
      email: 'carlos.aramayo@email.com',
      city: 'Cochabamba',
      waName: 'Carlos Aramayo',
      nameQuality: 'nombre_completo',
      label: 'cliente',
      status: 'converted',
      score: 88,
      channel: 'whatsapp',
      lastContact: '2026-04-12T16:10:00',
      tags: [
        { category: 'intent', value: 'horario' },
        { category: 'sentiment', value: 'positivo' },
        { category: 'behavior', value: 'recurrente' },
        { category: 'stage', value: 'converted' }
      ],
      notes: 'Cliente recurrente. Prefiere modalidad constela.',
      ltv: 750
    },
    {
      id: 'l-003',
      name: 'Ana Lucía Mérida',
      phone: '59179870111',
      email: 'ana.merida@email.com',
      city: 'Quillacollo',
      waName: 'Ana Lucía',
      nameQuality: 'nombre_completo',
      label: 'nurture',
      status: 'qualifying',
      score: 66,
      channel: 'telegram',
      lastContact: '2026-04-10T09:35:00',
      tags: [
        { category: 'intent', value: 'metodologia' },
        { category: 'sentiment', value: 'duda' },
        { category: 'behavior', value: 'avisar_prox' },
        { category: 'stage', value: 'qualifying' }
      ],
      notes: 'Quiere participar si el horario de trabajo se ajusta.',
      ltv: 0
    },
    {
      id: 'l-004',
      name: 'Javier Ortiz Velasco',
      phone: '59170781234',
      email: 'javier.ov@email.com',
      city: 'Cochabamba',
      waName: 'Javier O.',
      nameQuality: 'nombre_parcial',
      label: 'cold',
      status: 'new',
      score: 44,
      channel: 'whatsapp',
      lastContact: '2026-04-15T20:11:00',
      tags: [
        { category: 'intent', value: 'info_taller' },
        { category: 'sentiment', value: 'neutral' },
        { category: 'stage', value: 'new' },
        { category: 'quality', value: 'lead_frio' }
      ],
      notes: 'Abrió conversación hoy. Sin pago aún.',
      ltv: 0
    },
    {
      id: 'l-005',
      name: 'Sofía Camacho',
      phone: '59173911228',
      email: 'sofia.camacho@email.com',
      city: 'Sacaba',
      waName: 'Sofía C',
      nameQuality: 'nombre_parcial',
      label: 'nurture',
      status: 'dormant',
      score: 39,
      channel: 'whatsapp',
      lastContact: '2026-04-02T14:03:00',
      tags: [
        { category: 'intent', value: 'precio' },
        { category: 'objection', value: 'sin_dinero' },
        { category: 'behavior', value: 'silencioso' },
        { category: 'stage', value: 'dormant' }
      ],
      notes: 'Pedir seguimiento en día 7.',
      ltv: 0
    },
    {
      id: 'l-006',
      name: 'Daniela Patiño',
      phone: '59169998554',
      email: 'daniela.patino@email.com',
      city: 'Cochabamba',
      waName: 'Daniela Patiño',
      nameQuality: 'nombre_completo',
      label: 'cliente',
      status: 'converted',
      score: 78,
      channel: 'whatsapp',
      lastContact: '2026-04-11T11:40:00',
      tags: [
        { category: 'intent', value: 'ubicacion' },
        { category: 'sentiment', value: 'positivo' },
        { category: 'stage', value: 'converted' }
      ],
      notes: 'Asiste con puntualidad, interesada en continuidad.',
      ltv: 300
    },
    {
      id: 'l-007',
      name: 'Pedro Ignacio Soria',
      phone: '59177448899',
      email: 'pedro.soria@email.com',
      city: 'Cochabamba',
      waName: 'Pedro Soria',
      nameQuality: 'nombre_completo',
      label: 'nurture',
      status: 'negotiating',
      score: 71,
      channel: 'whatsapp',
      lastContact: '2026-04-13T08:15:00',
      tags: [
        { category: 'intent', value: 'precio' },
        { category: 'sentiment', value: 'neutral' },
        { category: 'behavior', value: 'avisar_prox' },
        { category: 'stage', value: 'negotiating' }
      ],
      notes: 'Pide recordar apertura de inscripciones.',
      ltv: 150
    },
    {
      id: 'l-008',
      name: 'Luisa Fernanda Quiroga',
      phone: '59170455612',
      email: 'luisa.q@email.com',
      city: 'Cochabamba',
      waName: 'Luisa',
      nameQuality: 'nombre_parcial',
      label: 'cold',
      status: 'qualifying',
      score: 58,
      channel: 'telegram',
      lastContact: '2026-04-09T17:52:00',
      tags: [
        { category: 'intent', value: 'metodologia' },
        { category: 'sentiment', value: 'duda' },
        { category: 'stage', value: 'qualifying' }
      ],
      notes: 'Solicitó explicación detallada.',
      ltv: 0
    },
    {
      id: 'l-009',
      name: 'Miguel Ángel Torrico',
      phone: '59178112233',
      email: 'miguel.torrico@email.com',
      city: 'Tiquipaya',
      waName: 'Miguel T.',
      nameQuality: 'nombre_parcial',
      label: 'lista_negra',
      status: 'lost',
      score: 8,
      channel: 'whatsapp',
      lastContact: '2026-03-29T19:05:00',
      tags: [
        { category: 'sentiment', value: 'friccion' },
        { category: 'objection', value: 'miedo_exposicion' },
        { category: 'stage', value: 'dormant' }
      ],
      notes: 'Interacciones hostiles. No contactar.',
      ltv: 0
    },
    {
      id: 'l-010',
      name: 'Paola Bernal',
      phone: '59172891011',
      email: 'paola.bernal@email.com',
      city: 'Cochabamba',
      waName: 'Paola',
      nameQuality: 'nombre_completo',
      label: 'cliente',
      status: 'converted',
      score: 84,
      channel: 'whatsapp',
      lastContact: '2026-04-08T10:20:00',
      tags: [
        { category: 'intent', value: 'horario' },
        { category: 'sentiment', value: 'positivo' },
        { category: 'behavior', value: 'recurrente' },
        { category: 'stage', value: 'converted' }
      ],
      notes: 'Recomendó a dos contactos.',
      ltv: 450
    },
    {
      id: 'l-011',
      name: 'Renzo Gutiérrez',
      phone: '59177550028',
      email: 'renzo.g@email.com',
      city: 'Vinto',
      waName: 'Renzo',
      nameQuality: 'nombre_completo',
      label: 'cold',
      status: 'new',
      score: 47,
      channel: 'whatsapp',
      lastContact: '2026-04-15T18:46:00',
      tags: [
        { category: 'intent', value: 'info_taller' },
        { category: 'sentiment', value: 'neutral' },
        { category: 'stage', value: 'new' }
      ],
      notes: 'Primera conversación, pidió referencia de venue.',
      ltv: 0
    },
    {
      id: 'l-012',
      name: 'Carla Iturralde',
      phone: '59171640192',
      email: 'carla.iturralde@email.com',
      city: 'Cochabamba',
      waName: 'Carla IT',
      nameQuality: 'nombre_parcial',
      label: 'nurture',
      status: 'qualifying',
      score: 62,
      channel: 'whatsapp',
      lastContact: '2026-04-12T21:31:00',
      tags: [
        { category: 'intent', value: 'ubicacion' },
        { category: 'sentiment', value: 'neutral' },
        { category: 'behavior', value: 'curioso' },
        { category: 'stage', value: 'qualifying' }
      ],
      notes: 'En cola de nurture para día 3.',
      ltv: 0
    },
    {
      id: 'l-013',
      name: 'Tatiana Rivero',
      phone: '59171490030',
      email: 'tatiana.rivero@email.com',
      city: 'Cochabamba',
      waName: '✨',
      nameQuality: 'sin_nombre',
      label: 'cold',
      status: 'new',
      score: 21,
      channel: 'whatsapp',
      lastContact: '2026-04-07T13:40:00',
      tags: [
        { category: 'intent', value: 'info_taller' },
        { category: 'quality', value: 'sin_nombre' },
        { category: 'stage', value: 'new' }
      ],
      notes: 'Pendiente pedir nombre completo.',
      ltv: 0
    },
    {
      id: 'l-014',
      name: 'Fernando Tórrez',
      phone: '59170556789',
      email: 'fernando.torrez@email.com',
      city: 'Cochabamba',
      waName: 'Fernando Torrez',
      nameQuality: 'nombre_completo',
      label: 'cliente_agenda',
      status: 'qualifying',
      score: 69,
      channel: 'whatsapp',
      lastContact: '2026-04-11T15:04:00',
      tags: [
        { category: 'intent', value: 'metodologia' },
        { category: 'sentiment', value: 'positivo' },
        { category: 'stage', value: 'qualifying' },
        { category: 'behavior', value: 'curioso' }
      ],
      notes: 'Vinculado desde agenda4.0.',
      ltv: 0
    },
    {
      id: 'l-015',
      name: 'Gabriela Rocha',
      phone: '59178999331',
      email: 'gabriela.rocha@email.com',
      city: 'Cochabamba',
      waName: 'Gabriela Rocha',
      nameQuality: 'nombre_completo',
      label: 'nurture',
      status: 'dormant',
      score: 52,
      channel: 'telegram',
      lastContact: '2026-04-01T09:10:00',
      tags: [
        { category: 'intent', value: 'horario' },
        { category: 'objection', value: 'sin_tiempo' },
        { category: 'stage', value: 'dormant' }
      ],
      notes: 'Responder en franja nocturna, trabaja de día.',
      ltv: 150
    }
  ];

  const conversations = [
    {
      id: 'c-001',
      leadId: 'l-001',
      name: 'María Fernanda Rodríguez',
      status: 'open',
      inboxState: 'open',
      assignedTo: 'bot',
      botEnabled: true,
      channel: 'WA',
      unread: 2,
      tags: ['cliente', 'lead_caliente'],
      lastMessage: 'Perfecto, ya envié el comprobante.',
      time: '20:41',
      notes: ['Revisar disponibilidad para constelar nuevamente.'],
      messages: [
        { id: 'm-1', type: 'inbound', text: 'Hola, vi el taller en Facebook.', at: '19:10' },
        { id: 'm-2', type: 'outbound-bot', text: '¡Hola! Soy el asistente de Daniel. ¿Buscas constelar o participar?', at: '19:11' },
        { id: 'm-3', type: 'inbound', text: 'Constelar.', at: '19:13' },
        { id: 'm-4', type: 'outbound-bot', text: 'Perfecto. El cupo se confirma con 250 Bs. Te comparto QR.', at: '19:14' },
        { id: 'm-5', type: 'outbound-owner', text: 'Quedo atento a tu comprobante.', at: '19:15' },
        { id: 'm-6', type: 'note', text: 'Nota interna: Lead con alta probabilidad de cierre.', at: '19:16' }
      ]
    },
    {
      id: 'c-002',
      leadId: 'l-007',
      name: 'Pedro Ignacio Soria',
      status: 'pending',
      inboxState: 'pending',
      assignedTo: 'daniel',
      botEnabled: false,
      channel: 'WA',
      unread: 0,
      tags: ['avisar_prox', 'nurture'],
      lastMessage: 'Avísame cuando abran inscripciones de junio.',
      time: '18:06',
      notes: ['Mandar aviso automático cuando cambie a abierto.'],
      messages: [
        { id: 'm-7', type: 'inbound', text: 'Hola, ¿hay próximo taller?', at: '17:44' },
        { id: 'm-8', type: 'outbound-owner', text: 'Sí, junio. ¿Te reservo aviso prioritario?', at: '17:50' },
        { id: 'm-9', type: 'inbound', text: 'Sí, por favor.', at: '17:51' },
        { id: 'm-10', type: 'note', text: 'Lead etiquetado como avisar_prox.', at: '17:52' }
      ]
    },
    {
      id: 'c-003',
      leadId: 'l-004',
      name: 'Javier Ortiz Velasco',
      status: 'open',
      inboxState: 'open',
      assignedTo: 'bot',
      botEnabled: true,
      channel: 'WA',
      unread: 1,
      tags: ['new', 'lead_frio'],
      lastMessage: '¿También se puede pagar en el lugar?',
      time: '15:48',
      notes: [],
      messages: [
        { id: 'm-11', type: 'inbound', text: 'Buenas tardes, quisiera información.', at: '15:20' },
        { id: 'm-12', type: 'outbound-bot', text: 'Claro, tenemos modalidad constela y participa.', at: '15:21' },
        { id: 'm-13', type: 'inbound', text: '¿También se puede pagar en el lugar?', at: '15:48' }
      ]
    },
    {
      id: 'c-004',
      leadId: 'l-003',
      name: 'Ana Lucía Mérida',
      status: 'resolved',
      inboxState: 'resolved',
      assignedTo: 'bot',
      botEnabled: true,
      channel: 'TG',
      unread: 0,
      tags: ['nurture', 'duda'],
      lastMessage: 'Gracias, lo revisaré y te confirmo.',
      time: 'Ayer',
      notes: ['Programar follow-up día 3.'],
      messages: [
        { id: 'm-14', type: 'inbound', text: 'No sé si me animaré.', at: '09:20' },
        { id: 'm-15', type: 'outbound-bot', text: 'Si te ayuda, puedo enviarte un audio de orientación.', at: '09:21' },
        { id: 'm-16', type: 'inbound', text: 'Gracias, lo revisaré y te confirmo.', at: '09:22' }
      ]
    },
    {
      id: 'c-005',
      leadId: 'l-010',
      name: 'Paola Bernal',
      status: 'open',
      inboxState: 'open',
      assignedTo: 'daniel',
      botEnabled: false,
      channel: 'WA',
      unread: 3,
      tags: ['cliente', 'recurrente'],
      lastMessage: '¿Tienes cupo para mi hermana también?',
      time: '11:07',
      notes: ['Cliente VIP. Responder manual con prioridad.'],
      messages: [
        { id: 'm-17', type: 'inbound', text: 'Hola Dani, quiero reservar.', at: '10:56' },
        { id: 'm-18', type: 'outbound-owner', text: 'Perfecto Paola, te aparto cupo.', at: '10:58' },
        { id: 'm-19', type: 'inbound', text: '¿Tienes cupo para mi hermana también?', at: '11:07' }
      ]
    },
    {
      id: 'c-006',
      leadId: 'l-012',
      name: 'Carla Iturralde',
      status: 'pending',
      inboxState: 'pending',
      assignedTo: 'bot',
      botEnabled: true,
      channel: 'WA',
      unread: 0,
      tags: ['nurture'],
      lastMessage: 'Te escribo mañana cuando salga del trabajo.',
      time: '10:16',
      notes: [],
      messages: [
        { id: 'm-20', type: 'inbound', text: 'Me interesa participar.', at: '10:05' },
        { id: 'm-21', type: 'outbound-bot', text: 'Genial. La modalidad participar está en 150 Bs.', at: '10:06' },
        { id: 'm-22', type: 'inbound', text: 'Te escribo mañana cuando salga del trabajo.', at: '10:16' }
      ]
    },
    {
      id: 'c-007',
      leadId: 'l-014',
      name: 'Fernando Tórrez',
      status: 'open',
      inboxState: 'open',
      assignedTo: 'bot',
      botEnabled: true,
      channel: 'WA',
      unread: 1,
      tags: ['cliente_agenda', 'curioso'],
      lastMessage: '¿En qué consiste la modalidad participar?',
      time: '08:35',
      notes: [],
      messages: [
        { id: 'm-23', type: 'inbound', text: 'Hola, vengo de agenda.', at: '08:30' },
        { id: 'm-24', type: 'outbound-bot', text: 'Bienvenido. Participar es acompañar el proceso grupal.', at: '08:31' },
        { id: 'm-25', type: 'inbound', text: '¿En qué consiste la modalidad participar?', at: '08:35' }
      ]
    },
    {
      id: 'c-008',
      leadId: 'l-011',
      name: 'Renzo Gutiérrez',
      status: 'open',
      inboxState: 'open',
      assignedTo: 'bot',
      botEnabled: true,
      channel: 'WA',
      unread: 2,
      tags: ['new'],
      lastMessage: '¿Dónde queda exactamente el estudio?',
      time: '07:42',
      notes: [],
      messages: [
        { id: 'm-26', type: 'inbound', text: 'Buen día, ¿dónde será?', at: '07:38' },
        { id: 'm-27', type: 'outbound-bot', text: 'Será en Estudio Adhyatma Yoga, Cochabamba.', at: '07:39' },
        { id: 'm-28', type: 'inbound', text: '¿Dónde queda exactamente el estudio?', at: '07:42' }
      ]
    }
  ];

  const enrollments = [
    { id: 'e-001', workshopId: 'w-101', leadId: 'l-001', mode: 'constela', paymentStatus: 'paid', status: 'confirmed', attendance: 'present', amount: 250, enrolledAt: '2026-03-20' },
    { id: 'e-002', workshopId: 'w-101', leadId: 'l-002', mode: 'constela', paymentStatus: 'paid', status: 'attended', attendance: 'present', amount: 250, enrolledAt: '2026-03-21' },
    { id: 'e-003', workshopId: 'w-101', leadId: 'l-006', mode: 'participa', paymentStatus: 'paid', status: 'attended', attendance: 'present', amount: 150, enrolledAt: '2026-03-24' },
    { id: 'e-004', workshopId: 'w-101', leadId: 'l-010', mode: 'participa', paymentStatus: 'paid', status: 'attended', attendance: 'present', amount: 150, enrolledAt: '2026-03-25' },
    { id: 'e-005', workshopId: 'w-101', leadId: 'l-015', mode: 'participa', paymentStatus: 'partial', status: 'attended', attendance: 'absent', amount: 150, enrolledAt: '2026-03-26' },
    { id: 'e-006', workshopId: 'w-102', leadId: 'l-003', mode: 'participa', paymentStatus: 'unpaid', status: 'pending', attendance: 'pending', amount: 150, enrolledAt: '2026-04-10' },
    { id: 'e-007', workshopId: 'w-102', leadId: 'l-004', mode: 'participa', paymentStatus: 'partial', status: 'pending', attendance: 'pending', amount: 150, enrolledAt: '2026-04-14' },
    { id: 'e-008', workshopId: 'w-102', leadId: 'l-007', mode: 'participa', paymentStatus: 'unpaid', status: 'pending', attendance: 'pending', amount: 150, enrolledAt: '2026-04-09' },
    { id: 'e-009', workshopId: 'w-102', leadId: 'l-008', mode: 'constela', paymentStatus: 'paid', status: 'confirmed', attendance: 'pending', amount: 250, enrolledAt: '2026-04-11' },
    { id: 'e-010', workshopId: 'w-102', leadId: 'l-011', mode: 'participa', paymentStatus: 'unpaid', status: 'pending', attendance: 'pending', amount: 150, enrolledAt: '2026-04-15' },
    { id: 'e-011', workshopId: 'w-102', leadId: 'l-012', mode: 'participa', paymentStatus: 'unpaid', status: 'pending', attendance: 'pending', amount: 150, enrolledAt: '2026-04-13' },
    { id: 'e-012', workshopId: 'w-102', leadId: 'l-014', mode: 'constela', paymentStatus: 'paid', status: 'confirmed', attendance: 'pending', amount: 250, enrolledAt: '2026-04-12' }
  ];

  const transactions = [
    { id: 't-001', type: 'ingreso', category: 'taller', workshopId: 'w-101', leadId: 'l-001', amount: 250, date: '2026-03-20' },
    { id: 't-002', type: 'ingreso', category: 'taller', workshopId: 'w-101', leadId: 'l-002', amount: 250, date: '2026-03-21' },
    { id: 't-003', type: 'ingreso', category: 'taller', workshopId: 'w-101', leadId: 'l-006', amount: 150, date: '2026-03-24' },
    { id: 't-004', type: 'ingreso', category: 'taller', workshopId: 'w-101', leadId: 'l-010', amount: 150, date: '2026-03-25' },
    { id: 't-005', type: 'gasto', category: 'venue', workshopId: 'w-101', amount: 500, date: '2026-04-06' },
    { id: 't-006', type: 'gasto', category: 'coffee_break', workshopId: 'w-101', amount: 120, date: '2026-04-06' },
    { id: 't-007', type: 'gasto', category: 'publicidad', workshopId: 'w-101', amount: 300, date: '2026-04-05' },
    { id: 't-008', type: 'ingreso', category: 'taller', workshopId: 'w-102', leadId: 'l-008', amount: 250, date: '2026-04-11' },
    { id: 't-009', type: 'ingreso', category: 'taller', workshopId: 'w-102', leadId: 'l-014', amount: 250, date: '2026-04-12' },
    { id: 't-010', type: 'gasto', category: 'materiales', workshopId: 'w-102', amount: 70, date: '2026-04-13' }
  ];

  const activities = [
    { id: 'a-001', at: '2026-04-15 20:42', text: 'Nuevo mensaje de María Fernanda en Conversaciones', type: 'lead' },
    { id: 'a-002', at: '2026-04-15 19:50', text: 'Pago confirmado de 250 Bs. para Taller Mayo', type: 'finance' },
    { id: 'a-003', at: '2026-04-15 19:12', text: 'Inscripción creada para Renzo Gutiérrez', type: 'enrollment' },
    { id: 'a-004', at: '2026-04-15 18:30', text: 'Estado de conversación de Pedro actualizado a pending', type: 'conversation' },
    { id: 'a-005', at: '2026-04-15 17:48', text: 'Tag avisar_prox agregado a Ana Lucía Mérida', type: 'crm' }
  ];

  const nurtureQueue = [
    { id: 'n-001', leadId: 'l-003', when: '2026-04-18 10:00', step: 'día 3', action: 'Enviar contenido introductor sobre constelaciones' },
    { id: 'n-002', leadId: 'l-005', when: '2026-04-19 10:00', step: 'día 7', action: 'Recordatorio suave para próximo taller' },
    { id: 'n-003', leadId: 'l-012', when: '2026-04-16 10:00', step: 'día 3', action: 'Invitación con enfoque participación' }
  ];

  const flowNodes = [
    { id: 'fn-01', type: 'mensaje', title: 'Bienvenida', delay: 0, next: 'fn-02', text: 'Hola, gracias por escribir. ¿Es tu primera vez en constelaciones?' },
    { id: 'fn-02', type: 'ia', title: 'Exploración inicial', delay: 2, next: 'fn-03', text: 'Respuesta empática y pregunta de profundización' },
    { id: 'fn-03', type: 'keywords', title: 'Detección de tema', delay: 0, next: 'fn-04', text: 'Detecta familia/pareja/trabajo' },
    { id: 'fn-04', type: 'opciones', title: 'Modalidad', delay: 0, next: 'fn-05', text: 'Constelar o Participar' },
    { id: 'fn-05', type: 'captura', title: 'Datos personales', delay: 0, next: 'fn-06', text: 'Nombre completo y confirmación de teléfono' },
    { id: 'fn-06', type: 'accion', title: 'Enviar QR', delay: 1, next: 'fn-07', text: 'Selecciona slot según monto' },
    { id: 'fn-07', type: 'accion', title: 'Confirmación final', delay: 0, next: 'fin', text: 'Confirma inscripción y comparte datos del taller' }
  ];

  const activeSessions = [
    { leadId: 'l-004', name: 'Javier Ortiz Velasco', node: 'fn-04', since: '2026-04-15 15:48' },
    { leadId: 'l-011', name: 'Renzo Gutiérrez', node: 'fn-03', since: '2026-04-15 07:42' },
    { leadId: 'l-014', name: 'Fernando Tórrez', node: 'fn-03', since: '2026-04-15 08:35' }
  ];

  const settings = {
    nurtureHour: '10:00',
    massDelaySeconds: 2,
    silentWindowStart: '22:00',
    silentWindowEnd: '08:00',
    dormantThresholdHours: 48,
    textBufferSeconds: 1,
    circuitBreaker: false,
    amountParticipa: 150,
    amountConstela: 250,
    ocrDebug: false,
    notifications: {
      nuevoLead: true,
      pagoConfirmado: true,
      escalacion: true,
      nuevoMensaje: true
    }
  };

  const users = [
    { id: 'u-01', name: 'Daniel MacLean', role: 'owner', modules: ['crm', 'conversations', 'workshops', 'enrollments', 'finance', 'insights', 'chatbot', 'settings'] },
    { id: 'u-02', name: 'Mariela Vargas', role: 'staff', modules: ['workshops', 'enrollments'] },
    { id: 'u-03', name: 'Luis Pinto', role: 'staff', modules: ['crm', 'conversations', 'workshops'] }
  ];

  const insightSeries = {
    weekly: {
      labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5', 'Sem 6', 'Sem 7', 'Sem 8'],
      leads: [10, 12, 15, 13, 17, 14, 19, 21],
      conversions: [2, 3, 4, 3, 5, 4, 6, 7]
    },
    sources: [
      { source: 'Facebook', value: 42 },
      { source: 'Instagram', value: 28 },
      { source: 'Referido', value: 20 },
      { source: 'Directo', value: 10 }
    ],
    workshopHealth: [
      { workshop: 'Abril', paid: 17, partial: 3, pending: 1 },
      { workshop: 'Mayo', paid: 5, partial: 2, pending: 5 },
      { workshop: 'Junio', paid: 0, partial: 0, pending: 0 }
    ],
    flowDropoff: [
      { node: 'Bienvenida', drop: 6 },
      { node: 'Exploración', drop: 14 },
      { node: 'Modalidad', drop: 21 },
      { node: 'Pago', drop: 11 }
    ]
  };

  function currencyBs(value) {
    return `Bs. ${Number(value).toLocaleString('es-BO')}`;
  }

  function getColorByCategory(category) {
    if (category === 'intent') return 'blue';
    if (category === 'sentiment') return 'amber';
    if (category === 'objection') return 'rose';
    if (category === 'stage') return 'emerald';
    if (category === 'behavior') return 'purple';
    return 'cyan';
  }

  window.FlowKitData = {
    tags,
    workshops,
    leads,
    conversations,
    enrollments,
    transactions,
    activities,
    nurtureQueue,
    flowNodes,
    activeSessions,
    settings,
    users,
    insightSeries,
    currencyBs,
    getColorByCategory
  };
})();
