/* Start of my own code */
// New visualisation: Radial Particles
function RadialParticles() {
    this.name = "radialParticles";
    this.particles = [];

    this.draw = function() {
        push();
        translate(width / 2, height / 2);
        
        var spectrum = fourier.analyze();
        var bass = fourier.getEnergy("bass");
        var treble = fourier.getEnergy("treble");

        // Particle System triggered by Bass
        if (bass > 150) {
            this.particles.push(new RadialParticle());
        }

        // Update and draw all particles
        for (var i = this.particles.length - 1; i >= 0; i--) {
            this.particles[i].update(treble);
            this.particles[i].show();
            if (this.particles[i].finished()) {
                this.particles.splice(i, 1);
            }
        }

        // Radial Waveform mapping
        noFill();
        stroke(bass, 150, 255);
        strokeWeight(3);
        beginShape();
        for (var i = 0; i < spectrum.length; i++) {
            var angle = map(i, 0, spectrum.length, 0, TWO_PI);
            var r = map(spectrum[i], 0, 255, 100, 250) + map(bass, 0, 255, 0, 50);
            var x = r * cos(angle);
            var y = r * sin(angle);
            vertex(x, y);
        }
        endShape(CLOSE);
        
        // Inner circle pulse effect
        noStroke();
        fill(255, 100);
        var pulseSize = map(bass, 0, 255, 50, 100);
        ellipse(0, 0, pulseSize);
        
        pop();
    };
}

// Particle class for RadialParticles visualisation
function RadialParticle() {
    this.pos = createVector(0, 0);
    this.vel = p5.Vector.random2D().mult(random(2, 6));
    this.alpha = 255;
    this.size = random(5, 12);
    this.colorR = random(100, 255);
    this.colorG = random(50, 150);
    this.colorB = 255;
    
    this.update = function(energy) {
        // Move particle
        var speed = map(energy, 0, 255, 1, 1.5);
        this.pos.add(p5.Vector.mult(this.vel, speed));
        this.alpha -= 5;
    };

    this.finished = function() {
        return this.alpha < 0;
    };

    this.show = function() {
        noStroke();
        fill(this.colorR, this.colorG, this.colorB, this.alpha);
        ellipse(this.pos.x, this.pos.y, this.size);
    };
}
/* End of my own code */