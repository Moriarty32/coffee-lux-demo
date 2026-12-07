import legal from './data/legal.json' with { type: 'json' };
export { legal };
export const legalRoutes = {
  privacy: 'politika-konfidencialnosti/',
  consent: 'soglasie-na-obrabotku-personalnyh-dannyh/',
  storage: 'cookies/',
  terms: 'pravovaya-informatsiya/',
};
const text = v => typeof v === 'string' && v.trim();
export const legalReady = legal.status === 'approved' &&
  ['name','inn','registrationNumber','address','privacyEmail','requestAddress'].every(k => text(legal.operator[k])) &&
  Boolean(text(legal.approvedBy) && text(legal.approvedAt) && text(legal.productionUrl) &&
  text(legal.retentionSchedule) && text(legal.processingLocation) && legal.backendConsentAuditConfirmed);
