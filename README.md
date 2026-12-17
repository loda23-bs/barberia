# Barbería · Reservas en línea

Página de clientes (`index.html`) y panel para la dueña y los desarrolladores (`admin.html`).

- **Clientes (sin cuenta):** eligen uno o varios servicios (corte, tinte…), día y hora; dejan nombre y teléfono; envían un WhatsApp para confirmar y se ponen un recordatorio (Google Calendar o alarma). Su celular recuerda sus citas para cancelar o cambiar la hora.
- **Dueña:** citas que esperan WhatsApp (✓ Llegó su WhatsApp), recordatorios de un toque para los clientes de mañana, agenda del día, próximas citas, historial, avisos al momento de cada reserva o cancelación, recordatorios 30 y 10 min antes, WhatsApp al cliente, citas de mostrador, servicios, horario y suscripción a Google Calendar.
- **Desarrollador:** todo lo anterior + dar o quitar acceso al panel.

Backend: Supabase (tablas `barb_*`, función `barberia-ical`). Hecho por Slaris.

Foto de portada: “Jorj Barbershop In Iran” por jorj.barber (Flickr), dominio público CC0 1.0.
