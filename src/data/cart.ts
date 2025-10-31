import { Product } from './products'

export interface CartItem {
  product: Product
  quantity: number
}

class CartStore {
  private items: CartItem[] = []
  private listeners: Array<() => void> = []

  getItems(): CartItem[] {
    return this.items
  }

  addItem(product: Product): void {
    const existingItem = this.items.find((item) => item.product.id === product.id)
    if (existingItem) {
      existingItem.quantity++
    } else {
      this.items.push({ product, quantity: 1 })
    }
    this.notifyListeners()
  }

  removeItem(productId: number): void {
    this.items = this.items.filter((item) => item.product.id !== productId)
    this.notifyListeners()
  }

  updateQuantity(productId: number, quantity: number): void {
    const item = this.items.find((item) => item.product.id === productId)
    if (item) {
      if (quantity <= 0) {
        this.removeItem(productId)
      } else {
        item.quantity = quantity
        this.notifyListeners()
      }
    }
  }

  getTotal(): number {
    return this.items.reduce((total, item) => total + item.product.price * item.quantity, 0)
  }

  getItemCount(): number {
    return this.items.reduce((count, item) => count + item.quantity, 0)
  }

  clear(): void {
    this.items = []
    this.notifyListeners()
  }

  subscribe(listener: () => void): () => void {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener)
    }
  }

  private notifyListeners(): void {
    this.listeners.forEach((listener) => listener())
  }
}

export const cart = new CartStore()
