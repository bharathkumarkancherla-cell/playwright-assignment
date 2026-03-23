const { test, expect } = require('@playwright/test');
const { CREDENTIALS } = require('../utils/credentials');
const fs = require('fs');

test('Book Store Login', async ({ page }) => {

  // 1. Navigate to DemoQA
  await page.goto('https://demoqa.com/');
  await page.click('//div[contains(@class,"card-body")]//h5[contains(text(),"Book Store Application")]');
  await page.click('//button[@id="login"]');

  // 2. Login
  await page.locator('#userName').fill(CREDENTIALS.username);
  await page.locator('#password').fill(CREDENTIALS.password);
  await page.click('#login');

  // 3. Validate username & logout button
  await page.waitForSelector('#userName-value');
  const displayedUser = await page.textContent('#userName-value');

  if (displayedUser.trim() !== CREDENTIALS.username){
    console.log('Username validation failed');
  } else {
    console.log('Username validated');
  }
  const logoutVisible = await page.isVisible('#submit');
  console.log(logoutVisible ? 'Logout button visible' : 'Logout not visible');

  // 4. Navigate to Book Store
  await page.click('#searchBox');

  // 5. Search for book
  await page.click('#gotoStore');
  const searchBook = 'Learning JavaScript Design Patterns';
  await page.fill('#searchBox', searchBook);

  // 6. Validate search result
  await page.waitForSelector('//span[contains(@id,"see-book")]//a[contains(text(),"Learning JavaScript Design Patterns")]');
  const bookTitle = await page.textContent('//span[contains(@id,"see-book")]//a[contains(text(),"Learning JavaScript Design Patterns")]');

  if (bookTitle.includes(searchBook)) {
    console.log(' Book found in search results');
  } else {
    console.log('Book not found');
  }

    // 7. Extract details
  const title = await page.textContent('//a[contains(text(),"Learning JavaScript Design Patterns")]');
  const author = await page.textContent('//tr[.//a[contains(text(),"Learning JavaScript Design Patterns")]]//td[3]');
  const publisher = await page.textContent('//tr[.//a[contains(text(),"Learning JavaScript Design Patterns")]]//td[4]');

  const output = `Title: ${title}\nAuthor: ${author}\nPublisher: ${publisher}`;

  // 8. Write to file
  fs.writeFileSync('book_details.txt', output);
  console.log('Book details saved to book_details.txt');

  // 9. Logout
  await page.click('#submit');
});