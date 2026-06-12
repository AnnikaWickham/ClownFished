// 1. Get the canvas element and its 2D rendering context
const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');
const rect = canvas.getBoundingClientRect();

// Draw a circle :)
ctx.beginPath();
const xCoord = 100;                  // X-coordinate of the center
const yCoord = 75;                  // Y-coordinate of the center
const radius = 50;              // Radius of the circle
const startAngle = 0;           // 0 radians (0 degrees)
const endAngle = 2 * Math.PI;   // 2*PI radians (360 degrees) for a full circle
ctx.arc(xCoord, yCoord, radius, startAngle, endAngle);
ctx.strokeStyle = '#ff006a';    // Set outline color (blue)
ctx.lineWidth = 1;              // Set outline thickness
ctx.stroke();                   // Draw the outline
ctx.fillStyle = '#ffc107';    // Set fill color (yellow)
ctx.fill();                   // Fill the circle


function inCircle(x1, y1) {
    const xE = (Math.pow((x1-xCoord),2))
    const yE = (Math.pow((y1-yCoord),2))
    if (xE + yE <= Math.pow(radius,2)) 
        return true;
    else
        return false;
}

document.addEventListener('click', (event) => {
    const xClick = event.clientX - rect.left
    const yClick = event.clientY - rect.top
    if (inCircle(xClick, yClick)) {
        console.log(`Clicked IN circle at : ${xClick}, y: ${yClick}`);
        ctx.clearRect(xCoord - radius - 1, yCoord - radius - 1, xCoord + radius, yCoord + radius); 
    } else
        console.log(`Clicked OUTSIDE circle at : ${xClick}, y: ${yClick}`);   
});