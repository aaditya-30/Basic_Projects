const canvas = document.getElementById('drawingCanvas');
const svgNS = "http://www.w3.org/2000/svg";

const colorPicker = document.getElementById('colorPicker');
const strokeWidthInput = document.getElementById('strokeWidth');
const eraserBtn = document.getElementById('eraserBtn');
const clearBtn = document.getElementById('clearBtn');

let isDrawing = false;
let currentPath = null;
let points = [];
let strokeColor = colorPicker.value;
let strokeWidth = strokeWidthInput.value;
let eraserMode = false;

// Update tools dynamically
colorPicker.addEventListener('input', e => strokeColor = e.target.value);
strokeWidthInput.addEventListener('input', e => strokeWidth = e.target.value);
eraserBtn.addEventListener('click', () => eraserMode = !eraserMode);
clearBtn.addEventListener('click', () => canvas.innerHTML = '');

// Mouse position relative to SVG
function getMousePos(evt){
    const rect = canvas.getBoundingClientRect();
    return { x: evt.clientX - rect.left, y: evt.clientY - rect.top };
}

// Start drawing
function startDrawing(evt){
    isDrawing = true;
    points = [];
    const pos = getMousePos(evt);
    points.push(pos);

    currentPath = document.createElementNS(svgNS, 'path');
    currentPath.setAttribute('d', `M${pos.x},${pos.y}`);
    currentPath.setAttribute('stroke', eraserMode ? '#fff' : strokeColor);
    currentPath.setAttribute('stroke-width', strokeWidth);
    currentPath.classList.add('fade');
    canvas.appendChild(currentPath);
}

// Draw path
function draw(evt){
    if(!isDrawing || !currentPath) return;
    evt.preventDefault();
    const pos = getMousePos(evt);
    points.push(pos);

    let d = `M${points[0].x},${points[0].y}`;
    if(points.length > 2){
        for(let i=1; i<points.length-1; i++){
            const c = points[i];
            const n = points[i+1];
            const cx = (c.x + n.x)/2;
            const cy = (c.y + n.y)/2;
            d += ` Q${c.x},${c.y} ${cx},${cy}`;
        }
        const last = points[points.length-1];
        d += ` L${last.x},${last.y}`;
    } else if(points.length==2){
        d += ` L${points[1].x},${points[1].y}`;
    }

    currentPath.setAttribute('d', d);
}

// Stop drawing
function stopDrawing(){
    isDrawing = false;
    currentPath = null;
    points = [];
}

// Events
canvas.addEventListener('mousedown', startDrawing);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', stopDrawing);
canvas.addEventListener('mouseleave', stopDrawing);

// Touch support
canvas.addEventListener('touchstart', e => {
    e.preventDefault();
    const t = e.touches[0];
    canvas.dispatchEvent(new MouseEvent('mousedown', {clientX:t.clientX, clientY:t.clientY}));
});
canvas.addEventListener('touchmove', e => {
    e.preventDefault();
    const t = e.touches[0];
    canvas.dispatchEvent(new MouseEvent('mousemove', {clientX:t.clientX, clientY:t.clientY}));
});
canvas.addEventListener('touchend', e => {
    e.preventDefault();
    canvas.dispatchEvent(new MouseEvent('mouseup', {}));
});
