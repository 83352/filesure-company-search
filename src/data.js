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

// Other short forms people use.
export const STATE_ALIASES = { ts: 'Telangana', bengal: 'West Bengal' };

// Best first: this is also the order used between equally good name matches.
export const STATUSES = ['Active', 'Under Liquidation', 'Amalgamated', 'Strike Off'];

// The list has no cities, so a typed city is answered with its state.
export const CITY_STATES = {
  'navi mumbai': 'Maharashtra', mumbai: 'Maharashtra', bombay: 'Maharashtra', pune: 'Maharashtra', nagpur: 'Maharashtra',
  thane: 'Maharashtra', nashik: 'Maharashtra', aurangabad: 'Maharashtra',
  bengaluru: 'Karnataka', bangalore: 'Karnataka', mysuru: 'Karnataka', mysore: 'Karnataka', mangaluru: 'Karnataka',
  mangalore: 'Karnataka', hubballi: 'Karnataka', hubli: 'Karnataka',
  chennai: 'Tamil Nadu', madras: 'Tamil Nadu', coimbatore: 'Tamil Nadu', madurai: 'Tamil Nadu', salem: 'Tamil Nadu',
  tiruppur: 'Tamil Nadu', tiruchirappalli: 'Tamil Nadu',
  hyderabad: 'Telangana', secunderabad: 'Telangana', warangal: 'Telangana',
  kochi: 'Kerala', cochin: 'Kerala', thiruvananthapuram: 'Kerala', trivandrum: 'Kerala', kozhikode: 'Kerala',
  calicut: 'Kerala', thrissur: 'Kerala',
  ahmedabad: 'Gujarat', surat: 'Gujarat', vadodara: 'Gujarat', baroda: 'Gujarat', rajkot: 'Gujarat', gandhinagar: 'Gujarat',
  jaipur: 'Rajasthan', jodhpur: 'Rajasthan', udaipur: 'Rajasthan', kota: 'Rajasthan', ajmer: 'Rajasthan',
  lucknow: 'Uttar Pradesh', kanpur: 'Uttar Pradesh', 'greater noida': 'Uttar Pradesh', noida: 'Uttar Pradesh',
  ghaziabad: 'Uttar Pradesh', agra: 'Uttar Pradesh', varanasi: 'Uttar Pradesh', prayagraj: 'Uttar Pradesh', meerut: 'Uttar Pradesh',
  kolkata: 'West Bengal', calcutta: 'West Bengal', howrah: 'West Bengal', siliguri: 'West Bengal', durgapur: 'West Bengal',
};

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
