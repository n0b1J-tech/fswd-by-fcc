const chunkArrayInGroups=(arr,num)=>{
  let arr1 = [];
  for (let i=0; i<=arr.length; i+= num) {
    arr1.push(arr.slice(i,i+num));
  }
  return arr1;
}

/* using splice model
const chunkArrayInGroups=(arr,num)=>{
  let arr1 = [];
  for (let i=num; arr.length>0;) {
    arr1.push(arr.splice(0,i));
  }
  return arr1;
}
*/
