/* ============================================
   Morpion (Tic-Tac-Toe) — Logique du jeu
   ============================================ */

(function () {
    'use strict';

    // ---- Constantes ----
    const WIN_COMBOS = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];

    const EMPTY = '';
    const PLAYER_X = 'X';
    const PLAYER_O = 'O';

    // ---- État du jeu ----
    let board = Array(9).fill(EMPTY);
    let currentPlayer = PLAYER_X;
    let gameActive = true;
    let mode = 'pvp'; // 'pvp' | 'pve'
    let difficulty = 'medium'; // 'easy' | 'medium' | 'hard'
    let playerSide = PLAYER_X; // côté choisi par le joueur en PvE
    let computerSide = PLAYER_O; // côté de l'IA
    let scores = { X: 0, O: 0, draw: 0 };

    // ---- Éléments DOM ----
    const cells = document.querySelectorAll('.cell');
    const statusBar = document.getElementById('statusBar');
    const statusText = document.getElementById('statusText');
    const scoreXEl = document.getElementById('scoreX');
    const scoreOEl = document.getElementById('scoreO');
    const scoreDrawEl = document.getElementById('scoreDraw');
    const labelXEl = document.getElementById('labelX');
    const labelOEl = document.getElementById('labelO');
    const modeSelector = document.getElementById('modeSelector');
    const sideSelector = document.getElementById('sideSelector');
    const sideLabel = document.getElementById('sideLabel');
    const difficultySelector = document.getElementById('difficultySelector');
    const btnRestart = document.getElementById('btnRestart');
    const btnResetScores = document.getElementById('btnResetScores');
    const modeTabs = document.querySelectorAll('.mode-tab');
    const sideButtons = document.querySelectorAll('.side-btn');
    const diffButtons = document.querySelectorAll('.diff-btn');

    // ---- Initialisation ----
    function init() {
        bindEvents();
        updateStatus();
        updateScoreboard();
        updateLabels();
    }

    // ---- Gestionnaires d'événements ----
    function bindEvents() {
        // Clic sur les cellules
        cells.forEach(function (cell) {
            cell.addEventListener('click', function () {
                handleCellClick(cell);
            });
        });

        // Onglets de mode
        modeTabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
                setMode(tab.dataset.mode);
            });
        });

        // Choix du côté (PvE)
        sideButtons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                setPlayerSide(btn.dataset.side);
            });
        });

        // Choix de la difficulté (PvE)
        diffButtons.forEach(function (btn) {
            btn.addEventListener('click', function () {
                setDifficulty(btn.dataset.diff);
            });
        });

        // Boutons d'action
        btnRestart.addEventListener('click', restartGame);
        btnResetScores.addEventListener('click', resetScores);
    }

    // ---- Clic sur une case ----
    function handleCellClick(cell) {
        var index = parseInt(cell.dataset.index, 10);

        // Partie terminée ou case occupée
        if (!gameActive || board[index] !== EMPTY) return;

        // En PvE, vérifier que c'est bien au tour du joueur
        if (mode === 'pve' && currentPlayer !== playerSide) return;

        makeMove(index, currentPlayer);

        // Si PvE et partie toujours active, jouer l'IA
        if (mode === 'pve' && gameActive) {
            // Désactiver le plateau pendant le "réflexe" de l'IA
            disableBoard();
            setTimeout(function () {
                if (!gameActive) return;
                computerPlay();
            }, 350);
        }
    }

    // ---- Effectuer un coup ----
    function makeMove(index, player) {
        board[index] = player;
        var cell = cells[index];
        cell.classList.add('taken');

        var symbolEl = document.createElement('span');
        symbolEl.classList.add('symbol', player.toLowerCase());
        symbolEl.textContent = player;
        cell.appendChild(symbolEl);

        // Déclencher l'animation après un frame
        requestAnimationFrame(function () {
            symbolEl.classList.add('show');
        });

        // Vérifier le résultat
        var winCombo = checkWin(player);
        if (winCombo) {
            gameActive = false;
            highlightWin(winCombo);
            scores[player]++;
            updateScoreboard();
            showStatus('win', '🎉 Le joueur ' + player + ' gagne !');
            disableBoard();
            return;
        }

        if (board.every(function (cell) { return cell !== EMPTY; })) {
            gameActive = false;
            scores.draw++;
            updateScoreboard();
            showStatus('draw', '🤝 Match nul !');
            disableBoard();
            return;
        }

        // Changer de joueur
        currentPlayer = currentPlayer === PLAYER_X ? PLAYER_O : PLAYER_X;
        updateStatus();
    }

    // ---- Vérifier une victoire ----
    function checkWin(player) {
        for (var i = 0; i < WIN_COMBOS.length; i++) {
            var combo = WIN_COMBOS[i];
            if (
                board[combo[0]] === player &&
                board[combo[1]] === player &&
                board[combo[2]] === player
            ) {
                return combo;
            }
        }
        return null;
    }

    // ---- Mettre en évidence la combinaison gagnante ----
    function highlightWin(combo) {
        combo.forEach(function (index) {
            cells[index].classList.add('winner');
        });
    }

    // ---- Désactiver le plateau ----
    function disableBoard() {
        cells.forEach(function (cell) {
            cell.classList.add('disabled');
        });
    }

    // ---- Réactiver le plateau ----
    function enableBoard() {
        cells.forEach(function (cell) {
            cell.classList.remove('disabled');
        });
    }

    // ---- Mettre à jour le bandeau de statut ----
    function updateStatus() {
        if (!gameActive) return;

        statusBar.className = 'status-bar';

        if (mode === 'pve') {
            if (currentPlayer === playerSide) {
                statusBar.classList.add('status-' + playerSide.toLowerCase());
                statusText.textContent = 'C\'est à toi (' + playerSide + ')';
            } else {
                statusBar.classList.add('status-' + currentPlayer.toLowerCase());
                statusText.textContent = 'L\'ordinateur (' + currentPlayer + ') réfléchit…';
            }
        } else {
            statusBar.classList.add('status-' + currentPlayer.toLowerCase());
            if (currentPlayer === PLAYER_X) {
                statusText.textContent = 'C\'est au tour de ' + currentPlayer + '  —  Joueur X';
            } else {
                statusText.textContent = 'C\'est au tour de ' + currentPlayer + '  —  Joueur O';
            }
        }
    }

    // ---- Afficher un statut de résultat ----
    function showStatus(type, message) {
        statusBar.className = 'status-bar status-' + type;
        statusText.textContent = message;
    }

    // ---- Mettre à jour le tableau des scores ----
    function updateScoreboard() {
        scoreXEl.textContent = scores.X;
        scoreOEl.textContent = scores.O;
        scoreDrawEl.textContent = scores.draw;
    }

    // ---- Mettre à jour les labels des scores ----
    function updateLabels() {
        if (mode === 'pvp') {
            labelXEl.textContent = 'Joueur X';
            labelOEl.textContent = 'Joueur O';
        } else {
            if (playerSide === PLAYER_X) {
                labelXEl.textContent = 'Toi (X)';
                labelOEl.textContent = 'IA (O)';
            } else {
                labelXEl.textContent = 'IA (X)';
                labelOEl.textContent = 'Toi (O)';
            }
        }
    }

    // ---- Changement de mode de jeu ----
    function setMode(newMode) {
        mode = newMode;

        // Mettre à jour les onglets
        modeTabs.forEach(function (tab) {
            var isActive = tab.dataset.mode === mode;
            tab.classList.toggle('active', isActive);
            tab.setAttribute('aria-pressed', isActive);
        });

        // Afficher/masquer les sélecteurs
        sideSelector.hidden = mode !== 'pve';
        difficultySelector.hidden = mode !== 'pve';

        // Reset du côté par défaut
        playerSide = PLAYER_X;
        computerSide = PLAYER_O;
        sideButtons.forEach(function (btn) {
            btn.classList.toggle('active', btn.dataset.side === PLAYER_X);
        });

        // Adapter le libellé selon le mode
        sideLabel.textContent = mode === 'pve' ? 'Tu joues avec :' : 'Joueur 1 joue avec :';

        updateLabels();
        restartGame();
    }

    // ---- Choisir son côté (PvE et PvP) ----
    function setPlayerSide(side) {
        playerSide = side;
        computerSide = side === PLAYER_X ? PLAYER_O : PLAYER_X;

        sideButtons.forEach(function (btn) {
            btn.classList.toggle('active', btn.dataset.side === side);
        });

        updateLabels();
        restartGame();
    }

    // ---- Choisir la difficulté (PvE) ----
    function setDifficulty(diff) {
        difficulty = diff;

        diffButtons.forEach(function (btn) {
            btn.classList.toggle('active', btn.dataset.diff === diff);
        });

        restartGame();
    }

    // ---- Coup de l'ordinateur ----
    function computerPlay() {
        if (!gameActive) return;

        var move;
        switch (difficulty) {
            case 'easy':
                move = getEasyMove();
                break;
            case 'medium':
                move = getMediumMove();
                break;
            case 'hard':
                move = getHardMove();
                break;
            default:
                move = getMediumMove();
        }

        if (move !== -1) {
            currentPlayer = computerSide;
            makeMove(move, computerSide);
        }
    }

    // ---- Facile : coup aléatoire ----
    function getEasyMove() {
        var available = board.map(function (v, i) { return v === EMPTY ? i : -1; }).filter(function (i) { return i !== -1; });
        if (available.length === 0) return -1;
        return available[Math.floor(Math.random() * available.length)];
    }

    // ---- Moyen : bloque les victoires immédiates, bloque les défaites immédiates, sinon aléatoire ----
    function getMediumMove() {
        // 1. L'IA peut-elle gagner maintenant ?
        var winMove = findWinningMove(computerSide);
        if (winMove !== -1) return winMove;

        // 2. L'adversaire va-t-il gagner ? Bloquer.
        var opponent = computerSide === PLAYER_X ? PLAYER_O : PLAYER_X;
        var blockMove = findWinningMove(opponent);
        if (blockMove !== -1) return blockMove;

        // 3. Prendre le centre si disponible
        if (board[4] === EMPTY) return 4;

        // 4. Aléatoire
        return getEasyMove();
    }

    // ---- Difficile : Minimax ----
    function getHardMove() {
        var bestScore = -Infinity;
        var bestMove = -1;

        for (var i = 0; i < 9; i++) {
            if (board[i] === EMPTY) {
                board[i] = computerSide;
                var score = minimax(board, 0, false, -Infinity, Infinity);
                board[i] = EMPTY;
                if (score > bestScore) {
                    bestScore = score;
                    bestMove = i;
                }
            }
        }
        return bestMove;
    }

    // Algorithme Minimax avec alpha-beta pruning
    function minimax(boardState, depth, isMaximizing, alpha, beta) {
        // Vérifier les états terminaux
        if (checkWinFor(boardState, computerSide)) return 10 - depth;
        var opponentSide = computerSide === PLAYER_X ? PLAYER_O : PLAYER_X;
        if (checkWinFor(boardState, opponentSide)) return depth - 10;
        if (boardState.every(function (cell) { return cell !== EMPTY; })) return 0;

        if (isMaximizing) {
            var maxEval = -Infinity;
            for (var i = 0; i < 9; i++) {
                if (boardState[i] === EMPTY) {
                    boardState[i] = computerSide;
                    var eval_ = minimax(boardState, depth + 1, false, alpha, beta);
                    boardState[i] = EMPTY;
                    maxEval = Math.max(maxEval, eval_);
                    alpha = Math.max(alpha, eval_);
                    if (beta <= alpha) break;
                }
            }
            return maxEval;
        } else {
            var minEval = Infinity;
            for (var i = 0; i < 9; i++) {
                if (boardState[i] === EMPTY) {
                    boardState[i] = opponentSide;
                    var eval_ = minimax(boardState, depth + 1, true, alpha, beta);
                    boardState[i] = EMPTY;
                    minEval = Math.min(minEval, eval_);
                    beta = Math.min(beta, eval_);
                    if (beta <= alpha) break;
                }
            }
            return minEval;
        }
    }

    // Vérifier une victoire sur un plateau virtuel
    function checkWinFor(boardState, player) {
        for (var i = 0; i < WIN_COMBOS.length; i++) {
            var combo = WIN_COMBOS[i];
            if (
                boardState[combo[0]] === player &&
                boardState[combo[1]] === player &&
                boardState[combo[2]] === player
            ) {
                return true;
            }
        }
        return false;
    }

    // Trouver le coup gagnant pour un joueur donné
    function findWinningMove(player) {
        for (var i = 0; i < 9; i++) {
            if (board[i] === EMPTY) {
                board[i] = player;
                if (checkWinFor(board, player)) {
                    board[i] = EMPTY;
                    return i;
                }
                board[i] = EMPTY;
            }
        }
        return -1;
    }

    // ---- Nouvelle partie ----
    function restartGame() {
        board = Array(9).fill(EMPTY);
        currentPlayer = PLAYER_X;
        gameActive = true;

        // En PvE, si le joueur choisit O, l'IA commence
        if (mode === 'pve' && playerSide === PLAYER_O) {
            currentPlayer = computerSide;
        }

        // Nettoyer les cellules
        cells.forEach(function (cell) {
            cell.classList.remove('taken', 'winner', 'disabled');
            cell.innerHTML = '';
        });

        updateStatus();

        // En PvE, si l'IA commence, jouer immédiatement
        if (mode === 'pve' && currentPlayer === computerSide) {
            setTimeout(function () {
                if (!gameActive) return;
                disableBoard();
                computerPlay();
                enableBoard();
            }, 400);
        }
    }

    // ---- Réinitialiser les scores ----
    function resetScores() {
        scores = { X: 0, O: 0, draw: 0 };
        updateScoreboard();
        restartGame();
    }

    // ---- Démarrer ----
    init();
})();
