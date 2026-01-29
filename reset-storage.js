// Quick script to clear AsyncStorage for testing
const AsyncStorage = require('@react-native-async-storage/async-storage').default;

async function clearStorage() {
  try {
    await AsyncStorage.clear();
    console.log('✅ AsyncStorage cleared successfully');
  } catch (e) {
    console.error('❌ Failed to clear AsyncStorage:', e);
  }
}

clearStorage();
