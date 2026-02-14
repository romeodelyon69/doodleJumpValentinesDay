// Main entry point
window.addEventListener('load', () => {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');

    // Set canvas resolution to match display size for sharpness
    canvas.width = GameConfig.width;
    canvas.height = GameConfig.height;

    // Initialize Game
    const game = new Game(canvas, ctx);

    // Responsive scaling
    function resize() {
        const container = document.getElementById('game-container');
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        const gameRatio = GameConfig.width / GameConfig.height;
        const windowRatio = windowWidth / windowHeight;

        let scale;
        if (windowRatio < gameRatio) {
            scale = windowWidth / GameConfig.width;
        } else {
            scale = windowHeight / GameConfig.height;
        }

        // Limit scale to avoid blurriness on very large screens if desired, 
        // or just let it go. scaling > 1 might look pixelated without pixel-art settings.
        // For now, let's fit screen max.

        // Apply scale transform
        container.style.transform = `scale(${scale})`; // - 0.02 for padding?

        // Center it (flex body does most, but we need to handle the space taken)
        // Actually, scale doesn't change layout flow size by default unless...
        // Use zoom or just explicit width/height? 
        // Better modern way:
        container.style.width = `${GameConfig.width}px`;
        container.style.height = `${GameConfig.height}px`;
        container.style.transformOrigin = 'center center';
    }

    window.addEventListener('resize', resize);
    resize(); // Initial call

    // Start loop
    game.start();
});
