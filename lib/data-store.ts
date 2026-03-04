import type { Parent, MenuItem, Order, Wallet, WalletTransaction, AdminUser, Child } from "./types"

// In-memory data store (simulates a database)

const adminUsers: AdminUser[] = [
  {
    id: "admin-1",
    name: "Administrador",
    email: "admin@escola.com",
    password: "admin123",
    role: "admin",
  },
]

const parents: Parent[] = [
  {
    id: "parent-1",
    name: "Maria Silva",
    email: "maria@email.com",
    password: "123456",
    children: [
      {
        id: "child-1",
        name: "Lucas Silva",
        grade: "3o Ano - Fundamental",
        code: "ALU-2024-001",
      },
      {
        id: "child-2",
        name: "Ana Silva",
        grade: "1o Ano - Fundamental",
        code: "ALU-2024-002",
      },
    ],
  },
  {
    id: "parent-2",
    name: "Carlos Oliveira",
    email: "carlos@email.com",
    password: "123456",
    children: [
      {
        id: "child-3",
        name: "Pedro Oliveira",
        grade: "5o Ano - Fundamental",
        code: "ALU-2024-003",
      },
    ],
  },
]

const menuItems: MenuItem[] = [
  {
    id: "menu-1",
    name: "Frango Grelhado com Arroz Integral",
    description: "Peito de frango grelhado acompanhado de arroz integral e salada verde fresca",
    price: 12.9,
    category: "principal",
    image: "/images/frango.jpg",
    healthy: true,
    allergens: [],
    available: true,
  },
  {
    id: "menu-2",
    name: "Macarrao Integral com Molho de Tomate",
    description: "Macarrao integral com molho de tomate caseiro e queijo ralado",
    price: 10.5,
    category: "principal",
    image: "/images/macarrao.jpg",
    healthy: true,
    allergens: ["gluten", "lactose"],
    available: true,
  },
  {
    id: "menu-3",
    name: "Sanduiche Natural de Frango",
    description: "Pao integral com frango desfiado, alface, tomate e cenoura ralada",
    price: 8.9,
    category: "principal",
    image: "/images/sanduiche.jpg",
    healthy: true,
    allergens: ["gluten"],
    available: true,
  },
  {
    id: "menu-4",
    name: "Sopa de Legumes",
    description: "Sopa cremosa com batata, cenoura, abobora e temperinhos frescos",
    price: 7.5,
    category: "principal",
    image: "/images/sopa.jpg",
    healthy: true,
    allergens: [],
    available: true,
  },
  {
    id: "menu-5",
    name: "Salada de Frutas",
    description: "Mix de frutas da estacao: manga, morango, banana e uva",
    price: 5.9,
    category: "sobremesa",
    image: "/images/frutas.jpg",
    healthy: true,
    allergens: [],
    available: true,
  },
  {
    id: "menu-6",
    name: "Suco Natural de Laranja",
    description: "Suco de laranja 100% natural, sem acucar adicionado",
    price: 4.5,
    category: "bebida",
    image: "/images/suco.jpg",
    healthy: true,
    allergens: [],
    available: true,
  },
  {
    id: "menu-7",
    name: "Iogurte Natural com Granola",
    description: "Iogurte natural desnatado com granola artesanal e mel",
    price: 6.5,
    category: "sobremesa",
    image: "/images/iogurte.jpg",
    healthy: true,
    allergens: ["lactose", "gluten"],
    available: true,
  },
  {
    id: "menu-8",
    name: "Agua de Coco",
    description: "Agua de coco natural, refrescante e nutritiva",
    price: 3.9,
    category: "bebida",
    image: "/images/coco.jpg",
    healthy: true,
    allergens: [],
    available: true,
  },
]

const orders: Order[] = [
  {
    id: "order-1",
    parentId: "parent-1",
    childId: "child-1",
    childName: "Lucas Silva",
    items: [
      { menuItemId: "menu-1", menuItemName: "Frango Grelhado com Arroz Integral", quantity: 1, price: 12.9 },
      { menuItemId: "menu-6", menuItemName: "Suco Natural de Laranja", quantity: 1, price: 4.5 },
    ],
    total: 17.4,
    date: new Date().toISOString().split("T")[0],
    status: "pronto",
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
]

const wallets: Map<string, Wallet> = new Map([
  [
    "child-1",
    {
      childId: "child-1",
      balance: 85.5,
      transactions: [
        {
          id: "tx-1",
          parentId: "parent-1",
          childId: "child-1",
          type: "credito",
          amount: 100,
          description: "Recarga de creditos",
          createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
        },
        {
          id: "tx-2",
          parentId: "parent-1",
          childId: "child-1",
          type: "debito",
          amount: 17.4,
          description: "Pedido #order-1",
          createdAt: new Date(Date.now() - 3600000).toISOString(),
        },
      ],
    },
  ],
  [
    "child-2",
    {
      childId: "child-2",
      balance: 50.0,
      transactions: [
        {
          id: "tx-3",
          parentId: "parent-1",
          childId: "child-2",
          type: "credito",
          amount: 50,
          description: "Recarga de creditos",
          createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        },
      ],
    },
  ],
  [
    "child-3",
    {
      childId: "child-3",
      balance: 30.0,
      transactions: [
        {
          id: "tx-4",
          parentId: "parent-2",
          childId: "child-3",
          type: "credito",
          amount: 30,
          description: "Recarga de creditos",
          createdAt: new Date(Date.now() - 86400000).toISOString(),
        },
      ],
    },
  ],
])

// ---- Data access functions ----

export function getParentByEmail(email: string): Parent | undefined {
  return parents.find((p) => p.email === email)
}

export function getParentById(id: string): Parent | undefined {
  return parents.find((p) => p.id === id)
}

export function getMenuItems(): MenuItem[] {
  return menuItems.filter((m) => m.available)
}

export function getMenuItem(id: string): MenuItem | undefined {
  return menuItems.find((m) => m.id === id)
}

export function getWallet(childId: string): Wallet {
  if (!wallets.has(childId)) {
    wallets.set(childId, { childId, balance: 0, transactions: [] })
  }
  return wallets.get(childId)!
}

export function addCredits(childId: string, parentId: string, amount: number): Wallet {
  const wallet = getWallet(childId)
  wallet.balance += amount
  const tx: WalletTransaction = {
    id: `tx-${Date.now()}`,
    parentId,
    childId,
    type: "credito",
    amount,
    description: "Recarga de creditos",
    createdAt: new Date().toISOString(),
  }
  wallet.transactions.unshift(tx)
  return wallet
}

export function debitWallet(childId: string, parentId: string, amount: number, description: string): boolean {
  const wallet = getWallet(childId)
  if (wallet.balance < amount) return false
  wallet.balance -= amount
  const tx: WalletTransaction = {
    id: `tx-${Date.now()}`,
    parentId,
    childId,
    type: "debito",
    amount,
    description,
    createdAt: new Date().toISOString(),
  }
  wallet.transactions.unshift(tx)
  return true
}

export function getOrdersByParent(parentId: string): Order[] {
  return orders.filter((o) => o.parentId === parentId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function getOrdersByDate(date: string): Order[] {
  return orders.filter((o) => o.date === date).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function getOrdersByChild(childId: string): Order[] {
  return orders.filter((o) => o.childId === childId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
}

export function createOrder(order: Omit<Order, "id" | "createdAt">): Order {
  const newOrder: Order = {
    ...order,
    id: `order-${Date.now()}`,
    createdAt: new Date().toISOString(),
  }
  orders.unshift(newOrder)
  return newOrder
}

export function updateOrderStatus(orderId: string, status: Order["status"]): Order | undefined {
  const order = orders.find((o) => o.id === orderId)
  if (order) {
    order.status = status
  }
  return order
}

export function findChildByCode(code: string): { child: Parent["children"][0]; parent: Parent } | undefined {
  for (const parent of parents) {
    const child = parent.children.find((c) => c.code === code)
    if (child) return { child, parent }
  }
  return undefined
}

export function getAllTodayOrders(): Order[] {
  const today = new Date().toISOString().split("T")[0]
  return getOrdersByDate(today)
}

// ---- Admin functions ----

export function getAdminByEmail(email: string): AdminUser | undefined {
  return adminUsers.find((a) => a.email === email)
}

// ---- Admin: Parents CRUD ----

export function getAllParents(): Omit<Parent, "password">[] {
  return parents.map(({ password: _, ...rest }) => rest)
}

let parentCounter = parents.length

export function createParent(data: { name: string; email: string; password: string }): Omit<Parent, "password"> {
  parentCounter++
  const newParent: Parent = {
    id: `parent-${Date.now()}`,
    name: data.name,
    email: data.email,
    password: data.password,
    children: [],
  }
  parents.push(newParent)
  const { password: _, ...safe } = newParent
  return safe
}

export function updateParent(id: string, data: { name?: string; email?: string; password?: string }): Omit<Parent, "password"> | undefined {
  const parent = parents.find((p) => p.id === id)
  if (!parent) return undefined
  if (data.name) parent.name = data.name
  if (data.email) parent.email = data.email
  if (data.password) parent.password = data.password
  const { password: _, ...safe } = parent
  return safe
}

export function deleteParent(id: string): boolean {
  const idx = parents.findIndex((p) => p.id === id)
  if (idx === -1) return false
  // Remove wallets for all children of this parent
  const parent = parents[idx]
  parent.children.forEach((c) => wallets.delete(c.id))
  parents.splice(idx, 1)
  return true
}

// ---- Admin: Children CRUD ----

let childCounter = 3 // Starting after existing children

export function getAllChildren(): (Child & { parentId: string; parentName: string })[] {
  const result: (Child & { parentId: string; parentName: string })[] = []
  for (const parent of parents) {
    for (const child of parent.children) {
      result.push({ ...child, parentId: parent.id, parentName: parent.name })
    }
  }
  return result
}

export function addChildToParent(parentId: string, data: { name: string; grade: string }): Child | undefined {
  const parent = parents.find((p) => p.id === parentId)
  if (!parent) return undefined
  childCounter++
  const year = new Date().getFullYear()
  const newChild: Child = {
    id: `child-${Date.now()}`,
    name: data.name,
    grade: data.grade,
    code: `ALU-${year}-${String(childCounter).padStart(3, "0")}`,
  }
  parent.children.push(newChild)
  // Initialize wallet
  wallets.set(newChild.id, { childId: newChild.id, balance: 0, transactions: [] })
  return newChild
}

export function updateChild(childId: string, data: { name?: string; grade?: string }): Child | undefined {
  for (const parent of parents) {
    const child = parent.children.find((c) => c.id === childId)
    if (child) {
      if (data.name) child.name = data.name
      if (data.grade) child.grade = data.grade
      return child
    }
  }
  return undefined
}

export function removeChild(childId: string): boolean {
  for (const parent of parents) {
    const idx = parent.children.findIndex((c) => c.id === childId)
    if (idx !== -1) {
      parent.children.splice(idx, 1)
      wallets.delete(childId)
      return true
    }
  }
  return false
}

// ---- Admin: Menu CRUD ----

export function getAllMenuItems(): MenuItem[] {
  return [...menuItems]
}

export function createMenuItem(data: Omit<MenuItem, "id">): MenuItem {
  const newItem: MenuItem = {
    ...data,
    id: `menu-${Date.now()}`,
  }
  menuItems.push(newItem)
  return newItem
}

export function updateMenuItem(id: string, data: Partial<Omit<MenuItem, "id">>): MenuItem | undefined {
  const item = menuItems.find((m) => m.id === id)
  if (!item) return undefined
  Object.assign(item, data)
  return item
}

export function toggleMenuItemAvailability(id: string): MenuItem | undefined {
  const item = menuItems.find((m) => m.id === id)
  if (!item) return undefined
  item.available = !item.available
  return item
}

export function deleteMenuItem(id: string): boolean {
  const idx = menuItems.findIndex((m) => m.id === id)
  if (idx === -1) return false
  menuItems.splice(idx, 1)
  return true
}

// ---- Admin: Stats ----

export function getStats() {
  const today = new Date().toISOString().split("T")[0]
  const todayOrders = orders.filter((o) => o.date === today)
  let totalChildren = 0
  for (const parent of parents) {
    totalChildren += parent.children.length
  }
  return {
    totalParents: parents.length,
    totalChildren,
    totalMenuItems: menuItems.length,
    activeMenuItems: menuItems.filter((m) => m.available).length,
    todayOrders: todayOrders.length,
    todayRevenue: todayOrders.reduce((sum, o) => sum + o.total, 0),
    pendingOrders: todayOrders.filter((o) => o.status === "pendente").length,
    deliveredOrders: todayOrders.filter((o) => o.status === "entregue").length,
  }
}
