const fs = require('fs');

//Asyc
fs.writeFile("./fileop.txt", "this is created by async", (err) => {});

//sync
fs.writeFileSync('./sncfile.txt', 'This is a sync file');

//Append in sync file
fs.appendFileSync('./sncfile.txt', `\n Date is ${Date.now()} `);

//Append Async
fs.appendFile('./fileop.txt', )

//Read sync
const fileres =fs.readFileSync('./sncfile.txt', 'utf-8');
console.log(fileres);

//Read Async
const fileop = fs.readFile('fileop.txt', 'utf-8', (err, result) => {
    if(err){
        console.log("Error ",err);
    } else {
        console.log(result);
    }
})

