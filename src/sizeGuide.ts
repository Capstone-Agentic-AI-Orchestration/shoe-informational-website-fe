export type ShoeSizeRow = {
  usMen: string;
  usWomen: string;
  eu: string;
  uk: string;
  cm: number;
};

export const sizeRows: ShoeSizeRow[] = [
  { usMen: '4', usWomen: '5.5', eu: '36', uk: '3', cm: 22 },
  { usMen: '4.5', usWomen: '6', eu: '37', uk: '3.5', cm: 22.5 },
  { usMen: '5', usWomen: '6.5', eu: '38', uk: '4', cm: 23 },
  { usMen: '6', usWomen: '7.5', eu: '39', uk: '5', cm: 24 },
  { usMen: '6.5', usWomen: '8', eu: '40', uk: '5.5', cm: 24.5 },
  { usMen: '7', usWomen: '8.5', eu: '41', uk: '6', cm: 25 },
  { usMen: '8', usWomen: '9.5', eu: '42', uk: '7', cm: 26 },
  { usMen: '8.5', usWomen: '10', eu: '43', uk: '7.5', cm: 26.5 },
  { usMen: '9', usWomen: '10.5', eu: '44', uk: '8', cm: 27 },
  { usMen: '10', usWomen: '11.5', eu: '45', uk: '9', cm: 28 },
  { usMen: '10.5', usWomen: '12', eu: '46', uk: '9.5', cm: 28.5 },
  { usMen: '11', usWomen: '12.5', eu: '47', uk: '10', cm: 29 },
  { usMen: '12', usWomen: '13.5', eu: '48', uk: '11', cm: 30 },
];

export type SizeLookup =
  | { status: 'supported'; row: ShoeSizeRow }
  | { status: 'below-range' | 'above-range'; row: null };

export function lookupFootLength(lengthCm: number): SizeLookup {
  if (!Number.isFinite(lengthCm) || lengthCm < sizeRows[0].cm) {
    return { status: 'below-range', row: null };
  }
  const last = sizeRows[sizeRows.length - 1];
  if (lengthCm > last.cm) return { status: 'above-range', row: null };

  const row = sizeRows.reduce((closest, candidate) =>
    Math.abs(candidate.cm - lengthCm) < Math.abs(closest.cm - lengthCm) ? candidate : closest,
  );
  return { status: 'supported', row };
}
