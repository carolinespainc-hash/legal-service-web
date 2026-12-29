/**
 * Legal Service Abogados y Asesores — Bilbao, Bizkaia
 * Modular static application: i18n (ES/EN/AR/FR + RTL), Navigation,
 * WhatsApp Pre-Consultation Modal, and LSSI-CE / GDPR Legal Modals.
 */

(function () {
  'use strict';

  const WHATSAPP_NUMBER = '34653149817';
  const SUPPORTED_LANGS = ['es', 'en', 'ar', 'fr'];
  const STORAGE_KEY = 'legal_service_lang';

  /* ------------------------------------------------------------------------
     Complete Translations Dictionary (ES, EN, AR, FR)
     ------------------------------------------------------------------------ */
  const TRANSLATIONS = {
    es: {
      dir: 'ltr',
      code: 'ES',
      meta_title: 'Legal Service Abogados y Asesores | Extranjería y Nacionalidad en Bilbao',
      meta_desc: 'Despacho jurídico especializado en extranjería, arraigo laboral, familiar, social y nacionalidad española en Bilbao (Abando). Atención en español, inglés, árabe y francés.',
      skip_link: 'Saltar al contenido principal',
      nav_aria: 'Navegación principal',
      menu_toggle_aria: 'Abrir o cerrar menú de navegación',
      lang_selector_aria: 'Seleccionar idioma',
      nav_home: 'Inicio',
      nav_specialties: 'Especialidades',
      nav_contact: 'Ubicación y Contacto',

      hero_eyebrow: 'Abando · Bilbao, Bizkaia',
      hero_title: 'Asesoría legal especializada en extranjería y nacionalidad en Bilbao',
      hero_subtitle: 'Rigor jurídico, trato cercano y defensa personalizada en procedimientos de arraigo, residencia y nacionalidad española. Le acompañamos en cada etapa con claridad y máxima confidencialidad.',
      hero_cta_primary: 'Consultar por WhatsApp',
      hero_cta_secondary: 'Ver especialidades',
      trust_location_label: 'Ubicación',
      trust_location_value: 'Autonomía Kalea, 40 · Bilbao',
      trust_languages_label: 'Atención Multilingüe',
      trust_languages_value: 'Español · English · العربية · Français',
      trust_direct_label: 'Contacto Directo',

      spec_eyebrow: 'Áreas de práctica',
      spec_title: 'Especialidades en Extranjería',
      spec_subtitle: 'Estudiamos cada expediente de forma individual conforme a la normativa española de extranjería vigente, priorizando la viabilidad real y la seguridad jurídica.',
      card1_title: 'Arraigo Laboral',
      card1_desc: 'Estudio de viabilidad y acreditación de relaciones laborales previas.',
      card2_title: 'Arraigo Familiar',
      card2_desc: 'Residencia rápida para progenitores de menores españoles o familiares de ciudadanos españoles/comunitarios.',
      card3_title: 'Arraigo Social y Formación',
      card3_desc: 'Gestión integral de contratos, informes de inserción social y residencia por estudios.',
      card4_title: 'Extranjería y Nacionalidad',
      card4_desc: 'Nacionalidad española por residencia, renovación de NIE/TIE, reagrupación familiar y recursos.',
      card_cta: 'Consultar este trámite',

      approach_eyebrow: 'Nuestro método',
      approach_title: 'Rigor técnico y acompañamiento real',
      pillar1_title: 'Análisis de viabilidad',
      pillar1_desc: 'Evaluamos su situación administrativa y la documentación disponible antes de iniciar cualquier presentación ante la Oficina de Extranjería.',
      pillar2_title: 'Preparación integral',
      pillar2_desc: 'Revisamos contratos, certificados, legalizaciones y formularios para minimizar requerimientos y evitar retrasos innecesarios.',
      pillar3_title: 'Seguimiento continuo',
      pillar3_desc: 'Mantenemos comunicación directa y transparente hasta la resolución definitiva, la toma de huellas o la interposición de recursos.',

      contact_eyebrow: 'Despacho en Bilbao',
      contact_title: 'Ubicación y Contacto',
      contact_subtitle: 'Le atendemos presencialmente en el centro de Abando o de forma ágil por teléfono y WhatsApp.',
      label_address: 'Dirección',
      label_phone: 'Teléfono / WhatsApp',
      label_email: 'Correo electrónico',
      label_hours: 'Horario de atención',
      value_hours: 'Lunes a Viernes de 09:30 a 14:00 y de 16:30 a 19:30',
      contact_cta_whatsapp: 'Enviar consulta por WhatsApp',
      contact_cta_call: 'Llamar al despacho',
      contact_note: 'Cita previa recomendada para garantizar una valoración dedicada y confidencial de su documentación.',
      map_title: 'Mapa de ubicación: Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia',
      map_open_external: 'Abrir en Google Maps',

      footer_desc: 'Asesoría jurídica especializada en derecho de extranjería y nacionalidad española en Bilbao, Bizkaia.',
      footer_nav_heading: 'Navegación',
      footer_contact_heading: 'Contacto',
      footer_hours_short: 'L–V: 09:30–14:00 | 16:30–19:30',
      footer_rights: 'Todos los derechos reservados.',
      footer_legal_aria: 'Documentos legales',

      fab_aria: 'Consultar por WhatsApp',
      fab_tooltip: '¿Le ayudamos? WhatsApp',

      modal_close_aria: 'Cerrar ventana',
      wa_modal_eyebrow: 'Consulta previa',
      wa_modal_title: 'Contactar por WhatsApp',
      wa_modal_intro: 'Complete estos datos breves para preparar su mensaje y agilizar la valoración inicial con nuestro equipo jurídico.',
      form_name_label: 'Nombre completo',
      form_name_placeholder: 'Ej.: María García López',
      form_phone_label: 'Teléfono de contacto',
      form_phone_placeholder: '+34 600 000 000',
      form_procedure_label: 'Trámite de interés',
      opt_arraigo_laboral: 'Arraigo Laboral',
      opt_arraigo_familiar: 'Arraigo Familiar',
      opt_arraigo_social: 'Arraigo Social / Formación',
      opt_nacionalidad: 'Nacionalidad Española',
      opt_renovacion_nie: 'Renovación NIE / TIE',
      opt_otro: 'Otro trámite',
      form_details_label: 'Breve explicación del caso',
      form_details_placeholder: 'Indique brevemente su situación actual o la duda principal...',
      form_consent_prefix: 'He leído y acepto la',
      form_consent_link: 'Política de Privacidad',
      form_consent_suffix: 'y consiento el envío de mis datos a través de WhatsApp.',
      form_submit: 'Continuar a WhatsApp',

      err_name_required: 'Por favor, indique su nombre completo.',
      err_phone_required: 'Por favor, indique un teléfono de contacto válido.',
      err_consent_required: 'Debe aceptar la Política de Privacidad y el envío por WhatsApp para continuar.',

      wa_ready_title: 'Su consulta está lista',
      wa_ready_text: 'Hemos preparado el mensaje con sus datos. Si WhatsApp no se abrió automáticamente, utilice el botón inferior.',
      wa_open_link_btn: 'Abrir chat en WhatsApp',
      wa_edit_btn: 'Modificar datos',

      wa_msg_greeting: 'Hola, Legal Service Abogados y Asesores. Deseo solicitar una consulta legal.',
      wa_msg_name: 'Nombre',
      wa_msg_phone: 'Teléfono',
      wa_msg_procedure: 'Trámite de interés',
      wa_msg_details: 'Explicación del caso',
      wa_msg_no_details: 'Sin detalles adicionales por el momento.',

      legal_modal_eyebrow: 'Información normativa · España / Bizkaia',
      legal_aviso_title: 'Aviso Legal',
      legal_privacidad_title: 'Política de Privacidad',
      legal_cookies_title: 'Política de Cookies',
      legal_close_btn: 'Cerrar'
    },

    en: {
      dir: 'ltr',
      code: 'EN',
      meta_title: 'Legal Service Abogados y Asesores | Immigration Law Firm in Bilbao',
      meta_desc: 'Law firm specializing in Spanish immigration law, labor, family and social residency (arraigo), NIE/TIE renewals and Spanish nationality in Bilbao (Abando).',
      skip_link: 'Skip to main content',
      nav_aria: 'Main navigation',
      menu_toggle_aria: 'Toggle navigation menu',
      lang_selector_aria: 'Select language',
      nav_home: 'Home',
      nav_specialties: 'Practice Areas',
      nav_contact: 'Location & Contact',

      hero_eyebrow: 'Abando · Bilbao, Bizkaia',
      hero_title: 'Specialized legal counsel in immigration and nationality law in Bilbao',
      hero_subtitle: 'Legal rigor, personal attention, and tailored representation in residency, arraigo, and Spanish nationality procedures. We guide you through every stage with clarity and strict confidentiality.',
      hero_cta_primary: 'Consult via WhatsApp',
      hero_cta_secondary: 'View practice areas',
      trust_location_label: 'Location',
      trust_location_value: 'Autonomía Kalea, 40 · Bilbao',
      trust_languages_label: 'Multilingual Service',
      trust_languages_value: 'Español · English · العربية · Français',
      trust_direct_label: 'Direct Line',

      spec_eyebrow: 'Practice areas',
      spec_title: 'Immigration Specialties',
      spec_subtitle: 'We assess every case individually under current Spanish immigration law, prioritizing real viability and legal certainty.',
      card1_title: 'Labor Residency (Arraigo Laboral)',
      card1_desc: 'Viability assessment and documentation of prior employment relationships in Spain.',
      card2_title: 'Family Residency (Arraigo Familiar)',
      card2_desc: 'Expedited residency for parents of Spanish minors or relatives of Spanish/EU citizens.',
      card3_title: 'Social & Training Residency',
      card3_desc: 'End-to-end management of employment contracts, social integration reports, and study residency.',
      card4_title: 'Immigration & Nationality',
      card4_desc: 'Spanish nationality by residency, NIE/TIE renewals, family reunification, and legal appeals.',
      card_cta: 'Inquire about this procedure',

      approach_eyebrow: 'Our method',
      approach_title: 'Technical rigor and dedicated support',
      pillar1_title: 'Viability assessment',
      pillar1_desc: 'We review your administrative status and available records before submitting any filing to the Immigration Office.',
      pillar2_title: 'Comprehensive preparation',
      pillar2_desc: 'We inspect contracts, certificates, legalizations, and forms to minimize official requests and prevent avoidable delays.',
      pillar3_title: 'Continuous follow-up',
      pillar3_desc: 'We maintain clear, direct communication through final resolution, fingerprinting appointments, or administrative appeals.',

      contact_eyebrow: 'Bilbao Office',
      contact_title: 'Location & Contact',
      contact_subtitle: 'Visit us in person in central Abando or reach us promptly by phone and WhatsApp.',
      label_address: 'Address',
      label_phone: 'Phone / WhatsApp',
      label_email: 'Email',
      label_hours: 'Office hours',
      value_hours: 'Monday to Friday, 09:30 to 14:00 and 16:30 to 19:30',
      contact_cta_whatsapp: 'Send inquiry via WhatsApp',
      contact_cta_call: 'Call the firm',
      contact_note: 'Appointments are recommended to ensure a dedicated and confidential review of your documents.',
      map_title: 'Location map: Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia',
      map_open_external: 'Open in Google Maps',

      footer_desc: 'Law firm specializing in Spanish immigration law and nationality proceedings in Bilbao, Bizkaia.',
      footer_nav_heading: 'Navigation',
      footer_contact_heading: 'Contact',
      footer_hours_short: 'Mon–Fri: 09:30–14:00 | 16:30–19:30',
      footer_rights: 'All rights reserved.',
      footer_legal_aria: 'Legal documents',

      fab_aria: 'Consult via WhatsApp',
      fab_tooltip: 'Need help? WhatsApp',

      modal_close_aria: 'Close window',
      wa_modal_eyebrow: 'Pre-consultation',
      wa_modal_title: 'Contact via WhatsApp',
      wa_modal_intro: 'Complete these brief details to prepare your message and streamline the initial review with our legal team.',
      form_name_label: 'Full name',
      form_name_placeholder: 'e.g., David Smith',
      form_phone_label: 'Contact phone',
      form_phone_placeholder: '+34 600 000 000',
      form_procedure_label: 'Procedure of interest',
      opt_arraigo_laboral: 'Labor Residency (Arraigo Laboral)',
      opt_arraigo_familiar: 'Family Residency (Arraigo Familiar)',
      opt_arraigo_social: 'Social / Training Residency',
      opt_nacionalidad: 'Spanish Nationality',
      opt_renovacion_nie: 'NIE / TIE Renewal',
      opt_otro: 'Other procedure',
      form_details_label: 'Brief summary of your case',
      form_details_placeholder: 'Briefly describe your current situation or main question...',
      form_consent_prefix: 'I have read and accept the',
      form_consent_link: 'Privacy Policy',
      form_consent_suffix: 'and consent to submitting my details via WhatsApp.',
      form_submit: 'Continue to WhatsApp',

      err_name_required: 'Please enter your full name.',
      err_phone_required: 'Please enter a valid contact phone number.',
      err_consent_required: 'You must accept the Privacy Policy and WhatsApp submission to continue.',

      wa_ready_title: 'Your inquiry is ready',
      wa_ready_text: 'We have prepared your message with your details. If WhatsApp did not open automatically, please use the button below.',
      wa_open_link_btn: 'Open chat in WhatsApp',
      wa_edit_btn: 'Edit details',

      wa_msg_greeting: 'Hello, Legal Service Abogados y Asesores. I would like to request a legal consultation.',
      wa_msg_name: 'Name',
      wa_msg_phone: 'Phone',
      wa_msg_procedure: 'Procedure of interest',
      wa_msg_details: 'Case summary',
      wa_msg_no_details: 'No additional details at this time.',

      legal_modal_eyebrow: 'Regulatory information · Spain / Bizkaia',
      legal_aviso_title: 'Legal Notice',
      legal_privacidad_title: 'Privacy Policy',
      legal_cookies_title: 'Cookies Policy',
      legal_close_btn: 'Close'
    },

    ar: {
      dir: 'rtl',
      code: 'AR',
      meta_title: 'Legal Service Abogados y Asesores | استشارات قانونية للهجرة والجنسية في بلباو',
      meta_desc: 'مكتب محاماة متخصص في قوانين الهجرة والإقامة (أرايغو العمالي، العائلي، الاجتماعي والتكويني) والجنسية الإسبانية في بلباو (أباندو). خدمة باللغات الإسبانية والإنجليزية والعربية والفرنسية.',
      skip_link: 'الانتقال إلى المحتوى الرئيسي',
      nav_aria: 'التنقل الرئيسي',
      menu_toggle_aria: 'فتح أو إغلاق القائمة',
      lang_selector_aria: 'اختيار اللغة',
      nav_home: 'الرئيسية',
      nav_specialties: 'التخصصات',
      nav_contact: 'الموقع والتواصل',

      hero_eyebrow: 'أباندو · بلباو، بيسكايا',
      hero_title: 'استشارات قانونية متخصصة في شؤون الهجرة والجنسية في بلباو',
      hero_subtitle: 'دقة قانونية، تعامل إنساني قريب ودفاع مخصص في إجراءات الإقامة بأنواعها والجنسية الإسبانية. نرافقكم في كل مرحلة بوضوح وسرية تامة.',
      hero_cta_primary: 'استشارة عبر واتساب',
      hero_cta_secondary: 'استعراض التخصصات',
      trust_location_label: 'الموقع',
      trust_location_value: 'Autonomía Kalea, 40 · بلباو',
      trust_languages_label: 'خدمة متعددة اللغات',
      trust_languages_value: 'Español · English · العربية · Français',
      trust_direct_label: 'التواصل المباشر',

      spec_eyebrow: 'مجالات الممارسة',
      spec_title: 'تخصصات قانون الهجرة والأجانب',
      spec_subtitle: 'ندرس كل ملف بشكل فردي وفقاً لقانون الهجرة الإسباني الساري، مع إعطاء الأولوية للجدوى القانونية والأمان الإجرائي.',
      card1_title: 'إقامة العمل (Arraigo Laboral)',
      card1_desc: 'دراسة الجدوى القانونية وإثبات علاقات العمل السابقة داخل إسبانيا.',
      card2_title: 'الإقامة العائلية (Arraigo Familiar)',
      card2_desc: 'إقامة سريعة لأولياء أمور القاصرين الإسبان أو أقارب المواطنين الإسبان ومواطني الاتحاد الأوروبي.',
      card3_title: 'الإقامة الاجتماعية والتكوينية',
      card3_desc: 'إدارة متكاملة لعقود العمل، تقارير الاندماج الاجتماعي والإقامة لغرض الدراسة أو التكوين.',
      card4_title: 'الهجرة والجنسية الإسبانية',
      card4_desc: 'الجنسية الإسبانية عن طريق الإقامة، تجديد بطاقات NIE/TIE، لم الشمل العائلي وتقديم الطعون.',
      card_cta: 'استشارة حول هذا الإجراء',

      approach_eyebrow: 'منهجية عملنا',
      approach_title: 'صرامة مهنية ومرافقة قانونية مستمرة',
      pillar1_title: 'تحليل الجدوى القانونية',
      pillar1_desc: 'نقيّم وضعكم الإداري والوثائق المتوفرة قبل تقديم أي طلب أمام مكتب الهجرة والأجانب.',
      pillar2_title: 'إعداد متكامل للملف',
      pillar2_desc: 'نراجع العقود والشهادات والتصديقات والنماذج لتقليل الإشعارات وتفادي التأخيرات غير الضرورية.',
      pillar3_title: 'متابعة مستمرة حتى القرار',
      pillar3_desc: 'نحافظ على تواصل مباشر وشفاف معكم حتى صدور القرار النهائي، أخذ البصمات أو تقديم الطعون القانونية.',

      contact_eyebrow: 'المكتب في بلباو',
      contact_title: 'الموقع والتواصل',
      contact_subtitle: 'نستقبلكم حضورياً في قلب حي أباندو أو نتواصل معكم بسرعة عبر الهاتف وواتساب.',
      label_address: 'العنوان',
      label_phone: 'الهاتف / واتساب',
      label_email: 'البريد الإلكتروني',
      label_hours: 'أوقات العمل',
      value_hours: 'من الاثنين إلى الجمعة: 09:30 إلى 14:00 ومن 16:30 إلى 19:30',
      contact_cta_whatsapp: 'إرسال استشارة عبر واتساب',
      contact_cta_call: 'الاتصال بالمكتب',
      contact_note: 'يُنصح بحجز موعد مسبق لضمان مراجعة دقيقة وسرية لجميع مستنداتكم.',
      map_title: 'خريطة الموقع: Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia',
      map_open_external: 'الفتح في خرائط جوجل',

      footer_desc: 'مكتب محاماة واستشارات قانونية متخصص في قوانين الهجرة والجنسية الإسبانية في بلباو، بيسكايا.',
      footer_nav_heading: 'روابط سريعة',
      footer_contact_heading: 'بيانات التواصل',
      footer_hours_short: 'الإثنين–الجمعة: 09:30–14:00 | 16:30–19:30',
      footer_rights: 'جميع الحقوق محفوظة.',
      footer_legal_aria: 'الوثائق القانونية',

      fab_aria: 'استشارة عبر واتساب',
      fab_tooltip: 'هل تحتاج مساعدة؟ واتساب',

      modal_close_aria: 'إغلاق النافذة',
      wa_modal_eyebrow: 'استشارة أولية',
      wa_modal_title: 'التواصل عبر واتساب',
      wa_modal_intro: 'يرجى تعبئة هذه البيانات الموجزة لتجهيز رسالتكم وتسريع التقييم الأولي مع فريقنا القانوني.',
      form_name_label: 'الاسم الكامل',
      form_name_placeholder: 'مثال: أحمد بن علي',
      form_phone_label: 'رقم الهاتف للتواصل',
      form_phone_placeholder: '+34 600 000 000',
      form_procedure_label: 'الإجراء المطلوب',
      opt_arraigo_laboral: 'إقامة العمل (Arraigo Laboral)',
      opt_arraigo_familiar: 'الإقامة العائلية (Arraigo Familiar)',
      opt_arraigo_social: 'الإقامة الاجتماعية / التكوينية',
      opt_nacionalidad: 'الجنسية الإسبانية',
      opt_renovacion_nie: 'تجديد NIE / TIE',
      opt_otro: 'إجراء آخر',
      form_details_label: 'شرح موجز للحالة',
      form_details_placeholder: 'اذكر باختصار وضعك القانوني الحالي أو سؤالك الرئيسي...',
      form_consent_prefix: 'لقد قرأت وأوافق على',
      form_consent_link: 'سياسة الخصوصية',
      form_consent_suffix: 'وأوافق على إرسال بياناتي عبر تطبيق واتساب.',
      form_submit: 'المتابعة إلى واتساب',

      err_name_required: 'يرجى إدخال الاسم الكامل.',
      err_phone_required: 'يرجى إدخال رقم هاتف صحيح للتواصل.',
      err_consent_required: 'يجب الموافقة على سياسة الخصوصية وإرسال البيانات عبر واتساب للمتابعة.',

      wa_ready_title: 'استشارتكم جاهزة للإرسال',
      wa_ready_text: 'لقد قمنا بتجهيز الرسالة ببياناتكم. إذا لم يفتح تطبيق واتساب تلقائياً، يرجى استخدام الزر أدناه.',
      wa_open_link_btn: 'فتح المحادثة في واتساب',
      wa_edit_btn: 'تعديل البيانات',

      wa_msg_greeting: 'مرحباً مكتب Legal Service Abogados y Asesores، أرغب في طلب استشارة قانونية.',
      wa_msg_name: 'الاسم',
      wa_msg_phone: 'الهاتف',
      wa_msg_procedure: 'الإجراء المطلوب',
      wa_msg_details: 'شرح الحالة',
      wa_msg_no_details: 'لا توجد تفاصيل إضافية في الوقت الحالي.',

      legal_modal_eyebrow: 'معلومات تنظيمية · إسبانيا / بيسكايا',
      legal_aviso_title: 'الإشعار القانوني',
      legal_privacidad_title: 'سياسة الخصوصية',
      legal_cookies_title: 'سياسة ملفات تعريف الارتباط',
      legal_close_btn: 'إغلاق'
    },

    fr: {
      dir: 'ltr',
      code: 'FR',
      meta_title: 'Legal Service Abogados y Asesores | Droit des étrangers à Bilbao',
      meta_desc: 'Cabinet juridique spécialisé en droit des étrangers, régularisation (arraigo), renouvellement NIE/TIE et nationalité espagnole à Bilbao (Abando).',
      skip_link: 'Aller au contenu principal',
      nav_aria: 'Navigation principale',
      menu_toggle_aria: 'Ouvrir ou fermer le menu',
      lang_selector_aria: 'Choisir la langue',
      nav_home: 'Accueil',
      nav_specialties: 'Spécialités',
      nav_contact: 'Localisation et Contact',

      hero_eyebrow: 'Abando · Bilbao, Bizkaia',
      hero_title: 'Conseil juridique spécialisé en droit des étrangers et nationalité à Bilbao',
      hero_subtitle: 'Rigueur juridique, écoute humaine et accompagnement sur mesure dans vos démarches d’arraigo, de titre de séjour et de nationalité espagnole, en toute confidentialité.',
      hero_cta_primary: 'Consulter sur WhatsApp',
      hero_cta_secondary: 'Voir nos spécialités',
      trust_location_label: 'Adresse',
      trust_location_value: 'Autonomía Kalea, 40 · Bilbao',
      trust_languages_label: 'Accueil Multilingue',
      trust_languages_value: 'Español · English · العربية · Français',
      trust_direct_label: 'Ligne Directe',

      spec_eyebrow: 'Domaines d’intervention',
      spec_title: 'Spécialités en Droit des Étrangers',
      spec_subtitle: 'Chaque dossier est étudié individuellement selon la réglementation espagnole en vigueur, en privilégiant la viabilité réelle et la sécurité juridique.',
      card1_title: 'Arraigo Laboral',
      card1_desc: 'Étude de faisabilité et justificatifs des relations de travail antérieures en Espagne.',
      card2_title: 'Arraigo Familiar',
      card2_desc: 'Résidence rapide pour parents de mineurs espagnols ou proches de citoyens espagnols ou européens.',
      card3_title: 'Arraigo Social et Formation',
      card3_desc: 'Gestion complète des contrats de travail, rapports d’insertion sociale et séjours d’études.',
      card4_title: 'Immigration et Nationalité',
      card4_desc: 'Nationalité espagnole par résidence, renouvellement NIE/TIE, regroupement familial et recours.',
      card_cta: 'Consulter pour cette démarche',

      approach_eyebrow: 'Notre méthode',
      approach_title: 'Rigueur technique et suivi attentif',
      pillar1_title: 'Étude de faisabilité',
      pillar1_desc: 'Nous analysons votre situation administrative et vos justificatifs avant tout dépôt auprès de l’Office des étrangers.',
      pillar2_title: 'Préparation complète',
      pillar2_desc: 'Nous vérifions contrats, certificats, légalisations et formulaires afin de limiter les demandes complémentaires et délais inutiles.',
      pillar3_title: 'Suivi continu',
      pillar3_desc: 'Nous assurons une communication claire et directe jusqu’à la décision finale, la prise d’empreintes ou les recours.',

      contact_eyebrow: 'Cabinet à Bilbao',
      contact_title: 'Localisation et Contact',
      contact_subtitle: 'Nous vous recevons au cœur d’Abando ou répondons rapidement par téléphone et WhatsApp.',
      label_address: 'Adresse',
      label_phone: 'Téléphone / WhatsApp',
      label_email: 'E-mail',
      label_hours: 'Horaires d’ouverture',
      value_hours: 'Du lundi au vendredi de 09h30 à 14h00 et de 16h30 à 19h30',
      contact_cta_whatsapp: 'Envoyer une demande WhatsApp',
      contact_cta_call: 'Appeler le cabinet',
      contact_note: 'Rendez-vous recommandé afin de garantir une étude attentive et confidentielle de vos documents.',
      map_title: 'Carte de localisation : Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia',
      map_open_external: 'Ouvrir dans Google Maps',

      footer_desc: 'Cabinet juridique spécialisé en droit des étrangers et nationalité espagnole à Bilbao, Bizkaia.',
      footer_nav_heading: 'Navigation',
      footer_contact_heading: 'Contact',
      footer_hours_short: 'Lun–Ven : 09:30–14:00 | 16:30–19:30',
      footer_rights: 'Tous droits réservés.',
      footer_legal_aria: 'Mentions légales',

      fab_aria: 'Consulter sur WhatsApp',
      fab_tooltip: 'Besoin d’aide ? WhatsApp',

      modal_close_aria: 'Fermer la fenêtre',
      wa_modal_eyebrow: 'Demande préalable',
      wa_modal_title: 'Contacter par WhatsApp',
      wa_modal_intro: 'Complétez ces informations succinctes pour préparer votre message et faciliter l’analyse initiale par notre équipe juridique.',
      form_name_label: 'Nom complet',
      form_name_placeholder: 'Ex. : Claire Moreau',
      form_phone_label: 'Téléphone de contact',
      form_phone_placeholder: '+34 600 000 000',
      form_procedure_label: 'Démarche souhaitée',
      opt_arraigo_laboral: 'Arraigo Laboral',
      opt_arraigo_familiar: 'Arraigo Familiar',
      opt_arraigo_social: 'Arraigo Social / Formation',
      opt_nacionalidad: 'Nationalité Espagnole',
      opt_renovacion_nie: 'Renouvellement NIE / TIE',
      opt_otro: 'Autre démarche',
      form_details_label: 'Brève explication du dossier',
      form_details_placeholder: 'Décrivez brièvement votre situation actuelle ou votre question principale...',
      form_consent_prefix: 'J’ai lu et j’accepte la',
      form_consent_link: 'Politique de Confidentialité',
      form_consent_suffix: 'et j’accepte l’envoi de mes données via WhatsApp.',
      form_submit: 'Continuer vers WhatsApp',

      err_name_required: 'Veuillez renseigner votre nom complet.',
      err_phone_required: 'Veuillez renseigner un numéro de téléphone valide.',
      err_consent_required: 'Vous devez accepter la Politique de Confidentialité et l’envoi via WhatsApp pour continuer.',

      wa_ready_title: 'Votre demande est prête',
      wa_ready_text: 'Nous avons préparé le message avec vos informations. Si WhatsApp ne s’est pas ouvert automatiquement, utilisez le bouton ci-dessous.',
      wa_open_link_btn: 'Ouvrir la discussion WhatsApp',
      wa_edit_btn: 'Modifier les informations',

      wa_msg_greeting: 'Bonjour Legal Service Abogados y Asesores. Je souhaite demander une consultation juridique.',
      wa_msg_name: 'Nom',
      wa_msg_phone: 'Téléphone',
      wa_msg_procedure: 'Démarche souhaitée',
      wa_msg_details: 'Présentation du dossier',
      wa_msg_no_details: 'Aucun détail supplémentaire pour le moment.',

      legal_modal_eyebrow: 'Informations réglementaires · Espagne / Bizkaia',
      legal_aviso_title: 'Mentions Légales',
      legal_privacidad_title: 'Politique de Confidentialité',
      legal_cookies_title: 'Politique de Cookies',
      legal_close_btn: 'Fermer'
    }
  };

  /* ------------------------------------------------------------------------
     Legal Documents (LSSI-CE & RGPD Spain / Bizkaia) in 4 Languages
     ------------------------------------------------------------------------ */
  const LEGAL_DOCS = {
    es: {
      aviso: `
        <div class="legal-highlight-box">
          <strong>Legal Service Abogados y Asesores</strong> — Información general conforme a la Ley 34/2002 (LSSI-CE) y normativa de la abogacía española.
        </div>
        <h3>1. Datos identificativos de la titular</h3>
        <ul>
          <li><strong>Titular:</strong> <span class="legal-placeholder">[Nombre/Razón Social]</span></li>
          <li><strong>NIF / CIF:</strong> <span class="legal-placeholder">[NIF/CIF]</span></li>
          <li><strong>Domicilio profesional:</strong> Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia (España)</li>
          <li><strong>Teléfono / WhatsApp:</strong> <span dir="ltr">+34 653 149 817</span></li>
          <li><strong>Correo electrónico:</strong> <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a></li>
          <li><strong>Colegiación:</strong> Abogada colegiada en el Ilustre Colegio de la Abogacía de Bizkaia (ICAB)</li>
        </ul>
        <h3>2. Objeto y carácter informativo</h3>
        <p>El presente sitio web tiene como finalidad facilitar información corporativa sobre los servicios jurídicos en materia de extranjería y nacionalidad prestados por Legal Service Abogados y Asesores en Bilbao. Los contenidos mostrados no constituyen asesoramiento legal vinculante ni sustituyen la valoración individual de una abogada colegiada.</p>
        <h3>3. Propiedad intelectual e industrial</h3>
        <p>Todos los contenidos de esta web (textos, diseño gráfico, logotipo vectorial, código fuente y estructura) pertenecen a su titular o cuentan con licencia legítima. Queda prohibida su reproducción, distribución o modificación sin autorización expresa.</p>
        <h3>4. Limitación de responsabilidad y comunicaciones</h3>
        <p>La titular no se responsabiliza de eventuales interrupciones técnicas, fallos en redes de terceros ni de la información contenida en enlaces externos (como Google Maps o WhatsApp). El envío de consultas a través del formulario previo no genera por sí mismo relación abogada-cliente hasta la confirmación expresa de encargo profesional.</p>
        <h3>5. Legislación aplicable y jurisdicción</h3>
        <p>El presente Aviso Legal se rige íntegramente por la legislación española. Para la resolución de cualquier controversia relacionada con el uso de este sitio web, las partes se someten expresamente a los <strong>Juzgados y Tribunales de Bilbao (Bizkaia)</strong>, salvo que la normativa imperativa de consumidores disponga otro fuero.</p>
      `,
      privacidad: `
        <div class="legal-highlight-box">
          Tratamiento de datos conforme al Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).
        </div>
        <h3>1. Responsable del tratamiento</h3>
        <ul>
          <li><strong>Identidad:</strong> <span class="legal-placeholder">[Nombre/Razón Social]</span> — Legal Service Abogados y Asesores</li>
          <li><strong>NIF / CIF:</strong> <span class="legal-placeholder">[NIF/CIF]</span></li>
          <li><strong>Dirección:</strong> Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia</li>
          <li><strong>Teléfono:</strong> <span dir="ltr">+34 653 149 817</span></li>
          <li><strong>Correo electrónico:</strong> <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a></li>
          <li><strong>Colegio profesional:</strong> Abogada colegiada en el Ilustre Colegio de la Abogacía de Bizkaia (ICAB)</li>
        </ul>
        <h3>2. Finalidad y legitimación</h3>
        <p>Los datos facilitados voluntariamente en el formulario previo de contacto (nombre, teléfono, trámite de interés y descripción de la consulta) se tratan exclusivamente para atender su solicitud de información jurídica y concertar, en su caso, una cita o encargo profesional. La base jurídica es el <strong>consentimiento expreso</strong> del interesado (art. 6.1.a RGPD) y, cuando proceda, la aplicación de medidas precontractuales (art. 6.1.b RGPD).</p>
        <h3>3. Comunicaciones a través de WhatsApp (Meta Platforms)</h3>
        <p>Esta página web <strong>no almacena sus datos en bases de datos propias del servidor</strong>. Al pulsar en «Continuar a WhatsApp», la información se incorpora en un mensaje que usted envía voluntariamente mediante el servicio <strong>WhatsApp (Meta Platforms Ireland Ltd. / Meta Platforms, Inc.)</strong>. Tenga en cuenta que el uso de WhatsApp puede implicar transferencias internacionales de datos sujetas a las políticas de privacidad y garantías de Meta Platforms. Si prefiere no utilizar WhatsApp, puede contactar por teléfono en el <span dir="ltr">+34 653 149 817</span>, por correo electrónico en <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a> o presencialmente en nuestro despacho.</p>
        <h3>4. Conservación de datos</h3>
        <p>Los datos se conservarán únicamente durante el tiempo necesario para gestionar su consulta o mantener la relación profesional, y posteriormente durante los plazos legalmente exigidos para atender posibles responsabilidades profesionales.</p>
        <h3>5. Derechos del interesado y AEPD</h3>
        <p>Puede ejercer en cualquier momento sus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad enviando una solicitud a <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a> o a la dirección postal Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia. Asimismo, si considera vulnerados sus derechos de protección de datos, puede presentar una reclamación ante la <strong>Agencia Española de Protección de Datos (AEPD)</strong> a través de <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" dir="ltr">www.aepd.es</a>.</p>
        <h3>6. Jurisdicción</h3>
        <p>Para cualquier cuestión litigiosa derivada del tratamiento de datos vinculado a este portal serán competentes los <strong>Juzgados y Tribunales de Bilbao (Bizkaia)</strong>.</p>
      `,
      cookies: `
        <div class="legal-highlight-box">
          Información sobre el uso de cookies y tecnologías de almacenamiento local conforme al artículo 22.2 de la LSSI-CE y las guías de la AEPD.
        </div>
        <h3>1. ¿Qué son las cookies?</h3>
        <p>Las cookies y tecnologías similares son pequeños archivos o registros que se almacenan en su navegador para recordar preferencias básicas de navegación o garantizar el funcionamiento técnico de una página web.</p>
        <h3>2. Tecnologías utilizadas en este sitio web</h3>
        <p>Esta web estática <strong>no utiliza cookies propias publicitarias, analíticas ni de elaboración de perfiles</strong>. Únicamente emplea:</p>
        <ul>
          <li><strong>Almacenamiento local técnico (localStorage):</strong> Se guarda su preferencia de idioma (ES, EN, AR o FR) para mantener la interfaz y la dirección de lectura (LTR/RTL) al regresar a la página.</li>
          <li><strong>Servicios de terceros integrados:</strong> El mapa interactivo cargado mediante <em>Google Maps</em> y la carga de tipografías desde <em>Google Fonts</em> pueden generar cookies técnicas o solicitudes de red gestionadas directamente por Google LLC conforme a su propia política de privacidad.</li>
          <li><strong>Enlaces externos a WhatsApp (Meta Platforms):</strong> Al decidir abrir un chat en WhatsApp, se accede a una plataforma externa regida por sus propias condiciones y cookies.</li>
        </ul>
        <h3>3. Cómo gestionar o eliminar cookies</h3>
        <p>Usted puede bloquear, restringir o eliminar las cookies y el almacenamiento local en cualquier momento desde la configuración de su navegador (Chrome, Firefox, Safari, Edge o equivalentes). Tenga en cuenta que deshabilitar el almacenamiento local únicamente hará que el idioma de la web vuelva a Español por defecto en la siguiente visita.</p>
        <h3>4. Contacto y autoridad de control</h3>
        <p>Para cualquier duda sobre esta Política de Cookies, puede contactar con <span class="legal-placeholder">[Nombre/Razón Social]</span> (<span class="legal-placeholder">[NIF/CIF]</span>), abogada colegiada en el Ilustre Colegio de la Abogacía de Bizkaia (ICAB), en Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia, teléfono <span dir="ltr">+34 653 149 817</span> o correo <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a>. Más información en la AEPD (<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" dir="ltr">www.aepd.es</a>). Jurisdicción aplicable: <strong>Juzgados y Tribunales de Bilbao (Bizkaia)</strong>.</p>
      `
    },

    en: {
      aviso: `
        <div class="legal-highlight-box">
          <strong>Legal Service Abogados y Asesores</strong> — General information pursuant to Spanish Law 34/2002 (LSSI-CE) and regulations governing the legal profession in Spain.
        </div>
        <h3>1. Identifying information</h3>
        <ul>
          <li><strong>Owner:</strong> <span class="legal-placeholder">[Nombre/Razón Social]</span></li>
          <li><strong>Tax ID (NIF / CIF):</strong> <span class="legal-placeholder">[NIF/CIF]</span></li>
          <li><strong>Office address:</strong> Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia (Spain)</li>
          <li><strong>Phone / WhatsApp:</strong> <span dir="ltr">+34 653 149 817</span></li>
          <li><strong>Email:</strong> <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a></li>
          <li><strong>Bar Association:</strong> Admitted lawyer, Ilustre Colegio de la Abogacía de Bizkaia (ICAB)</li>
        </ul>
        <h3>2. Purpose and informational nature</h3>
        <p>This website provides corporate information regarding immigration and Spanish nationality legal services offered by Legal Service Abogados y Asesores in Bilbao. Its contents do not constitute binding legal advice and do not replace an individualized assessment by a licensed attorney.</p>
        <h3>3. Intellectual property</h3>
        <p>All content on this website (texts, graphic design, vector logo, source code, and structure) is owned by the firm or properly licensed. Reproduction, distribution, or modification without express permission is prohibited.</p>
        <h3>4. Liability and communications</h3>
        <p>The firm is not liable for temporary technical interruptions, third-party network failures, or content on external services (such as Google Maps or WhatsApp). Submitting the pre-consultation form does not establish an attorney-client relationship until expressly confirmed in writing.</p>
        <h3>5. Governing law and jurisdiction</h3>
        <p>This Legal Notice is governed by Spanish law. Any dispute arising from the use of this website shall be submitted exclusively to the <strong>Courts and Tribunals of Bilbao (Bizkaia)</strong>, unless mandatory consumer protection regulations establish otherwise.</p>
      `,
      privacidad: `
        <div class="legal-highlight-box">
          Data processing in accordance with Regulation (EU) 2016/679 (GDPR) and Spanish Organic Law 3/2018 (LOPDGDD).
        </div>
        <h3>1. Data controller</h3>
        <ul>
          <li><strong>Entity:</strong> <span class="legal-placeholder">[Nombre/Razón Social]</span> — Legal Service Abogados y Asesores</li>
          <li><strong>NIF / CIF:</strong> <span class="legal-placeholder">[NIF/CIF]</span></li>
          <li><strong>Address:</strong> Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia</li>
          <li><strong>Phone:</strong> <span dir="ltr">+34 653 149 817</span></li>
          <li><strong>Email:</strong> <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a></li>
          <li><strong>Bar Association:</strong> Admitted lawyer, Ilustre Colegio de la Abogacía de Bizkaia (ICAB)</li>
        </ul>
        <h3>2. Purpose and legal basis</h3>
        <p>Data voluntarily provided in the pre-consultation form (name, phone number, procedure of interest, and case summary) is processed solely to handle your inquiry and arrange an appointment or engagement. The legal basis is your <strong>explicit consent</strong> (Art. 6.1.a GDPR) and, where applicable, pre-contractual measures (Art. 6.1.b GDPR).</p>
        <h3>3. Communications via WhatsApp (Meta Platforms)</h3>
        <p>This static website <strong>does not store your form submissions on its own server database</strong>. When you click “Continue to WhatsApp”, your details populate a message that you voluntarily send through <strong>WhatsApp (Meta Platforms Ireland Ltd. / Meta Platforms, Inc.)</strong>. Please note that using WhatsApp may involve international data transfers subject to Meta Platforms' privacy terms and safeguards. If you prefer not to use WhatsApp, you may call <span dir="ltr">+34 653 149 817</span>, email <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a>, or visit our office in person.</p>
        <h3>4. Data retention</h3>
        <p>Personal data is retained only as long as necessary to address your inquiry or maintain the professional relationship, and subsequently for the statutory limitation periods required by law.</p>
        <h3>5. Your rights and AEPD</h3>
        <p>You may exercise your rights of access, rectification, erasure, objection, restriction, and portability by writing to <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a> or Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia. You also have the right to lodge a complaint with the <strong>Spanish Data Protection Agency (AEPD)</strong> at <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" dir="ltr">www.aepd.es</a>.</p>
        <h3>6. Jurisdiction</h3>
        <p>Any legal dispute related to data processing under this website falls under the jurisdiction of the <strong>Courts and Tribunals of Bilbao (Bizkaia)</strong>.</p>
      `,
      cookies: `
        <div class="legal-highlight-box">
          Information regarding cookies and local storage pursuant to Article 22.2 of Spain's LSSI-CE and AEPD guidelines.
        </div>
        <h3>1. What are cookies?</h3>
        <p>Cookies and similar technologies are small files or browser entries used to remember basic preferences or ensure the technical operation of a website.</p>
        <h3>2. Technologies used on this website</h3>
        <p>This site <strong>does not use first-party advertising, analytics, or profiling cookies</strong>. It only relies on:</p>
        <ul>
          <li><strong>Technical local storage (localStorage):</strong> Remembers your chosen language (ES, EN, AR, or FR) and text direction (LTR/RTL) across visits.</li>
          <li><strong>Embedded third-party services:</strong> The embedded <em>Google Maps</em> iframe and <em>Google Fonts</em> may set technical cookies or trigger network requests governed directly by Google LLC’s privacy policy.</li>
          <li><strong>External WhatsApp link (Meta Platforms):</strong> Choosing to open a WhatsApp chat takes you to an external platform governed by its own terms and cookies.</li>
        </ul>
        <h3>3. Managing cookies</h3>
        <p>You may restrict, block, or delete cookies and local storage at any time via your browser settings. Disabling local storage simply resets the interface language to Spanish on your next visit.</p>
        <h3>4. Contact and supervisory authority</h3>
        <p>For questions about this policy, contact <span class="legal-placeholder">[Nombre/Razón Social]</span> (<span class="legal-placeholder">[NIF/CIF]</span>), admitted lawyer at the Ilustre Colegio de la Abogacía de Bizkaia (ICAB), at Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia, phone <span dir="ltr">+34 653 149 817</span>, or <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a>. Supervisory authority: AEPD (<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" dir="ltr">www.aepd.es</a>). Jurisdiction: <strong>Courts and Tribunals of Bilbao (Bizkaia)</strong>.</p>
      `
    },

    ar: {
      aviso: `
        <div class="legal-highlight-box">
          <strong>Legal Service Abogados y Asesores</strong> — معلومات عامة وفقاً للقانون الإسباني رقم 34/2002 (LSSI-CE) ولوائح تنظيم مهنة المحاماة في إسبانيا.
        </div>
        <h3>1. بيانات هوية مالكة الموقع</h3>
        <ul>
          <li><strong>المالكة / الشركة:</strong> <span class="legal-placeholder">[Nombre/Razón Social]</span></li>
          <li><strong>الرقم الضريبي (NIF / CIF):</strong> <span class="legal-placeholder">[NIF/CIF]</span></li>
          <li><strong>العنوان المهني:</strong> Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia (إسبانيا)</li>
          <li><strong>الهاتف / واتساب:</strong> <span dir="ltr">+34 653 149 817</span></li>
          <li><strong>البريد الإلكتروني:</strong> <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a></li>
          <li><strong>الانتساب النقابي:</strong> محامية مقيدة في نقابة المحامين ببيسكايا — Ilustre Colegio de la Abogacía de Bizkaia (ICAB)</li>
        </ul>
        <h3>2. الغرض والطابع الإعلامي</h3>
        <p>يهدف هذا الموقع إلى تقديم معلومات تعريفية حول الخدمات القانونية في مجال الهجرة والجنسية التي يقدمها مكتب Legal Service Abogados y Asesores في بلباو. لا تُعد المعلومات الواردة هنا استشارة قانونية ملزمة ولا تغني عن دراسة الملف الفردي من قِبل محامية مقيدة.</p>
        <h3>3. الملكية الفكرية</h3>
        <p>تعود جميع محتويات هذا الموقع (النصوص، التصميم، الشعار المتجهي، الشيفرة البرمجية والهيكل) إلى مالكته أو تخضع لتراخيص قانونية. يُحظر نسخها أو توزيعها أو تعديلها دون إذن صريح.</p>
        <h3>4. حدود المسؤولية والتواصل</h3>
        <p>لا تتحمل المالكة أي مسؤولية عن الانقطاعات التقنية المؤقتة أو أعطال شبكات الأطراف الثالثة أو محتوى الروابط الخارجية (مثل خرائط جوجل وواتساب). لا يُنشئ إرسال النموذج الأولي علاقة محامية-عميل إلا بعد التأكيد الصريح وقبول التكليف المهني.</p>
        <h3>5. القانون الواجب التطبيق والاختصاص القضائي</h3>
        <p>يخضع هذا الإشعار القانوني للقانون الإسباني. وتُحال أي نزاعات تتعلق باستخدام هذا الموقع حصرياً إلى <strong>محاكم وهيئات القضاء في بلباو (بيسكايا) — Juzgados y Tribunales de Bilbao (Bizkaia)</strong>، ما لم تنص قواعد حماية المستهلك الإلزامية على خلاف ذلك.</p>
      `,
      privacidad: `
        <div class="legal-highlight-box">
          تُعالج البيانات الشخصية وفقاً للائحة الأوروبية لحماية البيانات (RGPD 2016/679) والقانون العضوي الإسباني رقم 3/2018 (LOPDGDD).
        </div>
        <h3>1. المسؤولة عن معالجة البيانات</h3>
        <ul>
          <li><strong>الهوية:</strong> <span class="legal-placeholder">[Nombre/Razón Social]</span> — Legal Service Abogados y Asesores</li>
          <li><strong>الرقم الضريبي (NIF / CIF):</strong> <span class="legal-placeholder">[NIF/CIF]</span></li>
          <li><strong>العنوان:</strong> Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia</li>
          <li><strong>الهاتف:</strong> <span dir="ltr">+34 653 149 817</span></li>
          <li><strong>البريد الإلكتروني:</strong> <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a></li>
          <li><strong>النقابة المهنية:</strong> محامية مقيدة في Ilustre Colegio de la Abogacía de Bizkaia (ICAB)</li>
        </ul>
        <h3>2. الغرض والأساس القانوني</h3>
        <p>تُعالج البيانات المقدمة طوعاً عبر النموذج الأولي (الاسم، الهاتف، الإجراء المطلوب ووصف الحالة) حصرياً للرد على استفساركم وتحديد موعد أو اتفاق مهني عند الاقتضاء. ويتمثل الأساس القانوني في <strong>الموافقة الصريحة</strong> للمعني بالأمر (المادة 6.1.a من RGPD) أو الإجراءات السابقة للتعاقد (المادة 6.1.b).</p>
        <h3>3. التواصل عبر تطبيق واتساب (Meta Platforms)</h3>
        <p>هذا الموقع الثابت <strong>لا يقوم بتخزين بياناتكم في قواعد بيانات خاصة على الخادم</strong>. عند الضغط على «المتابعة إلى واتساب»، تُدرج بياناتكم في رسالة ترسلونها طوعاً عبر خدمة <strong>WhatsApp (Meta Platforms)</strong>. يُرجى العلم بأن استخدام واتساب قد ينطوي على نقل دولي للبيانات يخضع لسياسات الخصوصية وضمانات Meta Platforms. وفي حال عدم رغبتكم في استخدام واتساب، يمكنكم الاتصال هاتفياً على <span dir="ltr">+34 653 149 817</span> أو المراسلة عبر <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a> أو زيارة المكتب حضورياً.</p>
        <h3>4. مدة الاحتفاظ بالبيانات</h3>
        <p>يُحتفظ بالبيانات فقط للمدة اللازمة لمعالجة الاستشارة أو العلاقة المهنية، وبعد ذلك خلال المدد القانونية المقررة للالتزامات المهنية.</p>
        <h3>5. حقوق أصحاب البيانات والوكالة الإسبانية لحماية البيانات (AEPD)</h3>
        <p>يمكنكم ممارسة حقوقكم في الوصول والتصحيح والمحو والاعتراض وتقييد المعالجة ونقل البيانات عبر مراسلة <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a> أو العنوان Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia. كما يمكنكم تقديم شكوى أمام <strong>الوكالة الإسبانية لحماية البيانات (AEPD)</strong> عبر الموقع الرسمي <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" dir="ltr">www.aepd.es</a>.</p>
        <h3>6. الاختصاص القضائي</h3>
        <p>تختص <strong>محاكم بلباو (بيسكايا) — Juzgados y Tribunales de Bilbao (Bizkaia)</strong> بالنظر في أي نزاع يتعلق بمعالجة البيانات عبر هذا الموقع.</p>
      `,
      cookies: `
        <div class="legal-highlight-box">
          معلومات حول استخدام ملفات تعريف الارتباط والتخزين المحلي وفقاً للمادة 22.2 من قانون LSSI-CE وإرشادات AEPD.
        </div>
        <h3>1. ما هي ملفات تعريف الارتباط؟</h3>
        <p>هي ملفات أو سجلات صغيرة تُحفظ في المتصفح لتذكر التفضيلات الأساسية أو لضمان التشغيل التقني السليم للموقع.</p>
        <h3>2. التقنيات المستخدمة في هذا الموقع</h3>
        <p><strong>لا يستخدم هذا الموقع ملفات تعريف ارتباط إعلانية أو تحليلية أو لتتبع المستخدمين</strong>. ويقتصر على:</p>
        <ul>
          <li><strong>التخزين المحلي التقني (localStorage):</strong> لحفظ اللغة المختارة (ES أو EN أو AR أو FR) واتجاه القراءة (LTR/RTL) في الزيارات اللاحقة.</li>
          <li><strong>خدمات الأطراف الثالثة المدمجة:</strong> خريطة <em>Google Maps</em> التفاعلية وخطوط <em>Google Fonts</em> التي قد تعتمد ملفات تقنية تخضع مباشرة لسياسة خصوصية شركة Google LLC.</li>
          <li><strong>الروابط الخارجية لواتساب (Meta Platforms):</strong> عند فتح محادثة واتساب، تنتقلون إلى منصة خارجية تخضع لشروطها وملفاتها الخاصة.</li>
        </ul>
        <h3>3. كيفية إدارة ملفات تعريف الارتباط</h3>
        <p>يمكنكم تقييد أو حذف ملفات تعريف الارتباط والتخزين المحلي في أي وقت من إعدادات المتصفح. لن يؤدي حذف التخزين المحلي إلا إلى إعادة لغة الموقع إلى الإسبانية افتراضياً عند الزيارة التالية.</p>
        <h3>4. التواصل والجهة الرقابية</h3>
        <p>لأي استفسار، يمكن التواصل مع <span class="legal-placeholder">[Nombre/Razón Social]</span> (<span class="legal-placeholder">[NIF/CIF]</span>)، محامية مقيدة في نقابة المحامين ببيسكايا (ICAB)، على العنوان Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia، أو هاتف <span dir="ltr">+34 653 149 817</span> أو البريد الإلكتروني <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a>. لمزيد من المعلومات: <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" dir="ltr">www.aepd.es</a>. الاختصاص القضائي: <strong>محاكم بلباو (بيسكايا)</strong>.</p>
      `
    },

    fr: {
      aviso: `
        <div class="legal-highlight-box">
          <strong>Legal Service Abogados y Asesores</strong> — Informations générales conformément à la loi espagnole 34/2002 (LSSI-CE) et à la réglementation de la profession d’avocat en Espagne.
        </div>
        <h3>1. Mentions d’identification de la titulaire</h3>
        <ul>
          <li><strong>Titulaire :</strong> <span class="legal-placeholder">[Nombre/Razón Social]</span></li>
          <li><strong>Identifiant fiscal (NIF / CIF) :</strong> <span class="legal-placeholder">[NIF/CIF]</span></li>
          <li><strong>Adresse professionnelle :</strong> Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia (Espagne)</li>
          <li><strong>Téléphone / WhatsApp :</strong> <span dir="ltr">+34 653 149 817</span></li>
          <li><strong>E-mail :</strong> <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a></li>
          <li><strong>Barreau :</strong> Avocate inscrite à l’Ilustre Colegio de la Abogacía de Bizkaia (ICAB)</li>
        </ul>
        <h3>2. Objet et caractère informatif</h3>
        <p>Ce site a pour objet de présenter les services juridiques en droit des étrangers et nationalité proposés par Legal Service Abogados y Asesores à Bilbao. Les contenus publiés ne constituent pas un conseil juridique contraignant et ne remplacent pas l’analyse individualisée d’une avocate inscrite au barreau.</p>
        <h3>3. Propriété intellectuelle</h3>
        <p>Tous les contenus de ce site (textes, design graphique, logo vectoriel, code source et structure) appartiennent à sa titulaire ou font l’objet d’une licence régulière. Toute reproduction ou modification sans autorisation expresse est interdite.</p>
        <h3>4. Responsabilité et communications</h3>
        <p>La titulaire décline toute responsabilité en cas d’interruption technique, de défaillance de réseaux tiers ou du contenu de liens externes (Google Maps, WhatsApp). L’envoi du formulaire préalable ne crée pas en soi de relation avocate-client avant confirmation expresse d’un mandat.</p>
        <h3>5. Droit applicable et juridiction</h3>
        <p>Les présentes mentions légales sont régies par le droit espagnol. Tout litige relatif à l’utilisation de ce site relève de la compétence exclusive des <strong>Juzgados y Tribunales de Bilbao (Bizkaia)</strong>, sauf disposition impérative contraire en matière de consommation.</p>
      `,
      privacidad: `
        <div class="legal-highlight-box">
          Traitement des données conformément au Règlement (UE) 2016/679 (RGPD) et à la loi organique espagnole 3/2018 (LOPDGDD).
        </div>
        <h3>1. Responsable du traitement</h3>
        <ul>
          <li><strong>Identité :</strong> <span class="legal-placeholder">[Nombre/Razón Social]</span> — Legal Service Abogados y Asesores</li>
          <li><strong>NIF / CIF :</strong> <span class="legal-placeholder">[NIF/CIF]</span></li>
          <li><strong>Adresse :</strong> Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia</li>
          <li><strong>Téléphone :</strong> <span dir="ltr">+34 653 149 817</span></li>
          <li><strong>E-mail :</strong> <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a></li>
          <li><strong>Barreau :</strong> Avocate inscrite à l’Ilustre Colegio de la Abogacía de Bizkaia (ICAB)</li>
        </ul>
        <h3>2. Finalité et base légale</h3>
        <p>Les données communiquées volontairement via le formulaire préalable (nom, téléphone, démarche souhaitée et résumé) sont traitées exclusivement pour répondre à votre demande et convenir, le cas échéant, d’un rendez-vous ou d’un mandat professionnel. La base légale est votre <strong>consentement exprès</strong> (art. 6.1.a RGPD) et, le cas échéant, l’exécution de mesures précontractuelles (art. 6.1.b RGPD).</p>
        <h3>3. Communications via WhatsApp (Meta Platforms)</h3>
        <p>Ce site statique <strong>n’enregistre pas vos données dans une base de données propre sur le serveur</strong>. En cliquant sur « Continuer vers WhatsApp », vos informations sont intégrées à un message que vous envoyez volontairement via <strong>WhatsApp (Meta Platforms Ireland Ltd. / Meta Platforms, Inc.)</strong>. L’utilisation de WhatsApp peut impliquer des transferts internationaux de données régis par les garanties et politiques de Meta Platforms. Si vous préférez ne pas utiliser WhatsApp, vous pouvez nous joindre au <span dir="ltr">+34 653 149 817</span>, par e-mail à <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a> ou vous rendre au cabinet.</p>
        <h3>4. Conservation des données</h3>
        <p>Les données sont conservées uniquement pendant la durée nécessaire au traitement de votre demande ou de la relation professionnelle, puis durant les délais légaux applicables.</p>
        <h3>5. Vos droits et l’AEPD</h3>
        <p>Vous pouvez exercer vos droits d’accès, de rectification, d’effacement, d’opposition, de limitation et de portabilité auprès de <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a> ou à Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia. Vous pouvez également saisir l’<strong>Agence espagnole de protection des données (AEPD)</strong> via <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" dir="ltr">www.aepd.es</a>.</p>
        <h3>6. Juridiction</h3>
        <p>Tout différend relatif au traitement des données lié à ce portail relève des <strong>Juzgados y Tribunales de Bilbao (Bizkaia)</strong>.</p>
      `,
      cookies: `
        <div class="legal-highlight-box">
          Informations sur l’utilisation des cookies et du stockage local conformément à l’article 22.2 de la LSSI-CE et aux recommandations de l’AEPD.
        </div>
        <h3>1. Qu’est-ce qu’un cookie ?</h3>
        <p>Les cookies et technologies similaires sont de petits fichiers stockés dans votre navigateur afin de mémoriser vos préférences essentielles ou d’assurer le fonctionnement technique du site.</p>
        <h3>2. Technologies utilisées sur ce site</h3>
        <p>Ce site <strong>n’utilise aucun cookie publicitaire, analytique ou de profilage</strong>. Il emploie uniquement :</p>
        <ul>
          <li><strong>Stockage local technique (localStorage) :</strong> Conserve votre choix de langue (ES, EN, AR ou FR) et le sens de lecture (LTR/RTL) lors de vos visites suivantes.</li>
          <li><strong>Services tiers intégrés :</strong> La carte interactive <em>Google Maps</em> et les polices <em>Google Fonts</em> peuvent déposer des cookies techniques ou effectuer des requêtes régies directement par la politique de confidentialité de Google LLC.</li>
          <li><strong>Liens externes vers WhatsApp (Meta Platforms) :</strong> Ouvrir une discussion WhatsApp redirige vers une plateforme externe régie par ses propres conditions et cookies.</li>
        </ul>
        <h3>3. Gérer ou supprimer les cookies</h3>
        <p>Vous pouvez bloquer, restreindre ou supprimer les cookies et le stockage local à tout moment depuis les paramètres de votre navigateur. Désactiver le stockage local réinitialisera simplement la langue par défaut sur l’espagnol lors de la prochaine visite.</p>
        <h3>4. Contact et autorité de contrôle</h3>
        <p>Pour toute question, contactez <span class="legal-placeholder">[Nombre/Razón Social]</span> (<span class="legal-placeholder">[NIF/CIF]</span>), avocate inscrite à l’Ilustre Colegio de la Abogacía de Bizkaia (ICAB), à Autonomía Kalea, 40, Abando, 48010 Bilbao, Bizkaia, téléphone <span dir="ltr">+34 653 149 817</span> ou e-mail <a href="mailto:legallexabogados@gmail.com" dir="ltr">legallexabogados@gmail.com</a>. Autorité compétente : AEPD (<a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" dir="ltr">www.aepd.es</a>). Juridiction : <strong>Juzgados y Tribunales de Bilbao (Bizkaia)</strong>.</p>
      `
    }
  };

  /* ------------------------------------------------------------------------
     State & DOM References
     ------------------------------------------------------------------------ */
  let currentLang = getInitialLanguage();
  let currentLegalTab = 'aviso';
  let lastFocusedElement = null;

  const dom = {
    html: document.documentElement,
    body: document.body,
    header: document.getElementById('site-header'),
    metaDesc: document.querySelector('meta[name="description"]'),

    // Language switcher
    langSwitcher: document.getElementById('lang-switcher'),
    langTrigger: document.getElementById('lang-trigger'),
    langCurrent: document.getElementById('lang-current'),
    langMenu: document.getElementById('lang-menu'),
    langOptions: document.querySelectorAll('[data-lang-btn]'),

    // Mobile nav
    navToggle: document.getElementById('nav-toggle'),
    mainNav: document.getElementById('main-nav'),
    navLinks: document.querySelectorAll('.nav-link'),

    // WhatsApp modal
    waModal: document.getElementById('whatsapp-modal'),
    waForm: document.getElementById('whatsapp-form'),
    waModalIntro: document.getElementById('wa-modal-intro'),
    waSuccess: document.getElementById('wa-success'),
    waPreview: document.getElementById('wa-preview'),
    waDirectLink: document.getElementById('wa-direct-link'),
    waEditBtn: document.getElementById('wa-edit-btn'),
    waName: document.getElementById('wa-name'),
    waPhone: document.getElementById('wa-phone'),
    waProcedure: document.getElementById('wa-procedure'),
    waDetails: document.getElementById('wa-details'),
    waConsent: document.getElementById('wa-consent'),
    errName: document.getElementById('err-wa-name'),
    errPhone: document.getElementById('err-wa-phone'),
    errConsent: document.getElementById('err-wa-consent'),

    // Legal modal
    legalModal: document.getElementById('legal-modal'),
    legalTitle: document.getElementById('legal-modal-title'),
    legalContent: document.getElementById('legal-content'),
    legalTabs: document.querySelectorAll('[data-legal-tab]'),

    yearEl: document.getElementById('current-year')
  };

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function getInitialLanguage() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        return saved;
      }
    } catch (_) {
      // Ignore storage access restrictions
    }
    return 'es';
  }

  function persistLanguage(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage access restrictions
    }
  }

  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
    return dict[key] !== undefined ? dict[key] : TRANSLATIONS.es[key] || '';
  }

  /* ------------------------------------------------------------------------
     Internationalization (i18n) & RTL Switching
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    currentLang = lang;
    persistLanguage(lang);

    const dict = TRANSLATIONS[lang];
    dom.html.lang = lang;
    dom.html.dir = dict.dir;
    document.title = dict.meta_title;

    if (dom.metaDesc) {
      dom.metaDesc.setAttribute('content', dict.meta_desc);
    }

    // Update current language indicator
    dom.langCurrent.textContent = dict.code;
    dom.langOptions.forEach((btn) => {
      const isSelected = btn.getAttribute('data-lang-btn') === lang;
      btn.classList.toggle('is-active', isSelected);
      const optionEl = btn.closest('[role="option"]');
      if (optionEl) {
        optionEl.setAttribute('aria-selected', String(isSelected));
      }
    });

    // Translate textContent elements
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    // Translate placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key] !== undefined) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    // Translate aria-labels
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key] !== undefined) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    // Translate iframe titles
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (dict[key] !== undefined) {
        el.setAttribute('title', dict[key]);
      }
    });

    // Re-render active legal modal content if open or initialized
    renderLegalDocument(currentLegalTab);

    // Clear stale validation text so it matches current language if re-triggered
    clearFormErrors();

    // Update WhatsApp confirmation preview text if currently visible
    if (!dom.waSuccess.hidden) {
      const payload = buildWhatsAppPayload();
      dom.waPreview.textContent = payload.message;
      dom.waDirectLink.setAttribute('href', payload.url);
    }
  }

  /* ------------------------------------------------------------------------
     Language Dropdown Controls
     ------------------------------------------------------------------------ */
  function openLangMenu() {
    dom.langMenu.hidden = false;
    dom.langTrigger.setAttribute('aria-expanded', 'true');
  }

  function closeLangMenu() {
    dom.langMenu.hidden = true;
    dom.langTrigger.setAttribute('aria-expanded', 'false');
  }

  dom.langTrigger.addEventListener('click', (event) => {
    event.stopPropagation();
    if (dom.langMenu.hidden) {
      openLangMenu();
    } else {
      closeLangMenu();
    }
  });

  dom.langOptions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedLang = btn.getAttribute('data-lang-btn');
      applyLanguage(selectedLang);
      closeLangMenu();
    });
  });

  document.addEventListener('click', (event) => {
    if (!dom.langSwitcher.contains(event.target)) {
      closeLangMenu();
    }
  });

  /* ------------------------------------------------------------------------
     Mobile Navigation & Sticky Header Behavior
     ------------------------------------------------------------------------ */
  function closeMobileNav() {
    dom.mainNav.classList.remove('is-open');
    dom.navToggle.setAttribute('aria-expanded', 'false');
  }

  dom.navToggle.addEventListener('click', () => {
    const isOpen = dom.mainNav.classList.toggle('is-open');
    dom.navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  dom.navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileNav();
    });
  });

  window.addEventListener(
    'scroll',
    () => {
      dom.header.classList.toggle('is-scrolled', window.scrollY > 12);
    },
    { passive: true }
  );

  // Highlight active section in navigation
  if ('IntersectionObserver' in window) {
    const sectionMap = [
      { id: 'inicio', href: '#inicio' },
      { id: 'especialidades', href: '#especialidades' },
      { id: 'ubicacion', href: '#ubicacion' }
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const match = sectionMap.find((s) => s.id === entry.target.id);
            if (!match) return;
            dom.navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === match.href);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    sectionMap.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Accessible Modal Helpers
     ------------------------------------------------------------------------ */
  function openModal(modalEl, triggerEl) {
    if (!modalEl) return;
    lastFocusedElement = triggerEl || document.activeElement;
    modalEl.hidden = false;
    dom.body.classList.add('modal-open');

    const firstFocusable = modalEl.querySelector('button, input, select, textarea, a[href]');
    if (firstFocusable) {
      window.requestAnimationFrame(() => firstFocusable.focus());
    }
  }

  function closeModal(modalEl) {
    if (!modalEl || modalEl.hidden) return;
    modalEl.hidden = true;

    const anyOpen = !dom.waModal.hidden || !dom.legalModal.hidden;
    if (!anyOpen) {
      dom.body.classList.remove('modal-open');
    }

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function' && !anyOpen) {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-close-modal');
      const target = document.getElementById(id);
      closeModal(target);
    });
  });

  [dom.waModal, dom.legalModal].forEach((backdrop) => {
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) {
        closeModal(backdrop);
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!dom.langMenu.hidden) {
      closeLangMenu();
      return;
    }
    if (!dom.legalModal.hidden) {
      closeModal(dom.legalModal);
      return;
    }
    if (!dom.waModal.hidden) {
      closeModal(dom.waModal);
      return;
    }
    if (dom.mainNav.classList.contains('is-open')) {
      closeMobileNav();
    }
  });

  /* ------------------------------------------------------------------------
     WhatsApp Pre-Consultation Modal & Link Builder
     ------------------------------------------------------------------------ */
  function clearFormErrors() {
    dom.errName.textContent = '';
    dom.errPhone.textContent = '';
    dom.errConsent.textContent = '';
    dom.waName.classList.remove('is-invalid');
    dom.waPhone.classList.remove('is-invalid');
  }

  function showFormView() {
    dom.waForm.hidden = false;
    dom.waModalIntro.hidden = false;
    dom.waSuccess.hidden = true;
  }

  function getSelectedProcedureLabel() {
    const selectedOption = dom.waProcedure.options[dom.waProcedure.selectedIndex];
    return selectedOption ? selectedOption.textContent.trim() : dom.waProcedure.value;
  }

  function buildWhatsAppPayload() {
    const name = dom.waName.value.trim();
    const phone = dom.waPhone.value.trim();
    const procedure = getSelectedProcedureLabel();
    const details = dom.waDetails.value.trim() || t('wa_msg_no_details');

    const lines = [
      t('wa_msg_greeting'),
      '',
      `${t('wa_msg_name')}: ${name}`,
      `${t('wa_msg_phone')}: ${phone}`,
      `${t('wa_msg_procedure')}: ${procedure}`,
      `${t('wa_msg_details')}: ${details}`
    ];

    const message = lines.join('\n');
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    return { message, url };
  }

  function validateForm() {
    clearFormErrors();
    let valid = true;
    let firstInvalid = null;

    const nameVal = dom.waName.value.trim();
    if (nameVal.length < 2) {
      dom.errName.textContent = t('err_name_required');
      dom.waName.classList.add('is-invalid');
      valid = false;
      firstInvalid = firstInvalid || dom.waName;
    }

    const phoneVal = dom.waPhone.value.trim();
    const digitCount = phoneVal.replace(/\D/g, '').length;
    if (!phoneVal || digitCount < 6) {
      dom.errPhone.textContent = t('err_phone_required');
      dom.waPhone.classList.add('is-invalid');
      valid = false;
      firstInvalid = firstInvalid || dom.waPhone;
    }

    if (!dom.waConsent.checked) {
      dom.errConsent.textContent = t('err_consent_required');
      valid = false;
      firstInvalid = firstInvalid || dom.waConsent;
    }

    if (firstInvalid) {
      firstInvalid.focus();
    }

    return valid;
  }

  document.querySelectorAll('[data-open-whatsapp]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const presetProcedure = trigger.getAttribute('data-procedure');
      if (presetProcedure && dom.waProcedure.querySelector(`option[value="${presetProcedure}"]`)) {
        dom.waProcedure.value = presetProcedure;
      }
      showFormView();
      clearFormErrors();
      openModal(dom.waModal, trigger);
    });
  });

  dom.waForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    const { message, url } = buildWhatsAppPayload();
    dom.waPreview.textContent = message;
    dom.waDirectLink.setAttribute('href', url);

    // Reveal confirmation view with direct clickable wa.me link
    dom.waForm.hidden = true;
    dom.waModalIntro.hidden = true;
    dom.waSuccess.hidden = false;

    // Attempt to open WhatsApp in a new tab
    window.open(url, '_blank', 'noopener,noreferrer');

    window.requestAnimationFrame(() => dom.waDirectLink.focus());
  });

  dom.waEditBtn.addEventListener('click', () => {
    showFormView();
    dom.waName.focus();
  });

  // Live error clearing on user input
  dom.waName.addEventListener('input', () => {
    if (dom.waName.value.trim().length >= 2) {
      dom.errName.textContent = '';
      dom.waName.classList.remove('is-invalid');
    }
  });

  dom.waPhone.addEventListener('input', () => {
    if (dom.waPhone.value.replace(/\D/g, '').length >= 6) {
      dom.errPhone.textContent = '';
      dom.waPhone.classList.remove('is-invalid');
    }
  });

  dom.waConsent.addEventListener('change', () => {
    if (dom.waConsent.checked) {
      dom.errConsent.textContent = '';
    }
  });

  /* ------------------------------------------------------------------------
     Legal Documents Modal (LSSI-CE / RGPD)
     ------------------------------------------------------------------------ */
  function renderLegalDocument(docKey) {
    const validKey = ['aviso', 'privacidad', 'cookies'].includes(docKey) ? docKey : 'aviso';
    currentLegalTab = validKey;

    const titleMap = {
      aviso: 'legal_aviso_title',
      privacidad: 'legal_privacidad_title',
      cookies: 'legal_cookies_title'
    };

    dom.legalTitle.textContent = t(titleMap[validKey]);
    dom.legalContent.innerHTML = LEGAL_DOCS[currentLang][validKey];
    dom.legalContent.scrollTop = 0;

    dom.legalTabs.forEach((tab) => {
      const isSelected = tab.getAttribute('data-legal-tab') === validKey;
      tab.classList.toggle('is-active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });
  }

  document.querySelectorAll('[data-open-legal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const docKey = btn.getAttribute('data-open-legal');
      renderLegalDocument(docKey);
      openModal(dom.legalModal, btn);
    });
  });

  dom.legalTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const docKey = tab.getAttribute('data-legal-tab');
      renderLegalDocument(docKey);
    });
  });

  /* ------------------------------------------------------------------------
     Initialize Application
     ------------------------------------------------------------------------ */
  if (dom.yearEl) {
    dom.yearEl.textContent = String(new Date().getFullYear());
  }

  applyLanguage(currentLang);
})();
