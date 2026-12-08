function convertHTML(str){
  const result = [];
  for (let i=0; i<str.length; i++){
    if (str[i] === '&'){
      result.push('&amp;');
    } else if(str[i] === '<'){
      result.push('&lt;');
    } else if(str[i] === '>'){
      result.push('&gt;');
    } else if(str[i] === `"`){
      result.push('&quot;');
    } else if(str[i] === `'`){
      result.push('&apos;');
    } else {
      result.push(str[i]);
    }
  }
  return result.join('');
}
