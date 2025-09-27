Insane's Kitchen — Landing Page & Booking

Setup

1. Place assets:
   - Dish images in `images/menu/` using provided filenames (snake_case).
   - Gallery images in `images/gallery/`.
   - Social/brand icons in `images/icons/` (e.g., `youtube.png`, `instagram.png`, `whatsapp.png`).
2. Backend:
   - Create MySQL DB and table: import `database.sql`.
   - Update credentials in `config.php` (`DB_HOST`, `DB_NAME`, `DB_USER`, `DB_PASS`).
   - Ensure PHP + PDO MySQL extension enabled.
3. Run locally:
   - Use a local server (XAMPP/WAMP). Place the project in web root and open `http://localhost/site/`.

Booking Endpoint

- POST FormData to `/api/booking/submit.php`.
- Returns JSON `{ success, message | errors }`.

Structure

- HTML: `index.html`
- CSS: `assets/css/style.css`
- JS: `assets/js/` (`main.js`, `menu.js`, `trending.js`)
- PHP: `api/booking/submit.php`, `config.php`
- SQL: `database.sql`

Notes

- Uses Google Fonts (Poppins), GSAP, and Three.js from CDN.
- Graceful fallback for 3D Trending if WebGL is unavailable.
- Smooth-scroll navigation, active section highlight, menu filtering, gallery lightbox, and AJAX booking.




