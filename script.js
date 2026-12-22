
const canvas = document.getElementById("galaxy");
const ctx = canvas.getContext("2d");

let particles = [];
let width, height;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 0.3;
        this.speed = Math.random() * 0.5 + 0.1;
        this.alpha = Math.random();
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, ${80 + Math.random() * 100}, 200, ${this.alpha})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#ff168c";
        ctx.fill();

        this.y -= this.speed;

        if (this.y < 0) {
            this.y = height;
            this.x = Math.random() * width;
        }
    }
}

for (let i = 0; i < 180; i++) {
    particles.push(new Particle());
}

function animate() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(particle => particle.draw());

    requestAnimationFrame(animate);
}

animate();

// Open the universe
document.getElementById("startBtn").addEventListener("click", () => {
    document.getElementById("intro").classList.add("hidden");
    document.getElementById("universe").classList.remove("hidden");

    burst();
});

// Particle explosion
function burst() {
    const cx = width / 2;
    const cy = height / 2;

    for (let i = 0; i < 100; i++) {
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 180;

        const x = cx + Math.cos(angle) * distance;
        const y = cy + Math.sin(angle) * distance;

        ctx.beginPath();
        ctx.arc(x, y, Math.random() * 2 + 1, 0, Math.PI * 2);
        ctx.fillStyle = "#ff9bd1";
        ctx.shadowBlur = 20;
        ctx.shadowColor = "#ff168c";
        ctx.fill();
    }
}

// Message cards
document.getElementById("firstCard").onclick = () => {
    document.getElementById("messageOne").classList.remove("hidden");
};

document.getElementById("secondCard").onclick = () => {
    document.getElementById("messageTwo").classList.remove("hidden");
};

// Close cards
document.querySelectorAll(".close").forEach(button => {
    button.onclick = () => {
        button.closest(".modal").classList.add("hidden");
    };
});

document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.classList.add("hidden");
        }
    });
});
