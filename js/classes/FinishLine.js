class FinishLine {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 400; // Full width
        this.height = 20;
        this.image = new Image();
        this.image.src = GameConfig.assets.finishLine;
        this.imageLoaded = false;

        this.image.onload = () => {
            this.imageLoaded = true;
        };
    }

    draw(ctx) {
        if (this.imageLoaded) {
            ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        } else {
            // Fallback: Checkered line pattern or simple color
            ctx.fillStyle = '#FFD700'; // Gold
            ctx.fillRect(this.x, this.y, this.width, this.height);

            // Draw simple text
            ctx.fillStyle = '#000';
            ctx.font = '16px Fredoka One';
            ctx.textAlign = 'center';
            ctx.fillText("FINISH", this.x + this.width / 2, this.y + 15);
        }
    }
}
