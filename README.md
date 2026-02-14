# Wanderlust Travel Agency Website

A single-page travel agency site with tour packages, rooms, adventure rides, trekking, contact details, and **online booking** for tours and rooms.

## Features

- **Home** – Hero and quick links to all sections
- **Tour Packages** – 4 packages with **amounts displayed** (₹29,999 – ₹54,999 per person)
- **Rooms** – 3 room types with **prices per night**; **book rooms online** via the booking form
- **Adventure Rides** – Paragliding, river rafting, ATV, zip line with prices
- **Trekking** – 3 treks with durations and prices
- **Contact** – Address, phone, email, hours + contact form
- **Booking** – One modal for all booking types: tours, rooms, adventure, trekking (name, email, phone, dates, guests/rooms, notes)
- **Admin** – Booking details are saved and visible on the **Admin** page (`admin.html`). Open it from the footer “Admin” link to view all bookings and contact messages, export to CSV, or clear data.

## How to run

1. Open `index.html` in a browser (double-click or right-click → Open with browser),  
   **or**
2. Use a local server, e.g.:
   - **VS Code**: Install “Live Server” and “Open with Live Server” on `index.html`
   - **Node**: `npx serve .` then open the URL shown
   - **Python**: `python -m http.server 8000` then open `http://localhost:8000`

## Files

- `index.html` – Structure and content
- `styles.css` – Layout and styling (dark theme, responsive)
- `script.js` – Mobile menu, booking modal, form submit, toast message
- `README.md` – This file

## Customization

- Edit prices and names in `index.html` (e.g. `.tour-price`, `.room-price`, `data-name`, `data-price`).
- To save bookings to a backend, replace the `console.log('Booking request:', data)` in `script.js` with an `fetch()` call to your API.
