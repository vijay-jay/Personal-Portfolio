const fs = require('fs');
const pdf = require('pdf-parse');

const dataBuffer = fs.readFileSync('c:/Testproject/portfolio/Vijay_J_FullStackDeveloper-.pdf');

pdf(dataBuffer).then(function (data) {
    console.log(data.text);
}).catch(function (error) {
    fs.writeFileSync('error.log', 'Error parsing PDF: ' + error);
});
