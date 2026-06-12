import { test, expect } from '../src/fixtures/apiFixtures';
import { validateSchema } from '../src/utils/schemaValidator';
import { validBooking } from '../src/data/bookingData';
import type { CreateBookingResponse } from '../src/models/Booking';

test.describe('Create Booking — POST /booking', () => {
  test('valid payload returns 200 with created booking', async ({ bookingApi }) => {
    const payload = validBooking();
    const { response, body } = await bookingApi.createBooking(payload);

    expect(response.status()).toBe(200);

    // Schema validation
    validateSchema('createBooking', body);

    const created = body as CreateBookingResponse;
    expect(created.bookingid).toBeGreaterThan(0);
    expect(created.booking.firstname).toBe(payload.firstname);
    expect(created.booking.lastname).toBe(payload.lastname);
    expect(created.booking.totalprice).toBe(payload.totalprice);
    expect(created.booking.depositpaid).toBe(payload.depositpaid);
    expect(created.booking.additionalneeds).toBe(payload.additionalneeds);
  });

  test('booking dates are persisted correctly', async ({ bookingApi }) => {
    const payload = validBooking();
    const { response, body } = await bookingApi.createBooking(payload);

    expect(response.status()).toBe(200);

    const created = body as CreateBookingResponse;
    expect(created.booking.bookingdates.checkin).toBe(payload.bookingdates.checkin);
    expect(created.booking.bookingdates.checkout).toBe(payload.bookingdates.checkout);
  });
});
