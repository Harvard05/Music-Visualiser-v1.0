//Constructor function to handle the onscreen menu, keyboard and mouse
//controls
function ControlsAndInput(){
	
	this.menuDisplayed = false;
	
	//playback button displayed in the top left of the screen
	this.playbackButton = new PlaybackButton();

	//make the window fullscreen or revert to windowed
	this.mousePressed = function(){
		/* Start of my own code - Task: Playback and fullscreen */
		// Check if the playback button has been clicked
		if(this.playbackButton.hitCheck()){
			// If clicked, the hitCheck function handles play/pause
			return;
		}
		// If not clicked on playback button, toggle fullscreen
		var fs = fullscreen();
		fullscreen(!fs);
		/* End of my own code */
	};

	//responds to keyboard presses
	//@param keycode the ascii code of the keypressed
	this.keyPressed = function(keycode){
		console.log(keycode);
		if(keycode == 32){
			this.menuDisplayed = !this.menuDisplayed;
		}

		if(keycode > 48 && keycode < 58){
			var visNumber = keycode - 49;
			vis.selectVisual(vis.visuals[visNumber].name); 
		}
	};

	//draws the playback button and potentially the menu
	this.draw = function(){
		push();
		fill("white");
		stroke("black");
		strokeWeight(2);
		textSize(34);

		//playback button 
		this.playbackButton.draw();
		//only draw the menu if menu displayed is set to true.
		if(this.menuDisplayed){
			text("Select a visualisation:", 100, 30);
			this.menu();
		}	
		pop();
	};

	this.menu = function(){
		/* Start of my own code - Task: Visualisation menu */
		// Draw out menu items for each visualisation
		textSize(18);
		for(var i = 0; i < vis.visuals.length; i++){
			var yPos = 70 + (i * 30);
			text((i + 1) + ": " + vis.visuals[i].name, 100, yPos);
		}
		/* End of my own code */
	};
}