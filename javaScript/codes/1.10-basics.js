function confirmEnding(n1, n2) {
	let len1 = n1.length;
	let len2 = n2.length;

	if (n1.slice(len1 - len2) === n2) {
		return true;
	} else {
		return false;
	}
}
