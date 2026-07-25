/* ===========================================================
   Canvas Engine
=========================================================== */

class CanvasEngine {

    constructor() {

        this.canvas = document.getElementById("introCanvas");
        this.ctx = this.canvas.getContext("2d");

        // Virtual resolution
        this.virtualWidth = 1920;
        this.virtualHeight = 1080;

        // Scale
        this.scale = 1;

        // Timing
        this.lastTime = 0;
        this.deltaTime = 0;

        // FPS
        this.fps = 0;
        this.frameCount = 0;
        this.fpsTimer = 0;

        this.resize();

        window.addEventListener("resize", () => this.resize());

    }

    resize() {

        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;

        const scaleX = this.canvas.width / this.virtualWidth;
        const scaleY = this.canvas.height / this.virtualHeight;

        this.scale = Math.min(scaleX, scaleY);

    }

    clear() {

        this.ctx.clearRect(
            0,
            0,
            this.canvas.width,
            this.canvas.height
        );

    }

    beginFrame() {

        this.ctx.save();

        this.ctx.translate(

            (this.canvas.width - this.virtualWidth * this.scale) / 2,

            (this.canvas.height - this.virtualHeight * this.scale) / 2

        );

        this.ctx.scale(

            this.scale,

            this.scale

        );

    }

    endFrame() {

        this.ctx.restore();

    }

    drawFPS() {

        this.ctx.fillStyle = "#ff4fa3";
        this.ctx.font = "20px Arial";

        this.ctx.fillText(

            `FPS: ${this.fps}`,

            20,

            35

        );

    }

    updateFPS(delta) {

        this.frameCount++;

        this.fpsTimer += delta;

        if (this.fpsTimer >= 1) {

            this.fps = this.frameCount;

            this.frameCount = 0;

            this.fpsTimer = 0;

        }

    }

}

const engine = new CanvasEngine();