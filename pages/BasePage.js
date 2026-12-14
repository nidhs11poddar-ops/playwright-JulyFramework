import {test} from '@playwright/test'

export class BasePage{
     /**
    * @param {import('@playwright/test').Page} page
    */

    

     constructor(page)
     {
        this.page=page;
     }
  /**
   * @param {import('@playwright/test').Locator} selector
   * @param {string} text
   */
     async type(selector, text)
     {
        await selector.fill(text);

     }
        /**
   * @param {import('@playwright/test').Locator} selector
   
   */
     async click(selector){
        await selector.click();
     }

     async loadPage(url)
     {
        await this.page.goto(url);
     }

      /**
   * @param {import('@playwright/test').Locator} selector
   
   */
     async uploadFile(selector, filepath){
        await selector.setInputFiles(filepath)
     }

       /**
   * @param {import('@playwright/test').Locator} selector
   
   */
  async getText(selector)
  {
     return await selector.textContent();
  }


}