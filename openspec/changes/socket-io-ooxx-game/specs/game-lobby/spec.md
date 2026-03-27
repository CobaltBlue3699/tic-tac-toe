## ADDED Requirements

### Requirement: Create Game Room

The system SHALL allow a player to create a new game room and receive a unique room ID.

#### Scenario: Successful Room Creation

- **WHEN** player clicks "Create Room" button
- **THEN** system generates a unique room ID
- **AND** system creates a new game room in waiting state
- **AND** player is assigned as Player X
- **AND** player is redirected to the game room page

### Requirement: Join Game Room

The system SHALL allow a player to join an existing game room using a room ID.

#### Scenario: Successful Join

- **WHEN** player enters a valid room ID and clicks "Join"
- **AND** the room has only one player waiting
- **THEN** system adds player to the room as Player O
- **AND** system changes room status to "playing"
- **AND** both players are notified that game is starting

#### Scenario: Room Full

- **WHEN** player attempts to join a room that already has two players
- **THEN** system rejects the join request
- **AND** system displays "Room is full" error message

#### Scenario: Room Not Found

- **WHEN** player enters an invalid or non-existent room ID
- **THEN** system rejects the join request
- **AND** system displays "Room not found" error message

### Requirement: View Available Rooms

The system SHALL display a list of rooms waiting for players.

#### Scenario: Display Room List

- **WHEN** player visits the lobby page
- **THEN** system shows all rooms with status "waiting"
- **AND** each room displays the room ID and current player count

#### Scenario: Real-time Room List Update

- **WHEN** a new room is created or a room becomes full
- **THEN** the room list updates automatically for all lobby visitors

### Requirement: Leave Game Room

The system SHALL allow a player to leave a game room.

#### Scenario: Player Leaves During Waiting

- **WHEN** the only player in a waiting room leaves
- **THEN** system deletes the room
- **AND** player is redirected to the lobby

#### Scenario: Player Leaves During Game

- **WHEN** a player leaves during an active game
- **THEN** system ends the game
- **AND** system declares the remaining player as winner
- **AND** remaining player is notified
