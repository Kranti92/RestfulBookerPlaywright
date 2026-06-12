import { test, expect } from '../src/fixtures/apiFixtures';
import { validBooking, updatedBooking, partialBooking } from '../src/data/bookingData';
import type { Booking, CreateBookingResponse } from '../src/models/Booking';

// Creates a booking before each describe block that needs one
async function createTestBooking(bookingApi: import('../src/api/BookingApi').BookingApi): Promise<number> {
  const { response, body } = await bookingApi.createBooking(validBooking());
  if (!response.ok()) throw new Error(`Pre-condition failed: could not create booking (${response.status()})`);
  return (body as CreateBookingResponse).bookingid;
}

test.describe('Update Booking — PUT /booking/:id', () => {
  test('full update with cookie token returns 200 and updated fields', async ({ bookingApi, authToken }) => {
    const id = await createTestBooking(bookingApi);
    const payload = updatedBooking();

    const { response, body } = await bookingApi.updateBooking(id, payload, authToken);

    expect(response.status()).toBe(200);

    const updated = body as Booking;
    expect(updated.firstname).toBe(payload.firstname);
    expect(updated.lastname).toBe(payload.lastname);
    expect(updated.totalprice).toBe(payload.totalprice);
    expect(updated.depositpaid).toBe(payload.depositpaid);
    expect(updated.bookingdates.checkin).toBe(payload.bookingdates.checkin);
    expect(updated.bookingdates.checkout).toBe(payload.bookingdates.checkout);
  });

  test('full update with Basic Auth returns 200', async ({ bookingApi, authToken }) => {
    const id = await createTestBooking(bookingApi);
    const payload = updatedBooking();

    const { response, body } = await bookingApi.updateBookingBasicAuth(id, payload);

    expect(response.status()).toBe(200);
    expect((body as Booking).firstname).toBe(payload.firstname);
  });

  test('update without auth returns 403', async ({ bookingApi }) => {
    const id = await createTestBooking(bookingApi);

    // Manually send PUT with no auth header
    const { response } = await bookingApi.updateBooking(id, updatedBooking(), 'invalid_token');

    expect(response.status()).toBe(403);
  });
});

test.describe('Partial Update Booking — PATCH /booking/:id', () => {
  test('partial update with cookie token returns 200 and updates only sent fields', async ({ bookingApi, authToken }) => {
    const id = await createTestBooking(bookingApi);
    const payload = partialBooking();

    const { response, body } = await bookingApi.partialUpdateBooking(id, payload, authToken);

    expect(response.status()).toBe(200);

    const updated = body as Partial<Booking>;
    expect(updated.firstname).toBe(payload.firstname);
    expect(updated.lastname).toBe(payload.lastname);
  });
});
