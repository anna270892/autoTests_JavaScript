// @ts-check

const { expect } = require("@playwright/test");
const { testit } = require("testit-adapter-playwright");

function testReportTestIT(nameSpace, className, workITemIds) {
      testit.namespace(nameSpace); //секция для TestIT
      testit.classname(className); //подсекция для TestIT
      testit.workItemIds([workITemIds]); // привязать автотест к тест-кейсу в TestIT
}

function testReportTestITWithoutTestCase(nameSpace, className) {
      testit.namespace(nameSpace); //секция для TestIT
      testit.classname(className); //подсекция для TestIT
}

module.exports = {
    testReportTestIT,
    testReportTestITWithoutTestCase,
  };