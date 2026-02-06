import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';

@Component({
    selector: 'app-cart',
    standalone: true,
    imports: [CommonModule],
    template: `
        <!-- Cart Toggle Button -->
        <button class="cart-toggle" (click)="cartService.toggleCart()" [class.has-items]="cartService.totalItems() > 0">
            <span class="cart-icon">🛒</span>
            @if (cartService.totalItems() > 0) {
                <span class="cart-badge">{{ cartService.totalItems() }}</span>
            }
            <span class="toggle-corner tl"></span>
            <span class="toggle-corner br"></span>
        </button>

        <!-- Cart Overlay -->
        <div class="cart-overlay" [class.open]="cartService.isOpen()" (click)="cartService.closeCart()"></div>

        <!-- Cart Sidebar -->
        <aside class="cart-sidebar" [class.open]="cartService.isOpen()">
            <div class="sidebar-pattern"></div>
            
            <div class="cart-header">
                <div class="header-content">
                    <span class="header-deco">◆</span>
                    <h2>Your Cart</h2>
                </div>
                <button class="close-btn" (click)="cartService.closeCart()">
                    <span>✕</span>
                </button>
            </div>

            <div class="header-line"></div>

            @if (cartService.items().length === 0) {
                <div class="empty-cart">
                    <div class="empty-icon">🛒</div>
                    <p class="empty-title">Your cart is empty</p>
                    <span class="empty-subtext">Start adding some books!</span>
                    <div class="empty-deco">
                        <span class="deco-line"></span>
                        <span class="deco-diamond">◇</span>
                        <span class="deco-line"></span>
                    </div>
                </div>
            } @else {
                <div class="cart-items">
                    @for (item of cartService.items(); track item.book.id) {
                        <div class="cart-item">
                            <div class="item-cover">{{ item.book.cover }}</div>
                            <div class="item-details">
                                <h4 class="item-title">{{ item.book.title }}</h4>
                                <p class="item-author">{{ item.book.author }}</p>
                                <div class="item-price">\${{ item.book.price.toFixed(2) }}</div>
                            </div>
                            <div class="item-actions">
                                <div class="quantity-controls">
                                    <button 
                                        class="qty-btn" 
                                        (click)="cartService.updateQuantity(item.book.id, item.quantity - 1)"
                                        [disabled]="item.quantity <= 1">
                                        −
                                    </button>
                                    <span class="quantity">{{ item.quantity }}</span>
                                    <button 
                                        class="qty-btn" 
                                        (click)="cartService.updateQuantity(item.book.id, item.quantity + 1)">
                                        +
                                    </button>
                                </div>
                                <button class="remove-btn" (click)="cartService.removeFromCart(item.book.id)">
                                    🗑️
                                </button>
                            </div>
                        </div>
                    }
                </div>

                <div class="cart-footer">
                    <div class="footer-line"></div>
                    <div class="cart-summary">
                        <div class="summary-row">
                            <span>Subtotal</span>
                            <span>\${{ cartService.totalPrice().toFixed(2) }}</span>
                        </div>
                        <div class="summary-row">
                            <span>Shipping</span>
                            <span class="free-shipping">FREE</span>
                        </div>
                        <div class="summary-row total">
                            <span>Total</span>
                            <span class="total-price">\${{ cartService.totalPrice().toFixed(2) }}</span>
                        </div>
                    </div>
                    <button class="checkout-btn" (click)="proceedToCheckout()">
                        <span>Proceed to Checkout</span>
                        <span class="checkout-arrow">→</span>
                    </button>
                    <button class="clear-btn" (click)="cartService.clearCart()">
                        <span class="clear-icon">◇</span>
                        <span>Clear Cart</span>
                    </button>
                </div>
            }
        </aside>
    `,
    styles: [`
        /* ===== CART TOGGLE ===== */
        .cart-toggle {
            position: fixed;
            top: 1.25rem;
            right: 2rem;
            z-index: 1000;
            width: 60px;
            height: 60px;
            border: 2px solid var(--color-border);
            background: var(--color-bg-secondary);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.4s var(--ease-out-expo);
            clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
            box-shadow: var(--shadow-sm);
        }

        .cart-toggle:hover {
            background: var(--color-accent-primary);
            border-color: var(--color-accent-primary);
            transform: scale(1.1);
            box-shadow: var(--shadow-md), var(--shadow-glow);
        }

        .cart-toggle.has-items {
            border-color: var(--color-accent-primary);
        }

        .toggle-corner {
            position: absolute;
            width: 12px;
            height: 12px;
            border-style: solid;
            border-color: var(--color-accent-primary);
            opacity: 0;
            transition: opacity 0.3s var(--ease-out-expo);
        }

        .toggle-corner.tl { top: 4px; left: 4px; border-width: 2px 0 0 2px; }
        .toggle-corner.br { bottom: 4px; right: 4px; border-width: 0 2px 2px 0; }

        .cart-toggle:hover .toggle-corner,
        .cart-toggle.has-items .toggle-corner {
            opacity: 0.7;
        }

        .cart-icon {
            font-size: 1.5rem;
        }

        .cart-badge {
            position: absolute;
            top: -6px;
            right: -6px;
            min-width: 24px;
            height: 24px;
            background: var(--gradient-accent);
            color: var(--cream);
            font-family: var(--font-display);
            font-size: 0.75rem;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 2px solid var(--color-bg-primary);
        }

        /* ===== CART OVERLAY ===== */
        .cart-overlay {
            position: fixed;
            inset: 0;
            background: rgba(26, 21, 18, 0.85);
            backdrop-filter: blur(8px);
            z-index: 1001;
            opacity: 0;
            visibility: hidden;
            transition: all 0.4s var(--ease-out-expo);
        }

        .cart-overlay.open {
            opacity: 1;
            visibility: visible;
        }

        /* ===== CART SIDEBAR ===== */
        .cart-sidebar {
            position: fixed;
            top: 0;
            right: 0;
            width: 440px;
            max-width: 100vw;
            height: 100vh;
            background: var(--color-bg-secondary);
            border-left: 1px solid var(--color-border);
            z-index: 1002;
            display: flex;
            flex-direction: column;
            transform: translateX(100%);
            transition: transform 0.5s var(--ease-out-expo);
            overflow: hidden;
        }

        .cart-sidebar.open {
            transform: translateX(0);
        }

        .sidebar-pattern {
            position: absolute;
            inset: 0;
            background: 
                repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 80px,
                    var(--color-border) 80px,
                    var(--color-border) 81px
                );
            opacity: 0.3;
            pointer-events: none;
        }

        /* Header */
        .cart-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: var(--space-lg);
            position: relative;
            z-index: 1;
        }

        .header-content {
            display: flex;
            align-items: center;
            gap: var(--space-sm);
        }

        .header-deco {
            color: var(--color-accent-primary);
            font-size: 0.75rem;
        }

        .cart-header h2 {
            font-family: var(--font-display);
            font-size: 1.5rem;
            font-weight: 900;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            background: var(--gradient-accent);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin: 0;
        }

        .close-btn {
            width: 40px;
            height: 40px;
            border: 1px solid var(--color-border);
            background: var(--color-surface);
            color: var(--color-text-primary);
            cursor: pointer;
            font-size: 1rem;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s var(--ease-out-expo);
        }

        .close-btn:hover {
            border-color: var(--color-accent-primary);
            color: var(--color-accent-primary);
            transform: rotate(90deg);
        }

        .header-line {
            height: 2px;
            background: linear-gradient(
                90deg,
                var(--color-accent-primary) 0%,
                var(--avocado) 50%,
                var(--color-accent-primary) 100%
            );
            margin: 0 var(--space-lg);
        }

        /* Empty Cart */
        .empty-cart {
            flex: 1;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: var(--space-xl);
            text-align: center;
            position: relative;
            z-index: 1;
        }

        .empty-icon {
            font-size: 4rem;
            margin-bottom: var(--space-md);
            opacity: 0.3;
        }

        .empty-title {
            font-family: var(--font-display);
            font-size: 1.25rem;
            font-weight: 700;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: var(--color-text-secondary);
            margin: 0 0 var(--space-sm) 0;
        }

        .empty-subtext {
            font-size: 0.9rem;
            color: var(--color-text-muted);
            font-weight: 300;
        }

        .empty-deco {
            display: flex;
            align-items: center;
            gap: var(--space-sm);
            margin-top: var(--space-xl);
        }

        .empty-deco .deco-line {
            width: 40px;
            height: 1px;
            background: var(--color-border);
        }

        .empty-deco .deco-diamond {
            color: var(--color-accent-primary);
            font-size: 0.5rem;
        }

        /* Cart Items */
        .cart-items {
            flex: 1;
            overflow-y: auto;
            padding: var(--space-md);
            position: relative;
            z-index: 1;
        }

        .cart-item {
            display: flex;
            gap: var(--space-md);
            padding: var(--space-md);
            background: var(--color-bg-card);
            border: 1px solid var(--color-border);
            margin-bottom: var(--space-sm);
            transition: all 0.3s var(--ease-out-expo);
        }

        .cart-item:hover {
            background: var(--color-bg-card-hover);
            border-color: var(--color-accent-primary);
        }

        .item-cover {
            width: 50px;
            height: 70px;
            background: var(--color-surface);
            border: 1px solid var(--color-border);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.5rem;
            flex-shrink: 0;
        }

        .item-details {
            flex: 1;
            min-width: 0;
        }

        .item-title {
            font-family: var(--font-display);
            font-size: 0.9rem;
            font-weight: 700;
            letter-spacing: 0.03em;
            text-transform: uppercase;
            color: var(--color-text-primary);
            margin: 0 0 0.25rem 0;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .item-author {
            font-size: 0.8rem;
            color: var(--color-text-muted);
            margin: 0 0 var(--space-sm) 0;
            font-style: italic;
            font-weight: 300;
        }

        .item-price {
            font-family: var(--font-display);
            font-size: 0.95rem;
            font-weight: 700;
            background: var(--gradient-secondary);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .item-actions {
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            align-items: flex-end;
        }

        .quantity-controls {
            display: flex;
            align-items: center;
            gap: 0.25rem;
            border: 1px solid var(--color-border);
        }

        .qty-btn {
            width: 28px;
            height: 28px;
            border: none;
            background: var(--color-surface);
            color: var(--color-text-primary);
            cursor: pointer;
            font-size: 1rem;
            font-weight: 600;
            transition: all 0.2s var(--ease-out-expo);
        }

        .qty-btn:hover:not(:disabled) {
            background: var(--color-accent-primary);
            color: var(--cream);
        }

        .qty-btn:disabled {
            opacity: 0.3;
            cursor: not-allowed;
        }

        .quantity {
            min-width: 28px;
            text-align: center;
            font-family: var(--font-display);
            font-weight: 700;
            color: var(--color-text-primary);
        }

        .remove-btn {
            background: none;
            border: none;
            cursor: pointer;
            font-size: 1rem;
            padding: var(--space-xs);
            opacity: 0.5;
            transition: all 0.2s var(--ease-out-expo);
        }

        .remove-btn:hover {
            opacity: 1;
            transform: scale(1.2);
        }

        /* Cart Footer */
        .cart-footer {
            padding: var(--space-lg);
            background: var(--color-bg-tertiary);
            position: relative;
            z-index: 1;
        }

        .footer-line {
            height: 2px;
            background: linear-gradient(
                90deg,
                transparent 0%,
                var(--color-border) 50%,
                transparent 100%
            );
            margin-bottom: var(--space-md);
        }

        .cart-summary {
            margin-bottom: var(--space-lg);
        }

        .summary-row {
            display: flex;
            justify-content: space-between;
            padding: var(--space-xs) 0;
            font-size: 0.9rem;
            color: var(--color-text-secondary);
        }

        .summary-row.total {
            border-top: 1px solid var(--color-border);
            padding-top: var(--space-md);
            margin-top: var(--space-sm);
            font-family: var(--font-display);
            font-weight: 700;
            font-size: 1.1rem;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: var(--color-text-primary);
        }

        .total-price {
            background: var(--gradient-accent);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .free-shipping {
            color: var(--avocado);
            font-weight: 700;
            letter-spacing: 0.1em;
        }

        .checkout-btn {
            width: 100%;
            padding: var(--space-md);
            border: none;
            background: var(--gradient-accent);
            color: var(--cream);
            font-family: var(--font-body);
            font-size: 0.9rem;
            font-weight: 700;
            letter-spacing: 0.15em;
            text-transform: uppercase;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: var(--space-sm);
            transition: all 0.3s var(--ease-out-expo);
            box-shadow: var(--shadow-md);
        }

        .checkout-btn:hover {
            transform: translateY(-3px);
            box-shadow: var(--shadow-lg), var(--shadow-glow);
        }

        .checkout-arrow {
            transition: transform 0.3s var(--ease-out-expo);
        }

        .checkout-btn:hover .checkout-arrow {
            transform: translateX(4px);
        }

        .clear-btn {
            width: 100%;
            padding: var(--space-sm);
            margin-top: var(--space-sm);
            border: 1px solid var(--color-border);
            background: transparent;
            color: var(--color-text-muted);
            font-family: var(--font-body);
            font-size: 0.8rem;
            font-weight: 500;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: var(--space-sm);
            transition: all 0.2s var(--ease-out-expo);
        }

        .clear-btn:hover {
            border-color: var(--burnt-orange-light);
            color: var(--burnt-orange-light);
            background: rgba(211, 84, 0, 0.1);
        }

        .clear-icon {
            font-size: 0.5rem;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 480px) {
            .cart-sidebar {
                width: 100%;
            }

            .cart-toggle {
                right: 1rem;
                width: 52px;
                height: 52px;
            }
        }
    `]
})
export class CartComponent {
    cartService = inject(CartService);
    private router = inject(Router);

    proceedToCheckout(): void {
        this.cartService.closeCart();
        this.router.navigate(['/checkout']);
    }
}
