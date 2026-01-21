# Firebase Setup Instructions

## IMPORTANT: You must set up Firebase before the app will work!

The app is currently trying to connect to Firebase, but you need to:

### 1. Enable Firestore Database

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `cake-shop-145b6`
3. Click on **"Firestore Database"** in the left sidebar
4. Click **"Create database"**
5. Choose **"Start in test mode"** (for development)
6. Select a location (choose closest to you)
7. Click **"Enable"**

### 2. Set Firestore Security Rules

After creating the database, go to the **"Rules"** tab and replace with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow all reads (public)
    match /{document=**} {
      allow read: if true;
    }
    
    // Allow writes only for authenticated users
    match /cakes/{cakeId} {
      allow write: if request.auth != null;
    }
    
    match /inquiries/{inquiryId} {
      allow create: if true;  // Allow anyone to create inquiries
      allow read, update, delete: if request.auth != null;
    }
    
    match /settings/{settingId} {
      allow write: if request.auth != null;
    }
  }
}
```

Click **"Publish"**

### 3. Enable Authentication

1. Click on **"Authentication"** in the left sidebar
2. Click **"Get started"**
3. Click on **"Email/Password"** under Sign-in method
4. Enable **"Email/Password"**
5. Click **"Save"**

### 4. Create Admin User

1. Go to **"Authentication"** → **"Users"** tab
2. Click **"Add user"**
3. Enter:
   - Email: `admin@sulakshicakewale.com` (or your email)
   - Password: (create a strong password)
4. Click **"Add user"**

### 5. Test the Application

1. Make sure your dev server is running: `npm run dev`
2. Go to `http://localhost:3000/admin/login`
3. Login with the credentials you just created
4. Go to `http://localhost:3000/admin/cakes`
5. Try adding a cake!

## Troubleshooting

### "Permission denied" error
- Make sure you're logged in to the admin panel
- Check that Firestore rules are published correctly

### "Firebase unavailable" error
- Check your internet connection
- Make sure Firestore database is enabled in Firebase Console

### Cakes not showing on customer pages
- Make sure at least one cake is marked as "Available"
- Check browser console for errors
- Refresh the page after adding cakes

## Current Status

✅ Firebase Configuration: Set in code  
⚠️ Firestore Database: **NEEDS TO BE ENABLED**  
⚠️ Authentication: **NEEDS TO BE ENABLED**  
⚠️ Admin User: **NEEDS TO BE CREATED**  

Once you complete the setup above, everything will work!
