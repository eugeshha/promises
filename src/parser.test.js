import json from './parser.js';

describe('json', () => {
  test('should return a Promise', () => {
    const buffer = new ArrayBuffer(4);
    const result = json(buffer);
    expect(result).toBeInstanceOf(Promise);
  });

  test('should resolve with string', async () => {
    const data = 'test';
    const buffer = new ArrayBuffer(data.length * 2);
    const bufferView = new Uint16Array(buffer);
    for (let i = 0; i < data.length; i++) {
      bufferView[i] = data.charCodeAt(i);
    }
    
    const result = await json(buffer);
    expect(result).toBe('test');
  });

  test('should handle empty buffer', async () => {
    const buffer = new ArrayBuffer(0);
    const result = await json(buffer);
    expect(result).toBe('');
  });

  test('should handle single character', async () => {
    const data = 'A';
    const buffer = new ArrayBuffer(data.length * 2);
    const bufferView = new Uint16Array(buffer);
    bufferView[0] = data.charCodeAt(0);
    
    const result = await json(buffer);
    expect(result).toBe('A');
  });

  test('should handle JSON string', async () => {
    const data = '{"test":"value"}';
    const buffer = new ArrayBuffer(data.length * 2);
    const bufferView = new Uint16Array(buffer);
    for (let i = 0; i < data.length; i++) {
      bufferView[i] = data.charCodeAt(i);
    }
    
    const result = await json(buffer);
    expect(result).toBe('{"test":"value"}');
  });

  test('should handle unicode characters', async () => {
    const data = 'Привет';
    const buffer = new ArrayBuffer(data.length * 2);
    const bufferView = new Uint16Array(buffer);
    for (let i = 0; i < data.length; i++) {
      bufferView[i] = data.charCodeAt(i);
    }
    
    const result = await json(buffer);
    expect(result).toBe('Привет');
  });

  test('should resolve after timeout', async () => {
    const buffer = new ArrayBuffer(4);
    const startTime = Date.now();
    await json(buffer);
    const endTime = Date.now();
    
    // Should take at least 500ms (with some tolerance)
    expect(endTime - startTime).toBeGreaterThanOrEqual(400);
  });

  test('should work with game saving data', async () => {
    const data = '{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}';
    const buffer = new ArrayBuffer(data.length * 2);
    const bufferView = new Uint16Array(buffer);
    for (let i = 0; i < data.length; i++) {
      bufferView[i] = data.charCodeAt(i);
    }
    
    const result = await json(buffer);
    expect(result).toBe(data);
    
    const parsed = JSON.parse(result);
    expect(parsed.id).toBe(9);
    expect(parsed.userInfo.name).toBe('Hitman');
  });
});
