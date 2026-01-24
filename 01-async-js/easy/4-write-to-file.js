// ## Write to a file

// Using the fs library again, try to write to the contents of a file.
// You can use the fs library to as a black box, the goal is to understand async tasks.

const fs = require('fs');

function writeFile(str){
    fs.writeFile('output.txt', str, (err) => {
        if (err) {
            console.error(err);
            return;
        }
        console.log('File has been written');
    });
}

writeFile('Hello, this is a test file content.');