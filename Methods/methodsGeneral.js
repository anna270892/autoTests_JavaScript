// @ts-check

const { expect } = require("@playwright/test");
const { objHotKey } = require("./hotKey");
const { objKeys, objLocators } = require("./keysAndLocators");

//МЕТОДЫ
//очищение поля
async function clearInput(page, locator) {
  const input = await locator;
  await input.click();
  await input.press(objHotKey.ctrl_A);
  await input.fill("");
  return input;
}

//ввод значения в очищенное поле
async function inputValue(page, locator, value, valueExpect) {
  const input = await clearInput(page, locator);
  await input.fill(value);
  await input.press(objKeys.enter);
  await expect(input).toHaveValue(valueExpect);
}

//ввод значения без очищения поля
async function inputValueNoClear(page, locator, value, valueExpect) {
  const input = await locator;
  await input.fill(value);
  await expect(input).toHaveValue(valueExpect);
}

//ввод значения в выделенное значение поля (без очищения поля)
async function inputValueHighlight(page, locator, value, valueExpect) {
  const input = locator; 
  await input.press(objHotKey.ctrl_A);
  await input.fill(value);
  await input.press(objKeys.enter);
  await expect(input).toHaveValue(valueExpect);
}

//ввод значения поля, поставив курсор в начало поля (без очищения поля)
async function inputValueCursorToBeginningt(page, locator, value, valueExpect) {
  const input = locator;
  await locator.click();
  await page.keyboard.press(objKeys.home);
  await input.type(value);
  await input.press(objKeys.enter);
  await expect(input).toHaveValue(valueExpect);
}

//ввод значения в поле без расфокуса поля и без assertion
async function inputValueNoAssertion(page, locator, value) {
  const input = await clearInput(page, locator);
  await input.fill(value);
}

//очищение поля по одному символу кнопкой Backspace, без расфокуса и без assertion
async function inputClearBackspaceNoAssertion(page, locator) {
 await locator.click();  // Устанавливаем фокус на поле ввода
 const currentValue = await locator.inputValue(); // Получаем текущее значение поля ввода
 await page.keyboard.press(objKeys.end); // Перемещаем курсор в конец строки
 for (let i = 0; i < currentValue.length; i++) {  // Удаляем по одному символу, используя Backspace, до тех пор, пока строка не станет пустой
   await page.keyboard.press(objKeys.backspace);
 }
}

//очищение выделенного CTRL+A значения поля кнопкой Backspace, с расфокусом по Enter, без assertion
async function inputClearCTRLABackspaceNoAssertion(page, locator) {
  await locator.click();  // Устанавливаем фокус на поле ввода
  await locator.press(objHotKey.ctrl_A);
  await page.keyboard.press(objKeys.backspace);
  await locator.press(objKeys.enter);
 }

//сравнение текущего значения поля
async function currentFieldValue(page, locator, valueExpect) {
  const input = locator;
  await expect(input).toHaveValue(valueExpect);
}

//Стрелки "Вверх" и "Вниз" (увеличение/уменьшение значения в поле)
async function upAndDownArrow(page, locator, arrow, value, valueExpect) {
  const input = await clearInput(page, locator);
  const arrows = await arrow;
  await input.fill(value);
  await input.press(objKeys.enter);
  await arrows.click();
  await expect(input).toHaveValue(valueExpect);
}

//Копирование из одного поля в другое с выделением значения (без расфокуса второго поля)
async function ctrl_Without_defocus(page, locator, locator2, value, valueExpect) {
  const input = await clearInput(page, locator);
  const locator_2 = await locator2;
  await input.fill(value);
  await input.press(objHotKey.ctrl_A);
  await input.press(objHotKey.ctrl_C);
  await locator_2.press(objHotKey.ctrl_A);
  await locator_2.press(objHotKey.ctrl_V);
  // await locator_2.press(objKeys.enter);
  await expect(locator_2).toHaveValue(valueExpect);
}

//Копирование из одного поля в другое с выделением значения (с расфокусом второго поля)
async function ctrl_With_defocus(page, locator, locator2, value, valueExpect) {
  const input = await clearInput(page, locator);
  const locator_2 = await locator2;
  await input.fill(value);
  await input.press(objHotKey.ctrl_A);
  await input.press(objHotKey.ctrl_C);
  await locator_2.press(objHotKey.ctrl_A);
  await locator_2.press(objHotKey.ctrl_V);
  await locator_2.press(objKeys.enter);
  await expect(locator_2).toHaveValue(valueExpect);
}

//Копирование из одного поля в другое поставив курсор перед значением
async function ctrl_click_input(page, locator, locator2, value, valueExpect) {
  const input = await clearInput(page, locator);
  const locator_2 = await locator2;
  await input.fill(value);
  await input.press(objHotKey.ctrl_A);
  await input.press(objHotKey.ctrl_C);
  await locator_2.click(); //
  await locator_2.press(objHotKey.ctrl_V);
  // await locator_2.press(objKeys.enter);
  await expect(locator_2).toHaveValue(valueExpect);
}

//Изменение значения колесиком мыши, прокрутка ВВЕРХ и ВНИЗ (целое число, шаг единица)
async function mouseWheelInteger(page, locator, value, initialValue) {
  const input = await clearInput(page, locator);
  const box = await input.boundingBox();

  if (box === null) {
    return;
  }
  await page.mouse.move(box.width + box.x, box.height + box.y);
  await input.click();
  await input.fill(value);
  await page.mouse.wheel(0, -100); //прокрутка вверх
  const actual = await input.inputValue();
  const expected = (parseFloat(initialValue) + 1).toFixed();
  expect(actual).toEqual(expected);
  await page.mouse.wheel(0, 100); //прокрутка вниз
  const resetValue = await input.inputValue();
  expect(resetValue).toEqual(initialValue);
}

//Сравнение по классу элемента
async function comparisonByClass(page, classElement, valueExpect) {
  const class_Element = await classElement;
  await expect(class_Element).toHaveClass(valueExpect);
}

//выбор селектора
async function selectorValue(page, selectorElement, valueExpect) {
  const selector_Element = await selectorElement;
  await expect(selector_Element).toHaveText(valueExpect);
}

module.exports = {
  clearInput,
  inputValue,
  inputValueHighlight,
  inputValueCursorToBeginningt,
  inputClearBackspaceNoAssertion,
  inputClearCTRLABackspaceNoAssertion,
  inputValueNoAssertion,
  upAndDownArrow,
  ctrl_Without_defocus,
  ctrl_With_defocus,
  mouseWheelInteger,
  comparisonByClass,
  selectorValue,
  currentFieldValue,
  inputValueNoClear,
};
