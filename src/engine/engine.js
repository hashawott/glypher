const ctx = document.getElementById("canvas").getContext("2d");
ctx.canvas.width  = window.innerWidth;
ctx.canvas.height = window.innerHeight;
ctx.font = "48px monospace";

const flushMemory = (width = 16, height = 16) => {
    var allRows = []
    for (let r = 0; r < width; r++) {
        var allCells = [];
        for (let c = 0; c < height; c++) { allCells.push("."); }
        allRows.push(allCells);
    }
    return allRows;
}

function printMemory() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let yVal = 0;
    let xVal = 0;
    myMemory.forEach(row => {
        row.forEach(col => {
            ctx.fillText(col, 64 + 48*xVal, 64 + 48*yVal);
            xVal += 1;
        })
        xVal = 0;
        yVal += 1;
    });
}

function updateState (x, y, char) {
    myMemory[y][x] = char.toString();
    printMemory();
}

// debug.script ------------------------------- //

var myMemory = flushMemory();
printMemory();

let position = [5, 5];
while (1===1) {
    position = [Math.floor(Math.random()*16), Math.floor(Math.random()*16)];
    updateState(position[0], position[1], "#");
    console.log("@ at", position);
    await new Promise(r => setTimeout(r, 250));
    var myMemory = flushMemory();
}