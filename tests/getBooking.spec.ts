import { test, expect } from '../src/fixtures/apiFixtures';
import { validateSchema } from '../src/utils/schemaValidator';
import type { Booking } from '../src/models/Booking';

test.describe('Get Booking — GET /booking', () => {
  test('returns all booking IDs as non-empty array', async ({ bookingApi }) => {
    const { response, body } = await bookingApi.getAllBookingIds();

    expect(response.status()).toBe(200);
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toHaveProperty('bookingid');
  });

  test('filter by firstname returns matching results', async ({ bookingApi }) => {
    const { response, body } = await bookingApi.getAllBookingIds({ firstname: 'James' });

    expect(response.status()).toBe(200);
    expect(Array.isArray(body)).toBe(true);
  });

  test('filter by checkin date returns valid response', async ({ bookingApi }) => {
    const { response, body } = await bookingApi.getAllBookingIds({ checkin: '2024-01-01' });

    expect(response.status()).toBe(200);
    expect(Array.isArray(body)).toBe(true);
  });
});

test.describe('Get Booking — GET /booking/:id', () => {
  test('valid ID returns booking with correct schema and fields', async ({ bookingApi }) => {
    // Fetch a real booking ID first
    const { body: ids } = await bookingApi.getAllBookingIds();
    const id = ids[0].bookingid;

    const { response, body } = await bookingApi.getBookingById(id);

    expect(response.status()).toBe(200);

    // Schema validation
    validateSchema('getBooking', body);

    const booking = body as Booking;
    expect(typeof booking.firstname).toBe('string');
    expect(typeof booking.lastname).toBe('string');
    expect(typeof booking.totalprice).toBe('number');
    expect(typeof booking.depositpaid).toBe('boolean');
    expect(booking.bookingdates).toHaveProperty('checkin');
    expect(booking.bookingdates).toHaveProperty('checkout');
  });

  test('non-existent ID returns 404', async ({ bookingApi }) => {
    const { response } = await bookingApi.getBookingById(999999);
    expect(response.status()).toBe(404);
  });
});
