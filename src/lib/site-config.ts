// Single place for brand + contact details used in the footer.
// Leave a value as '' and it is simply hidden on the site.
// export const SITE = {
//   name: 'Charmistry',
//   name: 'Charmistry'const dbUrl = process.env.DATABASE_URL;
// console.log(dbUrl);
// ,
//   tagline: 'Everyday jewelry, made to be worn.',
//   email: 'support@charmistry.com',
//   phone: '+92 3xx xxxxxxx',
//   whatsapp: '', // full link, e.g. https://wa.me/923001234567
//   instagram: 'https://www.instagram.com/charmistryyyy/', // full link, e.g. https://instagram.com/yourhandle
//   facebook: '', // full link, e.g. https://facebook.com/yourpage
// };


export const SITE = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || 'sitename',
  tagline: 'Everyday jewelry, made to be worn.',
  email: process.env.NEXT_PUBLIC_SITE_EMAIL || 'support@a.com',
  phone: '+92 3xx xxxxxxx',
  whatsapp: 'https://wa.me/message/H4Z2QQMOPQQAO1', // full link, e.g. https://wa.me/923001234567
  instagram: 'https://www.instagram.com/charmistryyyy/', // full link, e.g. https://instagram.com/yourhandle
  facebook: '', // full link, e.g. https://facebook.com/yourpage
};
