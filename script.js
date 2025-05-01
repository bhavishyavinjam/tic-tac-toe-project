// Wait until the DOM is fully loaded before running the script
window.addEventListener('DOMContentLoaded', () => {
      // Selectors for tiles (each cell), display area for player turns, reset button, and announcer
    const tiles = Array.from(document.querySelectorAll('.tile'));
    const playerDisplay = document.querySelector('.display-player');
    const resetButton = document.querySelector('#reset');
    const announcer = document.querySelector('.announcer');

    // The game board is represented as an array of 9 elements
    let board = ['', '', '', '', '', '', '', '', ''];
     // Start with player 'X'
    let currentPlayer = 'X';
    let isGameActive = true;

// Constants for result announcements
    const PLAYERX_WON = 'PLAYERX_WON';
    const PLAYERO_WON = 'PLAYERO_WON';
    const TIE = 'TIE';


    /*
        Indexes within the board
        [0] [1] [2]
        [3] [4] [5]
        [6] [7] [8]
    */
 // Define all possible winning combinations (row, column, diagonal)
    const winningConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    // Check if the current move results in a win or tie
    function handleResultValidation() {
        let roundWon = false;
        for (let i = 0; i <= 7; i++) {
            const winCondition = winningConditions[i];
            const a = board[winCondition[0]];
            const b = board[winCondition[1]];
            const c = board[winCondition[2]];
             // If any cell in the winning condition is empty, skip
            if (a === '' || b === '' || c === '') {
                continue;
            }
            // If all three cells are equal, current player wins
            if (a === b && b === c) {
                roundWon = true;
                break;
            }
        }
    // Announce result if win
    if (roundWon) {
            announce(currentPlayer === 'X' ? PLAYERX_WON : PLAYERO_WON);
            isGameActive = false;
            return;
        }

        // If no empty cells and no winner, it's a tie
    if (!board.includes(''))
        announce(TIE);
    }

    // Display the result based on the type (win/tie)
    const announce = (type) => {
        switch(type){
            case PLAYERO_WON:
                announcer.innerHTML = 'Player <span class="playerO">O</span> Won';
                break;
            case PLAYERX_WON:
                announcer.innerHTML = 'Player <span class="playerX">X</span> Won';
                break;
            case TIE:
                announcer.innerText = 'Tie';
        }
        // Make the result visible
        announcer.classList.remove('hide');
    };

     // Check if the clicked tile is still empty (i.e., a valid move)
    const isValidAction = (tile) => {
        if (tile.innerText === 'X' || tile.innerText === 'O'){
            return false;
        }

        return true;
    };

    // Update the board array with the current player's move
    const updateBoard =  (index) => {
        board[index] = currentPlayer;
    }
 // Change the current player and update the UI
    const changePlayer = () => {
        // Remove the current class
        playerDisplay.classList.remove(`player${currentPlayer}`);
        // Toggle player between X and O
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
         // Update UI with new player
        playerDisplay.innerText = currentPlayer;
        playerDisplay.classList.add(`player${currentPlayer}`);
    }

    // Handle what happens when a player clicks on a tile
    const userAction = (tile, index) => {
        if(isValidAction(tile) && isGameActive) {
            // Proceed only if move is valid and game is active
            tile.innerText = currentPlayer;// Mark the tile
            tile.classList.add(`player${currentPlayer}`);// Color the tile
            updateBoard(index);// Update board state
            handleResultValidation();// Check for win/tie
            changePlayer();// Switch player turn
        }
    }
    
    // Reset the board to its initial state
    const resetBoard = () => {
        // Clear board array
        board = ['', '', '', '', '', '', '', '', ''];
        isGameActive = true;
        announcer.classList.add('hide');// Hide announcer

         // Ensure we start with player X
        if (currentPlayer === 'O') {
            changePlayer();
        }

         // Clear tile contents and classes
        tiles.forEach(tile => {
            tile.innerText = '';
            tile.classList.remove('playerX');
            tile.classList.remove('playerO');
        });
    }
// Add event listeners to all tiles for player input
    tiles.forEach( (tile, index) => {
        tile.addEventListener('click', () => userAction(tile, index));
    });
// Add event listener to reset button to restart the game
    resetButton.addEventListener('click', resetBoard);
});