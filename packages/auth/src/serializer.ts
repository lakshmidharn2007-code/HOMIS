export function sanitizeRecord<T extends Record<string, unknown>>(record: T, fields: string[]): Partial<T> {
  if (fields.includes("*")) {
    return record;
  }

  return Object.fromEntries(
    Object.entries(record).filter(([key]) => fields.includes(key))
  ) as Partial<T>;
}

export function sanitizeRecords<T extends Record<string, unknown>>(records: T[], fields: string[]): Partial<T>[] {
  return records.map((record) => sanitizeRecord(record, fields));
}

