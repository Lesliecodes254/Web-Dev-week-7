// =========================
// PART 2: JAVASCRIPT FUNCTIONS
// Demonstrating scope, parameters & return values
// =========================

// Global scope variables - accessible throughout the entire script
let petStats = {
    happiness: 50,
    energy: 80,
    codeSkill: 0,
    level: 1,
    currentEvolution: 0
};

// Evolution stages with different pets (global scope)
const evolutionStages = ['🐣', '🐤', '🐦', '🦅', '🦉'];

// Global variable for tracking time
let lastActionTime = Date.now();

/**
 * PART 2 DEMO: Function with parameters and return value
 * Demonstrates: parameters with default values, boundary checking, return values
 * @param {string} statName - The name of the stat to update
 * @param {number} change - The amount to change the stat by
 * @param {number} min - Minimum allowed value (default 0)
 * @param {number} max - Maximum allowed value (default 100)
 * @returns {number} The actual change that occurred
 */
function updateStat(statName, change, min = 0, max = 100) {
    // Local scope variables - only accessible within this function
    const oldValue = petStats[statName];
    let newValue = oldValue + change;
    
    // Boundary checking using local variables
    newValue = Math.max(min, Math.min(max, newValue));
    petStats[statName] = newValue;
    
    // Return the actual change that occurred
    const actualChange = newValue - oldValue;
    console.log(`Updated ${statName}: ${oldValue} → ${newValue} (change: ${actualChange})`);
    
    return actualChange;
}

/**
 * PART 2 DEMO: Function demonstrating local vs global scope
 * Shows how local variables are isolated from global scope
 * @param {number} happiness - Current happiness level
 * @param {number} energy - Current energy level
 * @returns {string} The calculated mood ('happy', 'neutral', or 'sad')
 */
function calculatePetMood(happiness, energy) {
    // Local scope variables - not accessible outside this function
    const moodThresholds = {
        happy: 70,
        neutral: 40,
        sad: 0
    };
    
    // Local calculation
    const averageWellbeing = (happiness + energy) / 2;
    const moodBonus = happiness > 80 ? 10 : 0; // Local conditional logic
    const finalScore = averageWellbeing + moodBonus;
    
    console.log(`Mood calculation - Happiness: ${happiness}, Energy: ${energy}, Final Score: ${finalScore}`);
    
    // Return different moods based on local calculations
    if (finalScore >= moodThresholds.happy) return 'happy';
    if (finalScore >= moodThresholds.neutral) return 'neutral';
    return 'sad';
}

/**
 * PART 2 DEMO: Reusable function for animations
 * Demonstrates: function reusability, parameter passing, closure
 * @param {HTMLElement} element - The DOM element to animate
 * @param {string} animationClass - The CSS class to add for animation
 * @param {number} duration - How long to keep the animation (default 1000ms)
 * @returns {string} The animation class that was applied
 */
function triggerAnimation(element, animationClass, duration = 1000) {
    // Local scope array of animation classes to clean up
    const animationClasses = ['happy', 'sad', 'sleeping', 'evolving'];
    
    // Clean up existing animations (local scope operation)
    animationClasses.forEach(cls => {
        element.classList.remove(cls);
    });
    
    // Add new animation class
    element.classList.add(animationClass);
    console.log(`Applied animation: ${animationClass} for ${duration}ms`);
    
    // Use closure to remove animation after duration
    // This demonstrates how local variables persist in closures
    setTimeout(() => {
        element.classList.remove(animationClass);
        console.log(`Removed animation: ${animationClass}`);
    }, duration);
    
    return animationClass; // Return what animation was triggered
}

/**
 * PART 2 DEMO: Function that returns a complex object with calculated values
 * Demonstrates: complex return values, local calculations, object creation
 * @param {number} codeSkill - Current coding skill level
 * @param {number} level - Current pet level
 * @returns {Object} Object containing evolution information
 */
function getEvolutionInfo(codeSkill, level) {
    // Local calculations using parameters
    const baseRequirement = 20;
    const levelMultiplier = level;
    const requiredSkill = baseRequirement * levelMultiplier;
    
    // Local boolean calculations
    const hasEnoughSkill = codeSkill >= requiredSkill;
    const isMaxLevel = level >= evolutionStages.length;
    const canEvolve = hasEnoughSkill && !isMaxLevel;
    
    // Local array index calculation
    const nextEvolutionIndex = Math.min(level, evolutionStages.length - 1);
    const progressPercentage = Math.min((codeSkill / requiredSkill) * 100, 100);
    
    // Return a complex object with all calculated values
    return {
        canEvolve,
        requiredSkill,
        currentSkill: codeSkill,
        progressPercentage,
        nextEvolutionIndex,
        currentStage: evolutionStages[nextEvolutionIndex],
        skillGap: Math.max(0, requiredSkill - codeSkill)
    };
}

/**
 * PART 2 DEMO: Function with multiple parameters and conditional logic
 * @param {number} baseAmount - Base stat change amount
 * @param {number} currentEnergy - Current energy level for scaling
 * @param {boolean} isBonusAction - Whether this is a bonus action
 * @returns {Object} Object containing calculated stat changes
 */
function calculateStatChanges(baseAmount, currentEnergy, isBonusAction = false) {
    // Local scope calculations
    const energyMultiplier = currentEnergy > 50 ? 1.2 : 0.8;
    const bonusMultiplier = isBonusAction ? 1.5 : 1.0;
    
    // Apply local calculations
    let finalAmount = baseAmount * energyMultiplier * bonusMultiplier;
    finalAmount = Math.round(finalAmount); // Local rounding
    
    const energyCost = Math.ceil(baseAmount * 0.3);
    
    return {
        statChange: finalAmount,
        energyCost: energyCost,
        wasModified: finalAmount !== baseAmount
    };
}

// =========================
// PART 3: COMBINING CSS ANIMATIONS WITH JAVASCRIPT
// JavaScript functions that trigger CSS animations dynamically
// =========================

/**
 * PART 3 DEMO: Feed function combining JS logic with CSS animations
 * Demonstrates: triggering CSS classes with JS, using our reusable functions
 */
function feedPet() {
    console.log('=== FEED PET ACTION ===');
    const pet = document.getElementById('pet');
    
    // Use our reusable animation function (Part 2)
    const animationType = triggerAnimation(pet, 'happy', 600);
    
    // Calculate stat changes using our parameterized function (Part 2)
    const changes = calculateStatChanges(15, petStats.energy, false);
    
    // Update stats using our updateStat function (Part 2)
    const happinessChange = updateStat('happiness', changes.statChange);
    const energyChange = updateStat('energy', 5);
    
    // PART 3: Create particle effect (CSS animation triggered by JS)
    createParticleEffect();
    
    // PART 3: Update display (CSS transitions triggered by JS)
    updateDisplay();
    
    // Show notification with calculated values (Part 2 functions in action)
    showNotification('Fed Pet!', `Happiness +${happinessChange}, Energy +${energyChange}`);
}

/**
 * PART 3 DEMO: Play function with dynamic CSS class manipulation
 * Shows conditional CSS animation triggering based on game state
 */
function playWithPet() {
    console.log('=== PLAY WITH PET ACTION ===');
    const pet = document.getElementById('pet');
    
    // Check energy level and trigger different CSS animations based on condition
    if (petStats.energy < 20) {
        // PART 3: Trigger sad animation when energy is low
        triggerAnimation(pet, 'sad', 500);
        showNotification('Too Tired!', 'Your pet needs rest before playing.');
        return;
    }
    
    // PART 3: Trigger happy animation when energy is sufficient
    triggerAnimation(pet, 'happy', 800);
    
    // Use our functions with parameters (Part 2)
    const changes = calculateStatChanges(20, petStats.energy, true);
    updateStat('happiness', changes.statChange);
    updateStat('energy', -changes.energyCost);
    
    // PART 3: Trigger multiple CSS effects
    updateDisplay();
    createParticleEffect();
    showNotification('Playtime!', 'Your pet had fun playing!');
}

/**
 * PART 3 DEMO: Sleep function with CSS class toggling and timed animations
 * Demonstrates: CSS loading animations, delayed effects, class manipulation
 */
function sleepPet() {
    console.log('=== SLEEP PET ACTION ===');
    const pet = document.getElementById('pet');
    const loading = document.getElementById('loading');
    
    // PART 3: Show loading animation by adding CSS class
    loading.classList.add('active');
    
    // PART 3: Trigger sleeping animation (CSS keyframes)
    triggerAnimation(pet, 'sleeping', 3000);
    
    // PART 3: Simulate sleep duration with setTimeout
    // This demonstrates delayed CSS class manipulation
    setTimeout(() => {
        // Remove loading animation
        loading.classList.remove('active');
        
        // Update stats using our functions (Part 2)
        const restBonus = petStats.energy < 30 ? 40 : 30; // Local calculation
        updateStat('energy', restBonus);
        updateStat('happiness', 10);
        
        // PART 3: Update display with CSS transitions
        updateDisplay();
        showNotification('Well Rested!', 'Your pet feels refreshed!');
    }, 2000);
}

/**
 * PART 3 DEMO: Coding session with evolution check and complex animations
 * Shows: conditional evolution triggering, stat-based CSS effects
 */
function codingSession() {
    console.log('=== CODING SESSION ACTION ===');
    const pet = document.getElementById('pet');
    
    // Check energy requirement
    if (petStats.energy < 25) {
        triggerAnimation(pet, 'sad');
        showNotification('Too Tired!', 'Your pet needs energy to code!');
        return;
    }
    
    // Update stats using our parameterized functions (Part 2)
    const skillChange = updateStat('codeSkill', 10, 0, 1000); // Higher max for code skill
    updateStat('energy', -20);
    updateStat('happiness', 5);
    
    // PART 3: Check for evolution using our calculation function (Part 2)
    const evolutionInfo = getEvolutionInfo(petStats.codeSkill, petStats.level);
    
    if (evolutionInfo.canEvolve) {
        // PART 3: Trigger complex evolution animation sequence
        triggerEvolution();
    } else {
        // PART 3: Trigger regular happy animation
        triggerAnimation(pet, 'happy');
    }
    
    // PART 3: Update display and create particle effects
    updateDisplay();
    createParticleEffect();
    showNotification('Coding Practice!', `Code skill +${skillChange}! (${evolutionInfo.skillGap} to evolve)`);
}

/**
 * PART 3 DEMO: Evolution with complex CSS animation sequence
 * Demonstrates: timed animation sequences, DOM content changes, bonus effects
 */
function triggerEvolution() {
    console.log('=== EVOLUTION TRIGGERED ===');
    const pet = document.getElementById('pet');
    
    // PART 3: Trigger evolution animation (CSS keyframes)
    triggerAnimation(pet, 'evolving', 1500);
    
    // PART 3: Update pet appearance after animation completes
    setTimeout(() => {
        // Update level using our function (Part 2)
        petStats.level++;
        const newEvolutionStage = Math.min(petStats.level - 1, evolutionStages.length - 1);
        
        // PART 3: Change DOM content (pet emoji)
        pet.textContent = evolutionStages[newEvolutionStage];
        
        // Bonus stats for evolution using our functions (Part 2)
        updateStat('happiness', 25);
        updateStat('energy', 15);
        
        // PART 3: Trigger multiple visual effects
        updateDisplay();
        createMultipleParticleEffects(); // Enhanced particle effect for evolution
        
        showNotification('Evolution!', `Your pet evolved to level ${petStats.level}!`);
    }, 750); // Timed to sync with CSS animation
}

/**
 * PART 3 DEMO: Dynamic CSS class manipulation for display updates
 * Shows: real-time CSS property changes, progress bar animations, mood styling
 */
function updateDisplay() {
    // PART 3: Update all stat displays (triggers CSS transitions)
    document.getElementById('happinessValue').textContent = petStats.happiness;
    document.getElementById('energyValue').textContent = petStats.energy;
    document.getElementById('codeSkillValue').textContent = petStats.codeSkill;
    document.getElementById('levelValue').textContent = petStats.level;
    
    // PART 3: Update progress bars with smooth CSS transitions
    const happinessBar = document.getElementById('happinessBar');
    const energyBar = document.getElementById('energyBar');
    const codeSkillBar = document.getElementById('codeSkillBar');
    
    happinessBar.style.width = petStats.happiness + '%';
    energyBar.style.width = petStats.energy + '%';
    codeSkillBar.style.width = Math.min(petStats.codeSkill, 100) + '%';
    
    // PART 3: Apply mood-based styling using our calculation function (Part 2)
    const currentMood = calculatePetMood(petStats.happiness, petStats.energy);
    const petContainer = document.getElementById('petContainer');
    
    // PART 3: Dynamic CSS class manipulation based on calculated mood
    const moodClasses = ['mood-happy', 'mood-neutral', 'mood-sad'];
    moodClasses.forEach(cls => petContainer.classList.remove(cls));
    petContainer.classList.add(`mood-${currentMood}`);
}

/**
 * PART 3 DEMO: Particle effects using dynamic CSS animation creation
 * Creates DOM elements with CSS animations applied via JavaScript
 */
function createParticleEffect() {
    const container = document.getElementById('petContainer');
    const particleCount = 5;
    
    // PART 3: Create multiple particles with staggered timing
    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            // PART 3: Create new DOM element
            const particle = document.createElement('div');
            particle.className = 'particle'; // CSS animation class
            
            // PART 3: Random positioning using JavaScript
            particle.style.left = (Math.random() * 80 + 10) + '%';
            particle.style.top = (Math.random() * 80 + 10) + '%';
            
            // Random colors for variety
            const colors = ['#feca57', '#ff6b6b', '#48bb78', '#54a0ff', '#ff9ff3'];
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            // PART 3: Add to DOM (triggers CSS animation)
            container.appendChild(particle);
            
            // PART 3: Remove after CSS animation completes
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.remove();
                }
            }, 2000);
        }, i * 100); // Staggered creation timing
    }
}

/**
 * PART 3 DEMO: Enhanced particle effect for special events
 * Creates more particles with different colors and timing
 */
function createMultipleParticleEffects() {
    // Create multiple waves of particles for evolution
    for (let wave = 0; wave < 3; wave++) {
        setTimeout(() => {
            createParticleEffect();
        }, wave * 300);
    }
}

/**
 * PART 3 DEMO: Modal popup with CSS transitions
 * Shows: CSS class toggling for modal display, DOM content manipulation
 */
function showNotification(title, message) {
    // PART 3: Update DOM content
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalMessage').textContent = message;
    
    // PART 3: Add CSS class to trigger modal animation
    document.getElementById('modal').classList.add('show');
}

/**
 * PART 3 DEMO: Close modal function
 * Removes CSS class to trigger exit animation
 */
function closeModal() {
    // PART 3: Remove CSS class (triggers CSS transition out)
    document.getElementById('modal').classList.remove('show');
}

/**
 * PART 2 DEMO: Function with local scope and complex calculations
 * Calculates time-based decay with different rates
 * @param {number} timePassed - Milliseconds since last calculation
 * @returns {Object} Object containing decay amounts for each stat
 */
function calculateDecay(timePassed) {
    // Local scope constants - decay rates per minute
    const decayRates = {
        happiness: 2,
        energy: 1.5
    };
    
    // Local calculations
    const minutesPassed = timePassed / (1000 * 60);
    const happinessDecay = Math.floor(decayRates.happiness * minutesPassed);
    const energyDecay = Math.floor(decayRates.energy * minutesPassed);
    
    return {
        happiness: happinessDecay,
        energy: energyDecay,
        minutesPassed: minutesPassed
    };
}

/**
 * PART 2 DEMO: Auto-decay system using setInterval
 * Demonstrates: scope in callbacks, regular function calls
 */
function startAutoDecay() {
    // This creates a closure that has access to the global petStats
    setInterval(() => {
        // Local variables within the interval callback
        const currentTime = Date.now();
        const timePassed = currentTime - lastActionTime;
        
        // Only decay if enough time has passed (local condition)
        if (timePassed > 30000) { // 30 seconds
            const decay = calculateDecay(timePassed);
            
            // Apply decay using our reusable function (Part 2)
            const happinessLost = updateStat('happiness', -decay.happiness);
            const energyLost = updateStat('energy', -decay.energy);
            
            // PART 3: Update display if any changes occurred
            if (happinessLost < 0 || energyLost < 0) {
                updateDisplay();
                console.log(`Auto-decay applied: Happiness ${happinessLost}, Energy ${energyLost}`);
            }
            
            lastActionTime = currentTime;
        }
    }, 5000); // Check every 5 seconds
}

// =========================
// PART 3: EVENT LISTENERS AND INITIALIZATION
// Setting up interactive elements and page load behavior
// =========================

/**
 * PART 3 DEMO: Pet container click interaction
 * Direct CSS animation triggering from user interaction
 */
function setupPetInteraction() {
    const petContainer = document.getElementById('petContainer');
    
    petContainer.addEventListener('click', function() {
        console.log('Pet clicked!');
        const pet = document.getElementById('pet');
        
        // PART 3: Trigger animation on click
        triggerAnimation(pet, 'happy', 600);
        
        // Small happiness boost using our function (Part 2)
        const change = updateStat('happiness', 5);
        
        // PART 3: Update display and create particle effect
        updateDisplay();
        createParticleEffect();
        
        // Update action time to prevent immediate decay
        lastActionTime = Date.now();
        
        console.log(`Pet interaction: Happiness +${change}`);
    });
}

/**
 * PART 3 DEMO: Keyboard shortcuts for actions
 * Shows: event listeners, key-based CSS animation triggering
 */
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(event) {
        // Local variable for key mapping
        const keyActions = {
            'f': feedPet,
            'p': playWithPet,
            's': sleepPet,
            'c': codingSession,
            'Escape': closeModal
        };
        
        // PART 3: Trigger functions based on key press
        const action = keyActions[event.key.toLowerCase()];
        if (action && !document.getElementById('modal').classList.contains('show')) {
            event.preventDefault();
            action();
            console.log(`Keyboard shortcut used: ${event.key}`);
        }
    });
}

/**
 * PART 2 & 3 DEMO: Advanced stat monitoring with callbacks
 * Demonstrates: function parameters including callbacks, conditional logic
 * @param {string} statName - Name of stat to monitor
 * @param {number} threshold - Threshold value to check against
 * @param {function} callback - Function to call when threshold is reached
 */
function monitorStat(statName, threshold, callback) {
    // Local scope function that checks the condition
    const checkThreshold = () => {
        const currentValue = petStats[statName];
        if (currentValue <= threshold) {
            console.log(`${statName} threshold reached: ${currentValue} <= ${threshold}`);
            callback(statName, currentValue);
        }
    };
    
    // Set up monitoring (demonstrates closure and scope)
    setInterval(checkThreshold, 3000);
}

/**
 * PART 3 DEMO: Critical stat warning system
 * Triggered by the monitoring system above
 */
function handleCriticalStat(statName, value) {
    const pet = document.getElementById('pet');
    
    // PART 3: Trigger warning animation based on which stat is critical
    if (statName === 'happiness' && value <= 10) {
        triggerAnimation(pet, 'sad', 1000);
        showNotification('Critical!', `Your pet's ${statName} is critically low!`);
    } else if (statName === 'energy' && value <= 10) {
        triggerAnimation(pet, 'sleeping', 2000);
        showNotification('Exhausted!', 'Your pet is exhausted and needs rest!');
    }
}

/**
 * PART 3 DEMO: Initialize the game
 * Sets up all interactive elements and starts systems
 */
function initializeGame() {
    console.log('=== INITIALIZING DIGITAL PET GAME ===');
    
    // PART 3: Initial display update (triggers CSS transitions)
    updateDisplay();
    
    // PART 3: Set up interactive elements
    setupPetInteraction();
    setupKeyboardShortcuts();
    
    // PART 2 & 3: Start monitoring systems with callback functions
    monitorStat('happiness', 15, handleCriticalStat);
    monitorStat('energy', 15, handleCriticalStat);
    
    // PART 2: Start auto-decay system
    startAutoDecay();
    
    // PART 3: Show welcome message
    setTimeout(() => {
        showNotification('Welcome!', 'Click your pet or use keyboard shortcuts: F(eed), P(lay), S(leep), C(ode)');
    }, 1000);
    
    console.log('Game initialized successfully!');
}

// =========================
// PART 3: PAGE LOAD EVENT
// Initialize everything when the page loads
// =========================

// PART 3: Wait for DOM to be ready, then initialize
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, starting game initialization...');
    initializeGame();
});

// Additional utility functions demonstrating various concepts

/**
 * PART 2 DEMO: Function with multiple return types based on parameters
 * @param {string} format - 'object', 'string', or 'array'
 * @returns {Object|string|Array} Different return types based on format parameter
 */
function getGameStats(format = 'object') {
    // Local scope calculations
    const totalInteractions = petStats.happiness + petStats.energy + petStats.codeSkill;
    const averageWellbeing = (petStats.happiness + petStats.energy) / 2;
    
    // Return different formats based on parameter
    switch (format.toLowerCase()) {
        case 'string':
            return `Level ${petStats.level} pet with ${petStats.happiness} happiness, ${petStats.energy} energy, ${petStats.codeSkill} code skill`;
        case 'array':
            return [petStats.level, petStats.happiness, petStats.energy, petStats.codeSkill];
        default:
            return {
                ...petStats,
                totalInteractions,
                averageWellbeing,
                evolutionStage: evolutionStages[Math.min(petStats.level - 1, evolutionStages.length - 1)]
            };
    }
}

/**
 * PART 2 DEMO: Recursive function with parameters
 * Calculates evolution requirements recursively
 * @param {number} level - Target level
 * @param {number} currentRequirement - Current skill requirement (used in recursion)
 * @returns {number} Total skill needed to reach target level
 */
function calculateTotalSkillNeeded(level, currentRequirement = 0) {
    // Base case (local scope condition)
    if (level <= 1) {
        return currentRequirement;
    }
    
    // Local calculation for this level
    const thisLevelRequirement = level * 20;
    
    // Recursive call with updated parameters
    return calculateTotalSkillNeeded(level - 1, currentRequirement + thisLevelRequirement);
}

// Export functions for potential external use (demonstrates scope visibility)
window.gameAPI = {
    getStats: () => getGameStats('object'),
    getStatsString: () => getGameStats('string'),
    triggerAnimation: triggerAnimation,
    updateStat: updateStat
};