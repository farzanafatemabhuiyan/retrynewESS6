const name={
  name: 'Farzana',
  age: 22,
  uni: 'MIST',
  occu: 'Student',
  level: 3,
  term: 2
}
Object.freeze(name)// freeze can't allow modification, delete and addition
delete name.age
console.log(name)