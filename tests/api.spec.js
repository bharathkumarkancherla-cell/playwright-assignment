const { test, expect } = require('@playwright/test');

test.describe.serial('ReqRes API Tests', () => { 

  let apiContext;
  let createdUser;

  test.beforeAll(async ({ playwright }) => {
    apiContext = await playwright.request.newContext({
      baseURL: 'https://reqres.in/api/',
      extraHTTPHeaders: {
        'x-api-key': 'reqres_28abfea1e3eb49209eaabfcf02bfb923'
      }
    });
  });

  test.afterAll(async () => {
    await apiContext.dispose();
  });

  test('1. Create User', async () => {
    const response = await apiContext.post('users', {
      data: {
        name: 'Bharath',
        job: 'QA Engineer'
      }
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body.name).toBe('Bharath');
    expect(body.job).toBe('QA Engineer');
    expect(body.id).toBeTruthy();

    createdUser = body;

    console.log('User created with ID :', createdUser.id);
    console.log('   Name                 :', createdUser.name);
    console.log('   Job                  :', createdUser.job);
    console.log('   CreatedAt            :', createdUser.createdAt);
  });

  test('2. Get User Details', async () => {

    // Validate stored data from Test 1
    expect(createdUser).toBeTruthy();
    expect(createdUser.id).toBeTruthy();
    expect(createdUser.name).toBe('Bharath');
    expect(createdUser.job).toBe('QA Engineer');
    expect(createdUser.createdAt).toBeTruthy();

    console.log('Validated created user ID   :', createdUser.id);
    console.log('   Name                        :', createdUser.name);
    console.log('   Job                         :', createdUser.job);

    //Also fetch a real pre-seeded user
    const response = await apiContext.get('users/2');
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.data).toHaveProperty('id', 2);
    expect(body.data).toHaveProperty('email');

    console.log('Fetched pre-seeded user      :', body.data.email);
  });

  test('3. Update User', async () => {
    const response = await apiContext.put(`users/${createdUser?.id ?? 2}`, {
      data: {
        name: 'Ravi Updated',
        job: 'Senior QA Engineer'
      }
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.name).toBe('Ravi Updated');
    expect(body.job).toBe('Senior QA Engineer');
    expect(body.updatedAt).toBeTruthy();

    console.log('User updated successfully');
    console.log('   Name      :', body.name);
    console.log('   Job       :', body.job);
    console.log('   UpdatedAt :', body.updatedAt);
  });

});