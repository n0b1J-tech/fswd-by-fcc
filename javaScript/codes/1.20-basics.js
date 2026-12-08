const fearNotLetter=(str)=>{
  const combination = 'abcdefghijklmnopqrstuvwxyz';
  const first = combination.indexOf(str.at(0));
  const last = combination.indexOf(str.at(-1));
  const sequence = combination.slice(first,last+1).split('');
  const given = str.split('');

  for (const string of sequence) {
    if (given.includes(string)){
      continue;
    } else {
      return string;
    }
  }
}
