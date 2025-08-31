# Diffie-Hellman Key Exchange Demo

An interactive web application demonstrating the Diffie-Hellman key exchange protocol through three different visualization methods: color mixing, small numbers, and real-world cryptographic implementation.

## 🚀 Quick Start

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server setup required - runs entirely in the browser

### Running the App

1. **Clone or download** this repository to your local machine
2. **Open the app** by double-clicking `index.html` or right-click → "Open with" → your preferred web browser
3. **Alternative method**: Open your web browser and drag `index.html` into the browser window

That's it! The app will load and you can immediately start exploring the demos.

## 📱 Features

### Three Demo Modes

1. **🎨 Color Mixing Demo** (6 steps)
   - Visual representation using color combinations
   - Shows how mixing colors is like mathematical operations
   - Perfect for intuitive understanding

2. **🔢 Small Numbers Demo** (8 steps)
   - Uses small prime numbers for clear mathematical steps
   - Step-by-step calculations with real numbers
   - Great for understanding the underlying math

3. **🔐 Real Implementation Demo** (7 steps)
   - Uses actual cryptographic parameters (RFC 3526 - 1536-bit)
   - Shows real-world scale numbers
   - Demonstrates production-level security

### Navigation Features

- **Step-by-step progression**: Each demo reveals steps progressively
- **Cumulative view**: Previous steps remain visible as you advance
- **Fixed bottom navigation**: Controls always accessible at bottom of screen
- **Reset functionality**: Generate new examples with fresh random values
- **Responsive design**: Works on desktop, tablet, and mobile devices

## 🎮 How to Use

### Basic Navigation

1. **Switch demos**: Click the top navigation buttons (Color Mixing / Small Numbers / Real Implementation)
2. **Navigate steps**: Use the bottom navigation bar
   - **Next**: Advance to the next step
   - **Previous**: Go back to review earlier steps
   - **Reset**: Generate a new example and start over

### For Presentations

- Use **Next** button to reveal concepts step-by-step
- All previous steps remain visible for context
- **Reset** to generate fresh examples between presentations
- Bottom navigation stays accessible even when scrolling

## 🏗️ File Structure

```
diffie-hellman/
├── index.html          # Main HTML file
├── script.js           # JavaScript logic and calculations
├── style.css          # Styling and animations
└── README.md          # This file
```

## 🧮 Technical Details

### Cryptographic Implementation

- **Prime**: Uses RFC 3526 1536-bit MODP Group prime
- **Generator**: Uses generator value of 2
- **Private keys**: 384-bit random values
- **Calculations**: JavaScript BigInt for accurate large number arithmetic
- **Security**: Demonstrates cryptographically sound parameters

### Mathematical Foundation

The app implements the standard Diffie-Hellman protocol:

1. **Public parameters**: Prime `p` and generator `g` (known to everyone)
2. **Private keys**: Alice chooses `a`, Bob chooses `b` (secret)
3. **Public keys**: Alice calculates `A = g^a mod p`, Bob calculates `B = g^b mod p`
4. **Key exchange**: Alice and Bob share their public keys
5. **Shared secret**: Alice calculates `s = B^a mod p`, Bob calculates `s = A^b mod p`
6. **Result**: Both parties have the same shared secret `s = g^(ab) mod p`

## 🎓 Educational Use

Perfect for:
- **Cryptography courses**: Visual demonstration of key exchange
- **Security presentations**: Professional-looking interface
- **Self-study**: Step-by-step learning progression
- **Conference talks**: Engaging visual explanations

## 🌐 Browser Compatibility

- ✅ Chrome 67+
- ✅ Firefox 68+
- ✅ Safari 14+
- ✅ Edge 79+

## 🔧 Customization

### Modifying Parameters

To use different cryptographic parameters, edit `script.js`:

```javascript
// In generateDemoData() for 'real' demo
const p = "YOUR_PRIME_HERE";  // Replace with your prime
const g = "YOUR_GENERATOR";   // Replace with your generator
```

### Styling Changes

Modify `style.css` to customize:
- Colors and gradients
- Animation speeds
- Layout and spacing
- Typography

## 🐛 Troubleshooting

### Common Issues

**App doesn't load:**
- Ensure JavaScript is enabled in your browser
- Try opening in a different browser
- Check browser console for error messages

**Steps not advancing:**
- Click directly on the Next button in the bottom navigation
- Try refreshing the page and starting over

**Mobile display issues:**
- The app is responsive but works best on tablets and larger screens
- Portrait orientation recommended for mobile devices

## 🤝 Contributing

This is a educational demonstration app. Feel free to:
- Fork the repository
- Add new visualization methods
- Improve the mathematical explanations
- Enhance the user interface

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- RFC 3526 for standardized Diffie-Hellman parameters
- Color mixing analogy inspired by cryptography education materials
- Built with vanilla HTML, CSS, and JavaScript for maximum compatibility

---

**Need help?** Open an issue or check the browser console for debugging information.