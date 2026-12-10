const opt = ['a', 'b', 'c'];

const questions = [
	{
		category: "A",
		question: 'Q1?',
		choices: opt,
		answer: 'a',
	},
	{
		category: "B",
		question: 'Q2?',
		choices: opt,
		answer: 'b',
	},
	{
		category: "C",
		question: 'Q3?',
		choices: opt,
		answer: 'a',
	},
	{
		category: "D",
		question: 'Q4?',
		choices: opt,
		answer: 'b',
	},
	{
		category: "E",
		question: 'Q5?',
		choices: opt,
		answer: 'c',
	}
];

const getRandomQuestion = (array) => {
	const leng = array.length;
	const rannum = Math.floor(Math.random() * (leng + 0) + 0);
	return array[rannum];
};

const getRandomComputerChoice = (array) => {
	const leng = array.length;
	const rannum = Math.floor(Math.random() * (leng + 0) + 0);
	return array[rannum];
};

const getResults = (par1, par2) => {
	if (par1.answer === par2) {
		return "The computer's choice is correct!";
	} else {
		return `The computer's choice is wrong. The correct answer is: ${par1.answer}`;
	}
};
