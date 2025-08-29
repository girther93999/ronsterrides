const names = [
  'Vetra Bike',
  'Bonnell 775 MX',
  'E-Ride Pro SS 3.0',
  'Electro & Co ETM™ RTR Lite',
  'Electro & Co ETM™ RTR',
  'E-Ride Pro S 16"',
  'P-51 ACE',
  'P-51 BULLET',
  'Altis Sigma'
];

names.forEach(name => {
  const url = name.toLowerCase().replace(/\s+/g, '-').replace(/[™&]/g, '').replace(/"/g, '');
  console.log(`"${name}" -> "${url}"`);
});