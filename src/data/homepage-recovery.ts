// Set individual approvals only after the owner confirms the underlying facts.
// The review source currently contains sample testimonials and must be verified
// or replaced with genuine, approved data before enabling reviews.
export const homepageApprovals = {
  reviews: false,
  pricing: false,
  freeReplacementEstimates: false,
  email: false,
  address: false,
  emergencyHours: false,
  licensedAndInsured: false,
  sameDay: false,
  itemizedInvoices: false,
  writtenPricingStatistic: false,
  heatPumpRepair: false,
  heatPumpInstallation: false,
  tanklessBrands: false,
  nearbyCities: false,
};

export type HomepageClaims = typeof homepageApprovals;

export const recoveryPrices = {
  typicalRepair: '$150–$700',
  diagnostic: '$80–$160',
  pilot: '$150–$350',
  element: '$180–$450',
  gasValve: '$300–$700',
  reliefValve: '$150–$300',
  flush: '$120–$250',
  anodeRod: '$150–$300',
  descaling: '$200–$450',
  replacement: '$1,400–$3,600',
};

export const originalTanklessBrands = 'Rinnai, Navien, Noritz, and Rheem';
