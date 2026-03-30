import { test, expect } from "@playwright/test";

const credentials = { username: "admin", password: "password123" };

let token = "";
let bookingId = 0;

const bookingData = {
  firstname: "Pedro",
  lastname: "Gondim",
  totalprice: 4500,
  depositpaid: true,
  bookingdates: {
    checkin: "2025-06-01",
    checkout: "2025-06-10",
  },
  additionalneeds: "QA",
};

const updatedCheckout = "2025-06-15";

test.describe.serial("Restful Booker API E2E", () => {
  test("1 - Authentication: generate auth token", async ({ request }) => {
    const response = await request.post("/auth", { data: credentials });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty("token");
    expect(typeof body.token).toBe("string");

    token = body.token;
  });

  test("2 - Create Booking", async ({ request }) => {
    const response = await request.post("/booking", { data: bookingData });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toHaveProperty("bookingid");
    expect(typeof body.bookingid).toBe("number");

    expect(body.booking).toMatchObject(bookingData);

    bookingId = body.bookingid;
  });

  test("3 - Read Booking by ID", async ({ request }) => {
    const response = await request.get(`/booking/${bookingId}`, {
      headers: { Accept: "application/json" },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.firstname).toBe(bookingData.firstname);
    expect(body.lastname).toBe(bookingData.lastname);
    expect(body.totalprice).toBe(bookingData.totalprice);
    expect(body.depositpaid).toBe(bookingData.depositpaid);
    expect(body.bookingdates.checkin).toBe(bookingData.bookingdates.checkin);
    expect(body.bookingdates.checkout).toBe(bookingData.bookingdates.checkout);
    expect(body.additionalneeds).toBe(bookingData.additionalneeds);
  });

  test("4 - Update Booking (change checkout date)", async ({ request }) => {
    const updatedData = {
      ...bookingData,
      bookingdates: {
        ...bookingData.bookingdates,
        checkout: updatedCheckout,
      },
    };

    const response = await request.put(`/booking/${bookingId}`, {
      headers: {
        Accept: "application/json",
        Cookie: `token=${token}`,
      },
      data: updatedData,
    });

    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.bookingdates.checkout).toBe(updatedCheckout);
    expect(body.firstname).toBe(bookingData.firstname);
    expect(body.lastname).toBe(bookingData.lastname);
  });

  test("5 - Delete Booking and verify 404", async ({ request }) => {
    const deleteResponse = await request.delete(`/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${token}`,
      },
    });

    expect(deleteResponse.status()).toBe(201);

    const getResponse = await request.get(`/booking/${bookingId}`, {
      headers: { Accept: "application/json" },
    });

    expect(getResponse.status()).toBe(404);
  });
});
