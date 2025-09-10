// ClearMind Chrome Extension Content Script
// Injects ClearMind functionality into GeeksforGeeks pages

class ClearMindExtension {
  constructor() {
    this.isCalibrated = false;
    this.isTracking = false;
    this.cognitiveLoad = 2.5;
    this.gazeData = [];
    this.settings = {
      dyslexia: false,
      adhd: false,
      lowVision: false,
      fontSize: 16,
      highContrast: false
    };
    
    this.init();
  }

  async init() {
    console.log('ClearMind: Initializing...');
    
    // Load settings from Chrome storage
    await this.loadSettings();
    
    // Create UI elements
    this.createOverlayWidget();
    this.createSidebar();
    
    // Check if WebGazer is calibrated
    const calibrated = await this.getStorageValue('cm_webgazer_calibrated');
    if (calibrated) {
      this.isCalibrated = true;
      this.initializeWebGazer();
    } else {
      this.showCalibration();
    }
    
    // Apply initial text adaptations
    this.applyTextAdaptations();
  }

  async loadSettings() {
    try {
      const result = await chrome.storage.local.get([
        'cm_dyslexia', 'cm_adhd', 'cm_lowvision', 
        'cm_font', 'cm_contrast'
      ]);
      
      this.settings = {
        dyslexia: result.cm_dyslexia || false,
        adhd: result.cm_adhd || false,
        lowVision: result.cm_lowvision || false,
        fontSize: result.cm_font || 16,
        highContrast: result.cm_contrast || false
      };
    } catch (error) {
      console.warn('ClearMind: Failed to load settings', error);
    }
  }

  async saveSettings() {
    try {
      await chrome.storage.local.set({
        cm_dyslexia: this.settings.dyslexia,
        cm_adhd: this.settings.adhd,
        cm_lowvision: this.settings.lowVision,
        cm_font: this.settings.fontSize,
        cm_contrast: this.settings.highContrast
      });
    } catch (error) {
      console.warn('ClearMind: Failed to save settings', error);
    }
  }

  async getStorageValue(key) {
    try {
      const result = await chrome.storage.local.get(key);
      return result[key];
    } catch (error) {
      return null;
    }
  }

  createOverlayWidget() {
    const widget = document.createElement('div');
    widget.id = 'cm-overlay-widget';
    widget.className = 'cm-widget';
    widget.innerHTML = `
      <div class="cm-widget-content">
        <div class="cm-load-score">${this.cognitiveLoad.toFixed(0)}</div>
        <div class="cm-load-label">CL</div>
      </div>
    `;
    
    widget.addEventListener('click', () => this.toggleSidebar());
    document.body.appendChild(widget);
  }

  createSidebar() {
    const sidebar = document.createElement('div');
    sidebar.id = 'cm-sidebar';
    sidebar.className = 'cm-sidebar';
    sidebar.innerHTML = `
      <div class="cm-sidebar-header">
        <h2>ClearMind Settings</h2>
        <button id="cm-close-sidebar">×</button>
      </div>
      <div class="cm-sidebar-content">
        <div class="cm-setting-group">
          <h3>Eye Tracking</h3>
          <label class="cm-toggle">
            <input type="checkbox" id="cm-tracking-toggle" ${this.isTracking ? 'checked' : ''}>
            <span>Camera Tracking</span>
          </label>
        </div>
        
        <div class="cm-setting-group">
          <h3>Text Adaptations</h3>
          
          <label class="cm-toggle">
            <input type="checkbox" id="cm-dyslexia-toggle" ${this.settings.dyslexia ? 'checked' : ''}>
            <span>Bionic Reading (Dyslexia)</span>
          </label>
          
          <label class="cm-toggle">
            <input type="checkbox" id="cm-adhd-toggle" ${this.settings.adhd ? 'checked' : ''}>
            <span>Focus Mode (ADHD)</span>
          </label>
          
          <label class="cm-toggle">
            <input type="checkbox" id="cm-contrast-toggle" ${this.settings.highContrast ? 'checked' : ''}>
            <span>High Contrast</span>
          </label>
          
          <div class="cm-slider-group">
            <label>Font Size: <span id="cm-font-size-value">${this.settings.fontSize}px</span></label>
            <input type="range" id="cm-font-slider" min="14" max="24" value="${this.settings.fontSize}">
          </div>
        </div>
        
        <div class="cm-setting-group">
          <h3>Cognitive Load: <span id="cm-load-display">${this.cognitiveLoad.toFixed(1)}</span></h3>
          <div class="cm-load-chart" id="cm-load-chart">Chart placeholder</div>
        </div>
      </div>
    `;
    
    document.body.appendChild(sidebar);
    this.bindSidebarEvents();
  }

  bindSidebarEvents() {
    document.getElementById('cm-close-sidebar').addEventListener('click', () => {
      this.toggleSidebar();
    });

    document.getElementById('cm-tracking-toggle').addEventListener('change', (e) => {
      this.toggleTracking(e.target.checked);
    });

    document.getElementById('cm-dyslexia-toggle').addEventListener('change', (e) => {
      this.settings.dyslexia = e.target.checked;
      this.applyTextAdaptations();
      this.saveSettings();
    });

    document.getElementById('cm-adhd-toggle').addEventListener('change', (e) => {
      this.settings.adhd = e.target.checked;
      this.applyTextAdaptations();
      this.saveSettings();
    });

    document.getElementById('cm-contrast-toggle').addEventListener('change', (e) => {
      this.settings.highContrast = e.target.checked;
      this.applyTextAdaptations();
      this.saveSettings();
    });

    document.getElementById('cm-font-slider').addEventListener('input', (e) => {
      this.settings.fontSize = parseInt(e.target.value);
      document.getElementById('cm-font-size-value').textContent = `${this.settings.fontSize}px`;
      this.applyTextAdaptations();
    });

    document.getElementById('cm-font-slider').addEventListener('change', () => {
      this.saveSettings();
    });
  }

  toggleSidebar() {
    const sidebar = document.getElementById('cm-sidebar');
    sidebar.classList.toggle('open');
  }

  showCalibration() {
    const calibrationOverlay = document.createElement('div');
    calibrationOverlay.id = 'cm-calibration-overlay';
    calibrationOverlay.className = 'cm-calibration-overlay';
    calibrationOverlay.innerHTML = `
      <div class="cm-calibration-content">
        <h2>ClearMind Eye Tracking Calibration</h2>
        <p>Click each dot to calibrate your eye movements</p>
        <div class="cm-calibration-progress">Progress: <span id="cm-progress">0/9</span></div>
        <div class="cm-calibration-grid" id="cm-calibration-grid">
          ${this.generateCalibrationDots()}
        </div>
        <button id="cm-start-calibration">Start Calibration</button>
      </div>
    `;
    
    document.body.appendChild(calibrationOverlay);
    this.bindCalibrationEvents();
  }

  generateCalibrationDots() {
    const positions = [
      {x: 10, y: 10}, {x: 50, y: 10}, {x: 90, y: 10},
      {x: 10, y: 50}, {x: 50, y: 50}, {x: 90, y: 50},
      {x: 10, y: 90}, {x: 50, y: 90}, {x: 90, y: 90}
    ];
    
    return positions.map((pos, index) => 
      `<div class="cm-calibration-dot" data-index="${index}" style="left: ${pos.x}%; top: ${pos.y}%">${index + 1}</div>`
    ).join('');
  }

  bindCalibrationEvents() {
    let completedDots = 0;
    
    document.getElementById('cm-start-calibration').addEventListener('click', () => {
      document.querySelector('.cm-calibration-grid').style.display = 'block';
      document.getElementById('cm-start-calibration').style.display = 'none';
    });

    document.querySelectorAll('.cm-calibration-dot').forEach(dot => {
      dot.addEventListener('click', async () => {
        if (!dot.classList.contains('completed')) {
          dot.classList.add('completed');
          completedDots++;
          document.getElementById('cm-progress').textContent = `${completedDots}/9`;
          
          if (completedDots === 9) {
            await this.completeCalibration();
          }
        }
      });
    });
  }

  async completeCalibration() {
    try {
      await chrome.storage.local.set({ cm_webgazer_calibrated: true });
      this.isCalibrated = true;
      
      setTimeout(() => {
        document.getElementById('cm-calibration-overlay').remove();
        this.initializeWebGazer();
      }, 1000);
    } catch (error) {
      console.error('ClearMind: Calibration failed', error);
    }
  }

  async initializeWebGazer() {
    try {
      // In a real implementation, load WebGazer.js
      console.log('ClearMind: WebGazer initialized');
      this.startTracking();
    } catch (error) {
      console.error('ClearMind: WebGazer initialization failed', error);
    }
  }

  startTracking() {
    if (!this.isCalibrated) return;
    
    this.isTracking = true;
    console.log('ClearMind: Eye tracking started');
    
    // Simulate cognitive load updates
    this.trackingInterval = setInterval(() => {
      this.updateCognitiveLoad();
      this.checkForZonedOut();
      this.checkForConfusion();
    }, 2000);
  }

  stopTracking() {
    this.isTracking = false;
    if (this.trackingInterval) {
      clearInterval(this.trackingInterval);
    }
    console.log('ClearMind: Eye tracking stopped');
  }

  toggleTracking(enabled) {
    if (enabled) {
      this.startTracking();
    } else {
      this.stopTracking();
    }
  }

  updateCognitiveLoad() {
    // Simulate cognitive load calculation
    this.cognitiveLoad = 2 + Math.random() * 6; // 2-8 range
    
    const widget = document.querySelector('.cm-load-score');
    if (widget) {
      widget.textContent = this.cognitiveLoad.toFixed(0);
    }
    
    const display = document.getElementById('cm-load-display');
    if (display) {
      display.textContent = this.cognitiveLoad.toFixed(1);
    }
  }

  checkForZonedOut() {
    // Simulate zoned out detection
    if (Math.random() < 0.1) { // 10% chance
      this.showZonedOutAlert();
    }
  }

  checkForConfusion() {
    // Simulate confusion detection
    if (Math.random() < 0.05) { // 5% chance
      this.triggerTextToSpeech();
    }
  }

  showZonedOutAlert() {
    const alert = document.createElement('div');
    alert.className = 'cm-zoned-out-alert';
    alert.innerHTML = `
      <div class="cm-ripple"></div>
      <div class="cm-alert-content">
        <h3>Wake up!</h3>
        <p>You seem to be zoning out. Take a quick break?</p>
      </div>
    `;
    
    document.body.appendChild(alert);
    
    setTimeout(() => {
      alert.remove();
    }, 3000);
  }

  triggerTextToSpeech() {
    const firstParagraph = document.querySelector('p');
    if (firstParagraph && 'speechSynthesis' in window) {
      const text = firstParagraph.textContent.substring(0, 200);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
      
      console.log('ClearMind: TTS triggered for confusion');
    }
  }

  applyTextAdaptations() {
    const root = document.documentElement;
    
    // Apply font size
    root.style.setProperty('--cm-adaptive-font-size', `${this.settings.fontSize}px`);
    
    // Apply bionic reading for dyslexia
    if (this.settings.dyslexia) {
      this.applyBionicReading();
    }
    
    // Apply focus mode for ADHD
    if (this.settings.adhd) {
      document.body.classList.add('cm-focus-mode');
    } else {
      document.body.classList.remove('cm-focus-mode');
    }
    
    // Apply high contrast
    if (this.settings.highContrast) {
      document.body.classList.add('cm-high-contrast');
    } else {
      document.body.classList.remove('cm-high-contrast');
    }
  }

  applyBionicReading() {
    const textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li, span');
    
    textElements.forEach(element => {
      if (element.classList.contains('cm-bionic-processed')) return;
      
      const text = element.textContent;
      const words = text.split(' ');
      
      const bionicHTML = words.map(word => {
        const midPoint = Math.ceil(word.length / 2);
        const boldPart = word.slice(0, midPoint);
        const normalPart = word.slice(midPoint);
        return `<span class="cm-bionic">${boldPart}</span>${normalPart}`;
      }).join(' ');
      
      element.innerHTML = bionicHTML;
      element.classList.add('cm-bionic-processed');
    });
  }
}

// Initialize ClearMind when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new ClearMindExtension();
  });
} else {
  new ClearMindExtension();
}