/* Utils Module
   Provides helper functions for random number generation, data persistence management, and game state reset.
*/

// Random Number Generation
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomFloat(min, max) {
    return Math.random() * (max - min) + min;
}

// Data Persistence Management
function saveGameState(gameState) {
    try {
        const serializedState = JSON.stringify(gameState);
        localStorage.setItem('gameState', serializedState);
    } catch (error) {
        console.error('Failed to save game state:', error);
    }
}

function loadGameState() {
    try {
        const serializedState = localStorage.getItem('gameState');
        return serializedState ? JSON.parse(serializedState) : null;
    } catch (error) {
        console.error('Failed to load game state:', error);
        return null;
    }
}

function clearSavedGameState() {
    try {
        localStorage.removeItem('gameState');
    } catch (error) {
        console.error('Failed to clear saved game state:', error);
    }
}

// Game State Reset
function resetGameState() {
    return initializeGame(); // Assumes initializeGame() is defined in game.js
}

// Export utility functions
// Note: This is for documentation purposes; actual script is loaded via HTML script tags
// export { getRandomInt, getRandomFloat, saveGameState, loadGameState, clearSavedGameState, resetGameState };