// Initial Data
let currentColor = "black";
let canDraw = false;
let mouseDownX = 0;
let mouseDownY = 0;

let screen = document.querySelector("#tela");
let context = screen.getContext("2d");

// Events
document.querySelectorAll(".color").forEach((item) => {
  item.addEventListener("click", colorClickEvent);
});

screen.addEventListener("mousedown", mouseDownEvent);
screen.addEventListener("mousemove", mouseMoveEvent);
document.addEventListener("mouseup", mouseUpEvent);

document.querySelector(".clear").addEventListener("click", clearScreen);

document.querySelector(".download").addEventListener("click", downloadCanvas);

// Functions
function colorClickEvent(event) {
  let color = event.target.getAttribute("data-color");
  currentColor = color;

  document.querySelector(".color.active").classList.remove("active");
  event.target.classList.add("active");
}

function mouseDownEvent(event) {
  canDraw = true;
  mouseDownX = event.pageX - screen.offsetLeft;
  mouseDownY = event.pageY - screen.offsetTop;
}

function mouseMoveEvent(event) {
  if (canDraw) {
    draw(event.pageX, event.pageY);
  }
}

function mouseUpEvent() {
  canDraw = false;
}

function draw(positionX, positionY) {
  let pointX = positionX - screen.offsetLeft;
  let pointY = positionY - screen.offsetTop;

  context.beginPath();
  context.lineWidth = 5;
  context.lineJoin = "round";
  context.moveTo(mouseDownX, mouseDownY);
  context.lineTo(pointX, pointY);
  context.closePath();
  context.strokeStyle = currentColor;
  context.stroke();

  mouseDownX = pointX;
  mouseDownY = pointY;
}

function clearScreen() {
  context.setTransform(1, 0, 0, 1, 0, 0);
  context.clearRect(0, 0, context.canvas.width, context.canvas.height);
}

function downloadCanvas() {
  // Save current content
  const imageData = context.getImageData(0, 0, screen.width, screen.height);

  // Draw the white background
  context.globalCompositeOperation = "destination-over";
  context.fillStyle = "#FFFFFF";
  context.fillRect(0, 0, screen.width, screen.height);

  // Generates the image
  const link = document.createElement("a");
  link.download = "my-drawing.jpg";
  link.href = screen.toDataURL("image/jpeg", 1.0);
  link.click();

  // Restores the original canvas
  context.clearRect(0, 0, screen.width, screen.height);
  context.putImageData(imageData, 0, 0);
  context.globalCompositeOperation = "source-over";
}
