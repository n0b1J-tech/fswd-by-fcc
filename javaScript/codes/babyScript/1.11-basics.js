const lunches = [];

function addLunchToEnd(n1, n2) {
	n1.push(n2);
	console.log(`${n2} added to the end of the lunch menu.`);
	return n1;
}

function addLunchToStart(n1, n2) {
	n1.unshift(n2);
	console.log(`${n2} added to the start of the lunch menu.`);
	return n1;
}

function removeLastLunch(n1) {
	if (n1.length === 0) {
		console.log('No lunches to remove.');
	} else {
		let rem = n1.pop();
		console.log(`${rem} removed from the end of the lunch menu.`);
		return n1;
	}
}

function removeFirstLunch(n1) {
	if (n1.length === 0) {
		console.log('No lunches to remove.');
	} else {
		let rem = n1.shift();
		console.log(`${rem} removed from the start of the lunch menu.`);
		return n1;
	}
}

function getRandomLunch(n1) {
	if (n1.length === 0) {
		console.log('No lunches available.');
	} else {
		const rand = Math.floor(Math.random() * n1.length);
		const selec = n1[rand];
		console.log(`Randomly selected lunch: ${selec}`);
	}
}

function showLunchMenu(n1) {
	if (n1.length === 0) {
		console.log('The menu is empty.');
	} else {
		console.log(`Menu items: ${n1.join(', ')}`);
	}
}
