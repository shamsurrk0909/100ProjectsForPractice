# GitHub Profile Viewer

A GitHub profile viewer that fetches and displays user profiles and popular repositories using the GitHub API.

## 📋 Description

This project is a GitHub profile viewer built with HTML, CSS, and JavaScript. It allows users to search for any GitHub username and displays their profile information including avatar, name, username, bio, followers, following, and repositories. It also fetches and displays the user's top 6 popular repositories based on stars.

## ✨ Features

- **Search by Username**: Enter a GitHub username and press Enter
- **Profile Display**: Shows avatar, name, username, and bio
- **Stats Display**: Followers, following, and public repositories count
- **Popular Repositories**: Displays top 6 repos sorted by stars
- **Direct Links**: Links to GitHub profile and individual repositories
- **Loading State**: Shows loading indicator while fetching
- **Error Handling**: Displays error messages for invalid usernames
- **Responsive Design**: Works on all screen sizes
- **Dark Theme**: GitHub-inspired dark color scheme

## 🛠️ Technologies Used

- **HTML5**: Structure
- **CSS3**: Styling and layout
- **JavaScript**: Fetch API and DOM manipulation
- **GitHub API**: Profile and repository data source

## 📁 Project Structure

```
GitHub Profile Viewer/
├── index.html      # Main HTML file
├── style.css       # CSS styles
├── app.js          # JavaScript logic
└── README.md       # Project documentation
```

## 🚀 How to Use

1. Clone or download the repository
2. Open `index.html` in your web browser
3. Type a GitHub username in the search box
4. Press **Enter** to fetch the profile
5. View profile details and popular repositories
6. Click the **Profile** button to open GitHub profile
7. Click any repository chip to open it on GitHub

## 🎨 Features in Detail

### Search
- Input field for GitHub username
- Triggers on Enter key press
- Empty or invalid usernames handled gracefully

### Profile Card
- **Avatar**: Circular profile image
- **Name**: Full name from GitHub
- **Username**: @handle
- **Bio**: User's bio text
- **Stats**: Followers, following, and repository counts
- **Profile Link**: Opens GitHub profile in new tab

### Popular Repositories
- Fetched with `?sort=stars&per_page=6`
- Displayed as clickable chips
- Sorted by star count

### Loading & Errors
- Shows "Loading..." during fetch
- Displays API error message for invalid users
- Clears previous results on new search

## 📝 Code Explanation

### HTML
- Container with header and search box
- Profile box section for rendering results
- Loading section for status messages

### CSS
- GitHub-inspired dark theme
- Variables for consistent colors
- Flexbox layouts for header and profile
- Responsive container with max-width
- Hover effects on links and chips

### JavaScript
- `profileGenerator()`: Builds profile HTML from data
- `fetchProfile()`: Fetches user data on Enter key
- `getPopularRepositories()`: Fetches top 6 starred repos
- Error handling with try/catch
- DOM manipulation for dynamic rendering

## 🔧 API Endpoints

```
User Profile:  https://api.github.com/users/{username}
Repositories:  https://api.github.com/users/{username}/repos?sort=stars&per_page=6
```

No API key required for public data.

## ⚠️ API Rate Limits

- **Unauthenticated**: 60 requests per hour per IP
- **Authenticated**: 5,000 requests per hour
- If rate limit exceeded, API returns 403 error

## 💡 Future Improvements

- Add GitHub personal access token for higher rate limits
- Display recent activity or events
- Add language filter for repositories
- Show repository stars and forks count
- Add contribution graph
- Support for organizations
- Save recent searches in LocalStorage
- Dark/light mode toggle

## ⚠️ Browser Support

- Works on all modern browsers
- Requires internet connection
- Subject to GitHub API rate limits

## 📄 License

Open-source for personal and educational use.

## 👨‍💻 Author

Developed as a learning project to practice JavaScript, Fetch API, and API integration.

---

*Made with ❤️ and JavaScript*

