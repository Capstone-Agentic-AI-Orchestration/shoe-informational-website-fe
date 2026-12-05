import { lookupFootLength, sizeRows } from '../../src/sizeGuide';

describe('local shoe size guide', () => {
  it('returns a consistent conversion row for each supported foot length', () => {
    const result = lookupFootLength(25);
    expect(result).toEqual({ status: 'supported', row: { usMen: '7', usWomen: '8.5', eu: '41', uk: '6', cm: 25 } });
    expect(sizeRows[0]).toEqual({ usMen: '4', usWomen: '5.5', eu: '36', uk: '3', cm: 22 });
    expect(sizeRows[sizeRows.length - 1]).toEqual({ usMen: '12', usWomen: '13.5', eu: '48', uk: '11', cm: 30 });
  });

  it('includes both supported boundaries and rejects lengths outside without a row', () => {
    expect(lookupFootLength(22)).toEqual({ status: 'supported', row: sizeRows[0] });
    expect(lookupFootLength(30)).toEqual({ status: 'supported', row: sizeRows[sizeRows.length - 1] });
    expect(lookupFootLength(21.9)).toEqual({ status: 'below-range', row: null });
    expect(lookupFootLength(30.1)).toEqual({ status: 'above-range', row: null });
  });

  it('maps intermediate values to the nearest documented conversion', () => {
    expect(lookupFootLength(24.2)).toEqual({ status: 'supported', row: sizeRows[3] });
  });

  it('rejects non-finite input as unsupported', () => {
    expect(lookupFootLength(Number.NaN)).toEqual({ status: 'below-range', row: null });
  });
});
