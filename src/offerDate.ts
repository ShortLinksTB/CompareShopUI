const HAS_TIME_ZONE = /(?:z|[+-]\d{2}:?\d{2})$/i;

export function parseOfferUpdatedAt(value: string): Date {
  const timestamp = HAS_TIME_ZONE.test(value) ? value : `${value}Z`;
  return new Date(timestamp);
}
