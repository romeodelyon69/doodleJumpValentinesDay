class Platform {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 60;
        this.height = 15;
        this.image = new Image();
        this.image.src = GameConfig.assets.platform;
        this.imageLoaded = false;

        this.image.onload = () => {
            this.imageLoaded = true;
        };

        // Zombie logic
        this.enemy = null;
        // Only spawn enemies on platforms that are not the starting one (y < height - 100 approx)
        if (Math.random() < GameConfig.zombieSpawnChance && y < 500) {
            // Spawn zombie in the middle of platform
            this.enemy = new Zombie(this.x + 10, this.y - 40);
        }
    }

    draw(ctx) {
        if (this.imageLoaded) {
            ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        } else {
            // Fallback
            ctx.fillStyle = GameConfig.colors.platform;
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }

        if (this.enemy && !this.enemy.markedForDeletion) {
            this.enemy.x = this.x + 10; // Simple sync if platform moves differently later
            this.enemy.y = this.y - 40;
            this.enemy.draw(ctx);
        }
    }
}
