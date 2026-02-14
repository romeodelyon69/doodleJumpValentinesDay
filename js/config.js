const GameConfig = {
    // Canvas dimensions
    width: 400,
    height: 600,

    // Physics
    gravity: 0.1,
    jumpForce: -6, // Initial jump velocity
    moveSpeed: 2,

    // Game properites
    platformCount: 7, // Number of platforms on screen
    platformGapMin: 70,
    platformGapMax: 120,

    // Assets - YOU CAN CHANGE THESE PATHS
    assets: {
        player: 'assets/zoe1.png',
        platform: 'assets/platform.png',
        background: 'assets/background.jpg',
        finishLine: 'assets/finish_line.png',
        zombie: 'assets/zombie.png',
        projectile: 'assets/heart.png',

        // Backgrounds for each "Ciel" (Level)
        // Ciel 1 = index 0, Ciel 2 = index 1, etc.
        backgrounds: [
            'assets/ciel1.jpg', // Ciel 1 (0-1000)
            'assets/ciel2.jpg',      // Ciel 2 (1000-2000)
            'assets/ciel3.jpg',      // Ciel 3 (2000-3000)
            'assets/ciel4.jpg',      // Ciel 4 (3000-4000)
            'assets/ciel5.jpg',      // Ciel 5 (4000-5000)
            'assets/ciel6.jpg',      // Ciel 6 (5000-6000)
            'assets/ciel7.jpg',      // Ciel 7 (6000-7000)
        ]
    },

    // Colors (fallback if images fail to load or are not provided)
    colors: {
        player: '#e74c3c',
        platform: '#2ecc71',
        background: '#ecf0f1'
    },

    maxScore: 7000,
    finishLineHeight: 20,

    // Combat
    projectileSpeed: 4,
    zombieSpawnChance: 0.1 // 10% chance per platform
};
