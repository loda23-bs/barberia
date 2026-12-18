# Barbería · Reservas en línea

Sistema para **varias barberías**. Cada una tiene su link: `index.html?b=su-link`.

- `index.html?b=…` — página de clientes de esa barbería (sin el link, muestra la lista de barberías)
- `admin.html` — panel exclusivo de las dueñas (cada una ve solo su barbería)
- `dev.html` — página de desarrolladores: crear y pausar barberías, dar acceso y deshabilitar cuentas

- **Clientes (sin cuenta):** eligen uno o varios servicios (corte, tinte…), día y hora; dejan nombre y teléfono; envían un WhatsApp para confirmar y se ponen un recordatorio (Google Calendar o alarma). Su celular recuerda sus citas para cancelar o cambiar la hora.
- **Dueña:** citas que esperan WhatsApp (✓ Llegó su WhatsApp), recordatorios de un toque para los clientes de mañana, agenda del día, próximas citas, historial, avisos al momento de cada reserva o cancelación, recordatorios 30 y 10 min antes, WhatsApp al cliente, citas de mostrador, servicios, horario y suscripción a Google Calendar.
- **Desarrollador (`dev.html`):** crear barberías, pausarlas, notas de pago, dar acceso a dueñas, deshabilitar cuentas y agregar desarrolladores.

Backend: Supabase (`barb_negocios`, `barb_servicios`, `barb_citas`, `barb_miembros`, `barb_devs`, `barb_negocio_secretos`; función `barberia-ical`). Hecho por Slaris.

Foto de portada: “Jorj Barbershop In Iran” por jorj.barber (Flickr), dominio público CC0 1.0.
