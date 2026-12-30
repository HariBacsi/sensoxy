export const site = {
  name: 'SensOxy System',
  tagline: 'Biztonság. Szakértelem. Megbízhatóság.',
  email: 'sensoxysystem@gmail.com',
  phones: [
    { label: '+36 70 425 7128', href: 'tel:+36704257128' },
    { label: '+36 70 325 0715', href: 'tel:+36703250715' },
  ],
} as const

function gmailComposeUrl(subject: string, body?: string) {
  const params = [
    'view=cm',
    'fs=1',
    `to=${encodeURIComponent(site.email)}`,
    `su=${encodeURIComponent(subject)}`,
  ]
  if (body) params.push(`body=${encodeURIComponent(body)}`)
  return `https://mail.google.com/mail/?${params.join('&')}`
}

export const quoteEmailUrl = gmailComposeUrl('Ajánlatkérés – SensOxy System')

const brigadeMailBody = [
  'Kedves SensOxy System!',
  '',
  'Szeretnék árajánlatot kérni az alábbi eszközökre:',
  '',
  'Egyesület neve:',
  'Kapcsolattartó:',
  'Eszközök típusa és darabszáma:',
  '',
  'Köszönöm!',
].join('\n')

export const brigadeEmailUrl = gmailComposeUrl(
  'Ajánlatkérés – önkéntes tűzoltó egyesület',
  brigadeMailBody,
)

export type PriceItem = {
  id: string
  name: string
  detail: string
  unit: string
  listPrice: number
  brigadePrice: number
}

/**
 * Tájékoztató árak. A számok itt szerkeszthetők: listPrice = általános listaár,
 * brigadePrice = kedvezményes ár önkéntes tűzoltó egyesületeknek.
 */
export const priceList: PriceItem[] = [
  {
    id: 'gazkeszulek',
    name: 'Hordozható gázkészülékek felülvizsgálata és javítása',
    detail: 'Műszeres ellenőrzés, funkciópróba, szükség szerinti javítás',
    unit: 'készülék',
    listPrice: 14900,
    brigadePrice: 11900,
  },
  {
    id: 'legzokészulek',
    name: 'Légzőkészülékek felülvizsgálata',
    detail: 'Sűrített levegős készlet átvizsgálása, tömítettségi próba',
    unit: 'készlet',
    listPrice: 21500,
    brigadePrice: 17200,
  },
  {
    id: 'tudoautomata',
    name: 'Tüdőautomaták felülvizsgálata és javítása',
    detail: 'Működéspróba, membrán- és tömítéscsere',
    unit: 'db',
    listPrice: 11900,
    brigadePrice: 9500,
  },
  {
    id: 'legzesvedelmi',
    name: 'Légzésvédelmi eszközök műszaki ellenőrzése',
    detail: 'Álarcok, szűrők és tartozékok ellenőrzése',
    unit: 'eszköz',
    listPrice: 7900,
    brigadePrice: 6300,
  },
]

export function formatHuf(value: number) {
  const grouped = value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')
  return `${grouped}\u00a0Ft`
}
