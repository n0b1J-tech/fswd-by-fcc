function maskEmail(email) {
  let first = email[0];
  let index = email.indexOf('@') - 1;
  let hider = email.slice(0,index);
  let end = email.slice(index);
  let star = ('*').repeat(hider.length -1);
  let rEmail = first +star+ end;
  return rEmail;
}

const email = "apple.pie@example.com";
console.log(maskEmail(email));
