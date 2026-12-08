const serializeLedger=(ledger)=>{
  return JSON.stringify(ledger);
}

const loadLedger=(json)=>{
  return JSON.parse(json);
}

const checkoutDevice=(ledger,assetTag,borrower)=>{
  const n1 = serializeLedger(ledger);
  let copy = loadLedger(n1);

  if (copy[assetTag] === undefined) {
    return {ledger:copy,
    message:`${assetTag} was not found.`};
  } else if (copy[assetTag].status === 'CheckedOut') {
    return {ledger:copy,
    message:`${assetTag} is already checkout.`}
  } else {
    copy[assetTag].status = 'CheckedOut'
    copy[assetTag].borrower.name = borrower.name;
    copy[assetTag].borrower.email = borrower.email;
    return {ledger:copy,
    message:`${assetTag} has been borrowed by ${copy[assetTag].borrower.name}.`} 
  }
}

const checkinDevice=(ledger,assetTag)=>{
  const n1 = serializeLedger(ledger);
  let copy = loadLedger(n1);

  if (copy[assetTag] === undefined) {
    return {ledger:copy,
    message:`${assetTag} was not found.`}
  } else {
    copy[assetTag].borrower.name = '';
    copy[assetTag].borrower.email = '';
    copy[assetTag].dueDate = '';
    copy[assetTag].status = 'CheckedIn';
    return {ledger:copy,
    message:`${assetTag} reset successfull.`}
  }
}

const dateToNum = (date) => {
  let n1 = date.split("/");
  let n2 = [];
  for (const num of n1) {
    if (num[0] === '0') {
      n2.push(num.slice(1));
    } else {
      n2.push(num);
    }
  }
  let comp = n2[2] + n2[1] + n2[0];
  return Number(comp);
};

function compareByDueDate(a, b) {
  let numA = dateToNum(a.dueDate);
  let numB = dateToNum(b.dueDate);
  return numA - numB;
}

const listOverdueDevices = (ledger, today) => {
  let todayNum = dateToNum(today);
  let array = [];
  for (let tag in ledger) {
    let obj = ledger[tag];
    if (obj.status === 'CheckedOut' && dateToNum(obj.dueDate) < todayNum) {
      array.push(obj);
    }
  }
  array.sort(compareByDueDate);
  return array;
};
