    const canvas = document.getElementById('lightningCanvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
    });

    function drawLightning(x1, y1, x2, y2, intensity = 1) {
            const segments = [];
            const numSegments = 20;
        
        for (let i = 0; i <= numSegments; i++) {
            const t = i / numSegments;
            const x = x1 + (x2 - x1) * t + (Math.random() - 0.5) * 50 * intensity;
            const y = y1 + (y2 - y1) * t + (Math.random() - 0.5) * 50 * intensity;
            segments.push({ x, y });
        }
        
        ctx.strokeStyle = `rgba(0, 255, 255, ${0.8 * intensity})`;
        ctx.lineWidth = 2 + intensity;
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#0ff';
        
        ctx.beginPath();
        ctx.moveTo(segments[0].x, segments[0].y);
        
        for (let i = 1; i < segments.length; i++) {
            ctx.lineTo(segments[i].x, segments[i].y);
        }
        
    ctx.stroke();
    
        if (Math.random() > 0.7) {
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.6 * intensity})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(segments[0].x, segments[0].y);
            for (let i = 1; i < segments.length; i++) {
                ctx.lineTo(segments[i].x, segments[i].y);
            }
            ctx.stroke();
        }
    }

    function createFullScreenLightning(intensityMultiplier = 1) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const numBolts = 2 + Math.floor(Math.random() * 3);
        
        for (let i = 0; i < numBolts; i++) {
            const startX = Math.random() * canvas.width;
            const startY = 0;
            const endX = Math.random() * canvas.width;
            const endY = canvas.height;
            const intensity = (0.5 + Math.random() * 0.5) * intensityMultiplier;
            
            drawLightning(startX, startY, endX, endY, intensity);
            
            if (Math.random() > 0.5) {
                const midIndex = Math.floor(numBolts / 2);
                const branchX = startX + (endX - startX) * 0.5 + (Math.random() - 0.5) * 200;
                const branchY = startY + (endY - startY) * 0.5;
                drawLightning(branchX, branchY, branchX + (Math.random() - 0.5) * 300, canvas.height, intensity * 0.7);
            }
        }
        
        setTimeout(() => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }, 100);
    }

function getNoiseFilterLevel() {
    if (typeof gameState !== 'undefined') {
        return gameState.noiseFilterLevel;
    }
    return 0;
}

function triggerRandomLightning() {
        const filterLevel = getNoiseFilterLevel();
        const baseChance = 0.7;
        const filterReduction = filterLevel * 0.15;
        const adjustedChance = Math.min(0.95, baseChance + filterReduction);
        
    if (Math.random() > adjustedChance) {
            const filterIntensity = Math.max(0.3, 1 - (filterLevel * 0.1));
            createFullScreenLightning(filterIntensity);
    }
}

setInterval(triggerRandomLightning, 3000);

function createParticles(x, y, count = 20) {
    const container = document.getElementById('particleContainer');
    
    for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
        
            const angle = (Math.PI * 2 * i) / count;
            const velocity = 50 + Math.random() * 50;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
        
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        
        container.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

function createButtonSparkles(button) {
        const rect = button.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
    createParticles(centerX, centerY, 15);
    
    for (let i = 0; i < 8; i++) {
        setTimeout(() => {
                const x = rect.left + Math.random() * rect.width;
                const y = rect.top + Math.random() * rect.height;
                const sparkle = document.createElement('div');
                sparkle.className = 'particle';
                sparkle.style.left = x + 'px';
                sparkle.style.top = y + 'px';
                sparkle.style.setProperty('--tx', (Math.random() - 0.5) * 30 + 'px');
                sparkle.style.setProperty('--ty', (Math.random() - 0.5) * 30 + 'px');
                document.getElementById('particleContainer').appendChild(sparkle);
                setTimeout(() => sparkle.remove(), 1000);
        }, i * 50);
    }
}

    function showFloatingText(x, y, text) {
            const floatingText = document.createElement('div');
            floatingText.className = 'floating-text';
            floatingText.textContent = text;
            floatingText.style.left = x + 'px';
            floatingText.style.top = y + 'px';
            document.body.appendChild(floatingText);
        
        setTimeout(() => {
            floatingText.remove();
        }, 1000);
    }

    document.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON') {
                createButtonSparkles(e.target);
                if (Math.random() > 0.6) {
                    createFullScreenLightning();
            }
        }
    });