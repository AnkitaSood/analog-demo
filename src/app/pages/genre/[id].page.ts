import { Component, inject, Input, signal, computed, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BookService, Genre } from '../../services/book.service';
import { CartService, Book } from '../../services/cart.service';

@Component({
    selector: 'app-genre-page',
    standalone: true,
    imports: [CommonModule, RouterLink],
    template: `
        @if (genre()) {
            <!-- Breadcrumb -->
            <nav class="breadcrumb anim-fade-up delay-0">
                <a routerLink="/">Home</a>
                <span class="separator">◇</span>
                <span class="current">{{ genre()?.name }}</span>
            </nav>

            <!-- Genre Header -->
            <header class="genre-header anim-fade-up delay-1" [style.--gradient]="genre()?.gradient">
                <div class="header-pattern"></div>
                <div class="header-content">
                    <div class="header-icon">
                        <span class="genre-icon">{{ genre()?.icon }}</span>
                        <div class="icon-ring"></div>
                    </div>
                    <div class="header-text">
                        <div class="header-deco">
                            <span class="deco-line"></span>
                            <span class="deco-diamond">◆</span>
                        </div>
                        <h1>{{ genre()?.name }}</h1>
                        <p class="genre-description">{{ genre()?.description }}</p>
                        <div class="genre-stats">
                            <span class="stat">
                                <span class="stat-icon">📚</span>
                                {{ genre()?.bookCount?.toLocaleString() }} books
                            </span>
                            <span class="stat-divider">|</span>
                            <span class="stat">
                                <span class="stat-icon">⭐</span>
                                Top 10 bestsellers
                            </span>
                        </div>
                    </div>
                </div>
                <div class="header-corner tl"></div>
                <div class="header-corner tr"></div>
            </header>

            <!-- Books Section -->
            <section class="books-section">
                <div class="section-header anim-fade-up delay-2">
                    <div class="header-line"></div>
                    <h2>Top 10 Books in {{ genre()?.name }}</h2>
                    <p>Curated from Goodreads reader reviews and ratings</p>
                </div>

                <div class="books-grid">
                    @for (book of books(); track book.id; let i = $index) {
                        <article class="book-card anim-fade-up" [style.animation-delay]="(i * 60 + 300) + 'ms'">
                            <div class="book-rank">#{{ i + 1 }}</div>
                            <div class="card-accent"></div>
                            
                            <div class="book-cover">
                                <span class="cover-emoji">{{ book.cover }}</span>
                                <div class="cover-pattern"></div>
                            </div>
                            
                            <div class="book-info">
                                <h3 class="book-title">{{ book.title }}</h3>
                                <p class="book-author">by {{ book.author }}</p>
                                <div class="book-rating">
                                    <span class="stars">{{ getStars(book.rating) }}</span>
                                    <span class="rating-value">{{ book.rating.toFixed(1) }}</span>
                                </div>
                            </div>
                            
                            <div class="book-footer">
                                <div class="book-price">
                                    <span class="currency">$</span>
                                    <span class="price-value">{{ book.price.toFixed(2) }}</span>
                                </div>
                                <button 
                                    class="add-to-cart-btn"
                                    (click)="addToCart(book)"
                                    [class.added]="isInCart(book.id)">
                                    @if (isInCart(book.id)) {
                                        <span class="btn-icon">✓</span>
                                        <span>Added</span>
                                    } @else {
                                        <span class="btn-icon">+</span>
                                        <span>Add to Cart</span>
                                    }
                                </button>
                            </div>
                            
                            <div class="card-corners">
                                <span class="corner tl"></span>
                                <span class="corner tr"></span>
                                <span class="corner bl"></span>
                                <span class="corner br"></span>
                            </div>
                        </article>
                    }
                </div>
            </section>

            <!-- Back Link -->
            <div class="back-section anim-fade-up">
                <a routerLink="/" class="back-link">
                    <span class="back-arrow">←</span>
                    <span class="back-text">Browse All Genres</span>
                    <span class="back-deco">◆</span>
                </a>
            </div>
        } @else {
            <div class="not-found">
                <div class="not-found-icon">📚</div>
                <h1>Genre Not Found</h1>
                <p>The genre you're looking for doesn't exist.</p>
                <a routerLink="/" class="back-btn">
                    <span>Back to Home</span>
                    <span class="btn-arrow">→</span>
                </a>
            </div>
        }
    `,
    styles: [`
        :host {
            display: block;
        }

        /* ===== BREADCRUMB ===== */
        .breadcrumb {
            display: flex;
            align-items: center;
            gap: var(--space-sm);
            padding: var(--space-md) 0;
            font-size: 0.85rem;
            font-weight: 500;
            letter-spacing: 0.1em;
            text-transform: uppercase;
        }

        .breadcrumb a {
            color: var(--color-text-muted);
            text-decoration: none;
            transition: color 0.3s var(--ease-out-expo);
        }

        .breadcrumb a:hover {
            color: var(--color-accent-primary);
        }

        .separator {
            color: var(--color-accent-primary);
            font-size: 0.5rem;
        }

        .current {
            color: var(--color-text-primary);
            font-weight: 700;
        }

        /* ===== GENRE HEADER ===== */
        .genre-header {
            position: relative;
            padding: var(--space-2xl);
            margin-bottom: var(--space-xl);
            background: var(--color-bg-card);
            border: 1px solid var(--color-border);
            overflow: hidden;
            
            /* Art Deco corners */
            clip-path: polygon(
                0 24px,
                24px 0,
                calc(100% - 24px) 0,
                100% 24px,
                100% calc(100% - 24px),
                calc(100% - 24px) 100%,
                24px 100%,
                0 calc(100% - 24px)
            );
        }

        .header-pattern {
            position: absolute;
            inset: 0;
            background: var(--gradient);
            opacity: 0.08;
        }

        .header-pattern::after {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(
                180deg,
                transparent 0%,
                var(--color-bg-primary) 100%
            );
        }

        .header-content {
            position: relative;
            display: flex;
            align-items: center;
            gap: var(--space-xl);
            z-index: 1;
        }

        .header-icon {
            position: relative;
        }

        .genre-icon {
            font-size: 5rem;
            display: block;
            filter: drop-shadow(0 10px 30px rgba(0, 0, 0, 0.4));
        }

        .icon-ring {
            position: absolute;
            inset: -20px;
            border: 2px solid var(--color-accent-primary);
            border-radius: 50%;
            opacity: 0.3;
        }

        .header-text {
            flex: 1;
        }

        .header-deco {
            display: flex;
            align-items: center;
            gap: var(--space-sm);
            margin-bottom: var(--space-md);
        }

        .deco-line {
            width: 40px;
            height: 2px;
            background: var(--gradient-accent);
        }

        .deco-diamond {
            color: var(--color-accent-primary);
            font-size: 0.6rem;
        }

        .header-text h1 {
            font-family: var(--font-display);
            font-size: clamp(2.5rem, 5vw, 3.5rem);
            font-weight: 900;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            background: linear-gradient(135deg, var(--color-text-primary) 0%, var(--color-text-secondary) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin-bottom: var(--space-sm);
        }

        .genre-description {
            font-size: 1.1rem;
            color: var(--color-text-secondary);
            margin-bottom: var(--space-md);
            font-weight: 300;
        }

        .genre-stats {
            display: flex;
            gap: var(--space-md);
            align-items: center;
        }

        .genre-stats .stat {
            display: flex;
            align-items: center;
            gap: var(--space-xs);
            font-size: 0.85rem;
            color: var(--color-text-muted);
            font-weight: 500;
            letter-spacing: 0.05em;
        }

        .stat-divider {
            color: var(--color-border);
        }

        .header-corner {
            position: absolute;
            width: 40px;
            height: 40px;
            border-style: solid;
            border-color: var(--color-accent-primary);
            opacity: 0.4;
        }

        .header-corner.tl { top: 16px; left: 16px; border-width: 2px 0 0 2px; }
        .header-corner.tr { top: 16px; right: 16px; border-width: 2px 2px 0 0; }

        /* ===== BOOKS SECTION ===== */
        .books-section {
            padding: var(--space-lg) 0;
        }

        .section-header {
            margin-bottom: var(--space-xl);
        }

        .header-line {
            width: 60px;
            height: 3px;
            background: var(--gradient-accent);
            margin-bottom: var(--space-md);
        }

        .section-header h2 {
            font-family: var(--font-display);
            font-size: 1.75rem;
            font-weight: 700;
            letter-spacing: 0.05em;
            text-transform: uppercase;
            margin-bottom: var(--space-sm);
        }

        .section-header p {
            color: var(--color-text-muted);
            font-weight: 300;
        }

        /* Books Grid */
        .books-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: var(--space-lg);
        }

        .book-card {
            position: relative;
            background: var(--color-bg-card);
            border: 1px solid var(--color-border);
            padding: var(--space-lg);
            transition: all 0.5s var(--ease-out-expo);
            overflow: hidden;
        }

        .book-card:hover {
            background: var(--color-bg-card-hover);
            transform: translateY(-8px);
            box-shadow: var(--shadow-lg), var(--shadow-glow);
        }

        .book-rank {
            position: absolute;
            top: var(--space-md);
            right: var(--space-md);
            font-family: var(--font-display);
            font-size: 0.7rem;
            font-weight: 700;
            padding: var(--space-xs) var(--space-sm);
            background: var(--gradient-accent);
            color: var(--cream);
            letter-spacing: 0.1em;
            z-index: 2;
        }

        .card-accent {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 3px;
            background: var(--gradient-accent);
            opacity: 0;
            transition: opacity 0.4s var(--ease-out-expo);
        }

        .book-card:hover .card-accent {
            opacity: 1;
        }

        .book-cover {
            position: relative;
            width: 100%;
            height: 180px;
            background: var(--color-surface);
            border: 1px solid var(--color-border);
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: var(--space-md);
            overflow: hidden;
        }

        .cover-emoji {
            font-size: 4.5rem;
            position: relative;
            z-index: 1;
        }

        .cover-pattern {
            position: absolute;
            inset: 0;
            background: 
                linear-gradient(45deg, transparent 40%, var(--color-border) 41%, var(--color-border) 42%, transparent 43%),
                linear-gradient(-45deg, transparent 40%, var(--color-border) 41%, var(--color-border) 42%, transparent 43%);
            background-size: 20px 20px;
            opacity: 0.5;
        }

        .book-info {
            margin-bottom: var(--space-md);
        }

        .book-title {
            font-family: var(--font-display);
            font-size: 1.1rem;
            font-weight: 700;
            letter-spacing: 0.02em;
            text-transform: uppercase;
            color: var(--color-text-primary);
            margin-bottom: 0.25rem;
            line-height: 1.3;
        }

        .book-author {
            font-size: 0.9rem;
            color: var(--color-text-muted);
            margin-bottom: var(--space-sm);
            font-weight: 300;
            font-style: italic;
        }

        .book-rating {
            display: flex;
            align-items: center;
            gap: var(--space-sm);
        }

        .stars {
            font-size: 0.85rem;
            letter-spacing: 2px;
        }

        .rating-value {
            font-family: var(--font-display);
            font-size: 0.9rem;
            font-weight: 700;
            color: var(--color-text-secondary);
        }

        .book-footer {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding-top: var(--space-md);
            border-top: 1px solid var(--color-border);
        }

        .book-price {
            display: flex;
            align-items: baseline;
        }

        .currency {
            font-size: 1rem;
            font-weight: 600;
            color: var(--avocado);
        }

        .price-value {
            font-family: var(--font-display);
            font-size: 1.75rem;
            font-weight: 700;
            background: var(--gradient-secondary);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .add-to-cart-btn {
            display: flex;
            align-items: center;
            gap: var(--space-sm);
            padding: var(--space-sm) var(--space-md);
            background: var(--gradient-accent);
            border: none;
            color: var(--cream);
            font-family: var(--font-body);
            font-size: 0.8rem;
            font-weight: 700;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            cursor: pointer;
            transition: all 0.3s var(--ease-out-expo);
            box-shadow: var(--shadow-sm);
        }

        .add-to-cart-btn:hover {
            transform: translateY(-2px);
            box-shadow: var(--shadow-md);
        }

        .add-to-cart-btn.added {
            background: var(--gradient-secondary);
        }

        .btn-icon {
            font-size: 1rem;
        }

        /* Card corners */
        .card-corners .corner {
            position: absolute;
            width: 16px;
            height: 16px;
            border-style: solid;
            border-color: var(--color-accent-primary);
            opacity: 0;
            transition: opacity 0.4s var(--ease-out-expo);
        }

        .card-corners .corner.tl { top: 6px; left: 6px; border-width: 2px 0 0 2px; }
        .card-corners .corner.tr { top: 6px; right: 6px; border-width: 2px 2px 0 0; }
        .card-corners .corner.bl { bottom: 6px; left: 6px; border-width: 0 0 2px 2px; }
        .card-corners .corner.br { bottom: 6px; right: 6px; border-width: 0 2px 2px 0; }

        .book-card:hover .card-corners .corner {
            opacity: 0.5;
        }

        /* ===== BACK SECTION ===== */
        .back-section {
            padding: var(--space-2xl) 0;
            text-align: center;
        }

        .back-link {
            display: inline-flex;
            align-items: center;
            gap: var(--space-md);
            color: var(--color-text-secondary);
            text-decoration: none;
            font-size: 1rem;
            font-weight: 600;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            padding: var(--space-md) var(--space-lg);
            border: 2px solid var(--color-border);
            transition: all 0.4s var(--ease-out-expo);
        }

        .back-link:hover {
            color: var(--color-accent-primary);
            border-color: var(--color-accent-primary);
            background: var(--color-surface);
        }

        .back-arrow {
            transition: transform 0.3s var(--ease-out-expo);
        }

        .back-link:hover .back-arrow {
            transform: translateX(-6px);
        }

        .back-deco {
            font-size: 0.6rem;
            color: var(--color-accent-primary);
            opacity: 0;
            transition: opacity 0.3s var(--ease-out-expo);
        }

        .back-link:hover .back-deco {
            opacity: 1;
        }

        /* ===== NOT FOUND ===== */
        .not-found {
            text-align: center;
            padding: var(--space-3xl) var(--space-lg);
        }

        .not-found-icon {
            font-size: 5rem;
            margin-bottom: var(--space-lg);
            opacity: 0.3;
        }

        .not-found h1 {
            font-family: var(--font-display);
            font-size: 2.5rem;
            font-weight: 700;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            margin-bottom: var(--space-md);
        }

        .not-found p {
            color: var(--color-text-muted);
            margin-bottom: var(--space-xl);
            font-weight: 300;
        }

        .back-btn {
            display: inline-flex;
            align-items: center;
            gap: var(--space-sm);
            padding: var(--space-md) var(--space-xl);
            background: var(--gradient-accent);
            color: var(--cream);
            text-decoration: none;
            font-family: var(--font-body);
            font-weight: 700;
            font-size: 0.9rem;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            transition: all 0.3s var(--ease-out-expo);
            box-shadow: var(--shadow-md);
        }

        .back-btn:hover {
            transform: translateY(-3px);
            box-shadow: var(--shadow-lg), var(--shadow-glow);
        }

        .btn-arrow {
            transition: transform 0.3s var(--ease-out-expo);
        }

        .back-btn:hover .btn-arrow {
            transform: translateX(4px);
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 768px) {
            .header-content {
                flex-direction: column;
                text-align: center;
            }

            .header-deco {
                justify-content: center;
            }

            .genre-stats {
                justify-content: center;
                flex-wrap: wrap;
            }

            .genre-icon {
                font-size: 4rem;
            }

            .book-footer {
                flex-direction: column;
                gap: var(--space-md);
            }

            .add-to-cart-btn {
                width: 100%;
                justify-content: center;
            }

            .books-grid {
                grid-template-columns: 1fr;
            }
        }
    `]
})
export default class GenrePageComponent implements OnChanges {
    private bookService = inject(BookService);
    private cartService = inject(CartService);

    @Input() id?: string;

    private genreId = signal<string | undefined>(undefined);

    genre = computed(() => {
        const id = this.genreId();
        return id ? this.bookService.getGenreById(id) : undefined;
    });

    books = computed(() => {
        const id = this.genreId();
        return id ? this.bookService.getBooksByGenre(id) : [];
    });

    ngOnChanges(changes: SimpleChanges): void {
        if (changes['id']) {
            this.genreId.set(this.id);
        }
    }

    getStars(rating: number): string {
        const fullStars = Math.floor(rating);
        const halfStar = rating % 1 >= 0.5 ? 1 : 0;
        const emptyStars = 5 - fullStars - halfStar;
        return '⭐'.repeat(fullStars) + (halfStar ? '✨' : '') + '☆'.repeat(emptyStars);
    }

    addToCart(book: Book): void {
        this.cartService.addToCart(book);
        this.cartService.openCart();
    }

    isInCart(bookId: string): boolean {
        return this.cartService.items().some(item => item.book.id === bookId);
    }
}
