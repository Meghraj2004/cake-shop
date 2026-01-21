# Sulakshicakewale - Cake Shop Website

A modern, full-featured cake shop website built with React, TypeScript, Vite, and Firebase.

## Features

### Customer-Facing
- 🎂 Beautiful landing page with hero section
- 🍰 Cake gallery with category filters and search
- 💬 WhatsApp inquiry integration with automatic tracking
- 📱 Fully responsive design
- ✨ Premium UI with glassmorphism and animations

### Admin Panel
- 🔐 Secure Firebase authentication
- 📊 Dashboard with statistics and analytics
- 🎨 Cake management (CRUD operations)
- 📈 Inquiry tracking and analytics
- 🖼️ Image upload with automatic compression

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Backend**: Firebase (Firestore, Authentication, Analytics)
- **Routing**: React Router v6
- **Styling**: Modern CSS with custom design system

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd cake-shop
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Firebase Setup

### 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use existing: `cake-shop-145b6`
3. Enable Firestore Database
4. Enable Authentication (Email/Password)

### 2. Firestore Security Rules

Deploy these security rules in Firebase Console:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Public read access to cakes
    match /cakes/{cakeId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Inquiries - allow create for tracking, read for admins only
    match /inquiries/{inquiryId} {
      allow create: if true;
      allow read, update, delete: if request.auth != null;
    }
    
    // Settings - read public, write admin only
    match /settings/{settingId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

### 3. Create Admin User

1. Go to Firebase Console → Authentication
2. Add a new user with email and password
3. Use these credentials to login at `/admin/login`

### 4. Add Business Settings

Create a document in Firestore:
- Collection: `settings`
- Document ID: `business_info`
- Fields:
  ```json
  {
    "businessName": "Sulakshicakewale",
    "whatsappNumber": "919284659587",
    "email": "info@sulakshicakewale.com",
    "address": "Your address here",
    "openingHours": "9 AM - 9 PM",
    "socialMedia": {
      "instagram": "https://instagram.com/sulakshicakewale",
      "facebook": "https://facebook.com/sulakshicakewale"
    }
  }
  ```

## Project Structure

```
src/
├── components/
│   ├── customer/       # Customer-facing components
│   ├── admin/          # Admin panel components
│   └── shared/         # Reusable components
├── pages/
│   ├── Home.tsx
│   ├── Cakes.tsx
│   ├── About.tsx
│   ├── Contact.tsx
│   └── admin/          # Admin pages
├── services/           # Firebase services
├── hooks/              # Custom React hooks
├── types/              # TypeScript interfaces
├── utils/              # Utility functions
└── styles/             # Global styles
```

## Key Features Explained

### WhatsApp Integration

When a user clicks "Inquire on WhatsApp" on a cake card:
1. The inquiry is tracked in Firestore
2. The cake's inquiry count is incremented
3. WhatsApp opens with a pre-filled message

### Image Optimization

Images are automatically:
- Converted to WebP format
- Compressed to reduce file size
- Stored as base64 in Firestore (optimized for free tier)

### Admin Dashboard

Access at `/admin/login` with your Firebase credentials.

Features:
- View total cakes, available cakes, and inquiry statistics
- See most inquired cakes
- Quick access to cake management and inquiry tracking

## Deployment

### Firebase Hosting

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
```

2. Login to Firebase:
```bash
firebase login
```

3. Initialize hosting:
```bash
firebase init hosting
```

4. Build and deploy:
```bash
npm run build
firebase deploy --only hosting
```

## Customization

### Update WhatsApp Number

Update the `whatsappNumber` in the `settings` collection in Firestore.

### Change Color Scheme

Edit `src/styles/globals.css` to modify the color palette:
- `--primary-*`: Main brand colors (pink)
- `--secondary-*`: Secondary colors (brown)
- `--accent-*`: Accent colors (gold)

### Add More Cake Categories

Update the `CakeCategory` type in `src/types/index.ts`.

## Support

For issues or questions, please contact: info@sulakshicakewale.com

## License

© 2026 Sulakshicakewale. All rights reserved.
