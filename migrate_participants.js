import fs from 'fs'
import crypto from 'crypto'

const PEOPLE = [
  { name: 'Одиль Рено-Бассо', title: { ru: 'Президент EBRD', en: 'President, EBRD', kk: 'ЕҚДБ Президенті' }, org: 'EBRD', photo: '/img/plenary/Одиль Рено-Бассо.jpg', sessions: [1,2,3], type: 'intl' },
  { name: 'Кирсти Уилсон', title: { ru: 'Зам. председателя Baker McKenzie', en: 'Deputy Chair, Baker McKenzie', kk: 'Baker McKenzie вице-төрайымы' }, org: 'Baker McKenzie', photo: '/img/plenary/Кирсти Уилсон.jpg', sessions: [1,3], type: 'corp' },
  { name: 'Антонелла Бассани', title: { ru: 'Вице-президент Всемирного банка', en: 'VP, World Bank Europe & CA', kk: 'Дүниежүзілік банк VP' }, org: 'World Bank', photo: '/img/plenary/Антонелла Бассани.jpeg', sessions: [1], type: 'intl' },
  { name: 'Джули Монако', title: { ru: 'Управляющий директор Citi', en: 'Managing Director, Citi', kk: 'Citi MD' }, org: 'Citi', photo: '/img/plenary/Джули Монако.png', sessions: [1], type: 'corp' },
  { name: 'Аида Балаева', title: { ru: 'Зам. Руководителя Администрации Президента РК', en: 'Deputy Head, Presidential Administration', kk: 'ҚР Президенті Әкімшілігі жетекшісінің орынбасары' }, org: 'Администрация Президента РК', photo: '/img/plenary/Аида Балаева.webp', sessions: [1,2], type: 'govt' },
  { name: 'Эльвира Азимова', title: { ru: 'Председатель Конституционного Суда РК', en: 'Chair, Constitutional Court of Kazakhstan', kk: 'ҚР Конституциялық Соты Төрайымы' }, org: 'Конституционный Суд РК', photo: '/img/plenary/Эльвира Азимова.jpg', sessions: [1,2], type: 'govt' },
  { name: 'Ажар Гиният', title: { ru: 'Министр здравоохранения РК', en: 'Minister of Healthcare, Kazakhstan', kk: 'ҚР Денсаулық сақтау министрі' }, org: 'Министерство здравоохранения РК', photo: '/img/plenary/Ажар Гиният.jpg', sessions: [1,2], type: 'govt' },
  { name: 'Тамара Дуйсенова', title: { ru: 'Министр труда и социальной защиты РК', en: 'Minister of Labour, Kazakhstan', kk: 'ҚР Еңбек министрі' }, org: 'Министерство труда РК', photo: '/img/plenary/Тамара Дуйсенова.jpeg', sessions: [1], type: 'govt' },
  { name: 'Гаухар Бурибаева', title: { ru: 'Председатель Правления Фонда «Даму»', en: 'CEO, Damu Entrepreneurship Development Fund', kk: '«Даму» қоры Басқарма Төрайымы' }, org: 'Фонд «Даму»', photo: '/img/plenary/Гаухар Бурибаева.jpg', sessions: [1], type: 'govt' },
  { name: 'Катаржина Вавьерниа', title: { ru: 'Постоянный представитель ПРООН в РК', en: 'UNDP Resident Representative in Kazakhstan', kk: 'БҰҰДБ тұрақты өкілі' }, org: 'UNDP', photo: '/img/plenary/Катаржина Вавьерниа.jpg', sessions: [2], type: 'intl' },
  { name: 'Мишель Симмонс', title: { ru: 'Президент Microsoft в ЦЕ и ЦА', en: 'President, Microsoft CE & Central Asia', kk: 'Microsoft президенті' }, org: 'Microsoft', photo: '/img/plenary/Мишель Симмонс.jpg', sessions: [2], type: 'corp' },
  { name: 'Марине Бабаян', title: { ru: 'Директор по корпоративным связям VEON', en: 'Global Director of Corporate Affairs, VEON', kk: 'VEON корпоративтік байланыстар директоры' }, org: 'VEON', photo: '/img/plenary/Марине Бабаян.jpg', sessions: [2,3], type: 'corp' },
  { name: 'Акмарал Альназарова', title: { ru: 'Министр труда и социальной защиты РК', en: 'Minister of Labour, Kazakhstan', kk: 'ҚР Еңбек министрі' }, org: 'Министерство труда РК', photo: '/img/plenary/Акмарал Альназарова.jpg', sessions: [2], type: 'govt' },
  { name: 'Ербек Кошербаев', title: { ru: 'Аким города Астана', en: 'Akim of Astana', kk: 'Астана қаласының Әкімі' }, org: 'Акимат Астаны', photo: '/img/plenary/Ербек Кошербаев.jpg', sessions: [2], type: 'govt' },
  { name: 'Эмили Муран-Ренуар', title: { ru: 'Вице-президент Air Liquide', en: 'Vice President, Air Liquide', kk: 'Air Liquide вице-президенті' }, org: 'Air Liquide', photo: '/img/plenary/Эмили Муран-Ренуар.png', sessions: [3], type: 'corp' },
  { name: 'Асель Жанасова', title: { ru: 'Советник Президента РК', en: 'Advisor to the President of Kazakhstan', kk: 'ҚР Президентінің кеңесшісі' }, org: 'Администрация Президента РК', photo: '/img/plenary/Асель Жанасова.jpg', sessions: [3], type: 'govt' },
  { name: 'Динара Щеглова', title: { ru: 'Вице-министр науки и высшего образования РК', en: 'Vice Minister of Science & Higher Education, Kazakhstan', kk: 'ҚР Ғылым және жоғары білім вице-министрі' }, org: 'Министерство науки РК', photo: '/img/plenary/Динара Щеглова.jpg', sessions: [3], type: 'govt' },
]

const dbPath = './server/data/leader.json'
const leaders = JSON.parse(fs.readFileSync(dbPath, 'utf8'))

let order = 10
PEOPLE.forEach(p => {
  // Check if exists
  if (!leaders.find(l => l.name?.ru === p.name || l.slug === p.name)) {
    const id = crypto.randomUUID()
    leaders.push({
      _id: id,
      id: id,
      slug: p.name,
      name: { ru: p.name, en: p.name, kk: p.name },
      role: p.title,
      org: { ru: p.org, en: p.org, kk: p.org },
      photo: p.photo,
      sessions: p.sessions,
      participantType: p.type,
      category: 'participant',
      published: true,
      sort_order: order++
    })
  }
})

fs.writeFileSync(dbPath, JSON.stringify(leaders, null, 2))
console.log('Migrated participants')
