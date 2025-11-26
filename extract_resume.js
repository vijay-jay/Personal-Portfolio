import fs from 'fs';
import pdf from 'pdf-parse';

const dataBuffer = fs.readFileSync('Vijay_J_FullStackDeveloper-.pdf');

pdf(dataBuffer).then(function(data) {
    console.log(data.text);
}).catch(function(error) {
    console.error(error);
});
