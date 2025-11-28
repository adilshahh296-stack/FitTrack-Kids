import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  KIDS: 'kids_data',
  WATER_LOGS: 'water_logs',
  SLEEP_LOGS: 'sleep_logs',
  MEDICINES: 'medicines',
  LAST_SYNC: 'last_sync',
};

export const storageAPI = {
  // Kids
  async saveKids(kids) {
    try {
      await AsyncStorage.setItem(KEYS.KIDS, JSON.stringify(kids));
    } catch (error) {
      console.error('Error saving kids:', error);
    }
  },

  async getKids() {
    try {
      const kids = await AsyncStorage.getItem(KEYS.KIDS);
      return kids ? JSON.parse(kids) : [];
    } catch (error) {
      console.error('Error getting kids:', error);
      return [];
    }
  },

  // Water logs
  async saveWaterLog(log) {
    try {
      const logs = await this.getWaterLogs();
      logs.push(log);
      await AsyncStorage.setItem(KEYS.WATER_LOGS, JSON.stringify(logs));
    } catch (error) {
      console.error('Error saving water log:', error);
    }
  },

  async getWaterLogs() {
    try {
      const logs = await AsyncStorage.getItem(KEYS.WATER_LOGS);
      return logs ? JSON.parse(logs) : [];
    } catch (error) {
      console.error('Error getting water logs:', error);
      return [];
    }
  },

  // Sleep logs
  async saveSleepLog(log) {
    try {
      const logs = await this.getSleepLogs();
      logs.push(log);
      await AsyncStorage.setItem(KEYS.SLEEP_LOGS, JSON.stringify(logs));
    } catch (error) {
      console.error('Error saving sleep log:', error);
    }
  },

  async getSleepLogs() {
    try {
      const logs = await AsyncStorage.getItem(KEYS.SLEEP_LOGS);
      return logs ? JSON.parse(logs) : [];
    } catch (error) {
      console.error('Error getting sleep logs:', error);
      return [];
    }
  },

  // Medicines
  async saveMedicines(medicines) {
    try {
      await AsyncStorage.setItem(KEYS.MEDICINES, JSON.stringify(medicines));
    } catch (error) {
      console.error('Error saving medicines:', error);
    }
  },

  async getMedicines() {
    try {
      const medicines = await AsyncStorage.getItem(KEYS.MEDICINES);
      return medicines ? JSON.parse(medicines) : [];
    } catch (error) {
      console.error('Error getting medicines:', error);
      return [];
    }
  },

  // Sync tracking
  async setLastSync(timestamp) {
    try {
      await AsyncStorage.setItem(KEYS.LAST_SYNC, timestamp.toString());
    } catch (error) {
      console.error('Error setting last sync:', error);
    }
  },

  async getLastSync() {
    try {
      const timestamp = await AsyncStorage.getItem(KEYS.LAST_SYNC);
      return timestamp ? parseInt(timestamp) : null;
    } catch (error) {
      console.error('Error getting last sync:', error);
      return null;
    }
  },

  // Clear all data
  async clearAll() {
    try {
      await AsyncStorage.multiRemove([
        KEYS.KIDS,
        KEYS.WATER_LOGS,
        KEYS.SLEEP_LOGS,
        KEYS.MEDICINES,
        KEYS.LAST_SYNC,
      ]);
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  },
};
