import { BasePage } from "./BasePage.js";

export class AddToCard extends BasePage
{
    constructor(page)
    {
        super(page);

        this.item1 = page.locator("//p[text()='Cropped Stay Groovy off white']/following-sibling::button");

    }
    async addItem1InCard()
    {
        await this.click(this.item1);
    }
}