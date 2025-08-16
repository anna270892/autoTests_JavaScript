// @ts-check

const { expect } = require("@playwright/test");

const objKeys = {
    arrowLeft: 'ArrowLeft',
    arrowRight:'ArrowRight',
    shift: 'Shift',
    enter: "Enter",
    home: "Home",
    end: "End",
    backspace: "Backspace", 
}


const objLocators = {
    dateInput: 'dateInput',
    input: 'input',
}


module.exports = {
   objKeys,
   objLocators
  };