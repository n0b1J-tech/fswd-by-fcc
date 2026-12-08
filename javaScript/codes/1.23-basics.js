function sanitizeLog(entry,disallowedCharacters){
  const entr = entry.split('');
  let cover = [];
  let count = 0;
  for (let chr1 of entr) {
    let allowed = false;
    for (let chr2 of disallowedCharacters) {
      if (chr1 === chr2) {
        allowed = true;
        break;
      }
    }

    if (allowed === true) {
      cover.push('#');
    } else {
      cover.push(chr1)
    }
  }
  const required = cover.join('')
  return required;
}

const cleanLogs = (logs, disallowedCharacters) => {
  let info = 0;
  let sanitized = 0;

  for (const entry of logs) {
    if (entry.includes('$')) {
      return 'Sanitizing stopped. Failure Reason: Fatal character occurred.';
    } else if (entry.at(0) === '/') {
      info++;
    } else {
      sanitizeLog(entry,disallowedCharacters)
      sanitized++;
    }
  }

  return `Total Entry Count: ${info + sanitized}. Sanitized Entry Count: ${sanitized}. Informational Entry Count: ${info}. Finished sanitizing logs.`;
};
