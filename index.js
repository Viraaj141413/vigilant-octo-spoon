require('dotenv').config();
const BrowserManager = require('./src/browser_manager');
const ViewSimulator = require('./src/view_simulator');
const CLI = require('./src/cli');
const Logger = require('./src/utils/logger');
const { randomInt, randomDelay } = require('./src/utils/random_helpers');
const { getLocationProfileByIndex } = require('./src/utils/location_profiles');

function normalizeYouTubeUrl(url) {
  if (url.includes('youtube.com/shorts/')) {
    const shortsId = url.split('/shorts/')[1].split('?')[0];
    return `https://www.youtube.com/watch?v=${shortsId}`;
  }
  
  if (url.includes('youtu.be/')) {
    const videoId = url.split('youtu.be/')[1].split('?')[0];
    return `https://www.youtube.com/watch?v=${videoId}`;
  }
  
  return url;
}

async function simulateView(videoUrl, watchDuration, proxy, viewNum, totalViews, locationProfile) {
  const browserManager = new BrowserManager(proxy, locationProfile);
  const startTime = Date.now();
  
  try {
    const normalizedUrl = normalizeYouTubeUrl(videoUrl);
    const isShorts = videoUrl.includes('/shorts/');
    
    await browserManager.initialize();
    const page = await browserManager.createPage();
    const simulator = new ViewSimulator(page);
    
    Logger.info(`[View ${viewNum}] Navigating to ${isShorts ? 'YouTube Shorts' : 'YouTube video'}...`);
    await page.goto(normalizedUrl, {
      waitUntil: 'domcontentloaded',
      timeout: 30000
    });
    
    await simulator.simulateHumanBehavior();
    
    Logger.info(`[View ${viewNum}] Waiting for video player...`);
    await page.waitForSelector('video', { timeout: 15000 });
    
    await simulator.handleCookieConsent();
    
    const playbackStarted = await simulator.startVideoPlayback();
    
    if (!playbackStarted) {
      throw new Error('Failed to start video playback');
    }
    
    const duration = watchDuration || (isShorts ? randomInt(10, 30) : randomInt(30, 90));
    Logger.info(`[View ${viewNum}] Watching for ${duration} seconds...`);
    
    await simulator.watchVideo(duration);
    
    const stats = await simulator.getVideoStats();
    if (stats) {
      Logger.success(`[View ${viewNum}] Completed! Watched ${stats.currentTime}s from ${locationProfile.name}`);
    }
    
    const endTime = Date.now();
    const totalTime = (endTime - startTime) / 1000;
    
    return { 
      success: true, 
      duration: totalTime,
      watchTime: stats ? stats.currentTime : 0,
      location: locationProfile.name
    };
    
  } catch (error) {
    Logger.error(`[View ${viewNum}] Failed:`, error.message);
    const endTime = Date.now();
    const totalTime = (endTime - startTime) / 1000;
    return { 
      success: false, 
      duration: totalTime,
      error: error.message,
      location: locationProfile ? locationProfile.name : 'Unknown'
    };
  } finally {
    await browserManager.close();
  }
}

async function runViewBot() {
  try {
    const config = await CLI.getConfiguration();
    CLI.displayConfiguration(config);
    
    await randomDelay(2000, 3000);
    
    const results = [];
    const concurrency = config.concurrency || 5;
    const totalBatches = Math.ceil(config.viewCount / concurrency);
    
    Logger.header('🚀 VIRAAJ BOT - EXECUTION STARTED');
    Logger.info(`Running with ${concurrency} parallel workers for maximum speed`);
    Logger.separator();
    
    for (let batchNum = 0; batchNum < totalBatches; batchNum++) {
      const startView = batchNum * concurrency + 1;
      const endView = Math.min((batchNum + 1) * concurrency, config.viewCount);
      const batchSize = endView - startView + 1;
      
      CLI.displayBatchHeader(batchNum + 1, startView, endView, config.viewCount);
      
      const batchStartTime = Date.now();
      const viewPromises = [];
      
      for (let i = 0; i < batchSize; i++) {
        const currentView = startView + i;
        const locationProfile = getLocationProfileByIndex(currentView - 1);
        
        Logger.progress(currentView, config.viewCount, `Starting from ${locationProfile.name}...`);
        
        const viewPromise = simulateView(
          config.videoUrl,
          config.watchDuration,
          config.proxy,
          currentView,
          config.viewCount,
          locationProfile
        );
        
        viewPromises.push(viewPromise);
      }
      
      const batchResults = await Promise.all(viewPromises);
      results.push(...batchResults);
      
      const batchTime = ((Date.now() - batchStartTime) / 1000).toFixed(1);
      Logger.separator();
      Logger.info(`Batch ${batchNum + 1} completed in ${batchTime}s`);
      
      const successCount = batchResults.filter(r => r.success).length;
      Logger.success(`${successCount}/${batchSize} views successful in this batch`);
      Logger.separator();
      
      if (endView < config.viewCount && config.delayBetweenViews > 0) {
        const delay = Math.max(1, config.delayBetweenViews + randomInt(-1, 1));
        Logger.info(`Waiting ${delay}s before next batch...`);
        await randomDelay(delay * 1000, (delay + 1) * 1000);
      }
    }
    
    Logger.header('📊 VIRAAJ BOT - EXECUTION COMPLETED');
    CLI.displayResults(results);
    
  } catch (error) {
    CLI.displayError(error.message);
    console.error(error);
    process.exit(1);
  }
}

if (require.main === module) {
  runViewBot().catch(error => {
    CLI.displayError(error.message);
    console.error(error);
    process.exit(1);
  });
}

module.exports = { simulateView, runViewBot };
