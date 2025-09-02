import read from './reader.js';

describe('read', () => {
  test('should return a Promise', () => {
    const result = read();
    expect(result).toBeInstanceOf(Promise);
  });

  test('should resolve with ArrayBuffer', async () => {
    const buffer = await read();
    expect(buffer).toBeInstanceOf(ArrayBuffer);
  });

  test('should have correct buffer length', async () => {
    const buffer = await read();
    const data = '{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}';
    expect(buffer.byteLength).toBe(data.length * 2);
  });

  test('should contain correct data when converted to string', async () => {
    const buffer = await read();
    const bufferView = new Uint16Array(buffer);
    const result = String.fromCharCode.apply(null, bufferView);
    
    expect(result).toBe('{"id":9,"created":1546300800,"userInfo":{"id":1,"name":"Hitman","level":10,"points":2000}}');
  });

  test('should be valid JSON when converted to string', async () => {
    const buffer = await read();
    const bufferView = new Uint16Array(buffer);
    const jsonString = String.fromCharCode.apply(null, bufferView);
    const parsed = JSON.parse(jsonString);
    
    expect(parsed).toHaveProperty('id', 9);
    expect(parsed).toHaveProperty('created', 1546300800);
    expect(parsed).toHaveProperty('userInfo');
    expect(parsed.userInfo).toHaveProperty('id', 1);
    expect(parsed.userInfo).toHaveProperty('name', 'Hitman');
    expect(parsed.userInfo).toHaveProperty('level', 10);
    expect(parsed.userInfo).toHaveProperty('points', 2000);
  });

  test('should resolve after timeout', async () => {
    const startTime = Date.now();
    await read();
    const endTime = Date.now();
    
    // Should take at least 1000ms (with some tolerance)
    expect(endTime - startTime).toBeGreaterThanOrEqual(900);
  });
});
