import Ajv, { type ValidateFunction } from 'ajv';
import addFormats from 'ajv-formats';
import * as createBookingSchema from '../schemas/createBookingSchema.json';
import * as getBookingSchema from '../schemas/getBookingSchema.json';

const ajv = new Ajv({ allErrors: true });
addFormats(ajv);

const validators: Record<string, ValidateFunction> = {
  createBooking: ajv.compile(createBookingSchema),
  getBooking:    ajv.compile(getBookingSchema),
};

export function validateSchema(schemaName: keyof typeof validators, data: unknown): void {
  const validate = validators[schemaName];
  if (!validate) {
    throw new Error(`Schema "${schemaName}" not registered`);
  }

  const valid = validate(data);
  if (!valid) {
    const errors = ajv.errorsText(validate.errors, { separator: '\n  ' });
    throw new Error(`Schema validation failed for "${schemaName}":\n  ${errors}`);
  }
}
