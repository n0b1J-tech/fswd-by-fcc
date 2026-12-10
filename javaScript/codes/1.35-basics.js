const reverseString=(string)=>{
  const arr = [];
  for (let i=0; i<string.length; i++){
    arr.push(string[string.length-1-i]);
  }

  let rev = '';
  for (let i=0; i<arr.length; i++){
    rev += arr[i];
  }
  return rev;
}
