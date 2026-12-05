import { STATUS_CODES } from "http";

const fs = require("fs");
const path = require("path");

//File where save mood boards will be stored
const STORAGE_FILE = path.join(__dirname, "savedBoards.json");

//Placeholder mood board data for testing
let moodBoards = [
    {
        id: 1,
        name: "mood Vibes",
        theme: "mood"
        version: 1,
    },
]

//Load previously saved boards from STORAGE_FILE
function loadSavedBoards(){
    if (fs.existsSync(STORAGE_FILE)) {
        const data = fs.readFileSync(STORAGE_FILE, "utf8");
        return JSON.parse(data);
    }

    return [];
}

//SAVE: Saves the current favorite mood board
function saveFavoriteBoard(board){
    if (!board) {
        console.log("No mood board selected to save.");
        return false;
    }

    //Get existing saged boards
    const savedBoards = loadSavedBoards();

    //Save a copy of the current board
    const boardToSave = {
        ...board,
        savedAt: new Date().toISOString()
    };

    //Add or update the saved board
    const existingIndex = savedBoards.findIndex(
        saved => saved.id === board.id
    );

    if (existingIndex !== -1) {
        savedBoards[existingIndex] = boardToSave;
    } else {
        savedBoards.push(boardToSave);
    }

    //Write saved boards to the JSON file
    fs.writeFileSync(
        STORAGE_FILE,
        JSON.stringify(savedBoards, null, 2)
    );

    console.log(`${board.name}" was successfully saved!"`);
    return true;
}

//REGENERATE: Creates another version of the selected mood board
function regenerateBoard(boardID){
    //Find the selected mood board
    const selectedBoard = moodBoards.find(
        board => board.id === boardId
    );

    if (!selectedBoard){
        console.log("Mood board not found.");
        return null;
    }

    //Create a new version without changing the original board
    const newBoard = {
        ...selectedBoard,
        version: selectedBoard.version + 1
    };

    //Update the selected board with the new version
    const boardIndex = moodBoards.findIndex(
        board => board.id === boardId
    );

    moodBoards[boardIndex] = newBoard;

    console.log(`${newBoard.name}" regenerated!`);
    console.log("New version:", newBoard);

    return newBoard;
}
