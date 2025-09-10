# ClearMind - AI-Powered Reading Accessibility

**ClearMind** is an innovative accessibility tool that uses webcam-based eye-tracking to monitor cognitive load and adapt text in real-time for users with dyslexia, ADHD, and low vision. Built for the Manipal Hackathon 2024.

## 🎯 Problem Statement

Reading online content is challenging for users with:
- **Dyslexia**: Letter confusion and reading difficulties
- **ADHD**: Attention drift and focus issues  
- **Low Vision**: Small text and poor contrast

Existing accessibility tools are static and don't adapt to individual reading patterns in real-time.

## 🚀 Solution

ClearMind uses **WebGazer.js** eye-tracking to:
- Monitor reading patterns and cognitive load
- Detect fixations, regressions, and confusion
- Dynamically adapt text presentation
- Provide personalized accessibility features

### Key Features

✅ **9-Dot Calibration System** - Quick eye-tracking setup  
✅ **Real-time Cognitive Load Monitoring** - 1-10 scale with visual feedback  
✅ **Bionic Reading** - Bold first half of words for dyslexia support  
✅ **Focus Mode** - Dim non-text elements for ADHD  
✅ **Dynamic Font Scaling** - 14-24px adaptive sizing  
✅ **High Contrast Mode** - Enhanced visibility for low vision  
✅ **Zoned-Out Detection** - Ripple animation after 3s fixation  
✅ **Confusion Detection** - TTS with word-by-word highlighting  
✅ **Cognitive Load Trends** - Chart.js visualization  
✅ **Privacy-First** - All processing local, no data transmission  

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript + Tailwind CSS
- **Eye Tracking**: WebGazer.js (simulated in web demo)
- **Charts**: Chart.js + React-Chart.js-2
- **Build Tool**: Vite
- **UI Components**: shadcn/ui
- **Font**: Lexend (accessibility-optimized)

## 🎨 Design System

**ClearMind follows a minimalist black-and-white design inspired by Endel:**
- Pure black & white palette with subtle grays
- Lexend font family for maximum readability
- High contrast ratios for accessibility
- Subtle animations and transitions
- Clean, distraction-free interface

## 📦 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Quick Start

```bash
# Clone the repository
git clone <repository-url>
cd clearmind

# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:8080
```

### Build for Production

```bash
# Create production build
npm run build

# Preview production build
npm run preview
```

## 🔧 Chrome Extension Setup

### Converting to Chrome Extension

1. **Build the React app:**
   ```bash
   npm run build
   ```

2. **Prepare extension (optional script):**
   ```bash
   node build-extension.js
   ```

3. **Extension structure:**
   ```
   chrome-extension/
   ├── manifest.json          # Extension configuration
   ├── popup.html             # Settings popup (from React build)
   ├── scripts/
   │   ├── background.js      # Service worker
   │   ├── content.js         # Main functionality
   │   └── webgazer.min.js    # Eye-tracking library
   ├── styles/
   │   └── extension.css      # Extension-specific styles
   └── icons/
       └── icon*.png          # Extension icons
   ```

4. **Load in Chrome/Edge:**
   - Open `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `chrome-extension/` folder

### Testing Extension

1. Navigate to [GeeksforGeeks](https://www.geeksforgeeks.org/)
2. The ClearMind widget should appear in bottom-right
3. Click to open settings sidebar
4. Test calibration and text adaptations
5. Check console for logs:
   - "ClearMind: Initializing..."
   - "ClearMind: WebGazer initialized"
   - "ClearMind: Eye tracking started"

## 🧪 Features Demo

### 1. Calibration System
- Click 9 calibration dots in sequence
- Each dot turns green when completed
- Progress counter shows "X/9"
- Saves calibration status locally

### 2. Cognitive Load Monitoring
- Real-time score (1-10) in overlay widget
- Color-coded feedback (green/yellow/red)
- Trend visualization with Chart.js
- Statistics: min/avg/max values

### 3. Text Adaptations
- **Bionic Reading**: Bold first half of words
- **Font Scaling**: 14-24px with slider control
- **Focus Mode**: Dim non-text elements
- **High Contrast**: Enhanced visibility

### 4. Smart Detection
- **Zoned Out**: Ripple animation after 3s fixation
- **Confusion**: TTS with word highlighting
- **Regression**: Detects re-reading patterns

## 🔒 Privacy & Security

- **100% Local Processing**: No data leaves your browser
- **No Server Communication**: All AI processing client-side
- **Webcam Privacy**: Video feed not stored or transmitted
- **Optional Tracking**: Camera can be paused anytime
- **Data Control**: Settings stored locally only

## 📊 Usage Analytics

ClearMind tracks (locally):
- Reading speed and patterns
- Cognitive load over time
- Feature usage statistics
- Adaptation effectiveness

## 🎯 Target Users

- **Students** with learning disabilities
- **Professionals** with reading challenges
- **Researchers** studying accessibility
- **Developers** building inclusive tools

## 🏆 Hackathon Highlights

**Built for Manipal Hackathon 2024**

### Innovation Points:
- First eye-tracking accessibility tool for web
- Real-time adaptive text processing
- Privacy-first design philosophy
- Cross-disability support (dyslexia + ADHD + low vision)

### Technical Achievements:
- WebGazer.js integration
- Real-time cognitive load calculation
- Chrome Extension architecture
- Responsive design system

### Demo Script (2 minutes):
> "ClearMind transforms reading with webcam-based eye-tracking. Start with quick 9-dot calibration, then watch as text adapts in real-time. Bionic reading for dyslexia, focus mode for ADHD, font scaling for low vision — all private, all local. When you zone out, ClearMind gently nudges you back. Accessible, private, and elegant — reading made inclusive."

## 🚧 Known Limitations

- WebGazer.js requires good lighting conditions
- Calibration needed for each session
- Limited to Chromium-based browsers
- GeeksforGeeks-specific optimizations
- Simulated eye-tracking in web demo

## 🔮 Future Roadmap

- [ ] Support for more websites (Medium, Wikipedia, etc.)
- [ ] Machine learning model for personalization  
- [ ] Voice control integration
- [ ] Multi-language support
- [ ] Mobile app development
- [ ] Research collaboration features
- [ ] Real WebGazer.js integration
- [ ] Advanced cognitive load algorithms

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

### Development Setup

```bash
# Fork the repository
git clone <your-fork>
cd clearmind

# Create feature branch
git checkout -b feature/amazing-feature

# Make changes and test
npm run dev

# Submit pull request
```

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **WebGazer.js** team for eye-tracking technology
- **shadcn/ui** for beautiful components
- **Manipal University** for hosting the hackathon
- **Accessibility community** for feedback and testing

---

**Made with ❤️ for the Manipal Hackathon 2024**

**Team ClearMind** | Built with Lovable | [Demo](https://clearmind-demo.lovable.app)