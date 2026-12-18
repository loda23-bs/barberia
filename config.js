// Configuración compartida — Barbería (Slaris)
const SUPABASE_URL = "https://zjqkllhnwaxeznskyvok.supabase.co";
const SUPABASE_KEY = "sb_publishable_qxicgEPIwS7hlVfJD7YbCQ_l2ulIa9R";
const TZ = "America/Mexico_City";
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

// ---- Fechas (siempre en hora de CDMX) ----
const fFecha = (d, o = {}) => { const s = new Date(d).toLocaleDateString("es-MX", { timeZone: TZ, weekday: "long", day: "numeric", month: "long", ...o }); return s.charAt(0).toUpperCase() + s.slice(1); };
const fCorta = (d) => new Date(d).toLocaleDateString("es-MX", { timeZone: TZ, weekday: "short", day: "numeric", month: "short" });
const fHora = (d) => new Date(d).toLocaleTimeString("es-MX", { timeZone: TZ, hour: "numeric", minute: "2-digit", hour12: true });
const diaISO = (d) => new Date(d).toLocaleDateString("en-CA", { timeZone: TZ }); // YYYY-MM-DD en CDMX
const ahoraCDMX = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false })
    .formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { dow: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), hm: `${p.hour === "24" ? "00" : p.hour}:${p.minute}` };
};
const h12 = (hm) => { const [h, m] = hm.split(":").map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`; };

function estadoAbierto(horario) {
  const { dow, hm } = ahoraCDMX();
  const r = horario?.[String(dow)];
  if (r && hm >= r[0] && hm < r[1]) return { abierto: true, texto: `Abierto ahora · cierra ${h12(r[1])}` };
  for (let i = 0; i < 7; i++) {
    const d = (dow + i) % 7, x = horario?.[String(d)];
    if (!x) continue;
    if (i === 0 && hm < x[0]) return { abierto: false, texto: `Cerrado · abre hoy ${h12(x[0])}` };
    if (i > 0) return { abierto: false, texto: `Cerrado · abre ${i === 1 ? "mañana" : DIAS[d].toLowerCase()} ${h12(x[0])}` };
  }
  return { abierto: false, texto: "Cerrado" };
}

// ---- Enlaces ----
const gcalFecha = (d) => new Date(d).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
function linkGoogleCal({ titulo, inicio, fin, detalles = "", lugar = "" }) {
  const q = new URLSearchParams({ action: "TEMPLATE", text: titulo, dates: `${gcalFecha(inicio)}/${gcalFecha(fin)}`, details: detalles, location: lugar, ctz: TZ });
  return `https://calendar.google.com/calendar/render?${q}`;
}
const telWA = (t) => { const d = String(t || "").replace(/\D/g, ""); return d.length === 10 ? "52" + d : d; };
const linkWA = (tel, msg) => `https://wa.me/${telWA(tel)}?text=${encodeURIComponent(msg)}`;
const dinero = (n) => `$${Number(n || 0).toLocaleString("es-MX")}`;

// ---- UI ----
function toast(msg, tipo = "ok") {
  let box = document.getElementById("toasts");
  if (!box) { box = document.createElement("div"); box.id = "toasts"; document.body.appendChild(box); }
  const t = document.createElement("div");
  t.className = `toast ${tipo}`; t.textContent = msg; box.appendChild(t);
  setTimeout(() => t.classList.add("fuera"), 3800); setTimeout(() => t.remove(), 4300);
}
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const errTxt = (e) => {
  const m = e?.message || String(e);
  if (/Invalid login/i.test(m)) return "Correo o contraseña incorrectos";
  if (/already registered/i.test(m)) return "Ese correo ya tiene cuenta. Inicia sesión.";
  if (/Email not confirmed/i.test(m)) return "Confirma tu correo (revisa tu bandeja y spam)";
  if (/barb_sin_empalmes/.test(m)) return "Ese horario se empalma con otra cita";
  if (/Password should be/i.test(m)) return "La contraseña debe tener al menos 6 caracteres";
  return m;
};

// ---- Barbería actual (cada barbería tiene su link: ?b=su-link) ----
const SLUG = (new URLSearchParams(location.search).get("b") || "").toLowerCase().replace(/[^a-z0-9-]/g, "");
const conB = (pagina, slug = SLUG) => (slug ? `${pagina}?b=${encodeURIComponent(slug)}` : pagina);
const slugDe = (t) => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40);
