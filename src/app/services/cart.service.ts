import { Injectable, signal, computed } from '@angular/core';

export interface Book {
    id: string;
    title: string;
    author: string;
    price: number;
    cover: string;
    rating: number;
    genre: string;
}

export interface CartItem {
    book: Book;
    quantity: number;
}

@Injectable({
    providedIn: 'root'
})
export class CartService {
    private cartItems = signal<CartItem[]>([]);
    private isCartOpen = signal(false);

    readonly items = this.cartItems.asReadonly();
    readonly isOpen = this.isCartOpen.asReadonly();

    readonly totalItems = computed(() =>
        this.cartItems().reduce((sum, item) => sum + item.quantity, 0)
    );

    readonly totalPrice = computed(() =>
        this.cartItems().reduce((sum, item) => sum + item.book.price * item.quantity, 0)
    );

    addToCart(book: Book): void {
        this.cartItems.update(items => {
            const existingItem = items.find(item => item.book.id === book.id);
            if (existingItem) {
                return items.map(item =>
                    item.book.id === book.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...items, { book, quantity: 1 }];
        });
    }

    removeFromCart(bookId: string): void {
        this.cartItems.update(items =>
            items.filter(item => item.book.id !== bookId)
        );
    }

    updateQuantity(bookId: string, quantity: number): void {
        if (quantity <= 0) {
            this.removeFromCart(bookId);
            return;
        }
        this.cartItems.update(items =>
            items.map(item =>
                item.book.id === bookId
                    ? { ...item, quantity }
                    : item
            )
        );
    }

    toggleCart(): void {
        this.isCartOpen.update(open => !open);
    }

    openCart(): void {
        this.isCartOpen.set(true);
    }

    closeCart(): void {
        this.isCartOpen.set(false);
    }

    clearCart(): void {
        this.cartItems.set([]);
    }
}
