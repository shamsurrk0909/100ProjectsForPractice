# Focus Management App

A simple task management app with focus management and complete toggle.

## 📋 Description

This project is a task management app built with HTML, CSS, and JavaScript. Users can add tasks to a list, mark them as complete (with strikethrough styling), and the input field automatically refocuses after each task is added. It demonstrates DOM manipulation, event handling, and focus management.

## ✨ Features

- **Add Tasks**: Enter text and click "Add Task" or press Enter
- **Complete Toggle**: Click "Complete" to mark a task as done
- **Auto Focus**: Input field refocuses after adding a task
- **Visual Feedback**: Completed tasks show strikethrough and reduced opacity
- **Empty Input Validation**: Prevents adding blank tasks
- **Simple UI**: Clean, centered layout

## 🛠️ Technologies Used

- **HTML5**: Structure
- **CSS3**: Styling and layout
- **JavaScript**: DOM manipulation and event handling

## 📁 Project Structure

```
Focus Management App/
├── index.html      # Main HTML file
├── styles.css      # CSS styles
├── script.js       # JavaScript logic
└── README.md       # Project documentation
```

## 🚀 How to Use

1. Clone or download the repository
2. Open `index.html` in your web browser
3. Type a task in the input field
4. Click **Add Task** to add it to the list
5. Click **Complete** on any task to toggle its completed state

## 🎨 Features in Detail

### Adding Tasks
- Input field with placeholder text
- "Add Task" button triggers the add action
- Empty or whitespace-only inputs are ignored
- Input field is cleared and refocused after adding

### Task Items
- Each task is displayed as a list item with a "Complete" button
- Clicking **Complete** toggles the `.completed` class
- Completed tasks show strikethrough and reduced opacity

### Focus Management
- After adding a task, the input field receives focus automatically
- This allows rapid entry of multiple tasks

## 📝 Code Explanation

### HTML
- Container with title
- Input section with text field and button
- Unordered list for tasks

### CSS
- Centered flex layout
- White card with shadow
- Strikethrough and opacity for completed tasks
- Hover effect on buttons

### JavaScript
- `addTask()`: Creates a new task item and appends it
- `completeTask()`: Toggles the completed class on click
- `DOMContentLoaded` ensures the DOM is ready before running

## 💡 Future Improvements

- Add delete task functionality
- Save tasks in LocalStorage
- Add edit task feature
- Add task counter
- Add clear all tasks button
- Add due dates and priorities
- Add drag-and-drop reordering
- Add keyboard shortcut for adding tasks

## ⚠️ Browser Support

- Works on all modern browsers
- No external dependencies

## 📄 License

Open-source for personal and educational use.

## 👨‍💻 Author

Developed as a learning project to practice JavaScript and DOM manipulation.

---

*Made with ❤️ and JavaScript*

