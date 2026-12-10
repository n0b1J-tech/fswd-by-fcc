const config1 = {
  fault: false,
  phases: [
    { color: "green", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "red", duration: 4 }
  ]
};

const config2 = {
  fault: false,
  phases: [
    { color: "red", duration: 3 },
    { color: "yellow", duration: -2 },
    { color: "green", duration: 6 }
  ]
};

const config3 = {
  fault: true,
  phases: [
    { color: "green", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "red", duration: 6 }
  ]
};

const config4 = {
  fault: false,
  phases: []
};

// fault true triggers early termination 
// phases : array of phase objects it contains color & duration

const runSequence=(config,cycles)=>{
  if (config.phases.length === 0){
    console.log('No phases found');
    return;
  } else if (config.fault === true){
    console.log('Faulted phase!');
    return;
  } else {
    for (let j=0; j<cycles; j++){
      for (let i=0; i<config.phases.length; i++){
        if (config.phases[i].duration <= 0){
          console.log('Invalid phase detected');
        } else {
          console.log(`Switching to ${config.phases[i].color} for ${config.phases[i].duration} s`);
        }
      }
    }
  }
}

// 5 2 4

const generateTimeline=(config,cycles)=>{
  let n1 = [];
  let n2 = [];

  for (let i=0; i<config.phases.length; i++){
    n1.push(config.phases[i].duration)
  }

  for (let i=0; i<cycles; i++){
    for (let j=0; j<n1.length; j++){
      if (i==0 && j==0){
        n2.push(n1[i]);
      }
      else {
        n2.push(n2[n2.length-1] + n1[j])
      }
    }
  }
  return n2;
}

/*
for (let j=0; j<cycles; j++){
    for (let i=0; i<config.phases.length; i++){
      if (i===0 && j===0){
        result.push(config.phases[i].duration);
      } else{
        result.push(result[j*config.phases.length+i-1]+config.phases[i].duration);
      }
    } 
*/
