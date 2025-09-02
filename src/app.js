import GameSavingLoader from './GameSavingLoader.js';

// Пример использования класса с Promises
GameSavingLoader.load().then((saving) => {
  console.log('Game saving loaded:', saving);
  console.log('User ID:', saving.userInfo.id);
  console.log('User Name:', saving.userInfo.name);
  console.log('User Level:', saving.userInfo.level);
  console.log('User Points:', saving.userInfo.points);
}, (error) => {
  console.error('Error loading game saving:', error);
});
