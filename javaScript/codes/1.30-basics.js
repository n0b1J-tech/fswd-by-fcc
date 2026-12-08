function generatePassword(len){
  const base = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*'
  const result = [];
  for (let i=0; i<len; i++){
    let randIndex = Math.floor(Math.random()*(base.length - 0) + 0);
    result.push(base[randIndex]);
  }
  return result.join('');
}


const password = generatePassword(7);
console.log(`Generated password: ${password}`);
