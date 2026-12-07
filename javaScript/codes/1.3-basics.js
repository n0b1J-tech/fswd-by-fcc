const fortune1 = 'worst';
const fortune2 = 'bad';
const fortune3 = 'good';
const fortune4 = 'better';
const fortune5 = 'best';

const max = 5;
const min = 1;
const randomNumber = 
Math.floor(Math.random()*(max-min+1)+min);
let selectedFortune;

if (randomNumber === 1) {
	selectedFortune = fortune1;
} else if (randomNumber === 2) {
	selectedFortune = fortune2;
} else if (randomNumber === 3) {
	selectedFortune = fortune3;
} else if (randomNumber === 4) {
	selectedFortune = fortune4;
} else if (randomNumber === 5) {
	selectedFortune = fortune5;
}

console.log(selectedFortune);
