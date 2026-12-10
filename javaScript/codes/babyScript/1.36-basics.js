const pyramid=(str,inte,bool)=>{
  if (inte <=0){
    return '';
  }
  let result = '\n';
  const theOdds = [];
  const req =1 + (inte-1)*2;
  for (let i=1; i<=req; i+=2){
    theOdds.push(i);
  }
// `${" ".repeat(inte-i)}${str.repeat(theOdds[i])}`

  if (bool === false){
    for (let i=0; i<=inte-1; i++){
      result = result + `${" ".repeat(inte-i)}${str.repeat(theOdds[i])}\n`;
    }
    return result;
    // `${" ".repeat(i)}${str.repeat(theOdds[theOdds.length-1-i])}`
  } else{
    for (let i=0; i<=inte-1; i++){
      if (i === 0){
        result = result + `${str.repeat(theOdds[theOdds.length-1])}\n`;
      } else{
        result = result + `${" ".repeat(i)}${str.repeat(theOdds[theOdds.length-1-i])}\n`;
      }
    }
    return result;
  }
}
