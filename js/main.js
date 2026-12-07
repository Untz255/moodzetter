import { getMoodData } from "./mood.js";
import { getMusicRecommendations } from "./music.js";
import {
    saveFavoriteBoard,
    loadSavedBoards,
    deleteBoard
} from "./storage.js";
import { downloadBoard } from "./download.js";

let currentMood = null;
let currentBoard = null;
const fontFamilies = new Set();

/* ====================
   GENERATING BOARD
======================= */

function generateBoard(mood, excludeIndex = -1) {
    return getMoodData(mood, excludeIndex);
}

/* =====================
   DISPLAYING BOARD
======================== */

// Font-------/

function getFont(fontStack) {
    return fontStack.split(",")[0].replace(/['"]/g, "").trim();
}

function loadFont(fontStack) {
    const family = getFont(fontStack);

    if (fontFamilies.has(family)) return;

    fontFamilies.add(family);

    const link = document.createElement("link");

    link.href = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}&display=swap`;
    link.rel = "stylesheet";

    document.head.appendChild(link);
}

// Images and Colors-------/

function readableTextColor(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);

    const brightness = (r * 299 + g * 587 + b * 114) / 1000;

    return brightness > 150 ? "#1b1b1b" : "#ffffff";
}

function buildColors(board) {
    return board.colors.map(color =>
        `<div style="flex:1; padding:22px 4px 4px; font-size:11px; text-align:center;
                    background:${color}; color:${readableTextColor(color)}">
            ${color}
        </div>`
    ).join("");
}

function buildImages(board) {
    return board.imageKeywords.map((keyword, index) => {
        const color = board.colors[index % board.colors.length];

        return `
            <div style="
                flex: 1;
                min-height: 70px;
                border-radius: 8px;
                display: flex;
                align-items: flex-end;
                padding: 6px;
                font-size: 12px;
                background: ${color};
                color: ${readableTextColor(color)};
            ">
                ${keyword}
            </div>
        `;
    }).join("");
}

// Board-------/

function renderBoard(board) {
    const boardPiece = document.getElementById("mood-board");

    if (!boardPiece) {
        console.error("renderBoard: No element with id 'mood-board' found.");
        return;
    }

    if (!board) {
        boardPiece.innerHTML = `
            <p class="placeholder">
                Choose a mood above to see your personalized board!
            </p>
        `;
        return;
    }

    loadFont(board.fonts.heading);
    loadFont(board.fonts.body);

    boardPiece.innerHTML = `
    <div class="generated-board">

      <div class="board-item">
        <h3>Aesthetic</h3>
        <p style="font-family:${board.fonts.heading}; font-style:normal; font-size:1.5rem">
          ${board.aesthetic}
        </p>
      </div>

      <div class="board-item">
        <h3>Description</h3>
        <p style="font-family:${board.fonts.body}">${board.description}</p>
      </div>

      <div class="board-item">
        <h3>Fonts</h3>
        <p style="font-family:${board.fonts.heading}; font-style:normal">Heading font</p>
        <p style="font-family:${board.fonts.body}; font-style:normal">Body font</p>
      </div>

      <div class="board-item">
        <h3>Colors</h3>
        <div style="display:flex; border-radius:8px; overflow:hidden">
          ${buildColors(board)}
        </div>
      </div>

      <div class="board-item" style="grid-column:span 2">
        <h3>Images</h3>
        <div style="display:flex; gap:8px">
          ${buildImages(board)}
        </div>
      </div>

    </div>`;
}

/* ====================
   DISPLAYING MUSIC
======================= */

function renderMusic(mood) {
    const musicPiece = document.getElementById("music-content");

    if (!musicPiece) {
        console.error("renderMusic: No element with id 'music-content' found.");
        return;
    }

    const recommendation = getMusicRecommendations(mood);

    if (!recommendation) {
        musicPiece.innerHTML = "<p>No music recommendation for this mood.</p>";
        return;
    }

    const { description, song } = recommendation;

    currentBoard.musicDescription = description;
    currentBoard.song = song;

    musicPiece.innerHTML = `
        <p>${description}</p>

        <p style="margin-top: 20px">
            <strong>${song.title}</strong><br>
            ${song.artist}
        </p>

        <a
            class="music-play-button"
            href="${song.link}"
            target="_blank"
            rel="noopener noreferrer"
            style="text-decoration: none"
            aria-label="Open ${song.title} on Spotify"
        >▶</a>
    `;
}

// Restore the music saved with a board.

function renderSavedMusic(board) {
    const musicPiece = document.getElementById("music-content");

    if (!musicPiece) return;

    if (!board.song) {
        renderMusic(board.mood);
        return;
    }

    musicPiece.innerHTML = `
        <p>${board.musicDescription || "Your mood's perfect playlist."}</p>

        <p style="margin-top: 20px">
            <strong>${board.song.title}</strong><br>
            ${board.song.artist}
        </p>

        <a
            class="music-play-button"
            href="${board.song.link}"
            target="_blank"
            rel="noopener noreferrer"
            style="text-decoration: none"
            aria-label="Open ${board.song.title} on Spotify"
        >▶</a>
    `;
}

function highlightMoodPage(mood) {
    document.querySelectorAll(".mood-card").forEach(card => {
        card.classList.toggle("selected", card.dataset.mood === mood);
    });
}

/* ==================
   SELECTING MOOD
===================== */

function pickMood(mood, isDuplicate) {
    const previousIndex = isDuplicate && currentBoard
        ? currentBoard.presetIndex
        : -1;

    currentMood = mood;
    currentBoard = generateBoard(mood, previousIndex);

    if (!currentBoard) {
        console.error("Could not generate mood board.");
        return;
    }

    renderBoard(currentBoard);
    renderMusic(mood);
    highlightMoodPage(mood);
}

/* =====================
   SAVED MOOD BOARDS
======================== */

// Prevent saved text from being interpreted as HTML.

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Display all saved boards.

function renderSavedBoards() {
    const savedContainer = document.getElementById("saved-boards");

    if (!savedContainer) {
        console.error("Saved boards container not found.");
        return;
    }

    const savedBoards = loadSavedBoards();

    if (savedBoards.length === 0) {
        savedContainer.innerHTML = `
            <p class="saved-placeholder">
                Your saved mood boards will appear here!
            </p>
        `;
        return;
    }

    savedContainer.innerHTML = savedBoards.map(board => {
        const savedDate = board.savedAt
            ? new Date(board.savedAt).toLocaleDateString()
            : "Date unavailable";

        return `
            <div class="saved-board-card">

                <h3>${escapeHTML(board.aesthetic)}</h3>

                <p>${escapeHTML(board.description)}</p>

                <p>
                    <strong>Mood:</strong>
                    ${escapeHTML(board.mood)}
                </p>

                <p>
                    <strong>Saved:</strong>
                    ${escapeHTML(savedDate)}
                </p>

                <div class="saved-board-actions">

                    <button
                        type="button"
                        data-action="open"
                        data-board-id="${escapeHTML(board.id)}"
                    >
                        Open
                    </button>

                    <button
                        type="button"
                        data-action="delete"
                        data-board-id="${escapeHTML(board.id)}"
                    >
                        Delete
                    </button>

                </div>

            </div>
        `;
    }).join("");
}

// Open or delete a saved board.

const savedContainer = document.getElementById("saved-boards");

if (savedContainer) {
    savedContainer.addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const boardId = button.dataset.boardId;
        const action = button.dataset.action;

        const savedBoard = loadSavedBoards().find(
            board => board.id === boardId
        );

        if (!savedBoard) {
            console.warn("Saved mood board not found.");
            renderSavedBoards();
            return;
        }

        // OPEN SAVED BOARD

        if (action === "open") {
            currentBoard = savedBoard;
            currentMood = savedBoard.mood;

            renderBoard(currentBoard);
            renderSavedMusic(currentBoard);
            highlightMoodPage(currentMood);

            return;
        }

        // DELETE SAVED BOARD

        if (action === "delete") {
            const deleted = deleteBoard(boardId);

            if (deleted) {
                console.log("Mood board successfully deleted!");
                renderSavedBoards();
            }
        }
    });
}

/* =========
   BUTTONS
============ */

function addActionButton(buttonId, action) {
    const button = document.getElementById(buttonId);

    if (!button) {
        console.error(`addActionButton: No button with id '${buttonId}' found.`);
        return;
    }

    button.addEventListener("click", action);
}

// MOOD SELECTION

document.querySelectorAll(".mood-card").forEach(card => {
    card.addEventListener("click", () => {
        pickMood(card.dataset.mood, false);
    });
});

// REGENERATE BUTTON

addActionButton("regenerate-button", () => {
    if (!currentMood || !currentBoard) {
        console.warn("Choose a mood before regenerating.");
        return;
    }

    pickMood(currentMood, true);
});

// SAVE BUTTON

addActionButton("save-button", () => {
    if (!currentBoard) {
        console.warn("Generate a mood board before saving.");
        return;
    }

    const saved = saveFavoriteBoard(currentBoard);

    if (saved) {
        console.log("Mood board saved successfully!");
        renderSavedBoards();
    }
});

// DOWNLOAD BUTTON

addActionButton("download-button", async () => {
    if (!currentBoard) {
        console.warn("Generate a mood board before downloading.");
        return;
    }

    const boardElement = document.getElementById("mood-board");
    const downloaded = await downloadBoard(boardElement);

    if (downloaded) {
        console.log("Mood board downloaded successfully!");
    }
});

/* =====================
   INITIALIZE SAVED BOARDS
======================== */

renderSavedBoards();
