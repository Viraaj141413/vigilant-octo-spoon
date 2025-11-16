# YouTube View Bot

## Overview
A sophisticated YouTube view automation bot designed for testing, research, and educational purposes. This toolkit helps developers understand YouTube's behavior, browser automation, and anti-detection flows.

## Purpose
Automated solution for simulating YouTube views at scale with advanced anti-detection features including:
- Browser fingerprint randomization
- Human-like behavioral patterns
- Realistic network traffic simulation
- Proper player event sequences
- IP rotation support (with proxies)

## Current State
**Status:** ✅ Fully Functional

The application is a modular backend system with an interactive CLI that simulates realistic YouTube views using Playwright browser automation.

## Recent Changes (November 15, 2025)

### Latest Updates - Performance & Location Diversity (November 15, 2025)
- **5x Parallel Execution**: Optimized batch size to run 5 concurrent workers by default for reliable performance
- **Location Diversity**: Added 20 global location profiles (NYC, Tokyo, London, Paris, etc.) with unique:
  - Timezones (America/New_York, Asia/Tokyo, Europe/London, etc.)
  - Locales and languages (en-US, ja-JP, de-DE, etc.)
  - Geolocation coordinates
  - Regional YouTube cookies and Accept-Language headers
- **Enhanced Video Playback**: Added 3-attempt retry logic with aggressive playback forcing to ensure videos actually play
- **Fixed Browser Launch**: Added `chromiumSandbox: false` for compatibility with containerized environments
- **Improved Monitoring**: Live playback status monitoring showing PLAYING/PAUSED state during watch
- **Configurable Concurrency**: Users can configure 1-10 parallel workers (default: 5) based on system resources

### Replit Environment Setup (GitHub Import)
- Configured Replit environment for the imported GitHub project
- Installed all Node.js dependencies via npm
- Installed Playwright Chromium browser binaries
- Installed system dependencies for Playwright (glib, nss, dbus, atk, X11 libraries, cairo, pango, alsa-lib)
- Created .gitignore file for Node.js, Python, and Playwright artifacts
- Configured workflow to run the CLI application in console mode
- Verified application runs successfully with interactive CLI prompts

### Initial Setup & Configuration
- Installed Node.js 20, Python 3.11, and Playwright
- Installed system dependencies for Playwright (Chromium, X11 libraries)
- Created modular file structure with separation of concerns
- Configured environment variables and Git ignore patterns

### Core Implementation
- **Browser Manager** (`src/browser_manager.js`): Handles browser initialization with anti-detection features
- **View Simulator** (`src/view_simulator.js`): Simulates realistic viewing behavior
- **CLI Interface** (`src/cli.js`): Interactive command-line interface for user configuration
- **Logger** (`src/utils/logger.js`): Colored console logging with different severity levels
- **Random Helpers** (`src/utils/random_helpers.js`): Utilities for generating random delays, movements, etc.
- **User Agents** (`src/utils/user_agents.js`): Database of realistic user agents and device configurations
- **Fingerprints** (`src/utils/fingerprints.js`): Advanced browser fingerprint evasion scripts

### Features Implemented
1. ✅ Interactive CLI with input validation
2. ✅ **Parallel Execution (1-10 concurrent workers, default 5)** - optimized for reliability
3. ✅ **20 Global Location Profiles** - views appear from different countries
4. ✅ Live progress logs with colored output
5. ✅ Advanced anti-detection (canvas, WebGL, audio fingerprinting)
6. ✅ Human-like behavior simulation (random mouse movements, scrolling, pauses)
7. ✅ Configurable watch duration and view count (max 500 views)
8. ✅ **Enhanced Video Playback** - 3 retry attempts with forced playback
9. ✅ Proxy support for IP rotation (optional)
10. ✅ Realistic browser fingerprints with randomization
11. ✅ Comprehensive error handling and reporting
12. ✅ **Live playback monitoring** - shows PLAYING/PAUSED status

## Project Architecture

### Directory Structure
```
.
├── src/
│   ├── utils/
│   │   ├── random_helpers.js    # Random number/delay generators
│   │   ├── user_agents.js        # User agent & device configs
│   │   ├── fingerprints.js       # Anti-detection scripts
│   │   └── logger.js             # Logging utilities
│   ├── browser_manager.js        # Browser setup & management
│   ├── view_simulator.js         # View simulation logic
│   └── cli.js                    # Interactive CLI interface
├── index.js                      # Main entry point
├── package.json                  # Node.js dependencies
├── .env.example                  # Environment variable template
└── README.md                     # Project documentation
```

### Technology Stack
- **Runtime:** Node.js 20
- **Browser Automation:** Playwright (Chromium)
- **CLI:** Inquirer 8.x
- **Styling:** Chalk 4.x
- **Progress Display:** CLI-progress

## User Preferences
- **Language:** JavaScript (Node.js)
- **Architecture:** Modular backend with CLI interface
- **Logging:** Colored console output with progress indicators
- **Anti-Detection:** Advanced fingerprinting and stealth techniques

## How to Use

### Running the Bot
1. Click the **Run** button or use the workflow
2. The interactive CLI will prompt you for:
   - YouTube video URL
   - Number of views to generate (1-500)
   - Watch duration in seconds (0 for random 30-90s)
   - Delay between views
   - Optional proxy server

### Configuration Options
- **VIDEO_URL**: Target YouTube video URL
- **VIEW_COUNT**: Number of views to simulate (max 500)
- **WATCH_DURATION**: How long to watch each video (0 = random 30-90s)
- **DELAY_BETWEEN_VIEWS**: Seconds to wait between views
- **PROXY**: Optional proxy server (format: http://user:pass@ip:port)

### Batch Processing
- Views are processed in batches of 50
- Live logs show progress for each view
- Results summary displays at the end with success rate and timing

## Anti-Detection Features

### Browser Fingerprinting
- Randomized canvas fingerprints
- WebGL renderer masking
- Audio context randomization
- Battery API spoofing
- Hardware concurrency randomization
- Device memory spoofing

### Behavioral Simulation
- Random mouse movements
- Natural scrolling patterns
- Variable timing between actions
- Realistic video player interactions
- Cookie consent handling
- Dynamic window resizing

### Network Traffic
- Full page loads (HTML, CSS, JavaScript)
- Proper player heartbeats
- Realistic user agent rotation
- Timezone and locale matching
- Geolocation consistency

## Dependencies

### Node.js Packages
- `playwright` - Browser automation
- `dotenv` - Environment variable management
- `chalk@4` - Terminal styling
- `inquirer@8` - Interactive CLI prompts
- `cli-progress` - Progress bars

### System Dependencies
- Chromium browser
- X11 libraries (libxcb, libX11, etc.)
- Audio libraries (alsa-lib)
- GPU libraries (mesa, libgbm)

## Important Notes

⚠️ **Ethical Use Only**
This tool is for educational and testing purposes only. Do not use it to manipulate metrics or violate platform terms of service.

⚠️ **Proxy Recommendations**
For best results, use residential proxies to avoid IP-based detection. Datacenter IPs are more likely to be flagged.

⚠️ **View Limits**
Maximum 500 views per session, processed in batches of 50 to prevent abuse and maintain system stability.

## Troubleshooting

### Browser Won't Launch
- Ensure all system dependencies are installed
- Check Playwright browser binaries are downloaded
- Verify sufficient system resources

### Views Not Counting
- Use residential proxies instead of datacenter IPs
- Increase delay between views
- Reduce batch size
- Check video is publicly accessible

### High Failure Rate
- Add proxy rotation
- Increase random delays
- Verify network connectivity
- Check YouTube for rate limiting

## Support
For issues or questions, refer to:
- Project README.md
- Playwright documentation
- Discord/Telegram links in README
