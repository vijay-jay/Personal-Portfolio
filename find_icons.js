import * as di from 'react-icons/di';
import * as tb from 'react-icons/tb';

const diKeys = Object.keys(di);
const tbKeys = Object.keys(tb);

console.log('Total DI icons:', diKeys.length);
console.log('Total TB icons:', tbKeys.length);

const terms = ['sharp', 'sql', 'azure', 'dotnet', 'c#'];

terms.forEach(term => {
    console.log(`\n--- DI Icons matching "${term}" ---`);
    console.log(diKeys.filter(k => k.toLowerCase().includes(term)).join(', '));

    console.log(`\n--- TB Icons matching "${term}" ---`);
    console.log(tbKeys.filter(k => k.toLowerCase().includes(term)).join(', '));
});
