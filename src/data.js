// Turns the company CSV into plain objects.

export const STATE_CODES = {
  Delhi: 'DL',
  Gujarat: 'GJ',
  Karnataka: 'KA',
  Kerala: 'KL',
  Maharashtra: 'MH',
  Rajasthan: 'RJ',
  'Tamil Nadu': 'TN',
  Telangana: 'TG',
  'Uttar Pradesh': 'UP',
  'West Bengal': 'WB',
};

// Best first: this is also the order used between equally good name matches.
export const STATUSES = ['Active', 'Under Liquidation', 'Amalgamated', 'Strike Off'];

const COLUMNS = 'company_number,name,old_name,state,incorporated,status,paid_up_capital_inr';

/** The list has no quoted cells, so splitting on commas is safe. Anything unexpected throws. */
export function parseCompanies(csv) {
  const [header, ...lines] = csv.replace(/^\uFEFF/, '').trim().split(/\r?\n/);
  if (header !== COLUMNS) throw new Error('The company list has unexpected columns.');
  return lines.map((line, i) => {
    const cells = line.split(',');
    if (cells.length !== 7) throw new Error(`Row ${i + 2} of the company list is malformed.`);
    const [number, name, oldName, state, incorporated, status, capital] = cells;
    return { number, name, oldName, state, incorporated, status, capital: Number(capital) };
  });
}
