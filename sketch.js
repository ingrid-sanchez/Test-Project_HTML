function setup() {
  createCanvas(window.innerWidth, 400);
  background (220);
}

function draw() {
rect (200,200,50,50); //height, width, x, y

}

$(document).mousemove(function(e) {
  $("#cat-image").css({
    left: e.pageX,
    top: e.pageY
  });
});

//This is how you make comments in js//