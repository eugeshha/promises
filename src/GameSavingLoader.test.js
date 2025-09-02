import GameSavingLoader from './GameSavingLoader.js';

describe('GameSavingLoader', () => {
  test('should load game saving data successfully', async () => {
    const saving = await GameSavingLoader.load();
    
    expect(saving).toHaveProperty('id');
    expect(saving).toHaveProperty('created');
    expect(saving).toHaveProperty('userInfo');
    
    expect(saving.id).toBe(9);
    expect(saving.created).toBe(1546300800);
    
    expect(saving.userInfo).toHaveProperty('id');
    expect(saving.userInfo).toHaveProperty('name');
    expect(saving.userInfo).toHaveProperty('level');
    expect(saving.userInfo).toHaveProperty('points');
    
    expect(saving.userInfo.id).toBe(1);
    expect(saving.userInfo.name).toBe('Hitman');
    expect(saving.userInfo.level).toBe(10);
    expect(saving.userInfo.points).toBe(2000);
  });

  test('should return a Promise', () => {
    const result = GameSavingLoader.load();
    expect(result).toBeInstanceOf(Promise);
  });

  test('should handle Promise chain correctly', () => {
    return GameSavingLoader.load()
      .then(saving => {
        expect(saving).toBeDefined();
        expect(typeof saving).toBe('object');
        expect(saving.id).toBe(9);
      });
  });

  test('should have correct data structure', async () => {
    const saving = await GameSavingLoader.load();
    
    // Check main properties
    expect(typeof saving.id).toBe('number');
    expect(typeof saving.created).toBe('number');
    expect(typeof saving.userInfo).toBe('object');
    
    // Check userInfo properties
    expect(typeof saving.userInfo.id).toBe('number');
    expect(typeof saving.userInfo.name).toBe('string');
    expect(typeof saving.userInfo.level).toBe('number');
    expect(typeof saving.userInfo.points).toBe('number');
  });

  test('should work with Promise.all', async () => {
    const promises = [
      GameSavingLoader.load(),
      GameSavingLoader.load(),
      GameSavingLoader.load()
    ];
    
    const results = await Promise.all(promises);
    
    expect(results).toHaveLength(3);
    results.forEach(saving => {
      expect(saving.id).toBe(9);
      expect(saving.userInfo.name).toBe('Hitman');
    });
  });

  test('should work with Promise.race', async () => {
    const promises = [
      GameSavingLoader.load(),
      new Promise(resolve => setTimeout(() => resolve('timeout'), 2000))
    ];
    
    const result = await Promise.race(promises);
    
    expect(result).toHaveProperty('id');
    expect(result.id).toBe(9);
  });
});
