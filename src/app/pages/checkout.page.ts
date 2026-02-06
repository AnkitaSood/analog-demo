import { Component, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { form, FormField, required, minLength, pattern, maxLength } from '@angular/forms/signals';
import { CartService } from '../services/cart.service';

// Type definitions
type ShippingOption = 'free' | 'expedited';
type PaymentMethod = 'card' | 'apple-pay' | 'google-pay' | 'venmo' | null;

// Form model interfaces
interface ShippingFormData {
    fullName: string;
    streetAddress: string;
    city: string;
    state: string;
    zipCode: string;
    giftMessage: string;
}

interface CardPaymentData {
    cardNumber: string;
    expiryDate: string;
    cvv: string;
    nameOnCard: string;
}

interface VenmoPaymentData {
    venmoUsername: string;
}

@Component({
    selector: 'app-checkout',
    imports: [RouterLink, FormField],
    changeDetection: ChangeDetectionStrategy.OnPush,
    template: `
        <div class="checkout-page">
            <!-- Back Link -->
            <a routerLink="/" class="back-link">
                <span class="back-arrow">←</span>
                <span>Continue Shopping</span>
            </a>

            <div class="page-header">
                <div class="header-deco">
                    <span class="deco-line"></span>
                    <span class="deco-diamond">◆</span>
                    <span class="deco-line"></span>
                </div>
                <h1>Checkout</h1>
                <p class="page-subtitle">Complete your order</p>
            </div>

            @if (cartService.items().length === 0) {
                <div class="empty-cart-message">
                    <div class="empty-icon">🛒</div>
                    <h2>Your cart is empty</h2>
                    <p>Add some books to your cart before checking out.</p>
                    <a routerLink="/" class="btn btn-primary">
                        <span>Browse Books</span>
                        <span class="btn-arrow">→</span>
                    </a>
                </div>
            } @else {
                <form class="checkout-layout" (submit)="onSubmit($event)">
                    <!-- Order Summary Section -->
                    <section class="order-summary">
                        <div class="section-title">
                            <span class="title-icon">📦</span>
                            <h2>Order Summary</h2>
                        </div>
                        <p class="section-hint">Review and modify your items before checkout</p>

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
                                                type="button"
                                                class="qty-btn" 
                                                (click)="cartService.updateQuantity(item.book.id, item.quantity - 1)"
                                                [disabled]="item.quantity <= 1"
                                                aria-label="Decrease quantity">
                                                −
                                            </button>
                                            <span class="quantity">{{ item.quantity }}</span>
                                            <button 
                                                type="button"
                                                class="qty-btn" 
                                                (click)="cartService.updateQuantity(item.book.id, item.quantity + 1)"
                                                aria-label="Increase quantity">
                                                +
                                            </button>
                                        </div>
                                        <button type="button" class="remove-btn" (click)="cartService.removeFromCart(item.book.id)" aria-label="Remove item">
                                            🗑️
                                        </button>
                                    </div>
                                </div>
                            }
                        </div>

                        <!-- Order Totals -->
                        <div class="order-totals">
                            <div class="total-row">
                                <span>Subtotal</span>
                                <span>\${{ cartService.totalPrice().toFixed(2) }}</span>
                            </div>
                            <div class="total-row">
                                <span>Shipping</span>
                                <span [class.free-shipping]="shippingOption() === 'free'">
                                    {{ shippingOption() === 'free' ? 'FREE' : '+$5.00' }}
                                </span>
                            </div>
                            <div class="total-row grand-total">
                                <span>Total</span>
                                <span class="total-price">\${{ grandTotal().toFixed(2) }}</span>
                            </div>
                        </div>
                    </section>

                    <!-- Checkout Form Section -->
                    <section class="checkout-form">
                        <!-- Shipping Information -->
                        <div class="form-section">
                            <div class="section-title">
                                <span class="title-icon">📍</span>
                                <h2>Shipping Information</h2>
                            </div>
                            <p class="section-hint">Enter your delivery details</p>

                            <div class="form-group">
                                <label for="fullName" class="form-label">Full Name <span class="required">*</span></label>
                                <input 
                                    type="text" 
                                    id="fullName" 
                                    class="form-input" 
                                    [class.invalid]="shippingForm.fullName().touched() && !shippingForm.fullName().valid()"
                                    [formField]="shippingForm.fullName"
                                    placeholder="Enter your full name"
                                    autocomplete="name">
                                @if (shippingForm.fullName().touched() && shippingForm.fullName().errors().length > 0) {
                                    <div class="field-error">
                                        {{ shippingForm.fullName().errors()[0].message }}
                                    </div>
                                }
                            </div>

                            <div class="form-group">
                                <label for="streetAddress" class="form-label">Street Address <span class="required">*</span></label>
                                <input 
                                    type="text" 
                                    id="streetAddress" 
                                    class="form-input" 
                                    [class.invalid]="shippingForm.streetAddress().touched() && !shippingForm.streetAddress().valid()"
                                    [formField]="shippingForm.streetAddress"
                                    placeholder="123 Main Street, Apt 4B"
                                    autocomplete="street-address">
                                @if (shippingForm.streetAddress().touched() && shippingForm.streetAddress().errors().length > 0) {
                                    <div class="field-error">
                                        {{ shippingForm.streetAddress().errors()[0].message }}
                                    </div>
                                }
                            </div>

                            <div class="form-row form-row-3">
                                <div class="form-group">
                                    <label for="city" class="form-label">City <span class="required">*</span></label>
                                    <input 
                                        type="text" 
                                        id="city" 
                                        class="form-input" 
                                        [class.invalid]="shippingForm.city().touched() && !shippingForm.city().valid()"
                                        [formField]="shippingForm.city"
                                        placeholder="New York"
                                        autocomplete="address-level2">
                                    @if (shippingForm.city().touched() && shippingForm.city().errors().length > 0) {
                                        <div class="field-error">
                                            {{ shippingForm.city().errors()[0].message }}
                                        </div>
                                    }
                                </div>
                                <div class="form-group">
                                    <label for="state" class="form-label">State <span class="required">*</span></label>
                                    <input 
                                        type="text" 
                                        id="state" 
                                        class="form-input" 
                                        [class.invalid]="shippingForm.state().touched() && !shippingForm.state().valid()"
                                        [formField]="shippingForm.state"
                                        placeholder="NY"
                                        autocomplete="address-level1">
                                    @if (shippingForm.state().touched() && shippingForm.state().errors().length > 0) {
                                        <div class="field-error">
                                            {{ shippingForm.state().errors()[0].message }}
                                        </div>
                                    }
                                </div>
                                <div class="form-group">
                                    <label for="zipCode" class="form-label">ZIP Code <span class="required">*</span></label>
                                    <input 
                                        type="text" 
                                        id="zipCode" 
                                        class="form-input" 
                                        [class.invalid]="shippingForm.zipCode().touched() && !shippingForm.zipCode().valid()"
                                        [formField]="shippingForm.zipCode"
                                        placeholder="10001"
                                        autocomplete="postal-code">
                                    @if (shippingForm.zipCode().touched() && shippingForm.zipCode().errors().length > 0) {
                                        <div class="field-error">
                                            {{ shippingForm.zipCode().errors()[0].message }}
                                        </div>
                                    }
                                </div>
                            </div>
                        </div>

                        <!-- Shipping Options -->
                        <div class="form-section">
                            <div class="section-title">
                                <span class="title-icon">🚚</span>
                                <h2>Shipping Options</h2>
                            </div>
                            <p class="section-hint">Choose your preferred delivery speed</p>

                            <div class="shipping-options" role="radiogroup" aria-label="Shipping options">
                                <label class="option-card" [class.selected]="shippingOption() === 'free'">
                                    <input 
                                        type="radio" 
                                        name="shipping" 
                                        value="free" 
                                        [checked]="shippingOption() === 'free'"
                                        (change)="shippingOption.set('free')">
                                    <div class="option-content">
                                        <div class="option-header">
                                            <span class="option-icon">📦</span>
                                            <span class="option-title">Free Shipping</span>
                                            <span class="option-price free">FREE</span>
                                        </div>
                                        <p class="option-description">Standard delivery in 5-7 business days</p>
                                    </div>
                                    <div class="option-check">✓</div>
                                </label>

                                <label class="option-card" [class.selected]="shippingOption() === 'expedited'">
                                    <input 
                                        type="radio" 
                                        name="shipping" 
                                        value="expedited" 
                                        [checked]="shippingOption() === 'expedited'"
                                        (change)="shippingOption.set('expedited')">
                                    <div class="option-content">
                                        <div class="option-header">
                                            <span class="option-icon">⚡</span>
                                            <span class="option-title">Expedited Shipping</span>
                                            <span class="option-price">+$5.00</span>
                                        </div>
                                        <p class="option-description">Express delivery in 2-3 business days</p>
                                    </div>
                                    <div class="option-check">✓</div>
                                </label>
                            </div>
                        </div>

                        <!-- Gift Option -->
                        <div class="form-section">
                            <div class="section-title">
                                <span class="title-icon">🎁</span>
                                <h2>Gift Options</h2>
                            </div>
                            <p class="section-hint">Make this order a special gift</p>

                            <label class="checkbox-card" [class.selected]="isGift()">
                                <input 
                                    type="checkbox" 
                                    [checked]="isGift()"
                                    (change)="isGift.set(!isGift())">
                                <div class="checkbox-content">
                                    <span class="checkbox-icon">🎁</span>
                                    <div class="checkbox-text">
                                        <span class="checkbox-title">This is a gift</span>
                                        <span class="checkbox-description">Add a personal message to include with the package</span>
                                    </div>
                                </div>
                                <div class="checkbox-mark">✓</div>
                            </label>

                            @if (isGift()) {
                                <div class="gift-message-section anim-fade-in">
                                    <label for="giftMessage" class="form-label">Gift Message</label>
                                    <textarea 
                                        id="giftMessage" 
                                        class="form-input form-textarea" 
                                        [formField]="shippingForm.giftMessage"
                                        placeholder="Write a heartfelt message for the recipient..."
                                        rows="4"></textarea>
                                    <p class="character-count">{{ shippingForm.giftMessage().value().length }}/500 characters</p>
                                </div>
                            }
                        </div>

                        <!-- Payment Method -->
                        <div class="form-section">
                            <div class="section-title">
                                <span class="title-icon">💳</span>
                                <h2>Payment Method</h2>
                            </div>
                            <p class="section-hint">Select your preferred payment option</p>

                            <div class="payment-options" role="radiogroup" aria-label="Payment method">
                                <label class="payment-card" [class.selected]="paymentMethod() === 'card'">
                                    <input 
                                        type="radio" 
                                        name="payment" 
                                        value="card" 
                                        [checked]="paymentMethod() === 'card'"
                                        (change)="paymentMethod.set('card')">
                                    <div class="payment-icon">💳</div>
                                    <span class="payment-title">Credit / Debit Card</span>
                                    <div class="payment-check">✓</div>
                                </label>

                                <label class="payment-card" [class.selected]="paymentMethod() === 'apple-pay'">
                                    <input 
                                        type="radio" 
                                        name="payment" 
                                        value="apple-pay" 
                                        [checked]="paymentMethod() === 'apple-pay'"
                                        (change)="paymentMethod.set('apple-pay')">
                                    <div class="payment-icon">🍎</div>
                                    <span class="payment-title">Apple Pay</span>
                                    <div class="payment-check">✓</div>
                                </label>

                                <label class="payment-card" [class.selected]="paymentMethod() === 'google-pay'">
                                    <input 
                                        type="radio" 
                                        name="payment" 
                                        value="google-pay" 
                                        [checked]="paymentMethod() === 'google-pay'"
                                        (change)="paymentMethod.set('google-pay')">
                                    <div class="payment-icon">🔷</div>
                                    <span class="payment-title">Google Pay</span>
                                    <div class="payment-check">✓</div>
                                </label>

                                <label class="payment-card" [class.selected]="paymentMethod() === 'venmo'">
                                    <input 
                                        type="radio" 
                                        name="payment" 
                                        value="venmo" 
                                        [checked]="paymentMethod() === 'venmo'"
                                        (change)="paymentMethod.set('venmo')">
                                    <div class="payment-icon">💙</div>
                                    <span class="payment-title">Venmo</span>
                                    <div class="payment-check">✓</div>
                                </label>
                            </div>

                            <!-- Payment Details Section -->
                            @if (paymentMethod()) {
                                <div class="payment-details anim-fade-in">
                                    @if (paymentMethod() === 'card') {
                                        <div class="card-form">
                                            <div class="form-group">
                                                <label for="cardNumber" class="form-label">Card Number <span class="required">*</span></label>
                                                <input 
                                                    type="text" 
                                                    id="cardNumber" 
                                                    class="form-input" 
                                                    [class.invalid]="cardForm.cardNumber().touched() && !cardForm.cardNumber().valid()"
                                                    [formField]="cardForm.cardNumber"
                                                    placeholder="1234 5678 9012 3456"
                                                    autocomplete="cc-number">
                                                @if (cardForm.cardNumber().touched() && cardForm.cardNumber().errors().length > 0) {
                                                    <div class="field-error">
                                                        {{ cardForm.cardNumber().errors()[0].message }}
                                                    </div>
                                                }
                                            </div>
                                            <div class="form-row">
                                                <div class="form-group">
                                                    <label for="expiryDate" class="form-label">Expiry Date <span class="required">*</span></label>
                                                    <input 
                                                        type="text" 
                                                        id="expiryDate" 
                                                        class="form-input" 
                                                        [class.invalid]="cardForm.expiryDate().touched() && !cardForm.expiryDate().valid()"
                                                        [formField]="cardForm.expiryDate"
                                                        placeholder="MM/YY"
                                                        autocomplete="cc-exp">
                                                    @if (cardForm.expiryDate().touched() && cardForm.expiryDate().errors().length > 0) {
                                                        <div class="field-error">
                                                            {{ cardForm.expiryDate().errors()[0].message }}
                                                        </div>
                                                    }
                                                </div>
                                                <div class="form-group">
                                                    <label for="cvv" class="form-label">CVV <span class="required">*</span></label>
                                                    <input 
                                                        type="text" 
                                                        id="cvv" 
                                                        class="form-input" 
                                                        [class.invalid]="cardForm.cvv().touched() && !cardForm.cvv().valid()"
                                                        [formField]="cardForm.cvv"
                                                        placeholder="123"
                                                        autocomplete="cc-csc">
                                                    @if (cardForm.cvv().touched() && cardForm.cvv().errors().length > 0) {
                                                        <div class="field-error">
                                                            {{ cardForm.cvv().errors()[0].message }}
                                                        </div>
                                                    }
                                                </div>
                                            </div>
                                            <div class="form-group">
                                                <label for="nameOnCard" class="form-label">Name on Card <span class="required">*</span></label>
                                                <input 
                                                    type="text" 
                                                    id="nameOnCard" 
                                                    class="form-input" 
                                                    [class.invalid]="cardForm.nameOnCard().touched() && !cardForm.nameOnCard().valid()"
                                                    [formField]="cardForm.nameOnCard"
                                                    placeholder="As it appears on your card"
                                                    autocomplete="cc-name">
                                                @if (cardForm.nameOnCard().touched() && cardForm.nameOnCard().errors().length > 0) {
                                                    <div class="field-error">
                                                        {{ cardForm.nameOnCard().errors()[0].message }}
                                                    </div>
                                                }
                                            </div>
                                            <div class="security-note">
                                                <span class="lock-icon">🔒</span>
                                                <span>Your payment information is encrypted and secure</span>
                                            </div>
                                        </div>
                                    } @else if (paymentMethod() === 'apple-pay' || paymentMethod() === 'google-pay') {
                                        <div class="wallet-prompt">
                                            <div class="wallet-icon">{{ paymentMethod() === 'apple-pay' ? '🍎' : '🔷' }}</div>
                                            <h3>{{ paymentMethod() === 'apple-pay' ? 'Apple Pay' : 'Google Pay' }}</h3>
                                            <div class="wallet-instruction">
                                                <span class="instruction-icon">📱</span>
                                                <p><strong>Double-click the power button</strong> on your device to access your wallet and complete the payment.</p>
                                            </div>
                                            <p class="wallet-note">Make sure your device is unlocked and ready.</p>
                                        </div>
                                    } @else if (paymentMethod() === 'venmo') {
                                        <div class="venmo-form">
                                            <div class="form-group">
                                                <label for="venmoUsername" class="form-label">Venmo Username <span class="required">*</span></label>
                                                <div class="input-with-prefix">
                                                    <span class="input-prefix">@</span>
                                                    <input 
                                                        type="text" 
                                                        id="venmoUsername" 
                                                        class="form-input" 
                                                        [class.invalid]="venmoForm.venmoUsername().touched() && !venmoForm.venmoUsername().valid()"
                                                        [formField]="venmoForm.venmoUsername"
                                                        placeholder="yourusername">
                                                </div>
                                                @if (venmoForm.venmoUsername().touched() && venmoForm.venmoUsername().errors().length > 0) {
                                                    <div class="field-error">
                                                        {{ venmoForm.venmoUsername().errors()[0].message }}
                                                    </div>
                                                }
                                            </div>
                                            <div class="venmo-note">
                                                <span class="note-icon">💡</span>
                                                <p>A payment request will be sent to your Venmo account. Please ensure your Venmo app is set up to receive notifications.</p>
                                            </div>
                                        </div>
                                    }
                                </div>
                            }
                        </div>

                        <!-- Place Order Button -->
                        <button type="submit" class="place-order-btn" [disabled]="!isFormValid()">
                            <span class="btn-content">
                                <span>Place Order</span>
                                <span class="order-total">\${{ grandTotal().toFixed(2) }}</span>
                            </span>
                            <span class="btn-arrow">→</span>
                        </button>

                        <p class="terms-note">
                            By placing your order, you agree to our 
                            <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a>.
                        </p>
                    </section>
                </form>
            }
        </div>
    `,
    styles: [`
        :host {
            display: block;
        }

        .checkout-page {
            max-width: 1200px;
            margin: 0 auto;
            padding: var(--space-lg) 0;
        }

        /* Back Link */
        .back-link {
            display: inline-flex;
            align-items: center;
            gap: var(--space-sm);
            color: var(--color-text-muted);
            font-size: 0.85rem;
            font-weight: 500;
            letter-spacing: 0.05em;
            text-decoration: none;
            transition: all 0.3s var(--ease-out-expo);
            margin-bottom: var(--space-lg);
        }

        .back-link:hover {
            color: var(--color-accent-primary);
        }

        .back-arrow {
            transition: transform 0.3s var(--ease-out-expo);
        }

        .back-link:hover .back-arrow {
            transform: translateX(-4px);
        }

        /* Page Header */
        .page-header {
            text-align: center;
            margin-bottom: var(--space-xl);
        }

        .header-deco {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: var(--space-md);
            margin-bottom: var(--space-md);
        }

        .deco-line {
            width: 60px;
            height: 2px;
            background: var(--gradient-accent);
        }

        .deco-diamond {
            color: var(--color-accent-primary);
            font-size: 0.75rem;
        }

        .page-header h1 {
            font-family: var(--font-display);
            font-size: clamp(2rem, 5vw, 3rem);
            font-weight: 700;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            margin-bottom: var(--space-sm);
            background: var(--gradient-accent);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .page-subtitle {
            font-size: 1rem;
            color: var(--color-text-muted);
            font-weight: 300;
        }

        /* Empty Cart Message */
        .empty-cart-message {
            text-align: center;
            padding: var(--space-3xl) var(--space-lg);
        }

        .empty-icon {
            font-size: 5rem;
            opacity: 0.3;
            margin-bottom: var(--space-lg);
        }

        .empty-cart-message h2 {
            font-family: var(--font-display);
            font-size: 1.5rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            margin-bottom: var(--space-md);
        }

        .empty-cart-message p {
            color: var(--color-text-muted);
            margin-bottom: var(--space-xl);
        }

        /* Checkout Layout */
        .checkout-layout {
            display: grid;
            grid-template-columns: 1fr 1.2fr;
            gap: var(--space-xl);
            align-items: start;
        }

        /* Order Summary */
        .order-summary {
            background: var(--color-bg-card);
            border: 1px solid var(--color-border);
            padding: var(--space-lg);
            position: sticky;
            top: 100px;
        }

        .section-title {
            display: flex;
            align-items: center;
            gap: var(--space-sm);
            margin-bottom: var(--space-xs);
        }

        .title-icon {
            font-size: 1.25rem;
        }

        .section-title h2 {
            font-family: var(--font-display);
            font-size: 1.1rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: var(--color-text-primary);
        }

        .section-hint {
            font-size: 0.8rem;
            color: var(--color-text-muted);
            margin-bottom: var(--space-md);
            padding-bottom: var(--space-md);
            border-bottom: 1px solid var(--color-border);
        }

        /* Cart Items in Summary */
        .cart-items {
            max-height: 350px;
            overflow-y: auto;
            margin-bottom: var(--space-md);
        }

        .cart-item {
            display: flex;
            gap: var(--space-sm);
            padding: var(--space-sm);
            background: var(--color-surface);
            border: 1px solid var(--color-border);
            margin-bottom: var(--space-sm);
            transition: all 0.3s var(--ease-out-expo);
        }

        .cart-item:hover {
            background: var(--color-surface-hover);
            border-color: var(--color-accent-primary);
        }

        .item-cover {
            width: 45px;
            height: 60px;
            background: var(--color-bg-secondary);
            border: 1px solid var(--color-border);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.25rem;
            flex-shrink: 0;
        }

        .item-details {
            flex: 1;
            min-width: 0;
        }

        .item-title {
            font-family: var(--font-display);
            font-size: 0.8rem;
            font-weight: 700;
            letter-spacing: 0.02em;
            text-transform: uppercase;
            color: var(--color-text-primary);
            margin: 0 0 0.15rem 0;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .item-author {
            font-size: 0.7rem;
            color: var(--color-text-muted);
            margin: 0 0 var(--space-xs) 0;
            font-style: italic;
            font-weight: 300;
        }

        .item-price {
            font-family: var(--font-display);
            font-size: 0.85rem;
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
            gap: 0.15rem;
            border: 1px solid var(--color-border);
        }

        .qty-btn {
            width: 24px;
            height: 24px;
            border: none;
            background: var(--color-bg-secondary);
            color: var(--color-text-primary);
            cursor: pointer;
            font-size: 0.9rem;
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
            min-width: 24px;
            text-align: center;
            font-family: var(--font-display);
            font-size: 0.8rem;
            font-weight: 700;
            color: var(--color-text-primary);
        }

        .remove-btn {
            background: none;
            border: none;
            cursor: pointer;
            font-size: 0.9rem;
            padding: 0;
            opacity: 0.5;
            transition: all 0.2s var(--ease-out-expo);
        }

        .remove-btn:hover {
            opacity: 1;
            transform: scale(1.1);
        }

        /* Order Totals */
        .order-totals {
            padding-top: var(--space-md);
            border-top: 1px solid var(--color-border);
        }

        .total-row {
            display: flex;
            justify-content: space-between;
            padding: var(--space-xs) 0;
            font-size: 0.9rem;
            color: var(--color-text-secondary);
        }

        .total-row.grand-total {
            border-top: 2px solid var(--color-accent-primary);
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

        /* Checkout Form */
        .checkout-form {
            display: flex;
            flex-direction: column;
            gap: var(--space-lg);
        }

        .form-section {
            background: var(--color-bg-card);
            border: 1px solid var(--color-border);
            padding: var(--space-lg);
        }

        /* Form Elements */
        .form-group {
            margin-bottom: var(--space-md);
        }

        .form-label {
            display: block;
            font-family: var(--font-body);
            font-size: 0.85rem;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: var(--color-text-secondary);
            margin-bottom: var(--space-xs);
        }

        .required {
            color: var(--burnt-orange);
        }

        .form-input {
            width: 100%;
            padding: var(--space-md);
            background: var(--color-surface);
            border: 1px solid var(--color-border);
            color: var(--color-text-primary);
            font-family: var(--font-body);
            font-size: 0.95rem;
            transition: all 0.3s var(--ease-out-expo);
        }

        .form-input::placeholder {
            color: var(--color-text-muted);
        }

        .form-input:focus {
            outline: none;
            border-color: var(--color-accent-primary);
            box-shadow: 0 0 0 3px rgba(211, 84, 0, 0.1);
        }

        .form-input.invalid {
            border-color: #e74c3c;
            box-shadow: 0 0 0 3px rgba(231, 76, 60, 0.1);
        }

        .field-error {
            color: #e74c3c;
            font-size: 0.75rem;
            margin-top: var(--space-xs);
            font-weight: 500;
        }

        .form-textarea {
            resize: vertical;
            min-height: 80px;
        }

        .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: var(--space-md);
        }

        .form-row-3 {
            grid-template-columns: 2fr 1fr 1.5fr;
        }

        /* Shipping Options */
        .shipping-options {
            display: flex;
            flex-direction: column;
            gap: var(--space-sm);
        }

        .option-card {
            display: flex;
            align-items: center;
            gap: var(--space-md);
            padding: var(--space-md);
            background: var(--color-surface);
            border: 2px solid var(--color-border);
            cursor: pointer;
            transition: all 0.3s var(--ease-out-expo);
        }

        .option-card input[type="radio"] {
            display: none;
        }

        .option-card:hover {
            background: var(--color-surface-hover);
            border-color: var(--color-accent-primary);
        }

        .option-card.selected {
            border-color: var(--color-accent-primary);
            background: rgba(211, 84, 0, 0.08);
        }

        .option-content {
            flex: 1;
        }

        .option-header {
            display: flex;
            align-items: center;
            gap: var(--space-sm);
            margin-bottom: 0.25rem;
        }

        .option-icon {
            font-size: 1.25rem;
        }

        .option-title {
            font-family: var(--font-display);
            font-size: 0.9rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: var(--color-text-primary);
        }

        .option-price {
            margin-left: auto;
            font-family: var(--font-display);
            font-size: 0.85rem;
            font-weight: 700;
            color: var(--color-text-secondary);
        }

        .option-price.free {
            color: var(--avocado);
        }

        .option-description {
            font-size: 0.8rem;
            color: var(--color-text-muted);
            margin: 0;
        }

        .option-check {
            width: 24px;
            height: 24px;
            border: 2px solid var(--color-border);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.8rem;
            font-weight: 700;
            color: transparent;
            transition: all 0.3s var(--ease-out-expo);
        }

        .option-card.selected .option-check {
            background: var(--gradient-accent);
            border-color: var(--color-accent-primary);
            color: var(--cream);
        }

        /* Checkbox Card (Gift) */
        .checkbox-card {
            display: flex;
            align-items: center;
            gap: var(--space-md);
            padding: var(--space-md);
            background: var(--color-surface);
            border: 2px solid var(--color-border);
            cursor: pointer;
            transition: all 0.3s var(--ease-out-expo);
        }

        .checkbox-card input[type="checkbox"] {
            display: none;
        }

        .checkbox-card:hover {
            background: var(--color-surface-hover);
            border-color: var(--color-accent-primary);
        }

        .checkbox-card.selected {
            border-color: var(--color-accent-primary);
            background: rgba(211, 84, 0, 0.08);
        }

        .checkbox-content {
            display: flex;
            align-items: center;
            gap: var(--space-md);
            flex: 1;
        }

        .checkbox-icon {
            font-size: 1.5rem;
        }

        .checkbox-text {
            display: flex;
            flex-direction: column;
            gap: 0.15rem;
        }

        .checkbox-title {
            font-family: var(--font-display);
            font-size: 0.9rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: var(--color-text-primary);
        }

        .checkbox-description {
            font-size: 0.8rem;
            color: var(--color-text-muted);
        }

        .checkbox-mark {
            width: 24px;
            height: 24px;
            border: 2px solid var(--color-border);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.8rem;
            font-weight: 700;
            color: transparent;
            transition: all 0.3s var(--ease-out-expo);
        }

        .checkbox-card.selected .checkbox-mark {
            background: var(--gradient-accent);
            border-color: var(--color-accent-primary);
            color: var(--cream);
        }

        .gift-message-section {
            margin-top: var(--space-md);
        }

        .character-count {
            text-align: right;
            font-size: 0.75rem;
            color: var(--color-text-muted);
            margin-top: var(--space-xs);
        }

        /* Payment Methods */
        .payment-options {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: var(--space-sm);
        }

        .payment-card {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: var(--space-sm);
            padding: var(--space-lg);
            background: var(--color-surface);
            border: 2px solid var(--color-border);
            cursor: pointer;
            transition: all 0.3s var(--ease-out-expo);
            text-align: center;
            position: relative;
        }

        .payment-card input[type="radio"] {
            display: none;
        }

        .payment-card:hover {
            background: var(--color-surface-hover);
            border-color: var(--color-accent-primary);
        }

        .payment-card.selected {
            border-color: var(--color-accent-primary);
            background: rgba(211, 84, 0, 0.08);
        }

        .payment-icon {
            font-size: 2rem;
        }

        .payment-title {
            font-family: var(--font-display);
            font-size: 0.8rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: var(--color-text-primary);
        }

        .payment-check {
            position: absolute;
            top: var(--space-sm);
            right: var(--space-sm);
            width: 20px;
            height: 20px;
            border: 2px solid var(--color-border);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.7rem;
            font-weight: 700;
            color: transparent;
            transition: all 0.3s var(--ease-out-expo);
        }

        .payment-card.selected .payment-check {
            background: var(--gradient-accent);
            border-color: var(--color-accent-primary);
            color: var(--cream);
        }

        /* Payment Details */
        .payment-details {
            margin-top: var(--space-lg);
            padding-top: var(--space-lg);
            border-top: 1px solid var(--color-border);
        }

        .card-form .form-group:last-of-type {
            margin-bottom: var(--space-md);
        }

        .security-note {
            display: flex;
            align-items: center;
            gap: var(--space-sm);
            padding: var(--space-sm) var(--space-md);
            background: rgba(107, 142, 35, 0.1);
            border: 1px solid var(--avocado);
            font-size: 0.8rem;
            color: var(--avocado);
        }

        .lock-icon {
            font-size: 1rem;
        }

        /* Wallet Prompt */
        .wallet-prompt {
            text-align: center;
            padding: var(--space-lg);
        }

        .wallet-icon {
            font-size: 3rem;
            margin-bottom: var(--space-md);
        }

        .wallet-prompt h3 {
            font-family: var(--font-display);
            font-size: 1.25rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            margin-bottom: var(--space-md);
        }

        .wallet-instruction {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: var(--space-md);
            padding: var(--space-md);
            background: rgba(211, 84, 0, 0.08);
            border: 1px solid var(--color-accent-primary);
            margin-bottom: var(--space-md);
        }

        .instruction-icon {
            font-size: 1.5rem;
        }

        .wallet-instruction p {
            margin: 0;
            text-align: left;
            font-size: 0.9rem;
            color: var(--color-text-primary);
        }

        .wallet-note {
            font-size: 0.85rem;
            color: var(--color-text-muted);
        }

        /* Venmo Form */
        .venmo-form .form-group {
            margin-bottom: var(--space-md);
        }

        .input-with-prefix {
            display: flex;
            align-items: center;
            background: var(--color-surface);
            border: 1px solid var(--color-border);
        }

        .input-prefix {
            padding: var(--space-md);
            background: var(--color-bg-secondary);
            color: var(--color-text-muted);
            font-weight: 600;
            border-right: 1px solid var(--color-border);
        }

        .input-with-prefix .form-input {
            border: none;
            flex: 1;
        }

        .input-with-prefix .form-input:focus {
            box-shadow: none;
        }

        .input-with-prefix:focus-within {
            border-color: var(--color-accent-primary);
            box-shadow: 0 0 0 3px rgba(211, 84, 0, 0.1);
        }

        .venmo-note {
            display: flex;
            align-items: flex-start;
            gap: var(--space-sm);
            padding: var(--space-md);
            background: rgba(52, 152, 219, 0.1);
            border: 1px solid #3498db;
        }

        .note-icon {
            font-size: 1rem;
        }

        .venmo-note p {
            margin: 0;
            font-size: 0.85rem;
            color: var(--color-text-secondary);
        }

        /* Place Order Button */
        .place-order-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: var(--space-md);
            width: 100%;
            padding: var(--space-lg);
            background: var(--gradient-accent);
            border: none;
            color: var(--cream);
            font-family: var(--font-display);
            font-size: 1rem;
            font-weight: 700;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            cursor: pointer;
            transition: all 0.4s var(--ease-out-expo);
            box-shadow: var(--shadow-md);
        }

        .place-order-btn:hover:not(:disabled) {
            transform: translateY(-3px);
            box-shadow: var(--shadow-lg), var(--shadow-glow);
        }

        .place-order-btn:disabled {
            opacity: 0.5;
            cursor: not-allowed;
            transform: none;
        }

        .btn-content {
            display: flex;
            align-items: center;
            gap: var(--space-md);
        }

        .order-total {
            padding: var(--space-xs) var(--space-sm);
            background: rgba(255, 255, 255, 0.2);
            font-size: 0.9rem;
        }

        .btn-arrow {
            font-size: 1.25rem;
            transition: transform 0.3s var(--ease-out-expo);
        }

        .place-order-btn:hover:not(:disabled) .btn-arrow {
            transform: translateX(4px);
        }

        .terms-note {
            text-align: center;
            font-size: 0.8rem;
            color: var(--color-text-muted);
        }

        .terms-note a {
            color: var(--color-accent-primary);
            text-decoration: underline;
        }

        /* Buttons */
        .btn {
            display: inline-flex;
            align-items: center;
            gap: var(--space-sm);
            padding: var(--space-md) var(--space-xl);
            font-family: var(--font-body);
            font-size: 0.9rem;
            font-weight: 700;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            text-decoration: none;
            cursor: pointer;
            transition: all 0.3s var(--ease-out-expo);
        }

        .btn-primary {
            background: var(--gradient-accent);
            color: var(--cream);
            border: none;
            box-shadow: var(--shadow-md);
        }

        .btn-primary:hover {
            transform: translateY(-3px);
            box-shadow: var(--shadow-lg), var(--shadow-glow);
        }

        /* Animations */
        .anim-fade-in {
            animation: fadeIn 0.4s var(--ease-out-expo);
        }

        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        /* Responsive */
        @media (max-width: 900px) {
            .checkout-layout {
                grid-template-columns: 1fr;
            }

            .order-summary {
                position: static;
            }

            .payment-options {
                grid-template-columns: repeat(2, 1fr);
            }
        }

        @media (max-width: 600px) {
            .payment-options {
                grid-template-columns: 1fr;
            }

            .form-row,
            .form-row-3 {
                grid-template-columns: 1fr;
            }
        }
    `]
})
export default class CheckoutPageComponent {
    cartService = inject(CartService);
    private router = inject(Router);

    // ===== SHIPPING FORM (Signal Forms) =====
    shippingModel = signal<ShippingFormData>({
        fullName: '',
        streetAddress: '',
        city: '',
        state: '',
        zipCode: '',
        giftMessage: ''
    });

    shippingForm = form(this.shippingModel, (schemaPath) => {
        required(schemaPath.fullName, { message: 'Full name is required' });
        minLength(schemaPath.fullName, 2, { message: 'Name must be at least 2 characters' });

        required(schemaPath.streetAddress, { message: 'Street address is required' });
        minLength(schemaPath.streetAddress, 5, { message: 'Please enter a valid street address' });

        required(schemaPath.city, { message: 'City is required' });
        minLength(schemaPath.city, 2, { message: 'Please enter a valid city name' });

        required(schemaPath.state, { message: 'State is required' });
        pattern(schemaPath.state, /^[A-Za-z]{2}$/, { message: 'Enter 2-letter state code (e.g., NY)' });

        required(schemaPath.zipCode, { message: 'ZIP code is required' });
        pattern(schemaPath.zipCode, /^\d{5}(-\d{4})?$/, { message: 'Enter a valid ZIP code (e.g., 10001 or 10001-1234)' });

        maxLength(schemaPath.giftMessage, 500, { message: 'Gift message cannot exceed 500 characters' });
    });

    // ===== CARD PAYMENT FORM (Signal Forms) =====
    cardModel = signal<CardPaymentData>({
        cardNumber: '',
        expiryDate: '',
        cvv: '',
        nameOnCard: ''
    });

    cardForm = form(this.cardModel, (schemaPath) => {
        required(schemaPath.cardNumber, { message: 'Card number is required' });
        pattern(schemaPath.cardNumber, /^[\d\s]{13,19}$/, { message: 'Enter a valid card number' });

        required(schemaPath.expiryDate, { message: 'Expiry date is required' });
        pattern(schemaPath.expiryDate, /^(0[1-9]|1[0-2])\/\d{2}$/, { message: 'Enter date as MM/YY' });

        required(schemaPath.cvv, { message: 'CVV is required' });
        pattern(schemaPath.cvv, /^\d{3,4}$/, { message: 'Enter 3 or 4 digit CVV' });

        required(schemaPath.nameOnCard, { message: 'Name on card is required' });
        minLength(schemaPath.nameOnCard, 2, { message: 'Please enter the name on your card' });
    });

    // ===== VENMO PAYMENT FORM (Signal Forms) =====
    venmoModel = signal<VenmoPaymentData>({
        venmoUsername: ''
    });

    venmoForm = form(this.venmoModel, (schemaPath) => {
        required(schemaPath.venmoUsername, { message: 'Venmo username is required' });
        minLength(schemaPath.venmoUsername, 3, { message: 'Username must be at least 3 characters' });
        pattern(schemaPath.venmoUsername, /^[a-zA-Z0-9_-]+$/, { message: 'Username can only contain letters, numbers, underscores, and hyphens' });
    });

    // ===== OTHER STATE =====
    shippingOption = signal<ShippingOption>('free');
    isGift = signal(false);
    paymentMethod = signal<PaymentMethod>(null);

    // Computed grand total
    grandTotal = computed(() => {
        const subtotal = this.cartService.totalPrice();
        const shippingCost = this.shippingOption() === 'expedited' ? 5 : 0;
        return subtotal + shippingCost;
    });

    // Form validation - checks all required fields based on context
    isFormValid = computed(() => {
        // Check shipping form validity
        const shippingValid = this.shippingForm.fullName().valid() &&
            this.shippingForm.streetAddress().valid() &&
            this.shippingForm.city().valid() &&
            this.shippingForm.state().valid() &&
            this.shippingForm.zipCode().valid();

        if (!shippingValid) {
            return false;
        }

        // Check payment method is selected
        const method = this.paymentMethod();
        if (!method) {
            return false;
        }

        // Validate payment-specific forms
        if (method === 'card') {
            return this.cardForm.cardNumber().valid() &&
                this.cardForm.expiryDate().valid() &&
                this.cardForm.cvv().valid() &&
                this.cardForm.nameOnCard().valid();
        }

        if (method === 'venmo') {
            return this.venmoForm.venmoUsername().valid();
        }

        // Apple Pay and Google Pay don't require additional fields
        return true;
    });

    onSubmit(event: Event): void {
        event.preventDefault();

        if (!this.isFormValid()) {
            return;
        }

        // Collect all form data
        const orderData = {
            shipping: this.shippingModel(),
            shippingMethod: this.shippingOption(),
            isGift: this.isGift(),
            paymentMethod: this.paymentMethod(),
            payment: this.paymentMethod() === 'card' ? this.cardModel() :
                this.paymentMethod() === 'venmo' ? this.venmoModel() : null,
            items: this.cartService.items(),
            total: this.grandTotal()
        };

        console.log('Order submitted:', orderData);

        // In a real app, you would send this to an API
        // For now, clear the cart and show a success message
        this.cartService.clearCart();
        this.router.navigate(['/']);
    }
}
