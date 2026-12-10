const mutation=(arr)=>{
  const n1 = [];
  const n2 = [];
  const leng = arr[1].length
  let count = 0;
  for (const chr of arr[0]){
    n1.push(chr.toLowerCase());
  }

  for (const chr of arr[1]){
    n2.push(chr.toLowerCase());
  }

  for (const chr2 of n2) {
    if (n1.includes(chr2)) {
      count++
    }
  }

  if (count === leng) {
    return true;
  } else {
    return false;
  }
}
