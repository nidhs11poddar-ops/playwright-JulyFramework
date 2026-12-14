import {test,expect} from '@playwright/test'
import * as allure from 'allure-js-commons';

const log = (message) => allure.step(message, async () => {});

// we can use below in describe
//1. grouping (can have many tests inside describe)
//2. using hooks like beforeEach and afterEach to perform configs or tear down inside the describe for few tests
//3. tagging - can give tags to group the tests
//4. doing group settigns via 'use' line 10
//5. we can give annotations - ownwer, type, description inside the describe for the reports

    test.describe('Login Feature @Regression', {
  annotation: {
    type: 'issue',
    description: 'https://company.com',
  }}, ()=>{
        test.use({viewport:{width:375,height:667}});
        
        test.beforeEach(async ({page})=>{
        await page.goto("/login")
        console.log("inside before each loop")
        // await allure.step('page loaded', async () => {});// adds a simple text log in report
         //or use below if you have added line //const log = (message) => allure.step(message, async () => {});
         await log('page loaded and this is one line log in report');
        })

        test.afterEach(async({page})=>{
            console.log("inside after each loop")
        })
        test("test 1 ", async ({page})=>{
            console.log("inside test 1")
           
        })

        test("test 2 ", async ({page})=>{
            console.log("inside test 2")
           await page.goto("/login")
        })
    })
