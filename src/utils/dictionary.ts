// Simple dictionary validation using a word list API
// In a production app, you might want to use a more comprehensive dictionary API

const WORD_API_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en/';

// Fallback word list for basic validation
const commonWords = new Set([
  'cat', 'dog', 'house', 'tree', 'book', 'water', 'fire', 'earth', 'sun', 'moon',
  'star', 'light', 'dark', 'happy', 'sad', 'big', 'small', 'red', 'blue', 'green',
  'yellow', 'black', 'white', 'car', 'train', 'plane', 'boat', 'food', 'drink',
  'music', 'dance', 'sing', 'play', 'work', 'sleep', 'walk', 'run', 'jump', 'swim',
  'love', 'hate', 'like', 'want', 'need', 'have', 'make', 'take', 'give', 'get',
  'apple', 'orange', 'banana', 'grape', 'lemon', 'peach', 'cherry', 'berry',
  'table', 'chair', 'door', 'window', 'wall', 'floor', 'roof', 'garden',
  'flower', 'grass', 'leaf', 'branch', 'root', 'seed', 'plant', 'grow',
  'bird', 'fish', 'horse', 'cow', 'sheep', 'pig', 'chicken', 'duck',
  'morning', 'evening', 'night', 'today', 'tomorrow', 'yesterday',
  'spring', 'summer', 'autumn', 'winter', 'rain', 'snow', 'wind',
  'mountain', 'river', 'ocean', 'lake', 'forest', 'desert', 'field',
  'city', 'town', 'village', 'street', 'road', 'path', 'bridge',
  'school', 'store', 'market', 'hospital', 'church', 'park', 'beach'
]);

export const validateWord = async (word: string): Promise<boolean> => {
  const cleanWord = word.toLowerCase().trim();
  
  // Basic validation
  if (cleanWord.length < 2) return false;
  if (!/^[a-z]+$/.test(cleanWord)) return false;
  
  // Check against common words first for immediate response
  if (commonWords.has(cleanWord)) return true;
  
  // For words not in our basic set, try the API
  try {
    const response = await fetch(`${WORD_API_URL}${cleanWord}`, {
      method: 'GET',
    });
    
    if (response.ok) {
      const data = await response.json();
      return Array.isArray(data) && data.length > 0;
    }
    
    // If API fails, fall back to basic word length check
    return cleanWord.length >= 3 && cleanWord.length <= 15;
  } catch (error) {
    // If network fails, use fallback validation
    return cleanWord.length >= 3 && cleanWord.length <= 15;
  }
};