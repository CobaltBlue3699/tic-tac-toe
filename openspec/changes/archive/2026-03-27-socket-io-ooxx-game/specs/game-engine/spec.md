## ADDED Requirements

### Requirement: Initialize Game Board

The system SHALL initialize a 3x3 empty game board when a game starts.

#### Scenario: Board Initialization

- **WHEN** two players join a room and game status changes to "playing"
- **THEN** system creates a 3x3 board with all cells empty (null)
- **AND** system sets current turn to "X"
- **AND** both players receive the initial board state

### Requirement: Place Game Piece

The system SHALL allow the current player to place their piece on an empty cell.

#### Scenario: Valid Move

- **WHEN** current player clicks on an empty cell
- **THEN** system places player's piece (X or O) on that cell
- **AND** system switches current turn to the other player
- **AND** both players receive updated board state

#### Scenario: Invalid Move - Occupied Cell

- **WHEN** current player clicks on a cell that already has a piece
- **THEN** system rejects the move
- **AND** system sends error message "Cell is already occupied"

#### Scenario: Invalid Move - Not Your Turn

- **WHEN** a player attempts to move when it is not their turn
- **THEN** system rejects the move
- **AND** system sends error message "It is not your turn"

### Requirement: Detect Win Condition

The system SHALL detect when a player has won the game.

#### Scenario: Horizontal Win

- **WHEN** a player has three pieces in a horizontal row
- **THEN** system declares that player as winner
- **AND** system sets game status to "finished"
- **AND** both players are notified of the result

#### Scenario: Vertical Win

- **WHEN** a player has three pieces in a vertical column
- **THEN** system declares that player as winner
- **AND** system sets game status to "finished"
- **AND** both players are notified of the result

#### Scenario: Diagonal Win

- **WHEN** a player has three pieces in a diagonal line
- **THEN** system declares that player as winner
- **AND** system sets game status to "finished"
- **AND** both players are notified of the result

### Requirement: Detect Draw Condition

The system SHALL detect when the game ends in a draw.

#### Scenario: Board Full - Draw

- **WHEN** all cells are filled and no player has won
- **THEN** system declares game as draw
- **AND** system sets game status to "finished"
- **AND** both players are notified of the draw

### Requirement: Reset Game

The system SHALL allow players to start a new game after one finishes.

#### Scenario: Request Rematch

- **WHEN** game is finished and both players click "Play Again"
- **THEN** system resets the board to empty
- **AND** system sets game status to "playing"
- **AND** system swaps X and O assignments
- **AND** both players receive new game state
