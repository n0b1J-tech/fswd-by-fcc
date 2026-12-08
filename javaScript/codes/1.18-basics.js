const findLongestWordLength=(str)=>{
  let n1 = str.split(" ");
  let n2 = [];
  let n3;
  
  for (const chr of n1) {
    n2.push(chr.length)
  }

  n3 = Math.max(...n2);
  return n3;
}
