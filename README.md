# 🐾 Happy Tails Pet Adoption Website

A modern, responsive pet adoption platform with user authentication and shopping cart functionality.

![Happy Tails](https://img.shields.io/badge/Pet%20Adoption-Website-ff6b6b)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![SQLite](https://img.shields.io/badge/Database-SQLite-blue)

## ✨ Features

- 🔐 **User Authentication** - Secure registration and login
- 🛒 **Shopping Cart** - Add multiple pets to cart
- 📱 **Responsive Design** - Works on all devices
- 🐕 **Pet Browsing** - Browse dogs and cats
- 💳 **Payment Processing** - Secure checkout system
- 👤 **User Dashboard** - Manage your account
- 🎯 **Admin Panel** - Administrative features

## 🚀 Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript
- **Backend**: Node.js, Express.js
- **Database**: SQLite
- **Security**: bcryptjs, express-session
- **Styling**: Custom CSS with responsive design

## 📦 Installation

1. **Clone the repository**
```bash
git clone <your-repo-url>
cd happy-tails
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the server**
```bash
# Development
npm run dev

# Production
npm start
```

4. **Access the application**
- Open your browser to `http://localhost:3000`

## 🌐 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Railway
1. Connect your GitHub repository
2. Deploy automatically

### Render
1. Connect repository
2. Set build command: `npm install`
3. Set start command: `npm start`

## 📁 Project Structure

```
happy-tails/
├── server.js          # Main server file
├── package.json       # Dependencies and scripts
├── index.html         # Home page
├── cart.html          # Shopping cart page
├── dashboard.html     # User dashboard
├── payment.html       # Payment processing
├── cart.js           # Cart management system
├── script.js         # Main JavaScript
├── style.css         # Main styles
├── auth.css          # Authentication styles
└── vercel.json       # Vercel configuration
```

## 🔧 Environment Variables

Create a `.env` file for production:

```env
NODE_ENV=production
PORT=3000
SESSION_SECRET=your-super-secret-key-here
```

## 🔒 Security Features

- Password hashing with bcrypt
- Session management
- CSRF protection
- Input validation
- Secure cookies in production

## 📱 Responsive Design

- Mobile-first approach
- Optimized for all screen sizes
- Touch-friendly interface
- Hamburger menu for mobile

## 🛒 Cart System

- Add multiple pets to cart
- Quantity management
- Real-time updates
- Persistent storage
- Checkout integration

## 👨‍💻 Author

Created by **Neha** for Happy Tails Pet Adoption Center

## 📄 License

This project is licensed under the MIT License.

---

Made with ❤️ for our furry friends 🐾