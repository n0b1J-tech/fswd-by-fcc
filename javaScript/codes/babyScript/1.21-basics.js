const lookUpProfile=(name,property)=>{
  for (const data of contacts) {
    if (data.firstName === name) {
      if (Object.hasOwn(data,property)) {
        return data[property];
      } else {
        return 'No such property'
      }
    } 
  }
  return 'No such contact';
}
