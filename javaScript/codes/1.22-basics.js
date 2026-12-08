const sanitizeLog=(entry,disallowedCharacters)=>{
  const entr = entry.split('');
  let cover = [];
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
