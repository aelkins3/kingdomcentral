// Clear AsyncStorage for fresh start
const { execSync } = require('child_process');
console.log('Clearing AsyncStorage...');
try {
  execSync('rm -f /tmp/discipleship-storage 2>/dev/null || true');
  console.log('✅ Storage cleared');
} catch(e) {
  console.log('Storage clear attempted');
}
