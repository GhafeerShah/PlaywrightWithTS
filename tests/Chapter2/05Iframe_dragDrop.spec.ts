import { test, expect } from "@playwright/test";

test("Iframe, drag and drop actions", async ({ page }) => {
  await page.goto("https://jqueryui.com/droppable/");

  //selecting the iframe and storing in a variable
  const iframe = page.frameLocator('[class="demo-frame"]');

  //selecting the drag and drop elements and storing in variables
  // In order to perform drag and drop, we have to pass the iframe locator before them in order to identify the elements within the iframe
  const dragableElement = iframe.locator('[id="draggable"]');
  const dropableElement = iframe.locator('[id="droppable"]');

  await dragableElement.dragTo(dropableElement);
});
