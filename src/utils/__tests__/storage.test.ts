import {
  saveToStorage,
  loadFromStorage,
  removeFromStorage,
  clearStorage,
} from '../storage';

describe('Storage utilities', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('saveToStorage', () => {
    it('saves string values to localStorage', () => {
      saveToStorage('testKey', 'testValue');
      expect(localStorage.getItem('testKey')).toBe(JSON.stringify('testValue'));
    });

    it('saves object values to localStorage', () => {
      const testObject = { name: 'John', age: 30 };
      saveToStorage('testKey', testObject);
      expect(localStorage.getItem('testKey')).toBe(JSON.stringify(testObject));
    });

    it('saves array values to localStorage', () => {
      const testArray = [1, 2, 3];
      saveToStorage('testKey', testArray);
      expect(localStorage.getItem('testKey')).toBe(JSON.stringify(testArray));
    });

    it('saves null values to localStorage', () => {
      saveToStorage('testKey', null);
      expect(localStorage.getItem('testKey')).toBe(JSON.stringify(null));
    });
  });

  describe('loadFromStorage', () => {
    it('loads string values from localStorage', () => {
      localStorage.setItem('testKey', JSON.stringify('testValue'));
      expect(loadFromStorage('testKey')).toBe('testValue');
    });

    it('loads object values from localStorage', () => {
      const testObject = { name: 'John', age: 30 };
      localStorage.setItem('testKey', JSON.stringify(testObject));
      expect(loadFromStorage('testKey')).toEqual(testObject);
    });

    it('loads array values from localStorage', () => {
      const testArray = [1, 2, 3];
      localStorage.setItem('testKey', JSON.stringify(testArray));
      expect(loadFromStorage('testKey')).toEqual(testArray);
    });

    it('returns null for non-existent keys', () => {
      expect(loadFromStorage('nonExistentKey')).toBeNull();
    });

    it('returns default value when key does not exist', () => {
      expect(loadFromStorage('nonExistentKey', 'default')).toBe('default');
    });

    it('handles invalid JSON gracefully', () => {
      localStorage.setItem('testKey', 'invalid json {');
      expect(loadFromStorage('testKey', 'default')).toBe('default');
    });
  });

  describe('removeFromStorage', () => {
    it('removes item from localStorage', () => {
      localStorage.setItem('testKey', JSON.stringify('testValue'));
      removeFromStorage('testKey');
      expect(localStorage.getItem('testKey')).toBeNull();
    });

    it('does nothing when key does not exist', () => {
      expect(() => removeFromStorage('nonExistentKey')).not.toThrow();
    });
  });

  describe('clearStorage', () => {
    it('clears all items from localStorage', () => {
      localStorage.setItem('key1', 'value1');
      localStorage.setItem('key2', 'value2');
      localStorage.setItem('key3', 'value3');

      clearStorage();

      expect(localStorage.getItem('key1')).toBeNull();
      expect(localStorage.getItem('key2')).toBeNull();
      expect(localStorage.getItem('key3')).toBeNull();
    });

    it('works when localStorage is already empty', () => {
      expect(() => clearStorage()).not.toThrow();
    });
  });

  describe('Integration tests', () => {
    it('handles save and load cycle correctly', () => {
      const testData = { user: 'John', items: [1, 2, 3] };
      saveToStorage('testKey', testData);
      const loaded = loadFromStorage('testKey');
      expect(loaded).toEqual(testData);
    });

    it('handles multiple keys independently', () => {
      saveToStorage('key1', 'value1');
      saveToStorage('key2', 'value2');
      saveToStorage('key3', 'value3');

      expect(loadFromStorage('key1')).toBe('value1');
      expect(loadFromStorage('key2')).toBe('value2');
      expect(loadFromStorage('key3')).toBe('value3');

      removeFromStorage('key2');

      expect(loadFromStorage('key1')).toBe('value1');
      expect(loadFromStorage('key2')).toBeNull();
      expect(loadFromStorage('key3')).toBe('value3');
    });
  });
});
