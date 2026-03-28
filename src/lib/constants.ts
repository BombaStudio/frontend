export const GAME_STORE_ADDRESS = "0x0825B616bB03eD56346bB7920AD6Ee4A2c8C409e";

export const GAMES = [
    {
        id: 1,
        title: "Neon Protocol",
        description: "Hack the city, survive the night. A high-octane cyberpunk adventure in the heart of Neo-Kyoto.",
        price: "0.1",
        image: "/images/cyberpunk.png"
    },
    {
        id: 2,
        title: "Ascension of the Dragon King",
        description: "An epic high-fantasy journey where you master ancient magic to reclaim a fallen kingdom.",
        price: "0.5",
        image: "/images/fantasy.png"
    },
    {
        id: 3,
        title: "Stargazers: Cosmic Frontiers",
        description: "Explore the unknown reaches of the nebula, mine rare resources, and build your interstellar empire.",
        price: "1.2",
        image: "/images/space.png"
    }
];

export const GAME_STORE_ABI = [
    {
        inputs: [
            { internalType: "uint256", name: "_id", type: "uint256" },
            { internalType: "uint256", name: "_price", type: "uint256" },
            { internalType: "string", name: "_metadataURI", type: "string" },
        ],
        name: "addGame",
        outputs: [],
        stateMutability: "nonpayable",
        type: "function",
    },
    {
        inputs: [
            { internalType: "uint256", name: "_gameId", type: "uint256" },
        ],
        name: "buyGame",
        outputs: [],
        stateMutability: "payable",
        type: "function",
    },
    {
        inputs: [],
        stateMutability: "nonpayable",
        type: "constructor",
    },
    {
        anonymous: false,
        inputs: [
            { indexed: true, internalType: "uint256", name: "id", type: "uint256" },
            { indexed: false, internalType: "uint256", name: "price", type: "uint256" },
            { indexed: false, internalType: "string", name: "metadataURI", type: "string" },
        ],
        name: "GameAdded",
        type: "event",
    },
    {
        anonymous: false,
        inputs: [
            { indexed: true, internalType: "address", name: "buyer", type: "address" },
            { indexed: true, internalType: "uint256", name: "id", type: "uint256" },
        ],
        name: "GamePurchased",
        type: "event",
    },
    {
        inputs: [],
        name: "withdraw",
        outputs: [],
        stateMutability: "nonpayable",
        type: "function",
    },
    {
        inputs: [
            { internalType: "address", name: "_user", type: "address" },
            { internalType: "uint256", name: "_gameId", type: "uint256" },
        ],
        name: "checkAccess",
        outputs: [
            { internalType: "bool", name: "", type: "bool" },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [
            { internalType: "uint256", name: "", type: "uint256" },
        ],
        name: "games",
        outputs: [
            { internalType: "uint256", name: "id", type: "uint256" },
            { internalType: "uint256", name: "price", type: "uint256" },
            { internalType: "string", name: "metadataURI", type: "string" },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [
            { internalType: "address", name: "", type: "address" },
            { internalType: "uint256", name: "", type: "uint256" },
        ],
        name: "hasAccess",
        outputs: [
            { internalType: "bool", name: "", type: "bool" },
        ],
        stateMutability: "view",
        type: "function",
    },
    {
        inputs: [],
        name: "owner",
        outputs: [
            { internalType: "address", name: "", type: "address" },
        ],
        stateMutability: "view",
        type: "function",
    },
] as const;
