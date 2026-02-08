const me={
  name: 'Farzana',
  age: 22,
  uni: 'MIST',
  occu: 'Student',
  level: 4,
  term: 2
}
for (const m in me){
    const value=me[m];
    // console.log(m,value)
}
 const nums=[13,20,16,32]
 for(const num of nums){
    // console.log(num)
 }
  
 const keys=Object.keys(me)
 for (const key of keys){
  const value=me[key]
  console.log(value)
 }