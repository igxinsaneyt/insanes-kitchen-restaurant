# 🍽️ Insane's Kitchen - Restaurant Website

A modern, responsive restaurant landing page with interactive 3D elements, dynamic menu filtering, and a complete booking system.

![Restaurant Website](https://img.shields.io/badge/Status-Live-brightgreen)
![Tech Stack](https://img.shields.io/badge/Tech-Full%20Stack-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## ✨ Features

- 🎨 **Modern Design** - Glass morphism effects and professional styling
- 🎮 **3D Interactive Elements** - Three.js powered trending section with graceful fallback
- 📱 **Fully Responsive** - Mobile-first design with smooth animations
- 🍕 **Dynamic Menu** - Real-time filtering with smooth transitions
- 📅 **Booking System** - Complete reservation system with PHP/MySQL backend
- 🖼️ **Gallery** - Interactive lightbox gallery
- ♿ **Accessible** - ARIA labels, keyboard navigation, screen reader support

## 🛠️ Tech Stack

### Frontend
- **HTML5** - Semantic structure
- **CSS3** - Modern styling with glass morphism
- **Vanilla JavaScript** - ES6+ features
- **Three.js** - 3D graphics and WebGL
- **GSAP** - Advanced animations

### Backend
- **PHP** - Server-side processing
- **MySQL** - Database management
- **PDO** - Secure database interactions

## 🚀 Quick Start

### Prerequisites
- PHP 7.4+ with PDO MySQL extension
- MySQL 5.7+
- Web server (Apache/Nginx) or local development server

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/igxinsaneyt/insanes-kitchen-restaurant.git
   cd insanes-kitchen-restaurant
   ```

2. **Setup Database**
   ```bash
   # Import the database schema
   mysql -u your_username -p < database.sql
   ```

3. **Configure Database**
   ```bash
   # Update config.php with your database credentials
   DB_HOST=localhost
   DB_NAME=insane_kitchen
   DB_USER=your_username
   DB_PASS=your_password
   ```

4. **Add Images**
   - Place dish images in `images/menu/` (20 images)
   - Add gallery images in `images/gallery/` (8 images)
   - Include social icons in `images/icons/` (3 icons)

5. **Run Locally**
   ```bash
   # Using PHP built-in server
   php -S localhost:8000
   
   # Or using Python
   python -m http.server 8000
   ```

6. **Access the Website**
   Open `http://localhost:8000` in your browser

## 📁 Project Structure

```
insanes-kitchen-restaurant/
├── 📄 index.html              # Main HTML file
├── 📁 assets/
│   ├── 📁 css/
│   │   └── 📄 style.css       # Main stylesheet
│   └── 📁 js/
│       ├── 📄 main.js         # Core functionality
│       ├── 📄 menu.js         # Menu filtering
│       ├── 📄 trending.js     # 3D trending section
│       └── 📄 trending-module.js # Modern Three.js module
├── 📁 api/
│   └── 📁 booking/
│       └── 📄 submit.php      # Booking endpoint
├── 📁 images/
│   ├── 📁 menu/               # Dish images (20 files)
│   ├── 📁 gallery/            # Gallery images (8 files)
│   └── 📁 icons/              # Social icons (3 files)
├── 📄 config.php              # Database configuration
├── 📄 database.sql            # Database schema
└── 📄 README.md               # This file
```

## 🔧 API Endpoints

### Booking System
- **POST** `/api/booking/submit.php`
- **Content-Type:** `application/x-www-form-urlencoded`
- **Response:** JSON `{ "success": boolean, "message": string }`

## 🎯 Key Features Explained

### 3D Trending Section
- WebGL-powered 3D rotating cards
- Graceful fallback for unsupported browsers
- Smooth spotlight animation on navigation click

### Dynamic Menu Filtering
- Client-side filtering with smooth animations
- Categories: All, Maharashtrian, Punjabi, Non-veg, Drinks
- No page reloads for better UX

### Responsive Design
- Mobile-first approach
- Breakpoints: 680px, 900px
- Touch-friendly interface

## 🌐 Live Demo

[View Live Demo](https://your-demo-link.com) *(Add your hosting link)*

## 📸 Screenshots

*(Add screenshots of your website here)*

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- GitHub: [@igxinsaneyt](https://github.com/igxinsaneyt)
- LinkedIn: [Your LinkedIn Profile]

## 🙏 Acknowledgments

- Three.js for 3D graphics
- GSAP for animations
- Google Fonts for typography
- All the open-source contributors

---

⭐ **Star this repository if you found it helpful!**




