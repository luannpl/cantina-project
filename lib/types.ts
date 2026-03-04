export type UserRole = "parent" | "admin"

export interface Child {
  id: string
  name: string
  grade: string
  photoUrl?: string
  code: string // código de identificação da criança na cantina
}

export interface Parent {
  id: string
  name: string
  email: string
  password: string
  children: Child[]
}

export interface AdminUser {
  id: string
  name: string
  email: string
  password: string
  role: "admin"
}

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: "principal" | "acompanhamento" | "bebida" | "sobremesa"
  image: string
  healthy: boolean
  allergens: string[]
  available: boolean
}

export interface OrderItem {
  menuItemId: string
  menuItemName: string
  quantity: number
  price: number
}

export interface Order {
  id: string
  parentId: string
  childId: string
  childName: string
  items: OrderItem[]
  total: number
  date: string // YYYY-MM-DD
  status: "pendente" | "pronto" | "entregue" | "cancelado"
  createdAt: string
}

export interface WalletTransaction {
  id: string
  parentId: string
  childId: string
  type: "credito" | "debito"
  amount: number
  description: string
  createdAt: string
}

export interface Wallet {
  childId: string
  balance: number
  transactions: WalletTransaction[]
}
