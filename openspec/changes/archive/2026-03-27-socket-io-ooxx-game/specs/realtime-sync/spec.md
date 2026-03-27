## ADDED Requirements

### Requirement: Socket Connection Management

The system SHALL manage WebSocket connections using Socket.IO.

#### Scenario: Successful Connection

- **WHEN** client connects to the server
- **THEN** system establishes a WebSocket connection
- **AND** system assigns a unique socket ID to the connection

#### Scenario: Connection Lost

- **WHEN** client loses network connection
- **THEN** system detects the disconnection
- **AND** system notifies other players in the same room
- **AND** system triggers disconnect handling after timeout

### Requirement: Room-based Event Broadcasting

The system SHALL broadcast events only to players in the same room.

#### Scenario: Broadcast to Room

- **WHEN** a game event occurs (move, win, draw)
- **THEN** system sends event only to sockets in that room
- **AND** players outside the room do not receive the event

### Requirement: Player Join Room Event

The system SHALL handle and broadcast player join events.

#### Scenario: Player Joins Room

- **WHEN** a player joins a room via socket
- **THEN** system adds socket to the room
- **AND** system broadcasts "player-joined" event to all room members
- **AND** event includes player symbol assignment (X or O)

### Requirement: Game Move Event

The system SHALL handle and broadcast game move events.

#### Scenario: Move Made

- **WHEN** a player makes a valid move
- **THEN** system broadcasts "move-made" event to room
- **AND** event includes: cell index, player symbol, new board state, next turn

### Requirement: Game Over Event

The system SHALL handle and broadcast game over events.

#### Scenario: Game Won

- **WHEN** a player wins the game
- **THEN** system broadcasts "game-won" event to room
- **AND** event includes: winner symbol, winning cells

#### Scenario: Game Draw

- **WHEN** game ends in draw
- **THEN** system broadcasts "game-draw" event to room

### Requirement: Player Disconnect Event

The system SHALL handle player disconnections gracefully.

#### Scenario: Player Disconnects During Game

- **WHEN** a player's socket disconnects during active game
- **THEN** system broadcasts "player-disconnected" event to remaining player
- **AND** system ends the game
- **AND** system declares remaining player as winner

#### Scenario: Player Disconnects While Waiting

- **WHEN** the only player in a waiting room disconnects
- **THEN** system removes the room

### Requirement: Error Handling

The system SHALL emit appropriate error events for invalid actions.

#### Scenario: Invalid Action

- **WHEN** player attempts invalid action (wrong turn, occupied cell, etc.)
- **THEN** system emits "error" event to that player only
- **AND** event includes error message describing the issue
