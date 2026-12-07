import { getMoodData } from "./mood.js";

const STORAGE_KEY = "moodzetter:savedBoards";

// Load: retrieves saved mood boards
export function loadSavedBoards() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        const parsed = data ? JSON.parse(data) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
        console.error("Could not load saved boards:", err);
        return [];
    }
}

// Save: saves a mood board
export function saveFavoriteBoard(board) {
    if (
        !board ||
        !board.mood ||
        board.presetIndex === undefined ||
        !board.aesthetic ||
        !board.colors ||
        !board.fonts ||
        !board.description ||
        !board.imageKeywords
    ) {
        console.log("Invalid mood board.");
        return false;
    }

    const savedBoards = loadSavedBoards();

    const boardToSave = {
        ...board,
        id: makeId(),
        savedAt: new Date().toISOString()
    };

    try {
        savedBoards.push(boardToSave);

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(savedBoards)
        );

        console.log("Mood board successfully saved!");
        return true;

    } catch (err) {
        console.error("Could not save board:", err);
        return false;
    }
}

// Regenerate: returns a new board for the same mood, with a different preset.
// Does not save it, call saveFavoriteBoard() if the user chooses to keep it.
export function regenerateBoard(boardId) {
    const selectedBoard = loadSavedBoards().find(b => b.id === boardId);

    if (!selectedBoard) {
        console.log("Mood board not found.");
        return null;
    }

    return getMoodData(selectedBoard.mood, selectedBoard.presetIndex);
}

// Delete: removes saved board by id
export function deleteBoard(boardId) {
    const remaining = loadSavedBoards().filter(b => b.id !== boardId);

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(remaining));
        return true;
    } catch (err) {
        console.error("Could not delete board:", err);
        return false;
    }
}

function makeId() {
    if (typeof crypto !== "undefined" && crypto.randomUUID) {
        return crypto.randomUUID();
    }
    return Date.now().toString(36) + Math.random().toString(36).slice(2);
}
}
