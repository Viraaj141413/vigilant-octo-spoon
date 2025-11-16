const chalk = require('chalk');

class Logger {
  static info(message, details = '') {
    const timestamp = new Date().toLocaleTimeString();
    console.log(chalk.blue(`[${timestamp}]`), chalk.blue('ℹ'), message, chalk.gray(details));
  }
  
  static success(message, details = '') {
    const timestamp = new Date().toLocaleTimeString();
    console.log(chalk.green(`[${timestamp}]`), chalk.green('✓'), message, chalk.gray(details));
  }
  
  static error(message, details = '') {
    const timestamp = new Date().toLocaleTimeString();
    console.log(chalk.red(`[${timestamp}]`), chalk.red('✗'), message, chalk.gray(details));
  }
  
  static warn(message, details = '') {
    const timestamp = new Date().toLocaleTimeString();
    console.log(chalk.yellow(`[${timestamp}]`), chalk.yellow('⚠'), message, chalk.gray(details));
  }
  
  static progress(current, total, message = '') {
    const percentage = ((current / total) * 100).toFixed(0);
    const bar = this.createProgressBar(current, total, 30);
    console.log(chalk.cyan(`  [${current}/${total}]`), bar, chalk.cyan(`${percentage}%`), message);
  }
  
  static createProgressBar(current, total, length = 30) {
    const filled = Math.floor((current / total) * length);
    const empty = length - filled;
    return chalk.green('█'.repeat(filled)) + chalk.gray('░'.repeat(empty));
  }
  
  static action(message, details = '') {
    const timestamp = new Date().toLocaleTimeString();
    console.log(chalk.magenta(`[${timestamp}]`), chalk.magenta('⚡'), message, chalk.gray(details));
  }
  
  static header(text) {
    const line = '═'.repeat(70);
    console.log(chalk.bold.cyan(`\n${line}`));
    console.log(chalk.bold.cyan(`  ${text}`));
    console.log(chalk.bold.cyan(`${line}\n`));
  }
  
  static separator() {
    console.log(chalk.gray('  ' + '─'.repeat(68)));
  }
  
  static viewStatus(viewNum, total, status, time) {
    const statusIcon = status === 'success' ? chalk.green('✓') : 
                       status === 'failed' ? chalk.red('✗') : 
                       chalk.yellow('⟳');
    const statusText = status === 'success' ? chalk.green('SUCCESS') :
                       status === 'failed' ? chalk.red('FAILED') :
                       chalk.yellow('PROCESSING');
    console.log(`  ${statusIcon} View ${viewNum}/${total} - ${statusText} - ${time}s`);
  }
}

module.exports = Logger;
