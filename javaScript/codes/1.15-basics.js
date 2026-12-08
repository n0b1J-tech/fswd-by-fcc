const updateRecords = (records, id, prop, value) => {
	if (value === '') {
		delete records[id][prop];
		return records;
	} else if (prop !== 'tracks' && value !== '') {
		records[id][prop] = value;
		return records;
	} else if (prop === 'tracks' && value !== '') {
		if (records[id].tracks === undefined) {
			records[id].tracks = [value];
			return records;
		} else {
			records[id].tracks.push(value);
			return records;
		}
	}
};
