# Music Visualizer

A real-time music visualizer that displays frequency bars while audio plays.

## 📋 Description

This project is a music visualizer built with HTML, CSS, and JavaScript. Users upload an audio file, and the app plays it while displaying real-time frequency bars on a canvas using the Web Audio API. It uses an `AnalyserNode` to extract frequency data and renders animated bars synchronized to the audio.

## ✨ Features

- **File Upload**: Load any audio file from your device
- **Real-Time Visualization**: Frequency bars animate with the music
- **Web Audio API**: Uses `AnalyserNode` for frequency data
- **Canvas Rendering**: Smooth bar animation using `requestAnimationFrame`
- **Auto Playback**: Audio starts playing immediately after loading
- **Color Gradient**: Bar colors shift based on frequency intensity
- **Simple UI**: Clean, centered layout with minimal controls
- **No Dependencies**: Pure vanilla JavaScript

## 🛠️ Technologies Used

- **HTML5**: Structure, `<input type="file">`, and `<canvas>`
- **CSS3**: Styling and layout
- **JavaScript**: Web Audio API, FileReader, and Canvas 2D
- **Web Audio API**: Audio decoding and analysis

## 📁 Project Structure

```
Music Visualizer/
├── index.html      # Main HTML file
├── styles.css      # CSS styles
├── script.js       # JavaScript logic
└── README.md       # Project documentation
```

## 🚀 How to Use

1. Clone or download the repository
2. Open `index.html` in your web browser
3. Click the file input and select an audio file (MP3, WAV, etc.)
4. The audio plays automatically with a live visualizer

## 🎨 Features in Detail

### File Loading
- Uses `FileReader.readAsArrayBuffer()` to read the audio file
- Decodes audio with `AudioContext.decodeAudioData()`

### Audio Analysis
- `AnalyserNode` with `fftSize = 256`
- `frequencyBinCount` determines bar count (128 bars)
- `getByteFrequencyData()` retrieves frequency amplitudes

### Visualization
- Bars drawn on `<canvas>` using `fillRect()`
- Bar height based on frequency data
- Bar color shifts based on intensity
- `requestAnimationFrame` for smooth 60 FPS animation

## 📝 Code Explanation

### HTML
- Container with title, file input, and canvas
- Canvas sized at 100% width and 300px height

### CSS
- Centered layout with Flexbox
- Card-style container with shadow
- Light background for canvas

### JavaScript
- `handleFile()`: Reads selected file as ArrayBuffer
- `initAudio()`: Sets up `AudioContext`, `AnalyserNode`, and `BufferSource`
- `visualize()`: Draws bars on canvas using frequency data
- `requestAnimationFrame`: Loops the visualization

## 🔧 Configuration

### Adjust Sensitivity
Change the `fftSize` in `script.js`:
```javascript
analyser.fftSize = 256; // Higher = more bars, lower = fewer bars
```

### Change Bar Color
Modify the `fillStyle` in `visualize()`:
```javascript
ctx.fillStyle = `rgb(${barHeight + 100}, 50, 50)`;
```

## ⚠️ Important Notes

- **User Interaction Required**: Browsers require a user gesture to start audio
- **CORS**: Audio files must be same-origin or CORS-enabled
- **File Format**: Supports formats the browser can decode (MP3, WAV, OGG)

## 💡 Future Improvements

- Add play/pause controls
- Support drag-and-drop file loading
- Add volume slider
- Multiple visualization styles (waveform, circular)
- Show track name and duration
- Save visualization as image
- Add color theme picker

## ⚠️ Browser Support

- Works on all modern browsers
- Requires Web Audio API support
- Best on Chrome, Edge, Firefox, Safari

## 📄 License

Open-source for personal and educational use.

## 👨‍💻 Author

Developed as a learning project to practice JavaScript, Web Audio API, and Canvas rendering.

---

*Made with ❤️ and JavaScript*


