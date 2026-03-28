// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title GameStore
 * @dev A simple smart contract for buying games with MON on Monad Testnet.
 */
contract GameStore {
    struct Game {
        uint256 id;
        uint256 price;
        string metadataURI;
    }

    address public owner;
    
    // Mapping from gameId to Game data
    mapping(uint256 => Game) public games;
    
    // Mapping from user address => gameId => ownership status
    mapping(address => mapping(uint256 => bool)) public hasAccess;

    event GameAdded(uint256 indexed id, uint256 price, string metadataURI);
    event GamePurchased(address indexed buyer, uint256 indexed id);

    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    /**
     * @notice Add a new game to the store.
     * @param _id Unique game ID.
     * @param _price Price in MON (msg.value in wei).
     * @param _metadataURI URI for game metadata.
     */
    function addGame(uint256 _id, uint256 _price, string calldata _metadataURI) external onlyOwner {
        games[_id] = Game(_id, _price, _metadataURI);
        emit GameAdded(_id, _price, _metadataURI);
    }

    /**
     * @notice Buy a game by its ID.
     * @param _gameId ID of the game to purchase.
     */
    function buyGame(uint256 _gameId) external payable {
        Game storage game = games[_gameId];
        require(game.id != 0 || _gameId == 0, "Game does not exist");
        require(msg.value == game.price, "Incorrect payment amount");
        require(!hasAccess[msg.sender][_gameId], "Game already owned");

        hasAccess[msg.sender][_gameId] = true;
        emit GamePurchased(msg.sender, _gameId);
    }

    /**
     * @notice Check if a user owns a game.
     * @param _user Address of the user.
     * @param _gameId ID of the game.
     * @return bool True if owned, false otherwise.
     */
    function checkAccess(address _user, uint256 _gameId) external view returns (bool) {
        return hasAccess[_user][_gameId];
    }

    /**
     * @notice Allow the owner to withdraw the contract's balance.
     */
    function withdraw() external onlyOwner {
        uint256 balance = address(this).balance;
        require(balance > 0, "No balance to withdraw");
        (bool success, ) = owner.call{value: balance}("");
        require(success, "Withdrawal failed");
    }
}
