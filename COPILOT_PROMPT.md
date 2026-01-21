# GitHub Copilot Prompt for Sulakshicakewale Cake Shop

You are building a modern cake shop website called "Sulakshicakewale" for a home-based cake business.

## TECH STACK:
- React 18 + Vite + TypeScript
- Firebase (Firestore, Authentication)
- Modern CSS with glassmorphism and animations

## FIREBASE CONFIG:
```typescript
const firebaseConfig = {
  apiKey: "AIzaSyBy1ljcwxrDlghw7bK4bXKz2ZRF6UwyCIU",
  authDomain: "cake-shop-145b6.firebaseapp.com",
  projectId: "cake-shop-145b6",
  storageBucket: "cake-shop-145b6.firebasestorage.app",
  messagingSenderId: "301227658452",
  appId: "1:301227658452:web:ee68a699414f2f7dc4bf41",
  measurementId: "G-X6JTDS681Q"
};
```

## PROJECT REQUIREMENTS:

### 1. CUSTOMER FEATURES:
- Modern landing page with hero section
- Cake gallery with category filters
- Each cake card has "Inquire on WhatsApp" button
- WhatsApp button opens chat with pre-filled message about the cake
- Track each inquiry in Firestore

### 2. ADMIN PANEL:
- Email/password authentication
- CRUD operations for cakes (Create, Read, Update, Delete)
- Image upload with compression to base64/WebP (Firebase free tier optimization)
- Inquiry tracking dashboard showing:
  * Total inquiries
  * Most inquired cakes
  * Recent inquiry timeline

### 3. DATABASE SCHEMA:
- **cakes** collection: { name, description, category, basePrice, image (base64), flavors[], sizes[], isAvailable, inquiryCount, timestamps }
- **inquiries** collection: { cakeId, cakeName, timestamp, source }
- **settings** collection: { businessName, whatsappNumber, email, address }

### 4. DESIGN REQUIREMENTS:
- Premium, modern UI with vibrant pink (#FF6B9D) and gold (#FFD700) gradient
- Glassmorphism effects on cards
- Smooth animations and hover effects
- Google Fonts: 'Playfair Display' for headings, 'Inter' for body
- Fully responsive (mobile-first)
- Dark mode support (optional)

### 5. KEY FEATURES:
- Image compression before storing in Firestore
- WhatsApp URL format: https://wa.me/[number]?text=[pre-filled message]
- Form validation on admin forms
- Toast notifications for user feedback
- Loading states for async operations
- Confirmation modals for delete operations

## CODING STYLE:
- Use TypeScript with strict types
- Functional components with React hooks
- Custom hooks for data fetching (useCakes, useInquiries, useAuth)
- Separate service files for Firebase operations
- Clean, modular component structure
- Descriptive variable and function names
- Add comments for complex logic

## CURRENT PROJECT STRUCTURE:
```
src/
├── components/
│   ├── customer/
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── CakeCard.tsx
│   │   └── Footer.tsx
│   ├── admin/
│   │   └── (to be implemented)
│   └── shared/
│       ├── Button.tsx
│       └── LoadingSpinner.tsx
├── pages/
│   ├── Home.tsx
│   ├── Cakes.tsx
│   ├── About.tsx
│   ├── Contact.tsx
│   └── admin/
│       ├── Login.tsx
│       ├── Dashboard.tsx
│       ├── ManageCakes.tsx
│       └── Inquiries.tsx
├── services/
│   ├── firebase.ts
│   ├── cakeService.ts
│   ├── inquiryService.ts
│   └── imageService.ts
├── hooks/
│   ├── useAuth.ts
│   ├── useCakes.ts
│   └── useInquiries.ts
├── types/
│   └── index.ts
├── utils/
│   ├── whatsapp.ts
│   └── validators.ts
└── styles/
    ├── globals.css
    └── animations.css
```

## WHAT'S IMPLEMENTED:
✅ Project setup with Vite + React + TypeScript
✅ Firebase configuration
✅ TypeScript types and interfaces
✅ Firebase services (cakeService, inquiryService, imageService)
✅ Custom hooks (useAuth, useCakes, useInquiries)
✅ Customer pages (Home, Cakes, About, Contact)
✅ Customer components (Navbar, Hero, CakeCard, Footer)
✅ Admin authentication (Login page)
✅ Admin Dashboard with statistics
✅ WhatsApp inquiry integration
✅ Global styles with design system
✅ Animation utilities

## WHAT NEEDS TO BE IMPLEMENTED:
🔲 Admin cake management (full CRUD interface)
🔲 Image upload component with drag-and-drop
🔲 Modal component for confirmations
🔲 Toast notification system
🔲 CakeForm component for add/edit
🔲 CakeTable component for listing
🔲 Enhanced inquiry analytics with charts
🔲 CSV export functionality
🔲 Form validation improvements
🔲 Protected route wrapper component

## INSTRUCTIONS FOR COPILOT:

When I ask you to create components or features, follow this architecture and design system. Prioritize beautiful, premium UI that will WOW users. Use modern web design best practices.

### For Admin Components:
- Always check authentication before rendering
- Use loading states for async operations
- Add proper error handling
- Include success/error notifications
- Make forms accessible with proper labels

### For Image Handling:
- Compress images to WebP format
- Convert to base64 for Firestore storage
- Validate file size (max 500KB after compression)
- Show preview before upload
- Handle errors gracefully

### For Forms:
- Use controlled components
- Validate on submit and on blur
- Show inline error messages
- Disable submit while loading
- Clear form after successful submission

### For Styling:
- Use CSS variables from globals.css
- Add smooth transitions (var(--transition-base))
- Include hover effects
- Make responsive (mobile-first)
- Use glassmorphism for cards (backdrop-filter: blur(10px))

## EXAMPLE: Creating a New Admin Component

```typescript
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import './YourComponent.css';

const YourComponent = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/admin/login');
    }
  }, [user, loading, navigate]);

  if (loading) {
    return <LoadingSpinner fullScreen />;
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <div className="container">
          <div className="header-content">
            <h1 className="brand-name">Sulakshicakewale</h1>
            <a href="/admin/dashboard" className="btn btn-secondary">
              ← Dashboard
            </a>
          </div>
        </div>
      </div>

      <div className="admin-content">
        <div className="container">
          {/* Your content here */}
        </div>
      </div>
    </div>
  );
};

export default YourComponent;
```

## REMEMBER:
- **Aesthetics are CRITICAL** - Make it look premium and modern
- **User Experience** - Smooth, intuitive, responsive
- **Performance** - Optimize images, lazy load when possible
- **Accessibility** - Proper labels, ARIA attributes, keyboard navigation
- **Error Handling** - Always handle errors gracefully
- **Loading States** - Show spinners during async operations

When I ask you to implement a feature, use this context and follow the established patterns!
