import type { Booking } from '../models/Booking';

export const validBooking = (): Booking => ({
  firstname: 'James',
  lastname:  'Brown',
  totalprice: 150,
  depositpaid: true,
  bookingdates: {
    checkin:  '2025-01-01',
    checkout: '2025-01-10',
  },
  additionalneeds: 'Breakfast',
});

export const updatedBooking = (): Booking => ({
  firstname: 'UpdatedFirst',
  lastname:  'UpdatedLast',
  totalprice: 300,
  depositpaid: false,
  bookingdates: {
    checkin:  '2025-06-01',
    checkout: '2025-06-15',
  },
  additionalneeds: 'Lunch',
});

export const partialBooking = (): Partial<Booking> => ({
  firstname: 'PartialFirst',
  lastname:  'PartialLast',
});
