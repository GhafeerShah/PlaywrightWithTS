import { test, expect } from "@playwright/test";

import post_API_Request from "../../test-data/API_Requests/post_API_Request.json";

test.use({
  baseURL: process.env.BASE_API_URL,
});

test("Create POST API static request in playwright ", async ({ request }) => {
  // Create POST API Request
  const postAPIResponse = await request.post(`/booking`, {
    data: post_API_Request,
  });

  // Print JSON API response
  const jsonPOSTAPIResponse = await postAPIResponse.json();
  console.log(
    "POST API Response : " + JSON.stringify(jsonPOSTAPIResponse, null, 2),
  );

  // Validating api response
  expect(postAPIResponse.status()).toBe(200);
  expect(postAPIResponse.statusText()).toBe("OK");
  expect(postAPIResponse.headers()["content-type"]).toContain(
    "application/json",
  );

  // Validate propert/key names
  expect(jsonPOSTAPIResponse.booking).toHaveProperty("firstname");
  expect(jsonPOSTAPIResponse.booking).toHaveProperty("lastname");

  expect(jsonPOSTAPIResponse.booking.bookingdates).toHaveProperty("checkin");
  expect(jsonPOSTAPIResponse.booking.bookingdates).toHaveProperty("checkout");

  // Validate API response body
  expect(jsonPOSTAPIResponse.bookingid).toBeGreaterThan(0);
  expect(jsonPOSTAPIResponse.booking.firstname).toBe(
    "playwright typescript by testers talk",
  );
  expect(jsonPOSTAPIResponse.booking.lastname).toBe(
    "playwright javascript by testers talk",
  );

  expect(jsonPOSTAPIResponse.booking.bookingdates.checkin).toBe("2026-06-15");
  expect(jsonPOSTAPIResponse.booking.bookingdates.checkout).toBe("2026-06-17");
});
