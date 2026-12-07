let count = 0;

function cardCounter(card) {
	if (2 <= card && card <= 10) {
		if (card === 2 || card === 3 || card === 4 || card === 5 || card === 6) {
			count += 1;
		} else if (card === 10) {
			count -= 1;
		}
	} else if (card === 'J' || card === 'Q' || card === 'K' || card === 'A') {
		count -= 1;
	} else if (card === 7 || card === 8 || card === 9) {
		count += 0;
	}

	if (count > 0) {
		return `${count} Bet`;
	} else if (count <= 0) {
		return `${count} Hold`;
	}
}
