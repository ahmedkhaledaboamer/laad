/**
 * Nijas Ebrahim's photo is his real portrait.
 * The other names and photos are placeholders (Unsplash) until LAAD sends
 * the real team portraits — drop them in public/images/team/ and update here.
 */
const t = (file) => `/images/team/${file}.webp`

export const team = [
  { name: 'Nijas Ebrahim', role: 'Design Director / Founder', photo: t('nijas-ebrahim'), position: 'center top' },
  { name: 'Ar. Sara Mansour', role: 'Architect & Designer', photo: t('sara-mansour') },
  { name: 'Omar Haddad', role: 'Business Development Manager', photo: t('omar-haddad') },
  { name: 'Layla Nasser', role: 'HR Manager', photo: t('layla-nasser') },
  { name: 'Maya Rahman', role: 'Marketing Manager', photo: t('maya-rahman') },
  { name: 'Noor Khalid', role: 'Design Coordinator', photo: t('noor-khalid') },
]
