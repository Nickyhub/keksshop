import { prisma } from './src/lib/prisma.js'

const PASSWORD_HASH = '$2a$10$ytoRVw8yNNMjXwAvOMGFP.RJaupBYyOI8AcWsL0YhhYfuCU8gtkAW' // password123

const customers = [
  { email: 'anna.mueller@example.com', name: 'Anna Müller' },
  { email: 'ben.schmidt@example.com', name: 'Ben Schmidt' },
  { email: 'clara.weber@example.com', name: 'Clara Weber' },
]

function randomBetween(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function daysAgo(days: number) {
  const d = new Date()
  d.setDate(d.getDate() - days)
  return d
}

const users = []
for (const c of customers) {
  const user = await prisma.user.upsert({
    where: { email: c.email },
    update: {},
    create: { email: c.email, passwordHash: PASSWORD_HASH, name: c.name },
  })
  users.push(user)
  await prisma.order.deleteMany({ where: { userId: user.id } })

  const existingAddress = await prisma.address.findFirst({ where: { userId: user.id } })
  if (!existingAddress) {
    await prisma.address.create({
      data: {
        userId: user.id,
        label: 'Zuhause',
        street: 'Musterstraße 12',
        postalCode: '10115',
        city: 'Berlin',
        country: 'DE',
        isDefault: true,
      },
    })
  }
}

const orderTemplates: Array<{ status: 'PAID' | 'PENDING_PAYMENT' | 'FULFILLED'; items: any[] }> = [
  {
    status: 'PAID',
    items: [
      { kind: 'single', quantity: 4, unitPriceCents: 300, lineTotalCents: 1200, payload: { kind: 'single', quantity: 4, cookieId: 'classic', weight: '100g' } },
    ],
  },
  {
    status: 'FULFILLED',
    items: [
      {
        kind: 'box', quantity: 1, unitPriceCents: 3660, lineTotalCents: 3660,
        payload: { kind: 'box', quantity: 1, boxSize: 12, configIndex: 0, cookieIds: ['classic', 'redVelvet', 'macadamia', 'hazelnut'], weight: '100g' },
      },
    ],
  },
  {
    status: 'PAID',
    items: [
      {
        kind: 'custom12', quantity: 1, unitPriceCents: 2900, lineTotalCents: 2900,
        payload: { kind: 'custom12', quantity: 1, counts: { rafaello: 4, darkNoir: 4, cinnamon: 4 }, weight: '100g' },
      },
    ],
  },
  {
    status: 'PENDING_PAYMENT',
    items: [
      {
        kind: 'customCookie', quantity: 1, unitPriceCents: 460, lineTotalCents: 460,
        payload: { kind: 'customCookie', quantity: 1, selection: { chocolates: ['dark', 'milk'], nuts: ['walnut'], filling: 'nutella', topping: 'brittle', weight: '200g' } },
      },
      { kind: 'single', quantity: 2, unitPriceCents: 400, lineTotalCents: 800, payload: { kind: 'single', quantity: 2, cookieId: 'macadamia', weight: '100g' } },
    ],
  },
  {
    status: 'PAID',
    items: [
      { kind: 'single', quantity: 6, unitPriceCents: 550, lineTotalCents: 3300, payload: { kind: 'single', quantity: 6, cookieId: 'hazelnut', weight: '200g' } },
    ],
  },
]

let count = 0
for (const user of users) {
  const address = await prisma.address.findFirst({ where: { userId: user.id } })
  const numOrders = randomBetween(1, 3)
  for (let i = 0; i < numOrders; i++) {
    const template = orderTemplates[randomBetween(0, orderTemplates.length - 1)]
    const subtotal = template.items.reduce((sum, it) => sum + it.lineTotalCents, 0)
    await prisma.order.create({
      data: {
        userId: user.id,
        addressId: address?.id ?? null,
        shipStreet: address?.street ?? 'Musterstraße 1',
        shipPostalCode: address?.postalCode ?? '10115',
        shipCity: address?.city ?? 'Berlin',
        shipCountry: address?.country ?? 'DE',
        status: template.status,
        subtotalCents: subtotal,
        totalCents: subtotal,
        createdAt: daysAgo(randomBetween(0, 30)),
        items: { create: template.items },
      },
    })
    count++
  }
}

console.log(`Seeded ${users.length} customers (password: password123) with ${count} orders.`)
for (const u of users) console.log(' -', u.email)

await prisma.$disconnect()
