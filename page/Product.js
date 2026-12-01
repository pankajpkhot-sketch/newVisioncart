import { BasePage } from "./BasePage.js";

export class Product extends BasePage
{
    constructor(page)
    {
        super(page);

        this.ProductPrice = page.locator("//div[@tabindex= '1']");
        this.ProductName = page.locator("//div[@tabindex= '1']/child::div/following-sibling::p");
        this.OnlyProductPrice = page.locator("//div[@tabindex= '1']/child::div/following-sibling::div/child::p[1]");


        this.allProducts = page.locator("//div[@tabindex= '1']");
        this.closeCart = page.locator("//span[text()='X']");


    }

    async allProductPrice()
    {
        const  AllProductdetails = await this.ProductPrice.allTextContents();
        console.log(AllProductdetails);
         const price=[];
         const title="";

         for(let productValue of AllProductdetails)
        {
            let AllProductPrice = productValue.match(/\$\d+\.\d{2}/);

            //console.log(AllProductPrice);

             price.push(AllProductPrice[0]);

        }
        return price;
    }
    async allProductName()
    {
        return await this.ProductName.allTextContents();

    }
    async displayOnlyProductPrice()
    {
        return await this.OnlyProductPrice.allTextContents();
    }

    

    async findAllProducts()
    {
        const allProduct = await this.allProducts;
        const productCount = await allProduct.count();
        let productsArry=[];

        for(let i=0; i<productCount; i++)
        {
            const oneProduct = await allProduct.nth(i);

            const title = await oneProduct.locator('p').nth(0).innerText();
            const price = await oneProduct.locator('p').nth(1).innerText();

            productsArry.push([title +" : "+ price]);
            
        }
        return productsArry;
     }
     async addProductUsingPrice(price)
     {
        const allProduct1 = await this.allProducts;

        const oneProductPrice = await allProduct1.filter({hasText: price}).first();

        await oneProductPrice.getByRole('button',{name: 'Add to cart'}).click();

        await this.closeCart.click();
     }
}