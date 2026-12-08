const pantry = [
  { sku: "A10", name: "Tomatoes", qty: 4, expires: "2027-01-01", zone: "fridge" },
  { sku: "D43", name: "Pineapples", qty: 2, expires: "2020-01-01", zone: "general" }
];

const rawData = [
  "A10|Tomatoes|5|2027-01-01",
  "B21|Bananas|10|2027-01-01",
  "C32|Eggs|3|2027-01-01|fridge",
  "C32|Eggs|3|2027-01-01",
  "D43|Pineapples|0|2027-01-01",
  "E54|Peppers|-1|2027-01-01|fridge"
];

const parseShipment=(rawdata)=>{
  let arr1 = []
  let arr2 = []
  for (const data of rawdata){
    arr1.push(data.split('|'));
  }
  for (let i=0; i<arr1.length; i++){
    arr2.push({
      sku:arr1[i][0],
      name:arr1[i][1],
      qty:Number(arr1[i][2]),
      expires:arr1[i][3],
      zone:typeof arr1[i][4] === 'undefined' ? "general" : arr1[i][4],
    });
  }

  // for removing duplicates
  const arr3 = [];
  for (let i=0; i<arr2.length; i++){
    let isDuplicate = false;
    for (let j=0; j<arr3.length; j++){
      if (arr2[i].sku === arr3[j].sku){
        isDuplicate = true;
        break;
      }
    }

    if (!isDuplicate){
      arr3.push(arr2[i]);
    }
  }
  return arr3;
}

const planRestock=(pantry,shipment)=>{
  const result = [];
  for (let i=0; i<shipment.length; i++){
    let contains = shipment[i].sku;
    let found = false;

    for(let j=0; j<pantry.length; j++){
      if (pantry[j].sku === contains){
        found = true;
        break
      }
    }

    if(shipment[i].qty <= 0){
      result.push({type:'discard',item:shipment[i]});
      continue;
    }else if(found){    result.push({type:'restock',item:shipment[i]});
    }else if (!found){
      result.push({type:'donate',item:shipment[i]});
    }
  }
  return result;
}

const groupByZone=(actions)=>{
  const obj = {};
  for (const zo of actions){
    const zone = zo.item.zone;

    if(!obj[zone]){
      obj[zone] = [];
    }
    obj[zone].push(zo);
  }
  return obj;
}

const clonePantry=(pantry)=>{
  const arr1= JSON.stringify(pantry)
  const arr2 = JSON.parse(arr1)
  return arr2;
}

const l1 = parseShipment(rawData);
const l2 = planRestock(pantry,l1);
const l3 = groupByZone(l2);

console.log(l3);
