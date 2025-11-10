    const gameState = {
            energy: 0,
            totalClicks: 0,
            clickPower: 1,
            autoChargerLevel: 0,
            noiseFilterLevel: 0,
            quantumCapacitorLevel: 0,
            stabilityCoreLevel: 0,
            staticLevel: 100,
            stability: 0,
            gameWon: false
    };

    const upgrades = {
            autoCharger: {
                baseCost: 50,
                costMultiplier: 1.5,
                effect: 1
            },
            noiseFilter: {
                baseCost: 80,
                costMultiplier: 1.6,
                effect: 1
            },
            quantumCapacitor: {
                baseCost: 120,
                costMultiplier: 1.7,
                effect: 2
            },
            stabilityCore: {
                baseCost: 200,
                costMultiplier: 1.8,
                effect: 1
            }
        };

    function updateDisplay() {
        document.getElementById('energyPercent').textContent = Math.floor(gameState.energy);
        document.getElementById('staticLevel').textContent = Math.floor(gameState.staticLevel);
        document.getElementById('stability').textContent = Math.floor(gameState.stability);
        document.getElementById('totalClicks').textContent = gameState.totalClicks;
        
        updateUpgradeButtons();
    }

    function updateUpgradeButtons() {
        const upgradeItems = document.querySelectorAll('.upgrade-item');
        
        upgradeItems.forEach(item => {
            const upgradeType = item.dataset.upgrade;
            const button = item.querySelector('.upgrade-btn');
            const countSpan = item.querySelector('.count');
            const costSpan = item.querySelector('.cost');
            
            const level = gameState[upgradeType + 'Level'];
            const cost = calculateUpgradeCost(upgradeType, level);
            
            countSpan.textContent = level;
            costSpan.textContent = cost;
            button.dataset.cost = cost;
            
            if (gameState.energy >= cost) {
                button.disabled = false;
            } else {
                button.disabled = true;
            }
        });
    }

    function calculateUpgradeCost(upgradeType, currentLevel) {
        const upgrade = upgrades[upgradeType];
        return Math.floor(upgrade.baseCost * Math.pow(upgrade.costMultiplier, currentLevel));
    }

    function handleClick() {
        if (gameState.gameWon) return;
        
        const clickValue = gameState.clickPower + (gameState.quantumCapacitorLevel * upgrades.quantumCapacitor.effect);
        gameState.energy += clickValue;
        gameState.totalClicks++;
        
        if (gameState.energy > 100) {
            gameState.energy = 100;
        }
    
        gameState.stability = gameState.energy;
        gameState.staticLevel = 100 - gameState.energy;
        
        const button = document.getElementById('clickButton');
        const rect = button.getBoundingClientRect();
        showFloatingText(rect.left + rect.width / 2, rect.top, '+' + clickValue + '⚡');
        
        updateDisplay();
        checkVictory();
    }

    function checkVictory() {
        if (gameState.energy >= 100 && !gameState.gameWon) {
            gameState.gameWon = true;
            setTimeout(() => {
                showScreen('victoryInterface');
                createFullScreenLightning();
                setTimeout(createFullScreenLightning, 200);
                setTimeout(createFullScreenLightning, 400);
            }, 500);
        }
    }

    function purchaseUpgrade(upgradeType) {
        const level = gameState[upgradeType + 'Level'];
        const cost = calculateUpgradeCost(upgradeType, level);
        
        if (gameState.energy >= cost) {
            gameState.energy -= cost;
            gameState[upgradeType + 'Level']++;
            
            const upgradeItem = document.querySelector(`[data-upgrade="${upgradeType}"]`);
            upgradeItem.classList.add('purchase-success');
            setTimeout(() => {
                upgradeItem.classList.remove('purchase-success');
            }, 500);
            
            createFullScreenLightning();
            
            updateDisplay();
        }
    }

    function autoGenerate() {
        if (gameState.gameWon) return;
        
        const autoEnergy = gameState.autoChargerLevel * upgrades.autoCharger.effect;
        
        const baseDecayRate = 0.5;
        const decayReduction = gameState.stabilityCoreLevel * 0.15;
        const actualDecay = Math.max(0.1, baseDecayRate - decayReduction);
        
        gameState.energy += autoEnergy - actualDecay;
        
        if (gameState.energy > 100) {
            gameState.energy = 100;
        }
        if (gameState.energy < 0) {
            gameState.energy = 0;
        }
        
    gameState.stability = gameState.energy;
    gameState.staticLevel = 100 - gameState.energy;
    
    updateDisplay();
    checkVictory();
    }

    function showScreen(screenId) {
        const screens = document.querySelectorAll('.screen');
        screens.forEach(screen => screen.classList.remove('active'));
        
        const targetScreen = document.getElementById(screenId);
        targetScreen.classList.add('active');
    }

        function resetGame() {
                gameState.energy = 0;
                gameState.totalClicks = 0;
                gameState.clickPower = 1;
                gameState.autoChargerLevel = 0;
                gameState.noiseFilterLevel = 0;
                gameState.quantumCapacitorLevel = 0;
                gameState.stabilityCoreLevel = 0;
                gameState.staticLevel = 100;
                gameState.stability = 0;
                gameState.gameWon = false;
            
            updateDisplay();
            showScreen('mainInterface');
        }

    document.getElementById('clickButton').addEventListener('click', handleClick);

    document.getElementById('upgradesBtn').addEventListener('click', () => {
        showScreen('upgradesInterface');
    });

    document.getElementById('logBtn').addEventListener('click', () => {
        showScreen('logInterface');
    });

    document.getElementById('returnFromUpgrades').addEventListener('click', () => {
        showScreen('mainInterface');
    });

    document.getElementById('returnFromLog').addEventListener('click', () => {
        showScreen('mainInterface');
    });

    document.getElementById('restartBtn').addEventListener('click', () => {
        resetGame();
        createFullScreenLightning();
    });

    document.querySelectorAll('.upgrade-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const upgradeType = e.target.closest('.upgrade-item').dataset.upgrade;
            purchaseUpgrade(upgradeType);
        });
    });

    setInterval(autoGenerate, 1000);

    updateDisplay();