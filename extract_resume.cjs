const fs = require('fs');
const pdf = require('pdf-parse');

console.log('Type of pdf:', typeof pdf);
console.log('Keys of pdf:', Object.keys(pdf));

if (typeof pdf === 'function') {
    const dataBuffer = fs.readFileSync('Vijay_J_FullStackDeveloper-.pdf');
    pdf(dataBuffer).then(function (data) {
        console.log(data.text);
    }).catch(function (error) {
        console.error(error);
    });
} else {
    console.log('pdf is not a function');
}
