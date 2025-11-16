const { randomInt, randomDelay, randomElement } = require('./utils/random_helpers');
const Logger = require('./utils/logger');

class ViewSimulator {
  constructor(page) {
    this.page = page;
  }
  
  async simulateHumanBehavior() {
    await randomDelay(500, 2000);
    
    if (Math.random() < 0.7) {
      const scrollAmount = randomInt(100, 400);
      await this.page.evaluate((amount) => {
        window.scrollBy({ 
          top: amount, 
          behavior: 'smooth' 
        });
      }, scrollAmount);
      await randomDelay(800, 1500);
    }
    
    if (Math.random() < 0.5) {
      const x = randomInt(200, 800);
      const y = randomInt(200, 600);
      const steps = randomInt(10, 30);
      await this.page.mouse.move(x, y, { steps });
    }
  }
  
  async handleCookieConsent() {
    try {
      const cookieSelectors = [
        'button[aria-label*="Accept"]',
        'button[aria-label*="Reject"]',
        'tp-yt-paper-button:has-text("Accept")',
        'button:has-text("Accept all")',
        'button:has-text("Reject all")'
      ];
      
      for (const selector of cookieSelectors) {
        const button = await this.page.$(selector);
        if (button) {
          Logger.action('Handling cookie consent');
          await button.click();
          await randomDelay(500, 1000);
          break;
        }
      }
    } catch (error) {
      Logger.warn('No cookie consent found or error', error.message);
    }
  }
  
  async startVideoPlayback() {
    try {
      await randomDelay(1000, 2000);
      
      for (let attempt = 1; attempt <= 3; attempt++) {
        const playButton = await this.page.$('button.ytp-large-play-button');
        if (playButton && await playButton.isVisible()) {
          Logger.action(`Clicking play button (attempt ${attempt})`);
          await playButton.click();
          await randomDelay(800, 1500);
        }
        
        Logger.action('Forcing video playback via JavaScript');
        await this.page.evaluate(() => {
          const video = document.querySelector('video');
          if (video) {
            video.muted = false;
            video.volume = 0.5;
            const playPromise = video.play();
            if (playPromise !== undefined) {
              playPromise.catch(() => {
                video.muted = true;
                video.play();
              });
            }
          }
        });
        
        await randomDelay(1500, 2500);
        
        const isPlaying = await this.page.evaluate(() => {
          const video = document.querySelector('video');
          if (!video) return false;
          
          if (video.paused) {
            video.play();
          }
          
          return !video.paused && video.currentTime > 0;
        });
        
        if (isPlaying) {
          Logger.success('✓ Video playback confirmed - video is playing!');
          return true;
        }
        
        Logger.warn(`Attempt ${attempt} - video not playing, retrying...`);
        await randomDelay(1000, 2000);
      }
      
      Logger.error('Failed to start video playback after 3 attempts');
      return false;
      
    } catch (error) {
      Logger.error('Failed to start playback:', error.message);
      return false;
    }
  }
  
  async watchVideo(duration) {
    const checkInterval = 5000;
    const totalChecks = Math.floor(duration * 1000 / checkInterval);
    
    for (let i = 0; i < totalChecks; i++) {
      await randomDelay(checkInterval - 500, checkInterval + 500);
      
      const videoStatus = await this.page.evaluate(() => {
        const video = document.querySelector('video');
        if (!video) return null;
        
        if (video.paused) {
          video.play();
        }
        
        return {
          currentTime: Math.floor(video.currentTime),
          paused: video.paused,
          ended: video.ended,
          isPlaying: !video.paused && !video.ended
        };
      });
      
      if (videoStatus) {
        Logger.info(`⏱ Watch progress: ${videoStatus.currentTime}s (${videoStatus.isPlaying ? 'PLAYING' : 'PAUSED'})`);
        
        if (!videoStatus.isPlaying) {
          Logger.warn('⚠ Video stopped, forcing playback...');
          await this.page.evaluate(() => {
            const video = document.querySelector('video');
            if (video) {
              video.muted = true;
              video.play();
            }
          });
        }
      }
      
      if (Math.random() < 0.15) {
        await this.performRandomAction();
      }
    }
  }
  
  async performRandomAction() {
    const actions = [
      async () => {
        Logger.action('Random mouse movement');
        await this.page.mouse.move(
          randomInt(100, 1000), 
          randomInt(100, 700), 
          { steps: randomInt(5, 15) }
        );
      },
      async () => {
        Logger.action('Random scroll');
        await this.page.evaluate(() => {
          window.scrollBy({ 
            top: Math.random() * 200 - 100, 
            behavior: 'smooth' 
          });
        });
      },
      async () => {
        Logger.action('Hovering over video player');
        const player = await this.page.$('video');
        if (player) {
          await player.hover();
        }
      },
      async () => {
        Logger.action('Moving mouse to random position');
        const box = await this.page.evaluate(() => {
          const video = document.querySelector('video');
          if (!video) return null;
          const rect = video.getBoundingClientRect();
          return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
        });
        if (box) {
          await this.page.mouse.move(
            box.x + randomInt(0, box.width),
            box.y + randomInt(0, box.height),
            { steps: randomInt(5, 10) }
          );
        }
      }
    ];
    
    const action = randomElement(actions);
    await action();
  }
  
  async getVideoStats() {
    return await this.page.evaluate(() => {
      const video = document.querySelector('video');
      if (!video) return null;
      
      return {
        currentTime: Math.floor(video.currentTime),
        duration: Math.floor(video.duration),
        paused: video.paused,
        ended: video.ended,
        muted: video.muted,
        volume: video.volume
      };
    });
  }
}

module.exports = ViewSimulator;
