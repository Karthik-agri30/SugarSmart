# SugarSmart - Diabetes Management & Food Tracking Application

A comprehensive web application for managing diabetes through intelligent food tracking, meal planning, and nutritional analysis.

## Features

### Public Pages
- **Home** - Welcome page with feature overview
- **About** - Information about diabetes and nutrition management
- **Contact** - Contact form and support information

### User Pages (Requires Login)
- **Login/Register** - User authentication
- **Dashboard** - Overview of daily nutritional stats
- **Food Search** - Search food database with nutritional info
- **Add Meal Log** - Log daily meals and track intake
- **Meal Plans** - Browse and follow meal plan templates
- **Reports** - View eating habits and trends
- **Profile Settings** - Manage account and preferences

### Admin Pages (Requires Admin Login)
- **Admin Login** - Secure admin access
- **Admin Dashboard** - System statistics and overview
- **Manage Foods** - Add, update, delete food items
- **Manage Users** - View and manage user accounts
- **Manage Meal Plans** - Create and manage meal templates

## Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server or installation required

### How to Run

1. Navigate to the project folder
2. Open `index.html` in your web browser
3. Click "Sign Up" to create an account
4. Login with your credentials
5. Start tracking your meals!

### Demo Admin Account
- Email: `admin@sugarsmart.com`
- Password: `admin123`

Access the admin panel at `admin/admin-login.html`

## Project Structure

```
SugarSmart/
├── index.html              # Home page
├── login.html              # User login
├── signup.html             # User registration
├── assets/
│   ├── css/
│   │   └── style.css       # Main stylesheet
│   ├── js/
│   │   └── main.js         # Core functionality and classes
│   └── images/             # Images folder (placeholder)
├── pages/                  # User pages
│   ├── about.html
│   ├── contact.html
│   ├── dashboard.html
│   ├── food-search.html
│   ├── add-meal-log.html
│   ├── meal-plan.html
│   ├── reports.html
│   └── profile-settings.html
└── admin/                  # Admin pages
    ├── admin-login.html
    ├── admin-dashboard.html
    ├── manage-foods.html
    ├── manage-users.html
    └── manage-plans.html
```

## Data Storage

This application uses browser's `localStorage` for data persistence:
- User accounts and authentication
- Food database
- Meal logs
- Meal plans
- User preferences

**Note:** Data is stored locally in the browser and will not sync across devices or be preserved if browser data is cleared.

## Key Technologies

- **HTML5** - Structure and markup
- **CSS3** - Responsive styling and layout
- **JavaScript (ES6+)** - Client-side logic and interactivity
- **LocalStorage** - Client-side data persistence

## Features Explained

### Food Tracking
- Search from a comprehensive food database
- Log meals with date, time, and nutritional details
- Track calories, carbohydrates, proteins, and fats

### Nutritional Analysis
- Monitor daily nutritional intake
- View reports on eating patterns
- Track consistency and progress

### Meal Planning
- Browse pre-made meal plan templates
- Create custom meal plans
- Assign plans to your profile

### User Management (Admin)
- View all registered users
- Monitor user activity and meal logs
- Manage user accounts

### Food Management (Admin)
- Add new foods with nutritional information
- Update existing food items
- Remove deprecated items
- Track glycemic index (GI) values

## Food Database

The application comes with sample foods including:
- Apple
- Banana
- Chicken Breast
- Brown Rice
- Spinach
- Sweet Potato
- Salmon
- Broccoli

Admins can add more foods as needed.

## Customization

### Adding More Foods
1. Login as admin
2. Go to "Manage Foods"
3. Fill in the food details
4. Click "Add Food"

### Creating Meal Plans
1. Login as admin
2. Go to "Manage Meal Plans"
3. Add foods and set calorie/carb targets
4. Users can then assign plans to their profile

### Styling
Modify `assets/css/style.css` to customize colors and layout:
- Primary color: `#4CAF50` (green)
- Secondary color: `#2196F3` (blue)
- Danger color: `#f44336` (red)

## Browser Compatibility

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Limitations

- Data stored in browser only (no cloud sync)
- Single browser/device per account
- No real-time notifications
- No image uploads for foods

## Future Enhancements

- Backend server for data persistence
- Cloud synchronization across devices
- Mobile app version
- Advanced analytics and charts
- Integration with wearable devices
- AI-powered meal recommendations
- Barcode scanning for quick food entry

## Support

For issues, questions, or suggestions, visit the Contact page or email: support@sugarsmart.com

## License

SugarSmart © 2026. All rights reserved.

---

**Disclaimer:** SugarSmart is for educational and tracking purposes. Always consult with a healthcare provider or registered dietitian before making significant dietary changes.
