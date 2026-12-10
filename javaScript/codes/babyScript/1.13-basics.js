let normalizeUnits = (manifest) => {
	let x;
	let scopy = { ...manifest };

	if (manifest.unit === 'lb') {
		x = 0.45 * manifest.weight;
		scopy.unit = 'kg';
		scopy.weight = x;
		return scopy;
	} else {
		return manifest;
	}
};

let validateManifest = (manifest) => {
	scopy = { ...manifest };
	const c1 = false;
	const c2 = false;
	const c3 = false;
	const c4 = false;
	const c5 = false;

	if (Object.hasOwn(manifest, 'containerId') && typeof manifest.containerId === 'number') {
		c1 = true;
	} else {
		if (typeof manifest.containerId === 'undefined') {
			scopy.containerId = 'Missing';
		} else {
			scopy.containerId = 'Invalid';
		}
	}

	if (Object.hasOwn(manifest, 'destination') && typeof manifest.destination === 'string') {
		c2 = true;
	} else {
		if (typeof manifest.destination === 'undefined') {
			scopy.destination = 'Missing';
		} else {
			scopy.destination = 'Invalid';
		}
	}

	if (Object.hasOwn(manifest, 'weight') && typeof manifest.weight === 'number') {
		c3 = true;
	} else {
		if (typeof manifest.weight === 'undefined') {
			scopy.weight = 'Missing';
		} else {
			scopy.weight = 'Invalid';
		}
	}

	if (Object.hasOwn(manifest, 'unit') && typeof manifest.unit === 'string') {
		c4 = true;
	} else {
		if (typeof manifest.unit === 'undefined') {
			scopy.unit = 'Missing';
		} else {
			scopy.unit = 'Invalid';
		}
	}

	if (Object.hasOwn(manifest, 'hazmat') && typeof manifest.hazmat === 'boolean') {
		c5 = true;
	} else {
		if (typeof manifest.hazmat === 'undefined') {
			scopy.hazmat = 'Missing';
		} else {
			scopy.hazmat = 'Invalid';
		}
	}

	if (c1 === true && c2 === true && c3 === true && c4 === true && c5 === true) {
		return manifest;
	} else {
		return scopy;
	}
};

let processManifest = (mainfest) => {
	if (manifest.unit === 'lb') {
		scopyi = normalizeUnits(manifest);
	}

	let scopyi;
	scopyi = validateManifest(manifest);

	if (
		Object.hasOwn(manifest, 'containerId') &&
		typeof manifest.containerId === 'number' &&
		Object.hasOwn(manifest, 'destination') &&
		typeof manifest.destination === 'string' &&
		Object.hasOwn(manifest, 'weight') &&
		typeof manifest.weight === 'number' &&
		Object.hasOwn(manifest, 'unit') &&
		typeof manifest.unit === 'string' &&
		Object.hasOwn
	) {
		cosole.log(`Validation success: ${scopyi.containerId}`);
		console.log(`Total weight: ${scopyi.weight}`);
	} else {
		console.log(`Validation error: ${manifest.containerId}`);
		console.log(scopyi);
	}
};
