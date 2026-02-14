class Game {
    constructor(canvas, ctx) {
        this.canvas = canvas;
        this.ctx = ctx;
        this.width = canvas.width;
        this.height = canvas.height;

        this.score = 0;
        this.highestScore = 0; // Track max score reached
        this.level = 1;

        this.isRunning = false;
        this.gameOver = false;
        this.gameWon = false;

        this.player = new Player(this.width, this.height);
        this.platforms = [];
        this.projectiles = [];
        this.finishLine = null;

        // Background
        this.currentBgIndex = 0;
        this.bgImage = new Image();
        this.bgImage.src = GameConfig.assets.backgrounds[0];
        this.bgImageLoaded = false;
        this.bgImage.onload = () => { this.bgImageLoaded = true; };

        // Bind for loop
        this.loop = this.loop.bind(this);

        this.initInput();
    }

    initInput() {
        window.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                if (!this.isRunning) {
                    if (!this.gameOver && !this.gameWon) {
                        this.startGame();
                    } else {
                        this.resetGame();
                    }
                } else if (!this.gameOver && !this.gameWon) {
                    // Shoot if game is running
                    this.shoot();
                }
            }
        });
    }

    startGame() {
        this.isRunning = true;
        this.generatePlatforms();
        document.getElementById('start-screen').classList.add('hidden');
        document.getElementById('game-over-screen').classList.add('hidden');
        document.getElementById('win-screen').classList.add('hidden');
        requestAnimationFrame(this.loop);
    }

    resetGame() {
        this.score = 0;
        this.highestScore = 0;
        this.level = 1;
        this.currentBgIndex = 0;
        this.updateBackground(0);

        this.gameOver = false;
        this.gameWon = false;
        this.isRunning = true;

        this.player = new Player(this.width, this.height);
        this.finishLine = null;
        this.projectiles = [];
        this.generatePlatforms();

        document.getElementById('start-screen').classList.add('hidden');
        document.getElementById('game-over-screen').classList.add('hidden');
        document.getElementById('win-screen').classList.add('hidden');
        document.getElementById('level-display').innerText = '1';

        requestAnimationFrame(this.loop);
    }

    shoot() {
        // Find nearest zombie
        let nearestZombie = null;
        let minDist = Infinity;

        this.platforms.forEach(p => {
            if (p.enemy && !p.enemy.markedForDeletion) {
                // Distance formula
                const dx = p.enemy.x - this.player.x;
                const dy = p.enemy.y - this.player.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < minDist) {
                    minDist = dist;
                    nearestZombie = p.enemy;
                }
            }
        });

        if (nearestZombie) {
            // Spawn projectile
            // Start from center of player
            const pX = this.player.x + this.player.width / 2;
            const pY = this.player.y + this.player.height / 2;

            // Target center of zombie
            const zX = nearestZombie.x + nearestZombie.width / 2;
            const zY = nearestZombie.y + nearestZombie.height / 2;

            this.projectiles.push(new Projectile(pX, pY, zX, zY));
        }
    }

    generatePlatforms() {
        this.platforms = [];
        // Starting platform under player
        this.platforms.push(new Platform(this.width / 2 - 30, this.height - 50));

        // Generate others
        for (let i = 1; i < GameConfig.platformCount; i++) {
            this.spawnPlatform(this.height - (i * 90)); // Approx spacing
        }
    }

    spawnPlatform(y) {
        const x = Math.random() * (this.width - 60);
        this.platforms.push(new Platform(x, y));
    }

    updateBackground(index) {
        if (index >= GameConfig.assets.backgrounds.length) return; // No more backgrounds

        this.currentBgIndex = index;
        const newSrc = GameConfig.assets.backgrounds[index];
        if (this.bgImage.src !== newSrc && !this.bgImage.src.endsWith(newSrc)) {
            this.bgImage = new Image();
            this.bgImage.src = newSrc;
            this.bgImageLoaded = false;
            this.bgImage.onload = () => { this.bgImageLoaded = true; };
        }
    }

    update() {
        if (!this.isRunning) return;

        this.player.update();

        // Projectiles
        this.projectiles.forEach(proj => proj.update());

        // Remove projectiles off screen
        this.projectiles = this.projectiles.filter(proj =>
            proj.x > -50 && proj.x < this.width + 50 &&
            proj.y > -50 && proj.y < this.height + 50
        );

        // Check platform collisions
        if (this.player.vy > 0) {
            this.platforms.forEach(platform => {
                if (
                    this.player.x < platform.x + platform.width &&
                    this.player.x + this.player.width > platform.x &&
                    this.player.y + this.player.height > platform.y &&
                    this.player.y + this.player.height < platform.y + platform.height + this.player.vy
                ) {
                    this.player.jump();
                }
            });
        }

        // Check Zombie collisions (Player vs Zombie -> Game Over)
        this.platforms.forEach(p => {
            if (p.enemy && !p.enemy.markedForDeletion) {
                // Simple box collision
                if (
                    this.player.x < p.enemy.x + p.enemy.width &&
                    this.player.x + this.player.width > p.enemy.x &&
                    this.player.y < p.enemy.y + p.enemy.height &&
                    this.player.y + this.player.height > p.enemy.y
                ) {
                    this.handleGameOver();
                }

                // Projectile vs Zombie
                this.projectiles.forEach(proj => {
                    if (
                        proj.x < p.enemy.x + p.enemy.width &&
                        proj.x + proj.width > p.enemy.x &&
                        proj.y < p.enemy.y + p.enemy.height &&
                        proj.y + proj.height > p.enemy.y
                    ) {
                        p.enemy.markedForDeletion = true;
                        proj.markedForDeletion = true;
                        // Optional: Add score for kill?
                        this.score += 500; // Bonus points for kill
                    }
                });
            }
        });

        // Cleanup dead projectiles
        this.projectiles = this.projectiles.filter(p => !p.markedForDeletion);


        // Check Finish Line collision
        if (this.finishLine && this.player.vy < 0) {
            if (this.player.y < this.finishLine.y + this.finishLine.height &&
                this.player.y + this.player.height > this.finishLine.y) {
                this.handleWin();
            }
        }

        // Camera scroll / Platform cleanup
        if (this.player.y < this.height / 2) {
            const diff = (this.height / 2) - this.player.y;
            this.player.y = this.height / 2;

            this.platforms.forEach(p => {
                p.y += diff;
            });

            // Move projectiles relative to camera (optional, but good for realism)
            this.projectiles.forEach(proj => {
                proj.y += diff;
            });

            if (this.finishLine) {
                this.finishLine.y += diff;
            }

            // Score update
            this.score += Math.floor(diff);
            if (this.score > this.highestScore) {
                this.highestScore = this.score;
            }

            // Level Update logic
            let newLevel = Math.floor(this.highestScore / 1000) + 1;
            if (newLevel > GameConfig.assets.backgrounds.length) {
                newLevel = GameConfig.assets.backgrounds.length;
            }
            if (newLevel > this.level) {
                this.level = newLevel;
                document.getElementById('level-display').innerText = this.level;
                this.updateBackground(this.level - 1);
            }

            // Remove platforms below screen
            this.platforms = this.platforms.filter(p => p.y < this.height);

            // Add new platforms
            if (this.highestScore < GameConfig.maxScore) {
                while (this.platforms.length < GameConfig.platformCount) {
                    let highest = this.height;
                    this.platforms.forEach(p => {
                        if (p.y < highest) highest = p.y;
                    });

                    const gap = Math.random() * (GameConfig.platformGapMax - GameConfig.platformGapMin) + GameConfig.platformGapMin;
                    this.spawnPlatform(highest - gap);
                }
            } else if (!this.finishLine) {
                let highest = this.height;
                this.platforms.forEach(p => {
                    if (p.y < highest) highest = p.y;
                });
                this.finishLine = new FinishLine(0, highest - 150);
            }
        }

        // Game Over (Falling)
        if (this.player.y > this.height) {
            this.handleGameOver();
        }
    }

    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.width, this.height);

        // Background
        if (this.bgImageLoaded) {
            this.ctx.drawImage(this.bgImage, 0, 0, this.width, this.height);
        } else {
            this.ctx.fillStyle = GameConfig.colors.background;
            this.ctx.fillRect(0, 0, this.width, this.height);
        }

        // Platforms (draws enemies on them too)
        this.platforms.forEach(p => p.draw(this.ctx));

        // Projectiles
        this.projectiles.forEach(p => p.draw(this.ctx));

        // Finish Line
        if (this.finishLine) {
            this.finishLine.draw(this.ctx);
        }

        // Player
        this.player.draw(this.ctx);
    }

    loop() {
        if (!this.isRunning) return;

        this.update();
        this.draw();
        requestAnimationFrame(this.loop);
    }

    handleGameOver() {
        this.isRunning = false;
        this.gameOver = true;
        document.getElementById('final-score').innerText = this.score;
        document.getElementById('game-over-screen').classList.remove('hidden');
    }

    handleWin() {
        this.isRunning = false;
        this.gameWon = true;
        document.getElementById('win-screen').classList.remove('hidden');
    }

    start() {
        this.draw();
    }
}
