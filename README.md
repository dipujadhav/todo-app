# To-Do List Progressive Web Application

A clean, modern, and responsive To-Do list application built with HTML, CSS, and JavaScript. This application allows users to manage their tasks efficiently with a user-friendly interface and enhanced features like dark mode, task priorities, categories, due dates, and reminders. It's also a Progressive Web App (PWA) that can be installed on desktop and mobile devices, and includes a Cordova setup for creating native mobile apps.

## Features

### Core Features
- **Add Tasks**: Easily add new tasks to your list
- **Edit Tasks**: Update task descriptions as needed
- **Delete Tasks**: Remove tasks that are no longer needed
- **Mark as Complete**: Check off tasks when they're done
- **Filter Tasks**: View all, active, or completed tasks
- **Clear Completed**: Remove all completed tasks at once
- **Local Storage**: Tasks persist even after browser refresh
- **Responsive Design**: Works on desktop and mobile devices
- **Task Counter**: Shows how many tasks are left to complete

### Advanced Features
- **Dark Mode**: Toggle between light and dark themes
- **Task Priorities**: Assign high, medium, or low priority to tasks
- **Categories**: Organize tasks by categories (Work, Personal, Shopping, Health, Other)
- **Due Dates**: Set and track deadlines for your tasks
- **Reminders**: Get notifications when tasks are due
- **Visual Indicators**: Color-coded priority levels and due date status
- **Enhanced Animations**: Smooth transitions and visual feedback for actions

### Progressive Web App (PWA) Features
- **Installable**: Add to home screen on mobile and desktop devices
- **Offline Support**: Use the app without an internet connection
- **App-like Experience**: Full-screen mode without browser UI
- **Fast Loading**: Cached resources for quick startup

### Mobile App (Cordova)
- **Native Mobile App**: Android APK build support
- **Device Integration**: Access to native device features
- **Cross-Platform**: Same codebase for web and mobile

## How to Use

### Web Application
1. Open `index.html` in any modern web browser or visit the hosted version
2. Add a new task by typing in the input field, selecting priority, category, due date, and clicking "Add"
3. Mark tasks as complete by clicking the checkbox next to them
4. Filter your tasks using the status and category filter buttons
5. Clear all completed tasks by clicking "Clear Completed"
6. Toggle between light and dark mode by clicking the moon/sun icon
7. Enable reminders by clicking the "Enable Reminders" button

### Progressive Web App
1. Visit the application in Chrome, Edge, or other supporting browsers
2. Look for the install icon in the address bar or menu
3. Click "Install" to add the app to your device
4. Launch the app from your home screen or app drawer

### Mobile App (Android)
1. Build the APK using Cordova (requires JDK and Android SDK)
2. Install the APK on your Android device
3. Launch the app from your app drawer

## GitHub Repository Setup

To push this project to GitHub:

1. Create a new repository on GitHub (without initializing with README, license, or gitignore)
2. Connect your local repository to GitHub:
   ```
   git remote add origin https://github.com/yourusername/todo-app.git
   git branch -M main
   git push -u origin main
   ```
3. Replace `yourusername` with your GitHub username and `todo-app` with your repository name

## Technologies Used

- **HTML5**: Structure and content
- **CSS3**: Styling and animations
- **JavaScript**: Core functionality and interactivity
- **Local Storage API**: Persistent data storage
- **Service Workers**: Offline functionality for PWA
- **Web App Manifest**: PWA installation support
- **Notifications API**: Task reminders
- **Cordova**: Mobile app packaging
- **Font Awesome**: Icons

## Development Setup

### Web Application
```
# Clone the repository
git clone https://github.com/yourusername/todo-app.git
cd todo-app

# Run with a local server
python -m http.server 8000
```

### Cordova Mobile App
```
# Install Cordova globally
npm install -g cordova

# Navigate to the Cordova project
cd todo-mobile

# Add Android platform
cordova platform add android

# Build the APK (requires JDK and Android SDK)
cordova build android
```

## License

MIT



## Project Structure

### Web Application
- `index.html` - The main HTML structure
- `styles.css` - All styling for the application
- `app.js` - JavaScript functionality
- `manifest.json` - PWA configuration
- `sw.js` - Service worker for offline functionality
- `icons/` - App icons in various sizes

### Cordova Mobile App
- `todo-mobile/` - Cordova project root
  - `config.xml` - Cordova configuration
  - `www/` - Web assets for the mobile app
  - `platforms/android/` - Android-specific files

## Future Enhancements

- User authentication and cloud sync
- Collaborative task sharing
- Task attachments
- Recurring tasks
- Task statistics and productivity insights
- Voice input for adding tasks
- Drag and drop reordering
- Multi-device synchronization
- Export/import task lists
- Task templates
- Task sorting options (by priority, date, alphabetical)
- Dark/light theme based on system preference
- Task search functionality
- Subtasks and nested tasks

## License

This project is open source and available under the [MIT License](https://opensource.org/licenses/MIT).