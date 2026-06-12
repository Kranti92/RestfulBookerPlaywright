import type { APIRequestContext } from '@playwright/test';
import type { Booking, BookingId, CreateBookingResponse } from '../models/Booking';

export class BookingApi {
  constructor(private readonly request: APIRequestContext) {}

  // GET /booking — returns all booking IDs with optional filters
  async getAllBookingIds(filters?: { firstname?: string; lastname?: string; checkin?: string; checkout?: string }) {
    const response = await this.request.get('/booking', { params: filters ?? {} });
    const body: BookingId[] = await response.json();
    return { response, body };
  }

  // GET /booking/:id
  async getBookingById(id: number) {
    const response = await this.request.get(`/booking/${id}`);
    const body: Booking | string = response.ok() ? await response.json() : await response.text();
    return { response, body };
  }

  // POST /booking
  async createBooking(payload: Booking) {
    const response = await this.request.post('/booking', { data: payload });
    const body: CreateBookingResponse = await response.json();
    return { response, body };
  }

  // PUT /booking/:id — full update, requires auth
  async updateBooking(id: number, payload: Booking, token: string) {
    const response = await this.request.put(`/booking/${id}`, {
      data: payload,
      headers: { Cookie: `token=${token}` },
    });
    const body: Booking | string = response.ok() ? await response.json() : await response.text();
    return { response, body };
  }

  // PUT /booking/:id — full update via Basic Auth
  async updateBookingBasicAuth(id: number, payload: Booking) {
    const response = await this.request.put(`/booking/${id}`, {
      data: payload,
      headers: { Authorization: 'Basic YWRtaW46cGFzc3dvcmQxMjM=' },
    });
    const body: Booking | string = response.ok() ? await response.json() : await response.text();
    return { response, body };
  }

  // PATCH /booking/:id — partial update, requires auth
  async partialUpdateBooking(id: number, payload: Partial<Booking>, token: string) {
    const response = await this.request.patch(`/booking/${id}`, {
      data: payload,
      headers: { Cookie: `token=${token}` },
    });
    const body: Partial<Booking> | string = response.ok() ? await response.json() : await response.text();
    return { response, body };
  }

  // DELETE /booking/:id — requires auth
  async deleteBooking(id: number, token: string) {
    const response = await this.request.delete(`/booking/${id}`, {
      headers: { Cookie: `token=${token}` },
    });
    return { response };
  }

  // DELETE /booking/:id — via Basic Auth
  async deleteBookingBasicAuth(id: number) {
    const response = await this.request.delete(`/booking/${id}`, {
      headers: { Authorization: 'Basic YWRtaW46cGFzc3dvcmQxMjM=' },
    });
    return { response };
  }

  // DELETE /booking/:id — no auth (should return 403)
  async deleteBookingNoAuth(id: number) {
    const response = await this.request.delete(`/booking/${id}`);
    return { response };
  }
}
