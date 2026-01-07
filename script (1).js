// GOODNIGHT IMANE - GAME ENGINE

class GoodnightImaneEngine {
    constructor() {
        this.currentScene = 0;
        this.totalScenes = 20;
        this.isTransitioning = false;
        this.init();
    }
    
    init() {
        this.setupParticles();
        this.attachEventListeners();
        this.updateScene();
        console.log('🌙 Goodnight Imane - Game Started');
    }
    
    setupParticles() {
        const container = document.getElementById('particlesContainer');
        if (!container) return;
        
        for (let i = 0; i < 10; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 2 + 's';
            particle.style.animationDuration = (3 + Math.random() * 2) + 's';
            container.appendChild(particle);
        }
    }
    
    attachEventListeners() {
        // Button controls
        const nextBtn = document.getElementById('nextBtn');
        const prevBtn = document.getElementById('prevBtn');
        const beginBtn = document.getElementById('beginBtn');
        
        if (nextBtn) nextBtn.addEventListener('click', () => this.nextScene());
        if (prevBtn) prevBtn.addEventListener('click', () => this.previousScene());
        if (beginBtn) beginBtn.addEventListener('click', () => this.nextScene());
        
        // Keyboard controls
        document.addEventListener('keydown', (e) => this.handleKeydown(e));
        
        // Touch controls for mobile
        let touchStartX = 0;
        document.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
        });
        
        document.addEventListener('touchend', (e) => {
            const touchEndX = e.changedTouches[0].clientX;
            if (touchStartX - touchEndX > 50) {
                this.nextScene();
            } else if (touchEndX - touchStartX > 50) {
                this.previousScene();
            }
        });
    }
    
    handleKeydown(e) {
        if (this.isTransitioning) return;
        
        switch (e.key) {
            case ' ':
            case 'Enter':
                e.preventDefault();
                this.nextScene();
                break;
            case 'ArrowRight':
                this.nextScene();
                break;
            case 'ArrowLeft':
                this.previousScene();
                break;
            case 'Home':
                this.goToScene(0);
                break;
            case 'End':
                this.goToScene(this.totalScenes - 1);
                break;
        }
    }
    
    nextScene() {
        if (this.currentScene < this.totalScenes - 1 && !this.isTransitioning) {
            this.currentScene++;
            this.updateScene();
        }
    }
    
    previousScene() {
        if (this.currentScene > 0 && !this.isTransitioning) {
            this.currentScene--;
            this.updateScene();
        }
    }
    
    goToScene(sceneIndex) {
        if (sceneIndex >= 0 && sceneIndex < this.totalScenes && !this.isTransitioning) {
            this.currentScene = sceneIndex;
            this.updateScene();
        }
    }
    
    updateScene() {
        this.isTransitioning = true;
        
        // Hide all scenes
        const scenes = document.querySelectorAll('.scene');
        scenes.forEach(scene => scene.classList.remove('active'));
        
        // Show current scene
        if (scenes[this.currentScene]) {
            scenes[this.currentScene].classList.add('active');
        }
        
        // Update progress
        this.updateProgress();
        
        // Re-enable transitions after animation completes
        setTimeout(() => {
            this.isTransitioning = false;
        }, 500);
    }
    
    updateProgress() {
        const sceneCount = document.getElementById('sceneCount');
        if (sceneCount) {
            sceneCount.textContent = `${this.currentScene + 1} / ${this.totalScenes}`;
        }
        
        const progressFill = document.getElementById('progressFill');
        if (progressFill) {
            const progress = ((this.currentScene + 1) / this.totalScenes) * 100;
            progressFill.style.width = progress + '%';
        }
    }
    
    // Debug methods
    debugMode() {
        console.log('%c🌙 GOODNIGHT IMANE - DEBUG MODE ENABLED', 'color: #ffc864; font-size: 16px; font-weight: bold;');
        console.log('Available commands:');
        console.log('  - goToScene(index) : Jump to specific scene (0-19)');
        console.log('  - jumpToAct(act) : Jump to act (1-4)');
        console.log('  - getSceneInfo() : Get current scene info');
        console.log('  - nextScene() : Go to next scene');
        console.log('  - previousScene() : Go to previous scene');
        
        // Expose to window
        window.goToScene = (idx) => this.goToScene(idx);
        window.jumpToAct = (act) => this.jumpToAct(act);
        window.getSceneInfo = () => this.getSceneInfo();
        window.nextScene = () => this.nextScene();
        window.previousScene = () => this.previousScene();
    }
    
    jumpToAct(act) {
        const actStarts = {
            1: 0,   // Act 1: The Meeting (scenes 0-4)
            2: 5,   // Act 2: Waiting (scenes 5-7)
            3: 8,   // Act 3: Songs (scenes 8-18)
            4: 19   // Act 4: Ending (scene 19)
        };
        
        if (actStarts[act] !== undefined) {
            this.goToScene(actStarts[act]);
            console.log(`Jumped to Act ${act}`);
        } else {
            console.error('Invalid act. Use 1, 2, 3, or 4');
        }
    }
    
    getSceneInfo() {
        const sceneNames = [
            'The Night Awakens',
            'A Boy Arrives',
            'A Girl Appears',
            'They Greet Each Other',
            'They Part Ways',
            'First Waiting Night',
            'Second Waiting Night',
            'Third Waiting Night',
            'Song 1: Fourth of July',
            'Song 2: Hang Me, Oh Hang Me',
            'Song 3: Salomi',
            'Song 4: Smother',
            'Song 5: After the Last Sky',
            'Song 6: I Want to Be Alone',
            'Song 7: A Song for V',
            'Song 8: Flowers Convey a Message',
            'Song 9: It Takes a Lot to Know a Man',
            'Song 10: Julia Dream',
            'Song 11: End of an Era',
            'A Star Appears'
        ];
        
        const info = {
            currentScene: this.currentScene,
            sceneName: sceneNames[this.currentScene],
            progress: Math.round(((this.currentScene + 1) / this.totalScenes) * 100),
            totalScenes: this.totalScenes
        };
        
        console.table(info);
        return info;
    }
}

// Initialize game when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.game = new GoodnightImaneEngine();
    });
} else {
    window.game = new GoodnightImaneEngine();
}

// Make debugMode accessible from console
window.debugMode = function() {
    if (window.game) {
        window.game.debugMode();
    }
};