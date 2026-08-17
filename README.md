# Medicine Reminder App

A modern, user-friendly medicine reminder application designed to help users manage their medications effectively and never miss a dose.

## 📋 Overview

Medicine Reminder App is a web-based application that helps users:
- Keep track of their daily medications
- Receive timely reminders for medicine schedules
- Track medication refill dates
- Monitor medication adherence progress
- Access emergency SOS features
- Manage their health profile

## ✨ Key Features

### 🏥 Dashboard
- **Due Today List**: View all medications due today at a glance
- **Progress Cards**: Track medication adherence and completion rates
- **Quick Actions**: Fast access to common tasks (add medicine, view schedule, etc.)
- **Emergency SOS**: Quick access to emergency contacts and information

### 💊 Medication Management
- Add and manage medications with details
- Set custom dosage and timing
- Track medication refill alerts
- View complete medication history

### 📊 Progress Tracking
- Visual progress indicators for medication adherence
- Daily, weekly, and monthly tracking
- Medication completion statistics

### 🔔 Smart Reminders
- Customizable reminder notifications
- Multiple reminder times per medication
- Flexible scheduling options

### 👤 User Profile
- Manage personal health information
- Emergency contact details
- Medication allergies and interactions
- Health history

## 🛠️ Tech Stack

### Frontend
- **React** - UI library
- **Vite** - Lightning-fast build tool and dev server
- **CSS** - Styling
- **JavaScript (ES6+)** - Core language

### Development Tools
- **ESLint** - Code quality and consistency
- **Node.js** - Runtime environment

## 📁 Project Structure

```
Medicine-Reminder-App/
├── README.md
├── mediremind-frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── eslint.config.js
│   ├── public/
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── dashboard/
│   │   │   │   ├── DueTodayList.jsx
│   │   │   │   ├── EmergencySOS.jsx
│   │   │   │   ├── ProgressCard.jsx
│   │   │   │   ├── QuickActions.jsx
│   │   │   │   └── RefillAlerts.jsx
│   │   │   ├── layout/
│   │   │   │   ├── AppShell.jsx
│   │   │   │   ├── BottomNav.jsx
│   │   │   │   └── Navbar.jsx
│   │   │   └── ui/
│   │   │       └── AddMedicineModal.jsx
│   │   ├── context/
│   │   │   └── AppContext.jsx
│   │   ├── data/
│   │   │   └── mockData.js
│   │   └── pages/
│   │       ├── Dashboard.jsx
│   │       ├── Medications.jsx
│   │       └── Profile.jsx
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/Medicine-Reminder-App.git
   cd Medicine-Reminder-App
   ```

2. **Navigate to frontend directory**
   ```bash
   cd mediremind-frontend
   ```

3. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open in browser**
   - Navigate to `http://localhost:5173` (or the port shown in terminal)

### Build for Production
```bash
npm run build
# or
yarn build
```

## 💻 Usage

### Adding a Medication
1. Click on "Quick Actions" or navigate to the Medications page
2. Click "Add Medicine" button
3. Fill in medication details:
   - Name
   - Dosage
   - Frequency (daily, twice daily, etc.)
   - Timing
   - Refill date
4. Save the medication

### Setting Reminders
- Configure reminder times in the medication details
- Choose notification preferences
- Enable/disable specific reminders as needed

### Tracking Progress
- Visit the Dashboard to see your daily progress
- Check Progress Cards for adherence statistics
- Monitor refill alerts to stay ahead of medication running out

### Emergency SOS
- Quick access to emergency contacts
- Health history and allergies at a glance
- Emergency information readily available

## 📝 Component Documentation

### Dashboard Components
- **DueTodayList**: Displays medications scheduled for today
- **ProgressCard**: Shows medication adherence metrics
- **QuickActions**: Provides shortcuts to main functions
- **RefillAlerts**: Alerts for upcoming medication refills
- **EmergencySOS**: Emergency contact and health information

### Layout Components
- **AppShell**: Main application layout wrapper
- **Navbar**: Top navigation bar
- **BottomNav**: Bottom navigation for mobile-friendly access

### UI Components
- **AddMedicineModal**: Modal for adding new medications

## 🎨 Styling

The application uses custom CSS for styling with a focus on:
- Clean and intuitive user interface
- Mobile-responsive design
- Accessibility standards
- Dark/Light theme support (optional)

## 📦 Dependencies

Key dependencies include:
- React
- Vite
- ESLint (for code quality)

See `package.json` for complete list and versions.

## 🔒 State Management

The application uses React Context API for state management:
- **AppContext**: Global application state for user data and medications

## 🤝 Contributing

Contributions are welcome! Here's how to contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Guidelines
- Follow ESLint configuration
- Write clean, readable code
- Add comments for complex logic
- Test your changes thoroughly

## 🐛 Bug Reports

Found a bug? Please create an issue on GitHub with:
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable

## 📋 Roadmap

Upcoming features:
- Backend API integration
- Push notifications
- Medication interaction checker
- Prescription upload and management
- Multi-user support
- Analytics dashboard
- Integration with health apps

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💼 Author

**Krehan Gajjar**
- GitHub: [@KrehantGajjar10](https://github.com/KrehantGajjar10)

## 📞 Support

For support, email us at support@medicinereminder.com or open an issue on GitHub.

## 🙏 Acknowledgments

- React community for excellent documentation
- Vite for fast development experience
- All contributors who help improve this project

---

**Made with ❤️ for better health management**
