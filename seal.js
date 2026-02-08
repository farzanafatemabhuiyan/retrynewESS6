const name={
  name: 'Farzana',
  age: 22,
  uni: 'MIST',
  occu: 'Student',
  level: 3,
  term: 2
}
Object.seal(name);//seal only allow to modify not delete and addition
name.level+=1
console.log(name)