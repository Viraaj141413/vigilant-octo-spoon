const { chromium } = require('playwright');
const { randomElement, randomInt } = require('./utils/random_helpers');
const { USER_AGENTS, SCREEN_RESOLUTIONS, LOCALES, TIMEZONES, DEVICE_SCALE_FACTORS } = require('./utils/user_agents');
const { getStealthScript } = require('./utils/fingerprints');
const Logger = require('./utils/logger');

class BrowserManager {
  constructor(proxy = null, locationProfile = null) {
    this.proxy = proxy;
    this.locationProfile = locationProfile;
    this.browser = null;
    this.context = null;
  }
  
  async initialize() {
    const resolution = randomElement(SCREEN_RESOLUTIONS);
    const userAgent = randomElement(USER_AGENTS);
    const deviceScaleFactor = randomElement(DEVICE_SCALE_FACTORS);
    
    const locale = this.locationProfile ? this.locationProfile.locale : randomElement(LOCALES);
    const timezone = this.locationProfile ? this.locationProfile.timezone : randomElement(TIMEZONES);
    const locationName = this.locationProfile ? this.locationProfile.name : 'Random';
    
    Logger.info('Browser configuration:', `${resolution.width}x${resolution.height}, Location: ${locationName}`);
    
    const browserArgs = [
      '--disable-blink-features=AutomationControlled',
      '--disable-dev-shm-usage',
      '--disable-setuid-sandbox',
      '--no-sandbox',
      '--disable-web-security',
      '--disable-features=IsolateOrigins,site-per-process',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-infobars',
      '--window-position=0,0',
      `--window-size=${resolution.width},${resolution.height}`
    ];
    
    try {
      this.browser = await chromium.launch({
        headless: true,
        chromiumSandbox: false,
        args: browserArgs,
        ignoreDefaultArgs: ['--enable-automation']
      });
    } catch (error) {
      Logger.error('Failed to launch browser:', error.message);
      throw new Error(`Browser launch failed: ${error.message}`);
    }
    
    const geolocation = this.locationProfile 
      ? this.locationProfile.geolocation 
      : this.getRandomGeolocation();
    
    const contextOptions = {
      userAgent: userAgent,
      viewport: resolution,
      locale: locale,
      timezoneId: timezone,
      deviceScaleFactor: deviceScaleFactor,
      isMobile: false,
      hasTouch: false,
      javaScriptEnabled: true,
      acceptDownloads: false,
      ignoreHTTPSErrors: true,
      bypassCSP: true,
      permissions: ['geolocation', 'notifications'],
      geolocation: geolocation,
      colorScheme: randomElement(['light', 'dark']),
      extraHTTPHeaders: this.locationProfile ? {
        'Accept-Language': this.locationProfile.language
      } : {}
    };
    
    if (this.proxy) {
      contextOptions.proxy = { server: this.proxy };
      Logger.info('Using proxy:', this.proxy);
    }
    
    this.context = await this.browser.newContext(contextOptions);
    
    await this.context.addInitScript(getStealthScript());
    
    const tzForCookie = timezone.replace('/', '.');
    
    await this.context.addCookies([
      {
        name: 'CONSENT',
        value: 'YES+cb',
        domain: '.youtube.com',
        path: '/'
      },
      {
        name: 'PREF',
        value: `tz=${tzForCookie}&gl=${this.locationProfile ? this.locationProfile.country : 'US'}`,
        domain: '.youtube.com',
        path: '/'
      }
    ]);
    
    Logger.success('Browser initialized successfully');
  }
  
  getRandomGeolocation() {
    const locations = [
      { latitude: 40.7128, longitude: -74.0060 },
      { latitude: 34.0522, longitude: -118.2437 },
      { latitude: 51.5074, longitude: -0.1278 },
      { latitude: 48.8566, longitude: 2.3522 },
      { latitude: 43.6532, longitude: -79.3832 }
    ];
    return randomElement(locations);
  }
  
  async createPage() {
    if (!this.context) {
      await this.initialize();
    }
    return await this.context.newPage();
  }
  
  async close() {
    if (this.browser) {
      await this.browser.close();
      Logger.info('Browser closed');
    }
  }
}

module.exports = BrowserManager;
