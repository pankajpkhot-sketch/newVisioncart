
import {test, chromium, expect} from "@playwright/test";
import { Product } from "../page/Product";


test("Enter all product price",async()=>{
    const browser = await chromium.launch({headless:false});
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://react-shopping-cart-67954.firebaseapp.com")
    await page.waitForTimeout(3000);

   const objProduct = new Product(page);

   const value1= await objProduct.findAllProducts();
   console.log(value1);
   //await page.waitForTimeout(3000);

    await objProduct.addProductUsingPrice("$13.25");
    await page.waitForTimeout(3000);

    await objProduct.addProductUsingPrice("$10.90");
    await page.waitForTimeout(3000);

    await objProduct.addProductUsingPrice("$49.00");
    await page.waitForTimeout(3000);
    
//https://github.com/pankajpkhot-sketch/newVisioncart.git
//    const valueOfProduct =  await objProduct.allProductPrice();
//    console.log(valueOfProduct);

//    const ProductNameDetails = await objProduct.allProductName();
//    console.log(ProductNameDetails);

//    const exatctPrice = await objProduct.displayOnlyProductPrice();
//    console.log(exatctPrice);
//    expect(exatctPrice).toContain("$10.90");

//    let actualValue=[
//    '$10.90', '$13.25',
//   '$25.90',  '$29.45',
//   '$10.90',  '$9.00',
//   '$14.00',  '$10.90',
//   '$14.90',  '$14.90',
//   '$10.90',  '$49.90',
//   '$22.50',  '$18.70',
//   '$134.90', '$49.00'
// ]
//      expect(exatctPrice[1]).toBe("$13.25");

//    expect(exatctPrice[0]).toEqual("$10.90");

//    await page.waitForTimeout(3000);
//    // await objProduct.clickAddToCart("Cropped Stay Groovy off white");

    await page.waitForTimeout(3000);
 })
