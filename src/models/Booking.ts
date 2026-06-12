export interface BookingDates {
  checkin: string;   // format: CCYY-MM-DD
  checkout: string;  // format: CCYY-MM-DD
}

export interface Booking {
  firstname: string;
  lastname: string;
  totalprice: number;
  depositpaid: boolean;
  bookingdates: BookingDates;
  additionalneeds?: string;
}

export interface CreateBookingResponse {
  bookingid: number;
  booking: Booking;
}

export interface TokenRequest {
  username: string;
  password: string;
}

export interface TokenResponse {
  token?: string;
  reason?: string;
}

export interface BookingId {
  bookingid: number;
}
