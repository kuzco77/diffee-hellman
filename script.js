class DiffieHellmanDemo {
    constructor() {
        this.currentSteps = {
            color: 1,
            small: 1,
            real: 1
        };
        this.maxSteps = {
            color: 6,
            small: 8,
            real: 7
        };
        this.demoData = {};
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.generateDemoData('color');
        this.generateDemoData('small');
        this.generateDemoData('real');
        this.showStep('color', 1);
        this.showStep('small', 1);
        this.showStep('real', 1);
    }

    setupEventListeners() {
        const demoBtns = document.querySelectorAll('.demo-btn');
        demoBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const demo = e.target.dataset.demo;
                this.switchDemo(demo);
            });
        });

        // Step navigation for color demo
        document.getElementById('color-next').addEventListener('click', () => this.nextStep('color'));
        document.getElementById('color-prev').addEventListener('click', () => this.prevStep('color'));
        document.getElementById('color-reset').addEventListener('click', () => this.resetDemo('color'));
        
        // Step navigation for small demo
        document.getElementById('small-next').addEventListener('click', () => this.nextStep('small'));
        document.getElementById('small-prev').addEventListener('click', () => this.prevStep('small'));
        document.getElementById('small-reset').addEventListener('click', () => this.resetDemo('small'));
        
        // Step navigation for real demo
        document.getElementById('real-next').addEventListener('click', () => this.nextStep('real'));
        document.getElementById('real-prev').addEventListener('click', () => this.prevStep('real'));
        document.getElementById('real-reset').addEventListener('click', () => this.resetDemo('real'));
    }

    switchDemo(demo) {
        document.querySelectorAll('.demo-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.demo-section').forEach(section => section.classList.remove('active'));
        document.querySelectorAll('.step-controls').forEach(control => control.classList.remove('active'));
        
        document.querySelector(`[data-demo="${demo}"]`).classList.add('active');
        document.getElementById(`${demo}-demo`).classList.add('active');
        document.getElementById(`${demo}-controls`).classList.add('active');
        
        // Generate fresh data for the demo if not already generated
        if (!this.demoData[demo]) {
            this.generateDemoData(demo);
        }
    }

    generateDemoData(demo) {
        if (demo === 'color') {
            const baseColor = this.randomColor();
            const alicePrivate = this.randomColor();
            const bobPrivate = this.randomColor();
            
            const alicePublic = this.mixColors(baseColor, alicePrivate);
            const bobPublic = this.mixColors(baseColor, bobPrivate);
            
            // For proper Diffie-Hellman demonstration, both should end up with the same color
            // Alice: (base + bob's private) + alice's private = base + bob's private + alice's private
            // Bob: (base + alice's private) + bob's private = base + alice's private + bob's private
            const aliceShared = this.mixThreeColors(baseColor, bobPrivate, alicePrivate);
            const bobShared = this.mixThreeColors(baseColor, alicePrivate, bobPrivate);

            this.demoData.color = {
                baseColor,
                alicePrivate,
                bobPrivate,
                alicePublic,
                bobPublic,
                aliceShared,
                bobShared
            };
        } else if (demo === 'small') {
            const primes = [23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
            const p = primes[Math.floor(Math.random() * primes.length)];
            const g = this.findGenerator(p);
            
            const a = Math.floor(Math.random() * (p - 2)) + 1;
            const b = Math.floor(Math.random() * (p - 2)) + 1;
            
            const A = this.modPow(g, a, p);
            const B = this.modPow(g, b, p);
            
            const sharedSecretAlice = this.modPow(B, a, p);
            const sharedSecretBob = this.modPow(A, b, p);

            this.demoData.small = {
                p, g, a, b, A, B,
                sharedSecretAlice,
                sharedSecretBob
            };
        } else if (demo === 'real') {
            const p = "FFFFFFFFFFFFFFFFC90FDAA22168C234C4C6628B80DC1CD129024E088A67CC74020BBEA63B139B22514A08798E3404DDEF9519B3CD3A431B302B0A6DF25F14374FE1356D6D51C245E485B576625E7EC6F44C42E9A637ED6B0BFF5CB6F406B7EDEE386BFB5A899FA5AE9F24117C4B1FE649286651ECE45B3DC2007CB8A163BF0598DA48361C55D39A69163FA8FD24CF5F83655D23DCA3AD961C62F356208552BB9ED529077096966D670C354E4ABC9804F1746C08CA237327FFFFFFFFFFFFFFFF";
            const g = "2";
            
            const a = this.generateRandomHex(384);
            const b = this.generateRandomHex(384);
            
            const A = this.bigIntModPow(BigInt("0x" + g), BigInt("0x" + a), BigInt("0x" + p));
            const B = this.bigIntModPow(BigInt("0x" + g), BigInt("0x" + b), BigInt("0x" + p));
            
            const sharedSecretAlice = this.bigIntModPow(B, BigInt("0x" + a), BigInt("0x" + p));
            const sharedSecretBob = this.bigIntModPow(A, BigInt("0x" + b), BigInt("0x" + p));

            this.demoData.real = {
                p, g, a, b,
                A: A.toString(16).toUpperCase(),
                B: B.toString(16).toUpperCase(),
                sharedSecretAlice: sharedSecretAlice.toString(16).toUpperCase(),
                sharedSecretBob: sharedSecretBob.toString(16).toUpperCase(),
                // Store the actual BigInt values for accurate comparison
                sharedSecretAliceBigInt: sharedSecretAlice,
                sharedSecretBobBigInt: sharedSecretBob
            };
        }
    }

    randomColor() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
    }

    mixColors(color1, color2) {
        const rgb1 = this.parseColor(color1);
        const rgb2 = this.parseColor(color2);
        
        const r = Math.floor((rgb1.r + rgb2.r) / 2);
        const g = Math.floor((rgb1.g + rgb2.g) / 2);
        const b = Math.floor((rgb1.b + rgb2.b) / 2);
        
        return `rgb(${r}, ${g}, ${b})`;
    }

    mixThreeColors(color1, color2, color3) {
        const rgb1 = this.parseColor(color1);
        const rgb2 = this.parseColor(color2);
        const rgb3 = this.parseColor(color3);
        
        // Mix all three colors equally to ensure both parties get the same result
        const r = Math.floor((rgb1.r + rgb2.r + rgb3.r) / 3);
        const g = Math.floor((rgb1.g + rgb2.g + rgb3.g) / 3);
        const b = Math.floor((rgb1.b + rgb2.b + rgb3.b) / 3);
        
        return `rgb(${r}, ${g}, ${b})`;
    }

    parseColor(color) {
        const match = color.match(/rgb\((\d+), (\d+), (\d+)\)/);
        return {
            r: parseInt(match[1]),
            g: parseInt(match[2]),
            b: parseInt(match[3])
        };
    }


    findGenerator(p) {
        for (let g = 2; g < p; g++) {
            if (this.isPrimitiveRoot(g, p)) {
                return g;
            }
        }
        return 2;
    }

    isPrimitiveRoot(g, p) {
        const phi = p - 1;
        const factors = this.primeFactors(phi);
        
        for (let factor of factors) {
            if (this.modPow(g, phi / factor, p) === 1) {
                return false;
            }
        }
        return true;
    }

    primeFactors(n) {
        const factors = new Set();
        let d = 2;
        while (d * d <= n) {
            while (n % d === 0) {
                factors.add(d);
                n /= d;
            }
            d++;
        }
        if (n > 1) factors.add(n);
        return Array.from(factors);
    }

    modPow(base, exp, mod) {
        if (mod === 1) return 0;
        let result = 1;
        base = base % mod;
        while (exp > 0) {
            if (exp % 2 === 1) {
                result = (result * base) % mod;
            }
            exp = Math.floor(exp / 2);
            base = (base * base) % mod;
        }
        return result;
    }


    generateRandomHex(bits) {
        const bytes = bits / 8;
        let hex = '';
        for (let i = 0; i < bytes; i++) {
            const byte = Math.floor(Math.random() * 256);
            hex += byte.toString(16).padStart(2, '0');
        }
        return hex.toUpperCase();
    }

    bigIntModPow(base, exp, mod) {
        if (mod === 1n) return 0n;
        let result = 1n;
        base = base % mod;
        while (exp > 0) {
            if (exp % 2n === 1n) {
                result = (result * base) % mod;
            }
            exp = exp / 2n;
            base = (base * base) % mod;
        }
        return result;
    }

    formatHex(hex) {
        if (typeof hex !== 'string') {
            hex = hex.toString();
        }
        let formatted = '';
        for (let i = 0; i < hex.length; i += 2) {
            if (i > 0 && i % 32 === 0) {
                formatted += '\n';
            } else if (i > 0 && i % 2 === 0) {
                formatted += ' ';
            }
            formatted += hex.substr(i, 2);
        }
        return formatted;
    }

    nextStep(demo) {
        if (this.currentSteps[demo] < this.maxSteps[demo]) {
            this.currentSteps[demo]++;
            this.showStep(demo, this.currentSteps[demo]);
            this.updateNavigationButtons(demo);
        }
    }

    prevStep(demo) {
        if (this.currentSteps[demo] > 1) {
            this.currentSteps[demo]--;
            this.showStep(demo, this.currentSteps[demo]);
            this.updateNavigationButtons(demo);
        }
    }

    resetDemo(demo) {
        this.currentSteps[demo] = 1;
        this.generateDemoData(demo);
        this.showStep(demo, 1);
        this.updateNavigationButtons(demo);
    }

    updateNavigationButtons(demo) {
        const prevBtn = document.getElementById(`${demo}-prev`);
        const nextBtn = document.getElementById(`${demo}-next`);
        const currentSpan = document.getElementById(`${demo}-step-current`);
        
        prevBtn.disabled = this.currentSteps[demo] === 1;
        nextBtn.disabled = this.currentSteps[demo] === this.maxSteps[demo];
        currentSpan.textContent = this.currentSteps[demo];
    }

    showStep(demo, stepNum) {
        // Show all steps up to current step, hide future steps
        for (let i = 1; i <= this.maxSteps[demo]; i++) {
            const stepEl = document.getElementById(`${demo}-step-${i}`);
            if (stepEl) {
                if (i <= stepNum) {
                    // Show this step
                    stepEl.classList.remove('hidden');
                    
                    // Add animation class if this is the newest step
                    if (i === stepNum) {
                        stepEl.classList.add('newest-step');
                        // Remove the class after animation
                        setTimeout(() => {
                            stepEl.classList.remove('newest-step');
                        }, 600);
                    }
                } else {
                    // Hide future steps
                    stepEl.classList.add('hidden');
                }
            }
        }
        
        // Update content based on demo and step
        this.updateStepContent(demo, stepNum);
        this.updateNavigationButtons(demo);
        
        // Smooth scroll to the newest step
        this.scrollToNewestStep(demo, stepNum);
    }

    scrollToNewestStep(demo, stepNum) {
        // Only scroll if this is not the first step to avoid jarring movement
        if (stepNum > 1) {
            setTimeout(() => {
                const newestStepEl = document.getElementById(`${demo}-step-${stepNum}`);
                if (newestStepEl) {
                    newestStepEl.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center',
                        inline: 'nearest'
                    });
                }
            }, 100); // Small delay to ensure the element is visible
        }
    }

    updateStepContent(demo, stepNum) {
        const data = this.demoData[demo];
        if (!data) return;

        if (demo === 'color') {
            this.updateColorStepContent(stepNum, data);
        } else if (demo === 'small') {
            this.updateSmallStepContent(stepNum, data);
        } else if (demo === 'real') {
            this.updateRealStepContent(stepNum, data);
        }
    }

    updateColorStepContent(stepNum, data) {
        if (stepNum >= 1) {
            document.querySelector('#public-color .color-display').style.backgroundColor = data.baseColor;
        }
        if (stepNum >= 2) {
            document.getElementById('alice-private').style.backgroundColor = data.alicePrivate;
        }
        if (stepNum >= 3) {
            document.getElementById('bob-private').style.backgroundColor = data.bobPrivate;
        }
        if (stepNum >= 4) {
            document.getElementById('public-color-copy1').style.backgroundColor = data.baseColor;
            document.getElementById('alice-private-copy').style.backgroundColor = data.alicePrivate;
            document.getElementById('alice-public').style.backgroundColor = data.alicePublic;
        }
        if (stepNum >= 5) {
            document.getElementById('public-color-copy2').style.backgroundColor = data.baseColor;
            document.getElementById('bob-private-copy').style.backgroundColor = data.bobPrivate;
            document.getElementById('bob-public').style.backgroundColor = data.bobPublic;
        }
        if (stepNum >= 6) {
            // Alice's calculation: Base + Bob's Private + Alice's Private
            document.getElementById('public-base-alice').style.backgroundColor = data.baseColor;
            document.getElementById('bob-private-alice').style.backgroundColor = data.bobPrivate;
            document.getElementById('alice-private-final').style.backgroundColor = data.alicePrivate;
            document.getElementById('alice-shared').style.backgroundColor = data.aliceShared;
            
            // Bob's calculation: Base + Alice's Private + Bob's Private
            document.getElementById('public-base-bob').style.backgroundColor = data.baseColor;
            document.getElementById('alice-private-bob').style.backgroundColor = data.alicePrivate;
            document.getElementById('bob-private-final').style.backgroundColor = data.bobPrivate;
            document.getElementById('bob-shared').style.backgroundColor = data.bobShared;
            
            const match = data.aliceShared === data.bobShared;
            document.getElementById('color-secrets-match').textContent = match ? "✓ Both secrets match!" : "✗ Secrets don't match!";
            document.getElementById('color-secrets-match').style.color = match ? "green" : "red";
        }
    }

    updateSmallStepContent(stepNum, data) {
        if (stepNum >= 1) {
            document.getElementById('small-prime').textContent = data.p;
            document.getElementById('small-generator').textContent = data.g;
        }
        if (stepNum >= 2) {
            document.getElementById('alice-private-num').textContent = data.a;
        }
        if (stepNum >= 3) {
            document.getElementById('bob-private-num').textContent = data.b;
        }
        if (stepNum >= 4) {
            document.getElementById('alice-calc').textContent = `${data.g}^${data.a} mod ${data.p} = ${data.A}`;
        }
        if (stepNum >= 5) {
            document.getElementById('bob-calc').textContent = `${data.g}^${data.b} mod ${data.p} = ${data.B}`;
        }
        if (stepNum >= 6) {
            document.getElementById('alice-public-display').textContent = data.A;
            document.getElementById('bob-public-display').textContent = data.B;
        }
        if (stepNum >= 7) {
            document.getElementById('alice-shared-calc').textContent = `${data.B}^${data.a} mod ${data.p} = ${data.sharedSecretAlice}`;
            document.getElementById('bob-shared-calc').textContent = `${data.A}^${data.b} mod ${data.p} = ${data.sharedSecretBob}`;
        }
        if (stepNum >= 8) {
            document.getElementById('shared-secret').textContent = data.sharedSecretAlice;
        }
    }

    updateRealStepContent(stepNum, data) {
        if (stepNum >= 1) {
            document.getElementById('real-prime').value = this.formatHex(data.p);
            document.getElementById('real-generator').textContent = data.g;
        }
        if (stepNum >= 2) {
            document.getElementById('alice-real-private').value = this.formatHex(data.a);
        }
        if (stepNum >= 3) {
            document.getElementById('bob-real-private').value = this.formatHex(data.b);
        }
        if (stepNum >= 4) {
            document.getElementById('alice-real-public').value = this.formatHex(data.A);
        }
        if (stepNum >= 5) {
            document.getElementById('bob-real-public').value = this.formatHex(data.B);
        }
        if (stepNum >= 6) {
            document.getElementById('alice-real-shared').value = this.formatHex(data.sharedSecretAlice);
            document.getElementById('bob-real-shared').value = this.formatHex(data.sharedSecretBob);
        }
        if (stepNum >= 7) {
            // Compare the BigInt values for accurate matching
            const match = data.sharedSecretAliceBigInt === data.sharedSecretBobBigInt;
            document.getElementById('secrets-match').textContent = match ? "✓ Yes" : "✗ No";
            document.getElementById('secrets-match').style.color = match ? "green" : "red";
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new DiffieHellmanDemo();
});