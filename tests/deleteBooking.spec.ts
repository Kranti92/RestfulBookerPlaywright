import { test, expect } from '../src/fixtures/apiFixtures';
import { validBooking } from '../src/data/bookingData';
import type { CreateBookingResponse } from '../src/models/Booking';

async function createTestBooking(bookingApi: import('../src/api/BookingApi').BookingApi): Promise<number> {
  const { response, body } = await bookingApi.createBooking(validBooking());
  if (!response.ok()) throw new Error(`Pre-condition failed: could not create booking (${response.status()})`);
  return (body as CreateBookingResponse).bookingid;
}

test.describe('Delete Booking — DELETE /booking/:id', () => {
  test('delete with cookie token returns 201 and booking no longer exists', async ({ bookingApi, authToken }) => {
    const id = await createTestBooking(bookingApi);

    const { response } = await bookingApi.deleteBooking(id, authToken);
    expect(response.status()).toBe(201);

    // Verify booking is gone
    const { response: getResponse } = await bookingApi.getBookingById(id);
    expect(getResponse.status()).toBe(404);
  });

  test('delete with Basic Auth returns 201', async ({ bookingApi }) => {
    const id = await createTestBooking(bookingApi);

    const { response } = await bookingApi.deleteBookingBasicAuth(id);
    expect(response.status()).toBe(201);
  });

  test('delete without auth returns 403', async ({ bookingApi }) => {
    const id = await createTestBooking(bookingApi);

    const { response } = await bookingApi.deleteBookingNoAuth(id);
    expect(response.status()).toBe(403);
  });
});
