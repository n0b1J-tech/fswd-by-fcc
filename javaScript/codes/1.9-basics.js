function truncateString(n1, n2) {
	let len = n1.length;

	if (len > n2) {
		let sub = len - n2;
		let req = n1.slice(0, n2);
		return `${req}...`;
	} else {
		return n1;
	}
}
