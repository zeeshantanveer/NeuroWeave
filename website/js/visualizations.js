// Advanced Visualizations for NeuroWeave

// Sleep Wave Visualization
class SleepWaveVisualizer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width = this.canvas.offsetWidth;
        this.height = this.canvas.height = this.canvas.offsetHeight;
        this.waves = [];
        this.time = 0;
        
        this.initWaves();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }
    
    initWaves() {
        const colors = ['#7C3AED', '#6366F1', '#3B82F6', '#8B5CF6'];
        for (let i = 0; i < 4; i++) {
            this.waves.push({
                amplitude: 30 + i * 10,
                frequency: 0.02 + i * 0.005,
                phase: i * Math.PI / 2,
                color: colors[i],
                opacity: 0.6 - i * 0.1
            });
        }
    }
    
    resize() {
        this.width = this.canvas.width = this.canvas.offsetWidth;
        this.height = this.canvas.height = this.canvas.offsetHeight;
    }
    
    drawWave(wave) {
        this.ctx.beginPath();
        this.ctx.moveTo(0, this.height / 2);
        
        for (let x = 0; x < this.width; x += 2) {
            const y = this.height / 2 + 
                     Math.sin(x * wave.frequency + this.time + wave.phase) * wave.amplitude;
            this.ctx.lineTo(x, y);
        }
        
        this.ctx.strokeStyle = wave.color;
        this.ctx.globalAlpha = wave.opacity;
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
        this.ctx.globalAlpha = 1;
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        this.waves.forEach(wave => this.drawWave(wave));
        
        this.time += 0.05;
        requestAnimationFrame(() => this.animate());
    }
}

// Brain Activity Visualization
class BrainActivityVisualizer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width = this.canvas.offsetWidth;
        this.height = this.canvas.height = this.canvas.offsetHeight;
        this.nodes = [];
        this.connections = [];
        
        this.initNodes();
        this.initConnections();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
    }
    
    initNodes() {
        const nodeCount = 30;
        for (let i = 0; i < nodeCount; i++) {
            this.nodes.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 3 + 2,
                pulse: Math.random() * Math.PI * 2,
                pulseSpeed: Math.random() * 0.05 + 0.02
            });
        }
    }
    
    initConnections() {
        for (let i = 0; i < this.nodes.length; i++) {
            for (let j = i + 1; j < this.nodes.length; j++) {
                if (Math.random() > 0.9) {
                    this.connections.push([i, j]);
                }
            }
        }
    }
    
    resize() {
        this.width = this.canvas.width = this.canvas.offsetWidth;
        this.height = this.canvas.height = this.canvas.offsetHeight;
    }
    
    updateNodes() {
        this.nodes.forEach(node => {
            node.x += node.vx;
            node.y += node.vy;
            
            if (node.x < 0 || node.x > this.width) node.vx *= -1;
            if (node.y < 0 || node.y > this.height) node.vy *= -1;
            
            node.x = Math.max(0, Math.min(this.width, node.x));
            node.y = Math.max(0, Math.min(this.height, node.y));
            
            node.pulse += node.pulseSpeed;
        });
    }
    
    drawConnections() {
        this.connections.forEach(([i, j]) => {
            const node1 = this.nodes[i];
            const node2 = this.nodes[j];
            
            const dx = node1.x - node2.x;
            const dy = node1.y - node2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 150) {
                this.ctx.beginPath();
                this.ctx.moveTo(node1.x, node1.y);
                this.ctx.lineTo(node2.x, node2.y);
                
                const opacity = (1 - distance / 150) * 0.3;
                this.ctx.strokeStyle = `rgba(124, 58, 237, ${opacity})`;
                this.ctx.lineWidth = 1;
                this.ctx.stroke();
            }
        });
    }
    
    drawNodes() {
        this.nodes.forEach(node => {
            const pulseSize = Math.sin(node.pulse) * 2 + node.radius;
            
            // Glow effect
            const gradient = this.ctx.createRadialGradient(
                node.x, node.y, 0,
                node.x, node.y, pulseSize * 2
            );
            gradient.addColorStop(0, 'rgba(124, 58, 237, 0.8)');
            gradient.addColorStop(1, 'rgba(124, 58, 237, 0)');
            
            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, pulseSize * 2, 0, Math.PI * 2);
            this.ctx.fillStyle = gradient;
            this.ctx.fill();
            
            // Core
            this.ctx.beginPath();
            this.ctx.arc(node.x, node.y, pulseSize, 0, Math.PI * 2);
            this.ctx.fillStyle = '#7C3AED';
            this.ctx.fill();
        });
    }
    
    animate() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        this.updateNodes();
        this.drawConnections();
        this.drawNodes();
        
        requestAnimationFrame(() => this.animate());
    }
}

// Interactive Stats Counter
class StatsCounter {
    constructor(elementId, target, duration = 2000, suffix = '') {
        this.element = document.getElementById(elementId);
        if (!this.element) return;
        
        this.target = target;
        this.duration = duration;
        this.suffix = suffix;
        this.hasAnimated = false;
        
        this.observe();
    }
    
    observe() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.hasAnimated) {
                    this.animate();
                    this.hasAnimated = true;
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(this.element);
    }
    
    animate() {
        const startTime = Date.now();
        const startValue = 0;
        
        const update = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / this.duration, 1);
            
            // Easing function
            const easeOut = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(startValue + (this.target - startValue) * easeOut);
            
            this.element.textContent = current.toLocaleString() + this.suffix;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                this.element.textContent = this.target.toLocaleString() + this.suffix;
            }
        };
        
        update();
    }
}

// Progress Circle
class ProgressCircle {
    constructor(canvasId, percentage, color = '#7C3AED') {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        
        this.ctx = this.canvas.getContext('2d');
        this.percentage = percentage;
        this.color = color;
        this.currentPercentage = 0;
        this.hasAnimated = false;
        
        this.observe();
    }
    
    observe() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.hasAnimated) {
                    this.animate();
                    this.hasAnimated = true;
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(this.canvas);
    }
    
    draw() {
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const radius = Math.min(centerX, centerY) - 10;
        
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Background circle
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        this.ctx.strokeStyle = 'rgba(124, 58, 237, 0.1)';
        this.ctx.lineWidth = 8;
        this.ctx.stroke();
        
        // Progress arc
        const startAngle = -Math.PI / 2;
        const endAngle = startAngle + (Math.PI * 2 * this.currentPercentage / 100);
        
        this.ctx.beginPath();
        this.ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        this.ctx.strokeStyle = this.color;
        this.ctx.lineWidth = 8;
        this.ctx.lineCap = 'round';
        this.ctx.stroke();
        
        // Text
        this.ctx.font = 'bold 24px Inter';
        this.ctx.fillStyle = '#fff';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText(`${Math.round(this.currentPercentage)}%`, centerX, centerY);
    }
    
    animate() {
        const duration = 2000;
        const startTime = Date.now();
        
        const update = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const easeOut = 1 - Math.pow(1 - progress, 3);
            this.currentPercentage = this.percentage * easeOut;
            
            this.draw();
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        };
        
        update();
    }
}

// REM Sleep Stage Indicator
class REMStageIndicator {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        
        this.stages = ['Wake', 'N1', 'N2', 'N3', 'REM'];
        this.currentStage = 0;
        this.isRunning = false;
        
        this.render();
    }
    
    render() {
        this.container.innerHTML = `
            <div class="flex items-center justify-between mb-6">
                <h3 class="text-xl font-bold text-neural-purple">Sleep Stage Monitor</h3>
                <button id="rem-toggle" class="px-4 py-2 bg-neural-purple rounded-lg text-sm font-semibold hover:bg-neural-indigo transition-colors">
                    ${this.isRunning ? 'Stop' : 'Start'} Demo
                </button>
            </div>
            <div class="flex gap-4 mb-6">
                ${this.stages.map((stage, i) => `
                    <div class="flex-1 text-center">
                        <div id="stage-${i}" class="stage-indicator h-24 rounded-lg flex items-center justify-center transition-all duration-500 ${i === this.currentStage ? 'bg-neural-purple scale-110' : 'bg-slate-800/50'}">
                            <span class="font-bold">${stage}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
            <div id="stage-description" class="text-gray-400 text-center"></div>
        `;
        
        document.getElementById('rem-toggle').addEventListener('click', () => this.toggle());
        this.updateDescription();
    }
    
    toggle() {
        this.isRunning = !this.isRunning;
        this.render();
        
        if (this.isRunning) {
            this.cycle();
        }
    }
    
    cycle() {
        if (!this.isRunning) return;
        
        setTimeout(() => {
            this.currentStage = (this.currentStage + 1) % this.stages.length;
            this.updateStage();
            this.cycle();
        }, 2000);
    }
    
    updateStage() {
        this.stages.forEach((_, i) => {
            const elem = document.getElementById(`stage-${i}`);
            if (elem) {
                if (i === this.currentStage) {
                    elem.classList.add('bg-neural-purple', 'scale-110');
                    elem.classList.remove('bg-slate-800/50');
                } else {
                    elem.classList.remove('bg-neural-purple', 'scale-110');
                    elem.classList.add('bg-slate-800/50');
                }
            }
        });
        
        this.updateDescription();
    }
    
    updateDescription() {
        const descriptions = {
            'Wake': 'Awake and alert - full consciousness',
            'N1': 'Light sleep - transition phase, easy to wake',
            'N2': 'Deeper sleep - body temperature drops, heart rate slows',
            'N3': 'Deep sleep - restorative phase, difficult to wake',
            'REM': 'REM Sleep - vivid dreams, rapid eye movement, memory consolidation'
        };
        
        const desc = document.getElementById('stage-description');
        if (desc) {
            desc.textContent = descriptions[this.stages[this.currentStage]];
        }
    }
}

// Interactive Dream Journal Demo
class DreamJournalDemo {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        
        this.dreams = [
            { mood: 'positive', keywords: ['flying', 'freedom', 'sky'], intensity: 85 },
            { mood: 'neutral', keywords: ['walking', 'city', 'people'], intensity: 45 },
            { mood: 'creative', keywords: ['colors', 'art', 'music'], intensity: 92 },
        ];
        
        this.render();
    }
    
    render() {
        this.container.innerHTML = `
            <div class="space-y-4">
                ${this.dreams.map((dream, i) => `
                    <div class="card cursor-pointer hover:scale-105 transition-transform" onclick="dreamJournal.showDetails(${i})">
                        <div class="flex items-center justify-between mb-3">
                            <span class="text-sm text-gray-400">Dream Entry ${i + 1}</span>
                            <span class="px-3 py-1 rounded-full text-xs font-semibold ${this.getMoodColor(dream.mood)}">${dream.mood}</span>
                        </div>
                        <div class="flex gap-2 mb-3">
                            ${dream.keywords.map(k => `
                                <span class="px-2 py-1 bg-slate-800 rounded text-xs text-gray-300">${k}</span>
                            `).join('')}
                        </div>
                        <div class="flex items-center gap-3">
                            <span class="text-xs text-gray-400">Intensity:</span>
                            <div class="flex-1 bg-slate-800 rounded-full h-2">
                                <div class="bg-neural-purple h-2 rounded-full transition-all duration-500" style="width: ${dream.intensity}%"></div>
                            </div>
                            <span class="text-sm font-semibold text-neural-purple">${dream.intensity}%</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    getMoodColor(mood) {
        const colors = {
            positive: 'bg-green-500/20 text-green-400',
            neutral: 'bg-blue-500/20 text-blue-400',
            creative: 'bg-purple-500/20 text-purple-400'
        };
        return colors[mood] || colors.neutral;
    }
    
    showDetails(index) {
        alert(`Dream Entry ${index + 1}\n\nThis would show detailed dream analysis, emotional patterns, and AI-generated insights.`);
    }
}

// Initialize all visualizations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Sleep Wave Visualizer
    if (document.getElementById('sleep-wave-canvas')) {
        new SleepWaveVisualizer('sleep-wave-canvas');
    }
    
    // Brain Activity Visualizer
    if (document.getElementById('brain-activity-canvas')) {
        new BrainActivityVisualizer('brain-activity-canvas');
    }
    
    // Stats Counters
    if (document.getElementById('stat-studies')) {
        new StatsCounter('stat-studies', 1250, 2000, '+ Studies');
    }
    if (document.getElementById('stat-accuracy')) {
        new StatsCounter('stat-accuracy', 94, 2000, '% Accuracy');
    }
    if (document.getElementById('stat-participants')) {
        new StatsCounter('stat-participants', 500, 2000, '+ Participants');
    }
    
    // Progress Circles
    if (document.getElementById('progress-rem')) {
        new ProgressCircle('progress-rem', 87, '#7C3AED');
    }
    if (document.getElementById('progress-accuracy')) {
        new ProgressCircle('progress-accuracy', 94, '#3B82F6');
    }
    if (document.getElementById('progress-safety')) {
        new ProgressCircle('progress-safety', 99, '#22C55E');
    }
    
    // REM Stage Indicator
    if (document.getElementById('rem-stage-indicator')) {
        window.remStageIndicator = new REMStageIndicator('rem-stage-indicator');
    }
    
    // Dream Journal Demo
    if (document.getElementById('dream-journal-demo')) {
        window.dreamJournal = new DreamJournalDemo('dream-journal-demo');
    }
});
