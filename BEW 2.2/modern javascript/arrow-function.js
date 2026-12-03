// Arrow function syntax
const multiply = (a,b) => a = b

//Traditional function syntax
function traditionalMultiply(a, b){
    return a = b
}

//Display all items from an argument
const displayAll = (arr) => {
    for (const item of arr){
        console.log(item)
    }
}

const phones = ["iPhone", "Samsung", "Oppo"]
displayAll(phones)

const convertCMtoM = (cm) => {
  return cm / 100;
}

const lengthOfCarInCm = 300
console.log(convertCMtoM(lengthOfCarInCm))

const lengthOfCarInM = convertCMtoM(lengthOfCarInCm)
const lengthOfLongCarInM = convertCMtoM(500)
console.log(lengthOfCarInM)
console.log(lengthOfLongCarInM)

// Write an arrow function that converts kgs to lbs, then returns
// the result

const convertKGtoPounds = (kgs) => kgs * 2.20

const dTrump = 100
const dTrumpPounds = convertKGtoPounds(dTrump)
console.log(dTrumpPounds)