window.SITE = {
  lang: 'en',            // interface language, a key in core/i18n.js
  locale: 'en-GB',       // date format
  tz: 'Europe/London', units: 'mi',   // time zone for calendar entries
  homeCity: 'London',    // city not repeated on each card
  operator: '',   // who runs the site, shown on the About page
  contact: 'clubs@forefoot.org',    // email for claims, fixes and removals; the button appears once this is set
  key: 'dxr-dance',
  site: 'dance',   // which listings this site reads from the shared database
  supabaseUrl: 'https://pwlwndvcpsbqjlchvrrx.supabase.co',
  supabaseKey: 'sb_publishable_B1MlFVfEMZO0ZmSvtBLDNw_vgCNDvlm',   // public by design; access is limited by row-level security
  siteUrl: 'https://dance.forefoot.org/',  // used in calendar entries to link back
  name: 'Forefoot Dance',
  verb: 'Dance',   // heading becomes 'Dance <city>' or 'Dance near you'
  pin: '#d9482b',
  styleWord: 'Styles',
  /* Choosing the first also shows the others. */
  families: {salsa: ['salsa-on1', 'salsa-on2', 'cuban', 'rueda', 'timba'], cuban: ['rueda', 'timba', 'son'], bachata: ['bachata-dominican', 'bachata-sensual']},
  styles: {
    salsa: 'Salsa', 'salsa-on1': 'Salsa On1 (cross-body)', 'salsa-on2': 'Salsa On2 (New York)', cuban: 'Cuban salsa (casino)', son: 'Son', timba: 'Timba', rueda: 'Rueda de casino',
    bachata: 'Bachata', 'bachata-dominican': 'Dominican bachata', 'bachata-sensual': 'Sensual bachata',
    merengue: 'Merengue', reggaeton: 'Reggaeton', reparto: 'Reparto', kizomba: 'Kizomba', zouk: 'Zouk'
  },
  keywords: {salsa: 'salsa', cuban: 'cuban', bachata: 'bachata', kizomba: 'kizomba', zouk: 'zouk', merengue: 'merengue', reggaeton: 'reggaeton', reparto: 'reparto', rueda: 'rueda', timba: 'timba', dembow: 'dembow', casino: 'cuban', on1: 'salsa-on1', 'on 1': 'salsa-on1', 'cross body': 'salsa-on1', 'cross-body': 'salsa-on1', crossbody: 'salsa-on1', xbody: 'salsa-on1', 'la style': 'salsa-on1', on2: 'salsa-on2', 'on 2': 'salsa-on2', 'new york': 'salsa-on2', 'ny style': 'salsa-on2', mambo: 'salsa-on2'},
  placeLabel: '',
  kinds: {series: 'Weekly series', oneoff: 'One-off', festival: 'Festival', course: 'Course'},
  extra: []
};
