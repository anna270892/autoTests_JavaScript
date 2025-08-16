// @ts-check
const { test, expect } = require("@playwright/test");

const {
  inputValue,
  ctrl_Without_defocus,
  ctrl_With_defocus,
  mouseWheelInteger,
  comparisonByClass,
  currentFieldValue,
  inputClearCTRLABackspaceNoAssertion,
  inputValueHighlight,
} = require("../Methods/methodsGeneral");
const {
  testReportTestIT,
} = require("../Methods/testit.js");

const { urlToHttpOptions } = require("url");



test.describe("Вкладка меню '--", () => {

test.describe("Вкладка '--", () => {
  test.describe("Название скрыто", async () => {
    test.beforeEach(async ({ page }) => {
      await page.goto("http://127.0.0.0:0002/#/");
    });

    
    //Названия полей скрыты и названы цифрами!
     //Локатор поля "1"
     const neuralNetworkConfidenceFactorGetByRole = 'textbox';
     const neuralNetworkConfidenceFactorName = 'neuralTrustInput';

     //Локатор поля "2"
     const jpegQualityGetByRole = 'textbox';
     const jpegQualityName = 'jpegQualityInput';

     //Локатор свитча "3"
     const switch_postobrabotka = 'postproc';

     //Локатор автокмплита "4"
     const numberNeuralNetwork  = 'neuralInput';


      test.describe("Поля", () => {
      test.describe("1, %, кейс #01", () => {
        test.beforeEach(async ({ page }) => {
          await page.getByLabel("Скрыто").check();
        });

      
        test("Очистить поле по одному символу кнопкой Backspace (1)", async ({ page }) => {

          testReportTestIT("Вкладка '--' -> 'Название скрыто'", "Поле '1', кейс #01", "01");

          const locator = await page.getByRole(neuralNetworkConfidenceFactorGetByRole, { name: neuralNetworkConfidenceFactorName });
          await locator.click();
          await page.keyboard.press('End');
          for (let i = 0; i < 3; i++) { 
            await page.keyboard.press('Backspace');
          }
          await expect(locator).toHaveValue("");
        });


        test("Очистить поле CTRL+A кнопкой Backspace + расфокус поля (1)", async ({ page }) => {

          testReportTestIT("Вкладка '--' -> 'Название скрыто'", "Поле '1', кейс #01", "01");

          const locator = await page.getByRole(neuralNetworkConfidenceFactorGetByRole, { name: neuralNetworkConfidenceFactorName });
          inputClearCTRLABackspaceNoAssertion(page, locator);
          await expect(locator).toHaveValue("0");
        });


        test("Ввод значения 100 (выделить значение поля → ввести) (1)", async ({ page }) => {

          testReportTestIT("Вкладка '--' -> 'Название скрыто'", "Поле '1', кейс #01", "01");

          const locator = await page.getByRole(neuralNetworkConfidenceFactorGetByRole, { name: neuralNetworkConfidenceFactorName });
          await inputValueHighlight(page, locator, "100", "100");
        });
        


        //Массив ["вводимое значение", "ожидаемый рез-т"]
        let valuesToCheck = [
          ["50", "50"],
          ["50.8", "0"], 
          ["50,8", "0"], 
          ["-1", "0"],
          ["0", "0"],
          ["1", "1"],
          ["99", "99"],
          ["101", "100"],
          ["ДЛОТГРАЕЫЫ", "0"],
          ["фывапролд", "0"],
          ["фываКВКВЧКЕА", "0"],
          ["WDFGVGHB", "0"],
          ["asdfghjk", "0"],
          ["QWERDCHIJJhjk", "0"],
          ["!@#$%^&*()_+{}|:>", "0"],
          ["🙂🙂🙂🙂🙂🙂🙂🙂🙂🙂🙂", "0"],
          ["00000000000000000000", "0"],
          ["          ", "50"], 
          ["    10", "10"],
          ["1    0", "10"],
          ["10   ", "10"],
          ["-50", "0"],
          ["-50.8", "0"],
          ["1000", "100"],
        ];

        valuesToCheck.forEach((values) => {
          test(values[0] + " " + values[1] + " (1)", async ({ page }) => {

            testReportTestIT("Вкладка '--' -> 'Название скрыто'", "Поле '1', кейс #01", "01");

            const locator = await page.getByRole(neuralNetworkConfidenceFactorGetByRole, { name: neuralNetworkConfidenceFactorName });
            await inputValue(page, locator, values[0], values[1]);
          });
        });


       
        test("Изменение значения колесиком мыши, прокрутка ВВЕРХ и ВНИЗ (1)", async ({
          page,
        }) => {

          testReportTestIT("Вкладка '--' -> 'Название скрыто'", "Поле '1', кейс #01", "01");

          const locator = await page.getByRole(neuralNetworkConfidenceFactorGetByRole, { name: neuralNetworkConfidenceFactorName });
          const initialValue = "2";
          await mouseWheelInteger(page, locator, "2", initialValue);
        });


        test("CTRL+C (1)", async ({ page }) => {

          testReportTestIT("Вкладка '--' -> 'Название скрыто'", "Поле '1', кейс #01", "01");

          const locator = await page.getByRole(neuralNetworkConfidenceFactorGetByRole, { name: neuralNetworkConfidenceFactorName });
          const field_Start = await page.getByRole(jpegQualityGetByRole, { name: jpegQualityName });
          await ctrl_Without_defocus(page, locator, field_Start, "5", "5");
        });


        test("CTRL+V (1)", async ({ page }) => {

          testReportTestIT("Вкладка '--' -> 'Название скрыто'", "Поле '1', кейс #01", "01");

          const locator = await page.getByRole(jpegQualityGetByRole, { name: jpegQualityName });
          const field_Start = await page.getByRole(neuralNetworkConfidenceFactorGetByRole, { name: neuralNetworkConfidenceFactorName });
          await ctrl_Without_defocus(page, locator, field_Start, "1", "1");
        });


        test("CTRL+V с пробелами перед значением (1)", async ({ page }) => {

          testReportTestIT("Вкладка '--' -> 'Название скрыто'", "Поле '1', кейс #01", "01");

          const locator = await page.getByRole(jpegQualityGetByRole, { name: jpegQualityName });
          const field_Start = await page.getByRole(neuralNetworkConfidenceFactorGetByRole, { name: neuralNetworkConfidenceFactorName });
          await ctrl_With_defocus(page, locator, field_Start, "    10", "10");
        });


        test("CTRL+V с пробелами в середине значения (1)", async ({ page }) => {

          testReportTestIT("Вкладка '--' -> 'Название скрыто'", "Поле '1', кейс #01", "01");

          const locator = await page.getByRole(jpegQualityGetByRole, { name: jpegQualityName });
          const field_Start = await page.getByRole(neuralNetworkConfidenceFactorGetByRole, { name: neuralNetworkConfidenceFactorName });
          await ctrl_With_defocus(page, locator, field_Start, "1    0", "10");
        });


        test("CTRL+V с пробелами после значения (1)", async ({ page }) => {

          testReportTestIT("Вкладка '--' -> 'Название скрыто'", "Поле '1', кейс #01", "01");

          const locator = await page.getByRole(jpegQualityGetByRole, { name: jpegQualityName });
          const field_Start = await page.getByRole(neuralNetworkConfidenceFactorGetByRole, { name: neuralNetworkConfidenceFactorName });
          await ctrl_With_defocus(page, locator, field_Start, "10     ", "10");
        });
      });
    });




    test.describe("Свитчи", () => {
      test.describe("Свитч 3, кейс #02", () => {

        test("Деактивация свитча (Свитч 3)", async ({ page }) => {

          testReportTestIT("Вкладка '--' -> 'Название скрыто'", "Свитч '3', кейс #02", "02");

          let switchIncludedExpected = "MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary css-fayp9u";
          await page.getByLabel("Скрыто").uncheck();
          const classElementSwitch = await page.getByTestId(switch_postobrabotka);
          await comparisonByClass(page, classElementSwitch, switchIncludedExpected);
        });

        test("Активация свитча (Свитч 3)", async ({ page }) => {

          testReportTestIT("Вкладка '--' -> 'Название скрыто'", "Свитч '3', кейс #02", "02");

          let switchIncludedExpected = "MuiButtonBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-checked PrivateSwitchBase-root MuiSwitch-switchBase MuiSwitch-colorPrimary Mui-checked Mui-checked css-fayp9u";
          await page.getByLabel("Скрыто").uncheck();
          await page.getByLabel("Скрыто").check();
          const classElementSwitch = await page.getByTestId(switch_postobrabotka);
          await comparisonByClass(page, classElementSwitch, switchIncludedExpected);
        });
      });
    });




    test.describe("Автокомплиты", () => {
      test.describe("Автокомплит '4', кейс #03", () => {
        test.beforeEach(async ({ page }) => {
          await page.getByLabel("Скрыто").check();
        });

       
        //Массив ["вводимое значение", "ожидаемый рез-т"]
        let valuesToCheck = [
          ["ОЛРПЫУЫУЫВААВП", "ОЛРПЫУЫУЫВААВП"],
          ["двруцпвпуавп", "двруцпвпуавп"],
          ["ворыолврУВКВАПР", "ворыолврУВКВАПР"],
          ["UIYHUYFDXCF", "UIYHUYFDXCF"],
          ["klsdljskdhjd", "klsdljskdhjd"],
          ["hdbnsgFGFGDFGH", "hdbnsgFGFGDFGH"],
          ["!'()*+,-./:;<=>?@[]$%&^_`{|}~", "!'()*+,-./:;<=>?@[]$%&^_`{|}~"],
          ["0123456789", "0123456789"],
          ["🙂🙂🙂🙂🙂🙂🙂🙂🙂🙂🙂", "🙂🙂🙂🙂🙂🙂🙂🙂🙂🙂🙂"], 
          ["00000000000000000000", "00000000000000000000"],
          ["          ", "          "],
          ["    вавав", "    вавав"],
          ["UFO Searcher V124", "UFO Searcher V124"],
          ["UFO Searcher V124     ", "UFO Searcher V124     "],
        ];


        valuesToCheck.forEach((values) => {
          test(values[0] + " " + values[1] + " (4)", async ({ page }) => {

            testReportTestIT("Вкладка '--' -> 'Название скрыто'", "4', кейс #03", "03");

            const locator = await page.getByTestId(numberNeuralNetwork);
            await inputValue(page, locator, values[0], values[1]);
          });
        });


        test("CTRL+C (4)", async ({ page }) => {

          testReportTestIT("Вкладка '--' -> 'Название скрыто'", "4', кейс #03", "03");

          const locator = await page.getByTestId(numberNeuralNetwork);
          const field_Start = await page.getByRole(neuralNetworkConfidenceFactorGetByRole, { name: neuralNetworkConfidenceFactorName });
          await ctrl_Without_defocus(page, locator, field_Start, "10", "10");
        });


        test("CTRL+V (4)", async ({ page }) => {

          testReportTestIT("Вкладка '--' -> 'Название скрыто'", "4', кейс #03", "03");

          const locator = await page.getByRole(neuralNetworkConfidenceFactorGetByRole, { name: neuralNetworkConfidenceFactorName });
          const field_Start = await page.getByTestId(numberNeuralNetwork);
          await ctrl_Without_defocus(page, locator, field_Start, "5", "5");
        });


        test("CTRL+V с пробелами перед значением (4)", async ({ page }) => {

          testReportTestIT("Вкладка '--' -> 'Название скрыто'", "4', кейс #03", "03");

          const locator = await page.getByTestId(numberNeuralNetwork);
          const field_Start = await page.getByTestId(numberNeuralNetwork);
          await ctrl_Without_defocus(page, locator, field_Start, "     UFV124", "     UFV124");
        });

        test("CTRL+V с пробелами в середине значения (4)", async ({ page }) => {

          testReportTestIT("Вкладка '--' -> 'Название скрыто'", "4', кейс #03", "03");

          const locator = await page.getByTestId(numberNeuralNetwork);
          const field_Start = await page.getByTestId(numberNeuralNetwork);
          await ctrl_Without_defocus(page, locator, field_Start, "UFV   124", "UFV   124");
        });


        test("CTRL+V с пробелами после значения (4)", async ({ page }) => {

          testReportTestIT("Вкладка '--' -> 'Название скрыто'", "4', кейс #03", "03");

          const locator = await page.getByTestId(numberNeuralNetwork);
          const field_Start = await page.getByTestId(numberNeuralNetwork);
          await ctrl_Without_defocus(page, locator, field_Start, "UFV124       ", "UFV124       ");
          });
        });
      });
    });
  });
});
