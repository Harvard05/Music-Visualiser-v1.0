function Spectrum(){
	this.name = "spectrum";

	this.draw = function(){
		push();
		var spectrum = fourier.analyze();
		noStroke();
		
		/* Start of my own code - Task: Make horizontal and color gradient */
		for (var i = 0; i< spectrum.length; i++){
			// Map to horizontal - bars emerge from LEFT side
			var y = map(i, 0, spectrum.length, 0, height);
			var w = map(spectrum[i], 0, 255, 0, width);
			
			// Color gradient from green to red based on amplitude
			var r = spectrum[i]; // Red increases with amplitude (0-255)
			var g = map(spectrum[i], 0, 255, 255, 0); // Green decreases (255-0)
			var b = 0; // Blue stays at 0
			
			fill(r, g, b);
			rect(0, y, w, height / spectrum.length);
  		}
		/* End of my own code */
	
		pop();
	};
}