const maxNumInput = document.querySelector('.max-number')
const posNegZeroNumInput = document.querySelector('.posit-neg-zero-number')
const billNumInput = document.querySelector('.bill-number')
const vowelConsonantInput = document.querySelector('.vowel-consonant')
const leapYearInput = document.querySelector('.leap-year')
const characterInput = document.querySelector('.character')
const triangleInput = document.querySelector('.check-triangle')
const incomeTaxInput = document.querySelector('.income-tax')
const maxOutput = document.querySelector('.max-output')
const posNegZeroOutput = document.querySelector('.posit-neg-zero-output')
const billOutput = document.querySelector('.bill-output')
const vowelConsonantOutput = document.querySelector('.vowel-consonant-output')
const leapYearOutput = document.querySelector('.leap-year-output')
const characterOutput = document.querySelector('.character-output')
const triangleOutput = document.querySelector('.triangle-output')
const incomeTaxOutput = document.querySelector('.income-tax-output')

function maxNumber(input) {
  let num = input.split(' ')
  maxOutput.innerText = Math.max(...num)
}

maxNumInput.addEventListener('input', (e) => {
  maxNumber(e.target.value)
})

function posNegZeroNumber(input) {
  if (input == 0) {
    posNegZeroOutput.innerText = 'Zero'
  } else if (input > 0) {
    posNegZeroOutput.innerText = 'Positive Number'
  } else {
    posNegZeroOutput.innerText = 'Negative Number'
  }
}

posNegZeroNumInput.addEventListener('input', (e) => {
  posNegZeroNumber(e.target.value)
})

function electricityBill(input) {
  //  if(input <= 100 && input > 0) {
  //   billOutput.innerText = input*5
  //  } else if (input >= 101 && input <= 200) {
  //   billOutput.innerText = input * 7
  //  } else if(input >= 201 && input <= 300){
  //   billOutput.innerText = input * 10
  //  } else if(input >= 301){
  //       billOutput.innerText = input * 12
  //  } else {
  //     billOutput.innerText = 'Please Enter Valid Number '
  //  }

  if (input <= 100 && input > 0) {
    billOutput.innerText = input * 5
  } else if (input >= 101 && input <= 200) {
    billOutput.innerText = 100 * 5 + (parseInt(input) - 100) * 7
  } else if (input >= 201 && input <= 300) {
    billOutput.innerText = 100 * 5 + 100 * 7 + (parseInt(input) - 200) * 10
  } else if (input >= 301) {
    billOutput.innerText =
      100 * 5 + 100 * 7 + 100 * 10 + (parseInt(input) - 300) * 12
  } else {
    billOutput.innerText = 'Please Enter a Valid Number'
  }
}

billNumInput.addEventListener('input', (e) => {
  electricityBill(e.target.value)
})

function vowelConsonant(input) {
  if(input === '' || parseInt(input )) {
    vowelConsonantOutput.innerText = `Please Enter Alphabet`
    return
  }
    if(!/^[a-z]$/.test(input.toLowerCase())) {
    vowelConsonantOutput.innerText = `Please Enter a Valid Alphabet`
    return
  }
  if ('aeoiu'.includes(input.toLowerCase())) {
    vowelConsonantOutput.innerText = `${input} is a Vowel`
  } else {
    vowelConsonantOutput.innerText = `${input} is a Consonant`
  }
}

vowelConsonantInput.addEventListener('input', (e) => {
  vowelConsonant(e.target.value)
})

function leapYear(input) {
  if (/^[A-Za-z]+$/.test(input) || /[\W_]/.test(input) || input === '' ) {
    leapYearOutput.innerText= 'Please Enter a Number'
    return
  }
  if ((input % 4 === 0 && input % 100 !== 0) || input % 400 === 0) {
    leapYearOutput.innerText = `${input} is leap year`
  } else {
    leapYearOutput.innerText = `${input} is ordinary year`
  }
}

leapYearInput.addEventListener('input', (e) => {
  leapYear(e.target.value)
})

function character(input) {
  if (input.charCodeAt(0) >= 65 && input.charCodeAt(0) <= 90) {
    characterOutput.innerText = 'UpperCase Letter'
  } else if (input.charCodeAt(0) >= 97 && input.charCodeAt(0) <= 122) {
    characterOutput.innerText = 'LowerCase Letter'
  } else if (input.charCodeAt(0) >= 48 && input.charCodeAt(0) <= 57) {
    characterOutput.innerText = 'Digit'
  } else if (input.charCodeAt(0) >= 33 && input.charCodeAt(0) <= 47) {
    characterOutput.innerText = 'Special character'
  }
}

characterInput.addEventListener('input', (e) => {
  character(e.target.value)
})

function checkTriangle(input) {
   if (/^[A-Za-z]+$/.test(input ) || input === '' || /[^\w\s]/.test(input)) {
     triangleOutput.innerText = 'Please Enter Sides'
     return
  }
  let [a, b, c] = input.split(' ')
  let x = parseInt(a)
  let y = parseInt(b)
  let z = parseInt(c)


 
  if (x + y <= z || x + z <= y || y + z <= x) {
    triangleOutput.innerText = 'Not a Triangle'
  } else if (x === y && y === z) {
    triangleOutput.innerText = 'Equilateral Triangle'
  } else if (x === y || x === z || y === z) {
    triangleOutput.innerText = 'Isosceles Triangle'
  } else if (
    x * x + y * y === z * z ||
    x * x + z * z === y * y ||
    y * y + z * z === x * x
  ) {
    triangleOutput.innerText = 'Right Triangle'
  } else if (x + y > z && x + z > y && y + z > x && x !== y && y !==z && z !== x){
    triangleOutput.innerText = 'Scalene Triangle'
  }
}

triangleInput.addEventListener('input', (e) => {
  checkTriangle(e.target.value)
})

function incomeTax(input) {
  if (input >= 250001 && input <= 500000) {
    incomeTaxOutput.innerText = (input - 250000) * (5 / 100)
  } else if (input >= 500001 && input < 1000000) {
    let input2 = input - 250000
    incomeTaxOutput.innerText =
      (input2 - 250000) * (5 / 100) + (input - 500000) * (20 / 100)
  } else if (input >= 1000000) {
    let input2 = input - 250000
    let input3 = input2 - 500000
    incomeTaxOutput.innerText =
      (input - input2) * (0.05) +
      (input - input3 - 250000) * (0.20) +
      (input - 1000000) * (0.30)
  } else {
    incomeTaxOutput.innerText = 'No Tax'
  }
}

incomeTaxInput.addEventListener('input', (e) => {
  incomeTax(e.target.value)
})


console.log('If input two number please give space between it. ');