const names = ["Hole-in-one!", "Eagle", "Birdie", "Par", "Bogey", "Double Bogey", "Go Home!"];

function golfScore(n1, n2) {
	if (n2 === 1) {
		return "Hole-in-one!";
	} else if (n2 <= n1 - 2) {
		return "Eagle";
	} else if (n2 === n1 - 1) {
		return "Birdie";
	} else if (n1 === n2) {
		return "Par";
	} else if (n2 === n1 + 1) {
		return "Bogey";
	} else if (n2 === n1 + 2) {
		return "Double Bogey";
	} else if (n2 >= n1 + 3) {
		return "Go Home!";
	}
}
