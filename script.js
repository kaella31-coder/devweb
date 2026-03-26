// ============================================
// COMPLETE JAVASCRIPT FOR INEZA'S PORTFOLIO
// ============================================

// ============================================
// THEME TOGGLE
// ============================================
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', function() {
	document.body.classList.toggle('dark-mode');
	if (document.body.classList.contains('dark-mode')) {
		themeToggle.textContent = '☀️ Light Mode';
	} else {
		themeToggle.textContent = '🌙 Dark Mode';
	}
});

// ============================================
// INSPIRATION CAROUSEL FUNCTIONALITY
// ============================================
let currentInspirationSlideIndex = 1;

function changeInspirationSlide(n) {
	showInspirationSlide(currentInspirationSlideIndex += n);
}

function currentInspirationSlide(n) {
	showInspirationSlide(currentInspirationSlideIndex = n);
}

function showInspirationSlide(n) {
	const inspirationSection = document.getElementById('inspiration');
	const slides = inspirationSection.querySelectorAll('.slide');
	const dots = inspirationSection.querySelectorAll('.dot');

	if (n > slides.length) {
		currentInspirationSlideIndex = 1;
	}
	if (n < 1) {
		currentInspirationSlideIndex = slides.length;
	}

	slides.forEach(slide => slide.classList.remove('active'));
	dots.forEach(dot => dot.classList.remove('active'));

	if (slides[currentInspirationSlideIndex - 1]) {
		slides[currentInspirationSlideIndex - 1].classList.add('active');
	}
	if (dots[currentInspirationSlideIndex - 1]) {
		dots[currentInspirationSlideIndex - 1].classList.add('active');
	}
}

// ============================================
// PROJECTS CAROUSEL FUNCTIONALITY
// ============================================
let currentProjectSlideIndex = 1;

function changeProjectSlide(n) {
	showProjectSlide(currentProjectSlideIndex += n);
}

function currentProjectSlide(n) {
	showProjectSlide(currentProjectSlideIndex = n);
}

function showProjectSlide(n) {
	const projectsSection = document.getElementById('projects');
	const slides = projectsSection.querySelectorAll('.slide');
	const dots = projectsSection.querySelectorAll('.dot');

	if (n > slides.length) {
		currentProjectSlideIndex = 1;
	}
	if (n < 1) {
		currentProjectSlideIndex = slides.length;
	}

	slides.forEach(slide => slide.classList.remove('active'));
	dots.forEach(dot => dot.classList.remove('active'));

	if (slides[currentProjectSlideIndex - 1]) {
		slides[currentProjectSlideIndex - 1].classList.add('active');
	}
	if (dots[currentProjectSlideIndex - 1]) {
		dots[currentProjectSlideIndex - 1].classList.add('active');
	}
}

// ============================================
// SOUND EFFECTS
// ============================================
function playSound(type) {
	try {
		const audioContext = new(window.AudioContext || window.webkitAudioContext)();
		const oscillator = audioContext.createOscillator();
		const gainNode = audioContext.createGain();
		oscillator.connect(gainNode);
		gainNode.connect(audioContext.destination);
		if (type === 'move') {
			oscillator.frequency.value = 800;
			gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
			gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
			oscillator.start(audioContext.currentTime);
			oscillator.stop(audioContext.currentTime + 0.2);
		} else if (type === 'win') {
			oscillator.frequency.setValueAtTime(400, audioContext.currentTime);
			oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
			oscillator.frequency.setValueAtTime(800, audioContext.currentTime + 0.2);
			gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
			gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
			oscillator.start(audioContext.currentTime);
			oscillator.stop(audioContext.currentTime + 0.3);
		}
	} catch (e) {
		console.log('Sound not available');
	}
}

// ============================================
// TIC-TAC-TOE GAME VARIABLES
// ============================================
let gameMode = null;
let aiDifficulty = 'easy';
let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let playerName = '';
let gameCode = '';
let isPlayerX = true;
let score = 0;
let wins = 0;
let losses = 0;

// ============================================
// GAME SETUP
// ============================================
function startGame(mode) {
	gameMode = mode;

	if (mode === 'ai') {
		playerName = prompt('Enter your name:', 'Player') || 'Player';
		if (!playerName.trim()) {
			playerName = 'Player';
		}
		showAIDifficultyScreen();
	} else if (mode === 'multiplayer') {
		playerName = prompt('Enter your name:', 'Player') || 'Player';
		if (!playerName.trim()) {
			playerName = 'Player';
		}
		generateGameCode();
		showGameCodeScreen();
	} else if (mode === 'join') {
		playerName = prompt('Enter your name:', 'Player') || 'Player';
		if (!playerName.trim()) {
			playerName = 'Player';
		}
		showJoinGameScreen();
	}
}

// ============================================
// AI DIFFICULTY SELECTION
// ============================================
function showAIDifficultyScreen() {
	const gameSection = document.getElementById('gameSection');
	gameSection.style.display = 'block';
	gameSection.innerHTML = `
		<h2>🤖 Choose AI Difficulty</h2>
		<p style="text-align: center; margin-bottom: 30px; font-size: 16px; opacity: 0.9;">
			Select how challenging you want the AI to be!
		</p>
		<div class="mode-selection">
			<div class="mode-card" onclick="startAIGame('easy')">
				<h3>😊 Easy</h3>
				<p>AI makes random moves</p>
			</div>
			<div class="mode-card" onclick="startAIGame('medium')">
				<h3>🤔 Medium</h3>
				<p>AI plays smart</p>
			</div>
			<div class="mode-card" onclick="startAIGame('hard')">
				<h3>🧠 Hard</h3>
				<p>AI is unbeatable</p>
			</div>
		</div>
		<div style="text-align: center; margin-top: 20px;">
			<button class="btn" onclick="backToMenu()">Back</button>
		</div>
	`;
	window.scrollTo(0, gameSection.offsetTop);
}

function startAIGame(difficulty) {
	aiDifficulty = difficulty;
	initializeGame();
}

function generateGameCode() {
	gameCode = 'TIC' + Math.random().toString(36).substr(2, 6).toUpperCase();
	return gameCode;
}

function showGameCodeScreen() {
	const gameSection = document.getElementById('gameSection');
	gameSection.style.display = 'block';
	gameSection.innerHTML = `
		<h2>🎮 Multiplayer Game Created!</h2>
		<div style="text-align: center; padding: 40px; background: #e8dcc8; border-radius: 10px; margin: 20px 0;">
			<p style="font-size: 18px; margin-bottom: 20px;">Share this code with your friend:</p>
			<div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
				<p style="font-size: 48px; font-weight: bold; color: #8b7b6a; letter-spacing: 5px; margin: 0;">${gameCode}</p>
			</div>
			<p style="font-size: 16px; color: #5a4a3a;">Waiting for opponent to join...</p>
			<button class="btn" onclick="backToMenu()">Cancel</button>
		</div>
	`;
	window.scrollTo(0, gameSection.offsetTop);
}

function showJoinGameScreen() {
	const gameSection = document.getElementById('gameSection');
	gameSection.style.display = 'block';
	gameSection.innerHTML = `
		<h2>🎮 Join a Game</h2>
		<div style="text-align: center; padding: 40px; background: #e8dcc8; border-radius: 10px; margin: 20px 0;">
			<input type="text" id="joinCode" placeholder="Enter game code (e.g., TICABC123)" 
				style="padding: 12px; font-size: 18px; border: 2px solid #c4b4a4; border-radius: 8px; width: 100%; max-width: 300px; margin: 20px 0;">
			<br>
			<button class="btn" onclick="joinGame()">Join Game</button>
			<button class="btn" onclick="backToMenu()">Cancel</button>
		</div>
	`;
	window.scrollTo(0, gameSection.offsetTop);
}

function joinGame() {
	const code = document.getElementById('joinCode').value.toUpperCase().trim();
	if (code.length < 6) {
		alert('❌ Please enter a valid game code! (e.g., TICABC123)');
		return;
	}
	gameCode = code;
	isPlayerX = false;
	initializeGame();
}

function initializeGame() {
	board = ['', '', '', '', '', '', '', '', ''];
	currentPlayer = 'X';
	gameActive = true;
	isPlayerX = true;

	const gameSection = document.getElementById('gameSection');
	gameSection.style.display = 'block';
	gameSection.innerHTML = `
		<h2>🎮 Tic-Tac-Toe Game</h2>

		<div class="game-stats">
			<div class="stat-box">
				<div class="stat-label">👤 Player</div>
				<div class="stat-value">${playerName}</div>
			</div>
			<div class="stat-box">
				<div class="stat-label">🎯 Current</div>
				<div class="stat-value" id="currentPlayer">X</div>
			</div>
			<div class="stat-box">
				<div class="stat-label">⭐ Score</div>
				<div class="stat-value" id="score">0</div>
			</div>
		</div>

		<div style="display: flex; justify-content: center;">
			<div class="tictactoe-board" id="tictactoeBoard">
				${Array(9).fill(0).map((_, i) => `
					<button class="tictactoe-cell" onclick="makeMove(${i})" id="cell-${i}"></button>
				`).join('')}
			</div>
		</div>

		<div style="text-align: center; margin: 20px 0;">
			<button class="btn" onclick="resetGame()">🔄 New Game</button>
			<button class="btn" onclick="backToMenu()">🏠 Back to Menu</button>
		</div>

		<div id="gameMessage" style="text-align: center; font-size: 18px; margin: 20px 0; color: #8b7b6a; font-weight: bold;"></div>
	`;

	window.scrollTo(0, gameSection.offsetTop);
}

function makeMove(index) {
	if (board[index] !== '' || !gameActive) return;

	board[index] = currentPlayer;
	document.getElementById(`cell-${index}`).textContent = currentPlayer;
	playSound('move');

	const result = checkWinner();
	if (result) {
		gameActive = false;
		if (result === 'draw') {
			document.getElementById('gameMessage').textContent = '🤝 It\'s a Draw!';
		} else {
			playSound('win');
			document.getElementById('gameMessage').textContent = `🎉 ${result} Wins!`;
			if ((result === 'X' && isPlayerX) || (result === 'O' && !isPlayerX)) {
				wins++;
				score += 10;
			} else {
				losses++;
			}
			document.getElementById('score').textContent = score;
			addToLeaderboard(playerName, score);
		}
		return;
	}

	currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
	document.getElementById('currentPlayer').textContent = currentPlayer;

	if (gameMode === 'ai' && currentPlayer === 'O') {
		setTimeout(aiMove, 500);
	}
}

// ============================================
// AI MOVE LOGIC WITH DIFFICULTY
// ============================================
function aiMove() {
	const emptyIndices = board.map((val, idx) => val === '' ? idx : null).filter(val => val !== null);
	if (emptyIndices.length === 0) return;

	let moveIndex;

	if (aiDifficulty === 'easy') {
		moveIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
	} else if (aiDifficulty === 'medium') {
		if (Math.random() < 0.5) {
			moveIndex = getBestMove();
			if (moveIndex === -1) {
				moveIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
			}
		} else {
			moveIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
		}
	} else if (aiDifficulty === 'hard') {
		moveIndex = getBestMove();
		if (moveIndex === -1) {
			moveIndex = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
		}
	}

	makeMove(moveIndex);
}

// ============================================
// MINIMAX ALGORITHM FOR HARD MODE
// ============================================
function getBestMove() {
	let bestScore = -Infinity;
	let bestMove = -1;

	for (let i = 0; i < 9; i++) {
		if (board[i] === '') {
			board[i] = 'O';
			let score = minimax(board, 0, false);
			board[i] = '';

			if (score > bestScore) {
				bestScore = score;
				bestMove = i;
			}
		}
	}

	return bestMove;
}

function minimax(board, depth, isMaximizing) {
	const result = checkWinnerForMinimax();

	if (result === 'O') return 10 - depth;
	if (result === 'X') return depth - 10;
	if (result === 'draw') return 0;

	if (isMaximizing) {
		let bestScore = -Infinity;
		for (let i = 0; i < 9; i++) {
			if (board[i] === '') {
				board[i] = 'O';
				let score = minimax(board, depth + 1, false);
				board[i] = '';
				bestScore = Math.max(score, bestScore);
			}
		}
		return bestScore;
	} else {
		let bestScore = Infinity;
		for (let i = 0; i < 9; i++) {
			if (board[i] === '') {
				board[i] = 'X';
				let score = minimax(board, depth + 1, true);
				board[i] = '';
				bestScore = Math.min(score, bestScore);
			}
		}
		return bestScore;
	}
}

function checkWinnerForMinimax() {
	const winPatterns = [
		[0, 1, 2], [3, 4, 5], [6, 7, 8],
		[0, 3, 6], [1, 4, 7], [2, 5, 8],
		[0, 4, 8], [2, 4, 6]
	];

	for (let pattern of winPatterns) {
		const [a, b, c] = pattern;
		if (board[a] && board[a] === board[b] && board[b] === board[c]) {
			return board[a];
		}
	}

	if (board.every(cell => cell !== '')) {
		return 'draw';
	}

	return null;
}

function checkWinner() {
	const winPatterns = [
		[0, 1, 2], [3, 4, 5], [6, 7, 8],
		[0, 3, 6], [1, 4, 7], [2, 5, 8],
		[0, 4, 8], [2, 4, 6]
	];

	for (let pattern of winPatterns) {
		const [a, b, c] = pattern;
		if (board[a] && board[a] === board[b] && board[b] === board[c]) {
			return board[a];
		}
	}

	if (board.every(cell => cell !== '')) {
		return 'draw';
	}

	return null;
}

function resetGame() {
	initializeGame();
}

function backToMenu() {
	document.getElementById('gameSection').style.display = 'none';
	gameMode = null;
	gameCode = '';
	aiDifficulty = 'easy';
}

// ============================================
// LEADERBOARD
// ============================================
function addToLeaderboard(name, score) {
	const tbody = document.getElementById('leaderboardBody');
	if (!tbody) return;

	const newRow = document.createElement('tr');
	newRow.innerHTML = `<td>${tbody.children.length + 1}</td><td>${name}</td><td>${score}</td><td>${new Date().toLocaleTimeString()}</td>`;
	tbody.insertBefore(newRow, tbody.firstChild);

	while (tbody.children.length > 3) {
		tbody.removeChild(tbody.lastChild);
	}
}

// ============================================
// COMMENTS
// ============================================
function submitComment() {
	const commentText = document.getElementById('commentText').value;
	if (commentText.trim() === '') {
		alert('Please write a comment first!');
		return;
	}
	const commentsList = document.getElementById('commentsList');
	const comment = document.createElement('div');
	comment.className = 'comment';
	comment.innerHTML = `
		<div class="comment-author">${playerName || 'Anonymous'}</div>
		<div class="comment-text">${commentText}</div>
	`;
	commentsList.appendChild(comment);
	document.getElementById('commentText').value = '';
	playSound('move');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
	console.log('✅ Page loaded, initializing...');
	showInspirationSlide(currentInspirationSlideIndex);
	showProjectSlide(currentProjectSlideIndex);
	console.log('✅ Initialization complete!');
});