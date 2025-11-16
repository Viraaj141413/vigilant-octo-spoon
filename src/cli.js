const inquirer = require('inquirer');
const chalk = require('chalk');

class CLI {
  static displayWelcomeBanner() {
    console.clear();
    console.log(chalk.cyan.bold(`
╔════════════════════════════════════════════════════════════════════╗
║                                                                    ║
║   ██╗   ██╗██╗██████╗  █████╗  █████╗      ██╗    ██████╗  ██████╗████████╗   ║
║   ██║   ██║██║██╔══██╗██╔══██╗██╔══██╗     ██║    ██╔══██╗██╔═══██╗╚══██╔══╝   ║
║   ██║   ██║██║██████╔╝███████║███████║     ██║    ██████╔╝██║   ██║   ██║      ║
║   ╚██╗ ██╔╝██║██╔══██╗██╔══██║██╔══██║██   ██║    ██╔══██╗██║   ██║   ██║      ║
║    ╚████╔╝ ██║██║  ██║██║  ██║██║  ██║╚█████╔╝    ██████╔╝╚██████╔╝   ██║      ║
║     ╚═══╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝ ╚════╝     ╚═════╝  ╚═════╝    ╚═╝      ║
║                                                                    ║
║              ${chalk.yellow('YouTube Automation Suite v2.0')}                     ║
║         ${chalk.gray('Advanced View Generation & Analytics Platform')}          ║
║                                                                    ║
╚════════════════════════════════════════════════════════════════════╝
    `));
    console.log(chalk.gray('  » Professional YouTube view automation with anti-detection'));
    console.log(chalk.gray('  » Supports YouTube Videos & Shorts'));
    console.log(chalk.gray('  » Advanced fingerprinting & behavioral simulation\n'));
  }
  
  static async getConfiguration() {
    this.displayWelcomeBanner();
    
    console.log(chalk.bold.magenta('═'.repeat(70)));
    console.log(chalk.bold.white('                    CONFIGURATION SETUP'));
    console.log(chalk.bold.magenta('═'.repeat(70) + '\n'));
    
    const questions = [
      {
        type: 'input',
        name: 'videoUrl',
        message: chalk.cyan('🎥 Enter YouTube video/shorts URL:'),
        default: 'https://www.youtube.com/watch?v=jfKfPfyJRdk',
        validate: (input) => {
          if (input.includes('youtube.com/watch?v=') || 
              input.includes('youtu.be/') || 
              input.includes('youtube.com/shorts/')) {
            return true;
          }
          return chalk.red('❌ Please enter a valid YouTube video or shorts URL');
        },
        prefix: chalk.yellow('❯')
      },
      {
        type: 'number',
        name: 'viewCount',
        message: chalk.cyan('📊 Number of views to generate (Max 500):'),
        default: 5,
        validate: (input) => {
          if (input > 0 && input <= 500) {
            return true;
          }
          return chalk.red('❌ Please enter a number between 1 and 500');
        },
        prefix: chalk.yellow('❯')
      },
      {
        type: 'number',
        name: 'watchDuration',
        message: chalk.cyan('⏱️  Watch duration in seconds (0 = random 30-90s):'),
        default: 0,
        validate: (input) => {
          if (input >= 0 && input <= 600) {
            return true;
          }
          return chalk.red('❌ Please enter a number between 0 and 600');
        },
        prefix: chalk.yellow('❯')
      },
      {
        type: 'number',
        name: 'delayBetweenViews',
        message: chalk.cyan('⏳ Delay between batches in seconds:'),
        default: 3,
        validate: (input) => {
          if (input >= 0 && input <= 60) {
            return true;
          }
          return chalk.red('❌ Please enter a number between 0 and 60');
        },
        prefix: chalk.yellow('❯')
      },
      {
        type: 'number',
        name: 'concurrency',
        message: chalk.cyan('🚀 Parallel workers (1-10, higher = faster):'),
        default: 5,
        validate: (input) => {
          if (input >= 1 && input <= 10) {
            return true;
          }
          return chalk.red('❌ Please enter a number between 1 and 10');
        },
        prefix: chalk.yellow('❯')
      },
      {
        type: 'input',
        name: 'proxy',
        message: chalk.cyan('🔒 Proxy server (optional - format: http://user:pass@ip:port):'),
        default: '',
        prefix: chalk.yellow('❯')
      },
      {
        type: 'confirm',
        name: 'confirm',
        message: chalk.green.bold('✨ Start Viraaj Bot with these settings?'),
        default: true,
        prefix: chalk.yellow('❯')
      }
    ];
    
    const answers = await inquirer.prompt(questions);
    
    if (!answers.confirm) {
      console.log(chalk.yellow('\n⚠️  Operation cancelled by user.\n'));
      process.exit(0);
    }
    
    return {
      videoUrl: answers.videoUrl,
      viewCount: answers.viewCount,
      watchDuration: answers.watchDuration || null,
      delayBetweenViews: answers.delayBetweenViews,
      concurrency: answers.concurrency || 5,
      proxy: answers.proxy || null
    };
  }
  
  static displayConfiguration(config) {
    console.log(chalk.bold.cyan('\n╔════════════════════════════════════════════════════════════════════╗'));
    console.log(chalk.bold.cyan('║                   CONFIGURATION SUMMARY                          ║'));
    console.log(chalk.bold.cyan('╚════════════════════════════════════════════════════════════════════╝\n'));
    
    console.log(chalk.white('  🎯 Target URL:      '), chalk.yellow(config.videoUrl));
    console.log(chalk.white('  📈 Target Views:    '), chalk.yellow(config.viewCount));
    console.log(chalk.white('  ⏱️  Watch Duration:  '), chalk.yellow(config.watchDuration ? `${config.watchDuration}s` : 'Random (30-90s)'));
    console.log(chalk.white('  ⏳ Batch Delay:     '), chalk.yellow(`${config.delayBetweenViews}s`));
    console.log(chalk.white('  🚀 Parallel Workers:'), chalk.yellow(`${config.concurrency} (${config.concurrency}x faster)`));
    console.log(chalk.white('  🔒 Proxy:           '), chalk.yellow(config.proxy || 'None (Direct Connection)'));
    console.log(chalk.white('  🌍 Locations:       '), chalk.yellow('20 diverse global locations'));
    
    console.log(chalk.cyan('\n' + '═'.repeat(70)));
    console.log(chalk.bold.green('  ✓ System initialized and ready'));
    console.log(chalk.bold.green('  ✓ Anti-detection modules loaded'));
    console.log(chalk.bold.green('  ✓ Browser fingerprinting enabled'));
    console.log(chalk.bold.green('  ✓ Location diversity enabled (no proxies needed)'));
    console.log(chalk.cyan('═'.repeat(70) + '\n'));
  }
  
  static displayBatchHeader(batchNum, startView, endView, totalViews) {
    console.log(chalk.bold.magenta('\n┌' + '─'.repeat(68) + '┐'));
    console.log(chalk.bold.magenta(`│  🔄 BATCH ${batchNum} │ Processing Views ${startView}-${endView} of ${totalViews}`.padEnd(70) + '│'));
    console.log(chalk.bold.magenta('└' + '─'.repeat(68) + '┘\n'));
  }
  
  static displayResults(results) {
    const successCount = results.filter(r => r.success).length;
    const failCount = results.filter(r => !r.success).length;
    const totalTime = results.reduce((sum, r) => sum + (r.duration || 0), 0);
    const avgTime = totalTime / results.length;
    const successRate = (successCount / results.length) * 100;
    
    console.log(chalk.bold.cyan('\n╔════════════════════════════════════════════════════════════════════╗'));
    console.log(chalk.bold.cyan('║                      EXECUTION REPORT                            ║'));
    console.log(chalk.bold.cyan('╚════════════════════════════════════════════════════════════════════╝\n'));
    
    console.log(chalk.white('  📊 Total Views Attempted:    '), chalk.yellow.bold(results.length));
    console.log(chalk.green('  ✅ Successful Views:         '), chalk.green.bold(successCount));
    console.log(chalk.red('  ❌ Failed Views:             '), chalk.red.bold(failCount));
    
    const successRateColor = successRate >= 80 ? chalk.green : successRate >= 50 ? chalk.yellow : chalk.red;
    console.log(chalk.white('  📈 Success Rate:            '), successRateColor.bold(`${successRate.toFixed(1)}%`));
    
    console.log(chalk.white('  ⚡ Avg Time/View:           '), chalk.cyan(`${avgTime.toFixed(1)}s`));
    console.log(chalk.white('  ⏱️  Total Runtime:           '), chalk.cyan(`${(totalTime / 60).toFixed(1)} minutes`));
    
    console.log(chalk.cyan('\n' + '═'.repeat(70)));
    
    if (successRate >= 80) {
      console.log(chalk.bold.green('  ✓ EXCELLENT: High success rate achieved!'));
    } else if (successRate >= 50) {
      console.log(chalk.bold.yellow('  ⚠ MODERATE: Consider using proxies for better results'));
    } else {
      console.log(chalk.bold.red('  ⚠ LOW: Check network connection and consider using proxies'));
    }
    
    console.log(chalk.cyan('═'.repeat(70) + '\n'));
    
    console.log(chalk.bold.white('  Thank you for using Viraaj Bot!'));
    console.log(chalk.gray('  For support, check the documentation or contact the developer.\n'));
  }
  
  static displayError(message) {
    console.log(chalk.bold.red('\n╔════════════════════════════════════════════════════════════════════╗'));
    console.log(chalk.bold.red('║                           ERROR                                  ║'));
    console.log(chalk.bold.red('╚════════════════════════════════════════════════════════════════════╝\n'));
    console.log(chalk.red('  ❌ ' + message));
    console.log(chalk.red('\n' + '═'.repeat(70) + '\n'));
  }
}

module.exports = CLI;
