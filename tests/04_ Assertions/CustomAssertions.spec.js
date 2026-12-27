import { test, expect } from '@playwright/test';

const customExpect = expect.extend({

    toBeWithinRange(actual, min, max) {

        const pass = actual >= min && actual <= max;

        return {

            pass,

            message: () =>
                pass
                    ? `Expected ${actual} not to be within ${min} and ${max}`
                    : `Expected ${actual} to be within ${min} and ${max}`

        };

    }

});

test("Verify custom assertion for product price", async () => {

    const productPrice = 50000;

    customExpect(productPrice).toBeWithinRange(40000, 60000);

});