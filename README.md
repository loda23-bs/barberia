# Barbería · Reservas en línea

Página de clientes (`index.html`) y panel para la dueña y los desarrolladores (`admin.html`).

- **Clientes:** crean cuenta (nombre, teléfono, correo), eligen servicio, día y hora, cancelan o cambian su cita, avisan por WhatsApp y la agregan a su Google Calendar.
- **Dueña:** agenda del día, próximas citas, historial, avisos al momento de cada reserva o cancelación, recordatorios 30 y 10 min antes, WhatsApp al cliente, citas de mostrador, servicios, horario y suscripción a Google Calendar.
- **Desarrollador:** todo lo anterior + dar o quitar acceso al panel.

Backend: Supabase (tablas `barb_*`, función `barberia-ical`). Hecho por Slaris.

Foto de portada: “Jorj Barbershop In Iran” por jorj.barber (Flickr), dominio público CC0 1.0.
