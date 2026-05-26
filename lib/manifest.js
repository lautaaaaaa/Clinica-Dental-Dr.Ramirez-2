/* ==========================================================
   lib/manifest.js — Site data for Clínica Dental Dr. Ramírez
   ========================================================== */
(function () {
  "use strict";
  window.__DR__ = {
    name:      "Clínica Dental Dr. Ramón A. Ramírez Otero",
    doctor:    "Dr. Ramón A. Ramírez Otero, DMD",
    specialty: "Odontología General · Atención Pediátrica",
    tagline:   "Tu sonrisa merece el mejor cuidado.",
    address:   "1 Av. Gilberto Concepción de Gracia, Urb. Sierra Bayamón",
    city:      "Bayamón, Puerto Rico 00961",
    phone1:    "(787) 269-8822",
    phone2:    "(787) 780-4726",
    whatsapp:  "https://wa.me/17872698822",
    facebook:  "https://www.facebook.com/profile.php?id=100063784456569",
    gmaps:     "https://maps.app.goo.gl/ZAQT39XFA5yT1WgTA",
    hours: [
      { day: "Lunes – Viernes", time: "8:00 AM – 5:00 PM", open: true },
      { day: "Sábado",          time: "9:00 AM – 12:00 PM", open: true },
      { day: "Domingo",         time: "Cerrado",            open: false }
    ],
    services: [
      { icon: "🦷", title: "Odontología General",  desc: "Diagnóstico y tratamiento integral para toda la familia, desde la primera visita." },
      { icon: "✨", title: "Higiene Dental",        desc: "Limpiezas profesionales y educación preventiva para mantener tu sonrisa saludable." },
      { icon: "🧒", title: "Odontopediatría",       desc: "Atención especializada y gentil para que los niños amen ir al dentista." },
      { icon: "🔧", title: "Restauraciones",        desc: "Empastes y tratamientos que devuelven la función y estética a tus dientes." },
      { icon: "🩺", title: "Extracciones",          desc: "Procedimientos seguros y cómodos con la mayor delicadeza posible." },
      { icon: "💳", title: "Acepta Medicaid",       desc: "Facilitamos el acceso al cuidado dental para toda la comunidad. Consulta por elegibilidad." }
    ],
    testimonials: [
      { name: "María G.",   initials: "MG", color: "#4A90D9", rating: 5, date: "hace 2 meses",  text: "Excelente servicio desde que entras hasta que sales. Empatía, amabilidad y compromiso con los pacientes." },
      { name: "Carlos R.",  initials: "CR", color: "#27AE60", rating: 5, date: "hace 4 meses",  text: "Llevo alrededor de 15 años atendiéndome con el Dr. Ramírez y no tengo queja alguna. Toda mi familia se atiende en su clínica." },
      { name: "Ana L.",     initials: "AL", color: "#E74C3C", rating: 5, date: "hace 6 meses",  text: "Muy buena experiencia, amabilidad, servicio, limpieza y credibilidad. Profesionalismo del médico y el personal." }
    ],
    stats: [
      { value: 15, suffix: "+", label: "Años de trayectoria" },
      { value: 98, suffix: "%", label: "Pacientes satisfechos" },
      { value: 4,  suffix: ".9 ★", label: "en Google Reviews" }
    ]
  };
})();
