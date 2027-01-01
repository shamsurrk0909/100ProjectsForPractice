# Car Rental Service

A simple car rental website with car listing and booking form.

## 📋 Description

This project is a car rental service built with HTML, CSS, and JavaScript. It displays a list of available cars with images and daily prices, allows users to rent a car instantly or book one through a form with pickup and return dates. It demonstrates dynamic DOM rendering, form handling, and basic booking logic.

## ✨ Features

- **Car Listing**: Displays available cars with images, names, and prices
- **Rent Now Button**: Quick rent action for each car
- **Booking Form**: Select a car and choose pickup/return dates
- **Dynamic Dropdown**: Car options populated from data
- **Instant Alerts**: Confirms rentals and bookings
- **Responsive Layout**: Cars wrap in a flexible grid
- **No Dependencies**: Pure vanilla JavaScript

## 🛠️ Technologies Used

- **HTML5**: Structure and form inputs
- **CSS3**: Styling and layout
- **JavaScript**: DOM manipulation and booking logic

## 📁 Project Structure

```
Car Rental Service/
├── index.html      # Main HTML file
├── styles.css      # CSS styles
├── script.js       # JavaScript logic
├── car1.jpg        # Car image 1
├── car2.jpg        # Car image 2
└── README.md       # Project documentation
```

## 🚀 How to Use

1. Clone or download the repository
2. Ensure `car1.jpg` and `car2.jpg` exist in the project folder
3. Open `index.html` in your web browser
4. Browse the available cars
5. Click **Rent Now** for instant rental, or
6. Use the booking form to select a car and dates, then click **Book Now**

## 🎨 Features in Detail

### Car Listing
- Cars rendered dynamically from a `cars` array
- Each card shows image, name, and daily price
- **Rent Now** button triggers an instant rental alert

### Booking Form
- Dropdown populated with available cars
- Pickup and return date inputs
- **Book Now** button confirms booking with details

### Data Structure
```javascript
const cars = [
  { id: 1, name: "Toyota Camry", image: "car1.jpg", price: 50 },
  { id: 2, name: "Honda Accord", image: "car2.jpg", price: 45 }
];
```

## 📝 Code Explanation

### HTML
- Header with title
- `#carList` section for dynamically rendered cars
- `#bookingForm` section with a form for booking

### CSS
- Flexbox layout for car grid
- Card styling with borders and padding
- Styled form and buttons
- Responsive wrap on smaller screens

### JavaScript
- `displayCars()`: Renders car cards and populates dropdown
- `rentCar(carId)`: Handles instant rental alert
- `submitBooking()`: Reads form values and confirms booking
- `window.onload`: Initializes the car list on page load

## ⚠️ Known Issues to Fix

1. **Duplicate ID**: The `<section>` and `<form>` both use `id="bookingForm"`. The section should use a different ID (e.g., `id="bookingSection"`).
2. **Form Not Submitting**: The form uses `type="button"` with `onclick`, which works but bypasses native form validation. Consider using `type="submit"` with `onsubmit` and `event.preventDefault()`.
3. **No Date Validation**: Return date is not validated against pickup date.
4. **No Price Calculation**: Total price is not calculated based on rental duration.
5. **Missing Images**: `car1.jpg` and `car2.jpg` must be present or the images will break.

## 💡 Future Improvements

- Add date validation (return must be after pickup)
- Calculate total price based on rental days
- Add more cars with real images
- Filter cars by type or price
- Save bookings in LocalStorage
- Add a confirmation modal instead of alerts
- Integrate a real backend for bookings
- Add availability check for selected dates
- Add a search or filter bar

## ⚠️ Browser Support

- Works on all modern browsers
- No external dependencies

## 📄 License

Open-source for personal and educational use.

## 👨‍💻 Author

Developed as a learning project to practice JavaScript, DOM manipulation, and form handling.

---

*Made with ❤️ and JavaScript*

