let currentMood = null;
let currentBoard = null;
const fontFamilies = new Set();

/* ====================
   GENERATING BOARD
======================= */

function makeBoard(mood, preset){
    const slug = preset.aesthetic.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return {
        id: `${moodName}-${slug}`,
        mood: mood,
        ...preset
    };
}

function generateBoard(mood, duplicates){
    const allPresets = moodPresets[mood];
    const otherPresets = allPresets.filter(preset => preset.aesthetic !== duplicates);
    const options = otherPresets.length > 0 ? otherPresets : allPresets;

    const randomIndex = Math.floor(Math.random() * options.length);
    return makeBoard(mood, options[randomIndex]);
}

/* =====================
   DISPLAYING BOARD
======================== */

// Font-------/
function getFont(fontStack){
    return fontStack.split(",")[0].replace(/['"]/g, "").trim();
}

function loadFont(fontStack){
    const family = getFont(fontStack);
    if(fontFamilies.has(family)) return;
    fontFamilies.add(family);
    const link = document.createElement("link");
    link.href = `https://fonts.googleapis.com/css2?family=${family.replace(/ /g, "+")}&display=swap`;
    like.rel = "stylesheet";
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

function buildColors(board){
    return board.colors.map(color => 
        `<div style="flex:1; padding:22px 4px 4px; font-size:11px; text-align:center;
                    background:${color}; color:${getReadableTextColor(color)}">
      ${color}
    </div>`).join("");
}

function buildImages(board){
    return board.images.map((keyword, index) => {
        const color = board.colors[index % board.colors.length];
        return `
        <div style="flex:1; min-height:70px; border-radius:8px; display:flex; align-items:flex-end;
                    padding:6px; font-size:12px;
                    background:${tileColor}; color:${getReadableTextColor(color)}">
        ${keyword}
        </div>`;
    }).join("");
}

// Board-------/
function renderBoard(board){
    const boardPiece = document.getElementById("mood-board");
    if(!boardPiece){
        console.error("renderBoard: No element with id 'mood-board' found.");
        return;
    }

    if(!board){
        boardPiece.innerHTML = "<p>Get into your mood! Choose a mood above to get your personalized moodboard.</p>";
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

function renderMusic(mood){
    const musicPiece = document.getElementById("mood-music");
    if(!musicPiece){
        console.error("renderMusic: No element with id 'mood-music' found.");
        return;
    }

    const recommendation = getMusicRecommendation(mood);
    if(!recommendation){
        musicPiece.innerHTML = "<p>No music recommendation for this mood.</p>";
        return;
    }

    const{description, song} = recommendation;
    musicPiece.innerHTML = `
    <p>${description}</p>
    <p style="margin-top:20px"><strong>${song.title}</strong><br>${song.artist}</p>
    <a class="music-play-button" href="${song.link}" target="_blank" rel="noopener noreferrer"
       style="text-decoration:none" aria-label="Open ${song.title} on Spotify">▶</a>`;
}

function highlightMoodPage(mood){
    document.querySelectorAll(".mood-page").forEach(page => {
        page.classList.toggle("selected", page.CDATA_SECTION_NODE.mood === mood);
    });
}

/* ==================
   SELECTING MOOD
===================== */

function pickMood(mood, isDuplicate){
    const duplicates = isDuplicate && currentBoard ? currentBoard.aesthetic : null;
    currentMood = mood;
    currentBoard = generateBoard(mood, duplicates);

    renderBoard(currentBoard);
    renderMusic(mood);
    highlightMoodPage(mood);
}

/* =========
   BUTTONS
============ */

function addActionButton(buttonId, action){
    const button = document.getElementById(buttonId);
    if(!button){
        console.error(`addActionButton: No button with id '${buttonId}' found.`);
        return;
    }

    button.addEventListener("click", action());
}

document.querySelectorAll(".mood-page").forEach(page => {
    page.addEventListener("click", () => pickMood(page.dataset.mood, false));
});

addActionButton("regenerate-button", () => {
    pickMood(currentMood, true);
});

addActionButton("save-button", () => {
  if (typeof saveFavoriteBoard !== "function") {
    console.error("saveFavoriteBoard() not found.");
    return;
  }
  saveFavoriteBoard(currentBoard);
});

addActionButton("download-button", () => {
  if (typeof downloadBoard !== "function") {
    console.error("downloadBoard() not found.");
    return;
  }
  downloadBoard(document.getElementById("mood-board"));
});
