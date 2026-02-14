class Zombie {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 40;
        this.height = 40;
        this.markedForDeletion = false;

        this.image = new Image();
        this.image.src = GameConfig.assets.zombie;
        this.imageLoaded = false;
        this.image.onload = () => { this.imageLoaded = true; };
    }

    draw(ctx) {
        if (this.imageLoaded) {
            ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        } else {
            // Fallback: Purple square
            ctx.fillStyle = '#9b59b6';
            ctx.fillRect(this.x, this.y, this.width, this.height);

            // Draw eyes
            ctx.fillStyle = '#fff';
            ctx.fillRect(this.x + 8, this.y + 10, 8, 8);
            ctx.fillRect(this.x + 24, this.y + 10, 8, 8);
        }
    }
}
