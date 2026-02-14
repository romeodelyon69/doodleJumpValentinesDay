class Player {
    constructor(gameWidth, gameHeight) {
        this.gameWidth = gameWidth;
        this.gameHeight = gameHeight;
        this.width = 40;
        this.height = 40;
        this.x = gameWidth / 2 - this.width / 2;
        this.y = gameHeight - 150;

        // Physics
        this.vx = 0;
        this.vy = 0;

        // Image
        this.image = new Image();
        this.image.src = GameConfig.assets.player;
        this.imageLoaded = false;
        this.image.onload = () => {
            this.imageLoaded = true;
        };

        // Input state
        this.keys = {
            left: false,
            right: false
        };

        this.addListeners();
    }

    addListeners() {
        window.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft' || e.key === 'a') this.keys.left = true;
            if (e.key === 'ArrowRight' || e.key === 'd') this.keys.right = true;
        });

        window.addEventListener('keyup', (e) => {
            if (e.key === 'ArrowLeft' || e.key === 'a') this.keys.left = false;
            if (e.key === 'ArrowRight' || e.key === 'd') this.keys.right = false;
        });
    }

    update() {
        // Horizontal movement
        if (this.keys.left) {
            this.vx = -GameConfig.moveSpeed;
        } else if (this.keys.right) {
            this.vx = GameConfig.moveSpeed;
        } else {
            this.vx = 0;
        }

        this.x += this.vx;

        // Screen wrap
        if (this.x + this.width < 0) {
            this.x = this.gameWidth;
        } else if (this.x > this.gameWidth) {
            this.x = -this.width;
        }

        // Vertical movement (Gravity)
        this.vy += GameConfig.gravity;
        this.y += this.vy;
    }

    draw(ctx) {
        if (this.imageLoaded) {
            ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
        } else {
            // Fallback
            ctx.fillStyle = GameConfig.colors.player;
            ctx.fillRect(this.x, this.y, this.width, this.height);
        }
    }

    jump() {
        this.vy = GameConfig.jumpForce;
    }
}
