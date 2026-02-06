import { Injectable, signal } from '@angular/core';
import { Book } from './cart.service';

export interface Genre {
    id: string;
    name: string;
    icon: string;
    description: string;
    gradient: string;
    bookCount: number;
}

@Injectable({
    providedIn: 'root'
})
export class BookService {
    private genres = signal<Genre[]>([
        {
            id: 'romance',
            name: 'Romance',
            icon: '💕',
            description: 'Love stories that capture the heart',
            gradient: 'linear-gradient(135deg, #ff6b9d 0%, #c44569 100%)',
            bookCount: 2847
        },
        {
            id: 'fantasy',
            name: 'Fantasy',
            icon: '🐉',
            description: 'Epic adventures in magical worlds',
            gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            bookCount: 2156
        },
        {
            id: 'thriller',
            name: 'Thriller',
            icon: '🔪',
            description: 'Heart-pounding suspense and mystery',
            gradient: 'linear-gradient(135deg, #434343 0%, #000000 100%)',
            bookCount: 1923
        },
        {
            id: 'literary-fiction',
            name: 'Literary Fiction',
            icon: '📚',
            description: 'Thought-provoking narratives',
            gradient: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
            bookCount: 1654
        },
        {
            id: 'romantasy',
            name: 'Romantasy',
            icon: '✨',
            description: 'Where romance meets fantasy',
            gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            bookCount: 1432
        },
        {
            id: 'horror',
            name: 'Horror',
            icon: '👻',
            description: 'Tales that chill to the bone',
            gradient: 'linear-gradient(135deg, #8e2de2 0%, #4a00e0 100%)',
            bookCount: 1287
        },
        {
            id: 'dystopian',
            name: 'Dystopian',
            icon: '🏚️',
            description: 'Dark visions of the future',
            gradient: 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
            bookCount: 1156
        },
        {
            id: 'mystery',
            name: 'Mystery',
            icon: '🔍',
            description: 'Puzzles waiting to be solved',
            gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)',
            bookCount: 1089
        },
        {
            id: 'ya-fantasy',
            name: 'Young Adult Fantasy',
            icon: '🧙',
            description: 'Coming-of-age magic',
            gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
            bookCount: 987
        },
        {
            id: 'memoir',
            name: 'Memoir',
            icon: '📝',
            description: 'True stories that inspire',
            gradient: 'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)',
            bookCount: 856
        }
    ]);

    private books: Record<string, Book[]> = {
        'romance': [
            { id: 'r1', title: 'Funny Story', author: 'Emily Henry', price: 18.99, cover: '📖', rating: 4.2, genre: 'romance' },
            { id: 'r2', title: 'Just for the Summer', author: 'Abby Jimenez', price: 17.99, cover: '📕', rating: 4.3, genre: 'romance' },
            { id: 'r3', title: 'Great Big Beautiful Life', author: 'Emily Henry', price: 19.99, cover: '📗', rating: 4.5, genre: 'romance' },
            { id: 'r4', title: 'Deep End', author: 'Ali Hazelwood', price: 16.99, cover: '📘', rating: 4.1, genre: 'romance' },
            { id: 'r5', title: 'The Love Hypothesis', author: 'Ali Hazelwood', price: 15.99, cover: '📙', rating: 4.4, genre: 'romance' },
            { id: 'r6', title: 'Beach Read', author: 'Emily Henry', price: 16.99, cover: '📖', rating: 4.2, genre: 'romance' },
            { id: 'r7', title: 'Part of Your World', author: 'Abby Jimenez', price: 17.49, cover: '📕', rating: 4.3, genre: 'romance' },
            { id: 'r8', title: 'Book Lovers', author: 'Emily Henry', price: 18.49, cover: '📗', rating: 4.4, genre: 'romance' },
            { id: 'r9', title: 'Happy Place', author: 'Emily Henry', price: 19.49, cover: '📘', rating: 4.1, genre: 'romance' },
            { id: 'r10', title: 'The Spanish Love Deception', author: 'Elena Armas', price: 16.49, cover: '📙', rating: 4.0, genre: 'romance' }
        ],
        'fantasy': [
            { id: 'f1', title: 'House of Flame and Shadow', author: 'Sarah J. Maas', price: 24.99, cover: '🔥', rating: 4.6, genre: 'fantasy' },
            { id: 'f2', title: 'Wind and Truth', author: 'Brandon Sanderson', price: 29.99, cover: '⚔️', rating: 4.8, genre: 'fantasy' },
            { id: 'f3', title: 'A Court of Thorns and Roses', author: 'Sarah J. Maas', price: 18.99, cover: '🌹', rating: 4.5, genre: 'fantasy' },
            { id: 'f4', title: 'The Way of Kings', author: 'Brandon Sanderson', price: 22.99, cover: '👑', rating: 4.7, genre: 'fantasy' },
            { id: 'f5', title: 'The Name of the Wind', author: 'Patrick Rothfuss', price: 17.99, cover: '🌪️', rating: 4.5, genre: 'fantasy' },
            { id: 'f6', title: 'Mistborn', author: 'Brandon Sanderson', price: 16.99, cover: '🌫️', rating: 4.6, genre: 'fantasy' },
            { id: 'f7', title: 'The Priory of the Orange Tree', author: 'Samantha Shannon', price: 21.99, cover: '🐉', rating: 4.3, genre: 'fantasy' },
            { id: 'f8', title: 'Children of Blood and Bone', author: 'Tomi Adeyemi', price: 18.49, cover: '⚡', rating: 4.2, genre: 'fantasy' },
            { id: 'f9', title: 'The Final Empire', author: 'Brandon Sanderson', price: 17.49, cover: '🏰', rating: 4.5, genre: 'fantasy' },
            { id: 'f10', title: 'Circe', author: 'Madeline Miller', price: 16.99, cover: '🧙‍♀️', rating: 4.4, genre: 'fantasy' }
        ],
        'thriller': [
            { id: 't1', title: 'The Housemaid is Watching', author: 'Freida McFadden', price: 16.99, cover: '👁️', rating: 4.3, genre: 'thriller' },
            { id: 't2', title: 'The Teacher', author: 'Freida McFadden', price: 15.99, cover: '🎓', rating: 4.2, genre: 'thriller' },
            { id: 't3', title: 'The Boyfriend', author: 'Freida McFadden', price: 16.49, cover: '💀', rating: 4.1, genre: 'thriller' },
            { id: 't4', title: 'The Crash', author: 'Freida McFadden', price: 17.99, cover: '🚗', rating: 4.4, genre: 'thriller' },
            { id: 't5', title: 'The Housemaid', author: 'Freida McFadden', price: 14.99, cover: '🏠', rating: 4.5, genre: 'thriller' },
            { id: 't6', title: 'Gone Girl', author: 'Gillian Flynn', price: 15.99, cover: '👩', rating: 4.3, genre: 'thriller' },
            { id: 't7', title: 'The Silent Patient', author: 'Alex Michaelides', price: 17.49, cover: '🤐', rating: 4.4, genre: 'thriller' },
            { id: 't8', title: 'The Girl on the Train', author: 'Paula Hawkins', price: 16.49, cover: '🚂', rating: 4.0, genre: 'thriller' },
            { id: 't9', title: 'Behind Closed Doors', author: 'B.A. Paris', price: 15.49, cover: '🚪', rating: 4.2, genre: 'thriller' },
            { id: 't10', title: 'The Woman in the Window', author: 'A.J. Finn', price: 16.99, cover: '🪟', rating: 3.9, genre: 'thriller' }
        ],
        'literary-fiction': [
            { id: 'lf1', title: 'The Women', author: 'Kristin Hannah', price: 22.99, cover: '👩‍⚕️', rating: 4.6, genre: 'literary-fiction' },
            { id: 'lf2', title: 'The Wedding People', author: 'Alison Espach', price: 19.99, cover: '💒', rating: 4.2, genre: 'literary-fiction' },
            { id: 'lf3', title: 'Tomorrow, and Tomorrow, and Tomorrow', author: 'Gabrielle Zevin', price: 21.99, cover: '🎮', rating: 4.5, genre: 'literary-fiction' },
            { id: 'lf4', title: 'Lessons in Chemistry', author: 'Bonnie Garmus', price: 18.99, cover: '🧪', rating: 4.4, genre: 'literary-fiction' },
            { id: 'lf5', title: 'A Little Life', author: 'Hanya Yanagihara', price: 19.99, cover: '💔', rating: 4.3, genre: 'literary-fiction' },
            { id: 'lf6', title: 'The Nightingale', author: 'Kristin Hannah', price: 17.99, cover: '🐦', rating: 4.7, genre: 'literary-fiction' },
            { id: 'lf7', title: 'The Great Alone', author: 'Kristin Hannah', price: 18.49, cover: '🏔️', rating: 4.5, genre: 'literary-fiction' },
            { id: 'lf8', title: 'Where the Crawdads Sing', author: 'Delia Owens', price: 16.99, cover: '🦞', rating: 4.4, genre: 'literary-fiction' },
            { id: 'lf9', title: 'All the Light We Cannot See', author: 'Anthony Doerr', price: 17.49, cover: '💡', rating: 4.5, genre: 'literary-fiction' },
            { id: 'lf10', title: 'The Kite Runner', author: 'Khaled Hosseini', price: 15.99, cover: '🪁', rating: 4.3, genre: 'literary-fiction' }
        ],
        'romantasy': [
            { id: 'rt1', title: 'Onyx Storm', author: 'Rebecca Yarros', price: 24.99, cover: '⛈️', rating: 4.7, genre: 'romantasy' },
            { id: 'rt2', title: 'Reckless', author: 'Rebecca Yarros', price: 22.99, cover: '💫', rating: 4.5, genre: 'romantasy' },
            { id: 'rt3', title: 'Fourth Wing', author: 'Rebecca Yarros', price: 21.99, cover: '🦋', rating: 4.6, genre: 'romantasy' },
            { id: 'rt4', title: 'Iron Flame', author: 'Rebecca Yarros', price: 23.99, cover: '🔥', rating: 4.4, genre: 'romantasy' },
            { id: 'rt5', title: 'From Blood and Ash', author: 'Jennifer L. Armentrout', price: 18.99, cover: '🩸', rating: 4.3, genre: 'romantasy' },
            { id: 'rt6', title: 'A Kingdom of Flesh and Fire', author: 'Jennifer L. Armentrout', price: 19.99, cover: '👑', rating: 4.4, genre: 'romantasy' },
            { id: 'rt7', title: 'Lights Out', author: 'Navessa Allen', price: 17.99, cover: '🌙', rating: 4.2, genre: 'romantasy' },
            { id: 'rt8', title: 'Kingdom of the Wicked', author: 'Kerri Maniscalco', price: 18.49, cover: '😈', rating: 4.1, genre: 'romantasy' },
            { id: 'rt9', title: 'Serpent & Dove', author: 'Shelby Mahurin', price: 16.99, cover: '🐍', rating: 4.2, genre: 'romantasy' },
            { id: 'rt10', title: 'A Touch of Darkness', author: 'Scarlett St. Clair', price: 17.49, cover: '🖤', rating: 4.0, genre: 'romantasy' }
        ],
        'horror': [
            { id: 'h1', title: 'The Haunting of Hill House', author: 'Shirley Jackson', price: 15.99, cover: '🏚️', rating: 4.4, genre: 'horror' },
            { id: 'h2', title: 'It', author: 'Stephen King', price: 19.99, cover: '🎈', rating: 4.5, genre: 'horror' },
            { id: 'h3', title: 'The Shining', author: 'Stephen King', price: 16.99, cover: '❄️', rating: 4.6, genre: 'horror' },
            { id: 'h4', title: 'Pet Sematary', author: 'Stephen King', price: 15.49, cover: '🐱', rating: 4.3, genre: 'horror' },
            { id: 'h5', title: 'Mexican Gothic', author: 'Silvia Moreno-Garcia', price: 17.99, cover: '🏛️', rating: 4.1, genre: 'horror' },
            { id: 'h6', title: "Bird Box", author: 'Josh Malerman', price: 14.99, cover: '🐦‍⬛', rating: 4.0, genre: 'horror' },
            { id: 'h7', title: 'House of Leaves', author: 'Mark Z. Danielewski', price: 18.99, cover: '📐', rating: 4.2, genre: 'horror' },
            { id: 'h8', title: 'The Exorcist', author: 'William Peter Blatty', price: 14.49, cover: '✝️', rating: 4.3, genre: 'horror' },
            { id: 'h9', title: 'Hell Followed With Us', author: 'Andrew Joseph White', price: 16.49, cover: '🦴', rating: 4.1, genre: 'horror' },
            { id: 'h10', title: 'A Certain Hunger', author: 'Chelsea G. Summers', price: 15.99, cover: '🍽️', rating: 3.9, genre: 'horror' }
        ],
        'dystopian': [
            { id: 'd1', title: 'Sunrise on the Reaping', author: 'Suzanne Collins', price: 22.99, cover: '🌅', rating: 4.5, genre: 'dystopian' },
            { id: 'd2', title: 'The Hunger Games', author: 'Suzanne Collins', price: 15.99, cover: '🏹', rating: 4.6, genre: 'dystopian' },
            { id: 'd3', title: '1984', author: 'George Orwell', price: 14.99, cover: '👁️', rating: 4.5, genre: 'dystopian' },
            { id: 'd4', title: "The Handmaid's Tale", author: 'Margaret Atwood', price: 16.99, cover: '👗', rating: 4.4, genre: 'dystopian' },
            { id: 'd5', title: 'Brave New World', author: 'Aldous Huxley', price: 14.49, cover: '🧬', rating: 4.3, genre: 'dystopian' },
            { id: 'd6', title: 'Fahrenheit 451', author: 'Ray Bradbury', price: 13.99, cover: '🔥', rating: 4.4, genre: 'dystopian' },
            { id: 'd7', title: 'The Road', author: 'Cormac McCarthy', price: 15.49, cover: '🛤️', rating: 4.2, genre: 'dystopian' },
            { id: 'd8', title: 'Station Eleven', author: 'Emily St. John Mandel', price: 16.49, cover: '🎭', rating: 4.1, genre: 'dystopian' },
            { id: 'd9', title: 'Never Let Me Go', author: 'Kazuo Ishiguro', price: 15.99, cover: '🫀', rating: 4.0, genre: 'dystopian' },
            { id: 'd10', title: 'The Giver', author: 'Lois Lowry', price: 12.99, cover: '🧠', rating: 4.3, genre: 'dystopian' }
        ],
        'mystery': [
            { id: 'm1', title: 'The Maid', author: 'Nita Prose', price: 17.99, cover: '🧹', rating: 4.2, genre: 'mystery' },
            { id: 'm2', title: 'The Thursday Murder Club', author: 'Richard Osman', price: 16.99, cover: '🔎', rating: 4.4, genre: 'mystery' },
            { id: 'm3', title: 'A Good Girl\'s Guide to Murder', author: 'Holly Jackson', price: 15.99, cover: '📔', rating: 4.3, genre: 'mystery' },
            { id: 'm4', title: 'And Then There Were None', author: 'Agatha Christie', price: 14.99, cover: '🏝️', rating: 4.6, genre: 'mystery' },
            { id: 'm5', title: 'The Guest List', author: 'Lucy Foley', price: 16.49, cover: '💌', rating: 4.1, genre: 'mystery' },
            { id: 'm6', title: 'In the Woods', author: 'Tana French', price: 15.49, cover: '🌲', rating: 4.2, genre: 'mystery' },
            { id: 'm7', title: 'Big Little Lies', author: 'Liane Moriarty', price: 16.99, cover: '🤫', rating: 4.3, genre: 'mystery' },
            { id: 'm8', title: 'The Seven Husbands of Evelyn Hugo', author: 'Taylor Jenkins Reid', price: 17.49, cover: '💍', rating: 4.5, genre: 'mystery' },
            { id: 'm9', title: 'Murder on the Orient Express', author: 'Agatha Christie', price: 13.99, cover: '🚂', rating: 4.4, genre: 'mystery' },
            { id: 'm10', title: 'The Paris Apartment', author: 'Lucy Foley', price: 15.99, cover: '🗼', rating: 4.0, genre: 'mystery' }
        ],
        'ya-fantasy': [
            { id: 'ya1', title: 'Six of Crows', author: 'Leigh Bardugo', price: 16.99, cover: '🦅', rating: 4.6, genre: 'ya-fantasy' },
            { id: 'ya2', title: 'Legendborn', author: 'Tracy Deonn', price: 17.99, cover: '⚔️', rating: 4.4, genre: 'ya-fantasy' },
            { id: 'ya3', title: 'The Cruel Prince', author: 'Holly Black', price: 15.99, cover: '🧚', rating: 4.3, genre: 'ya-fantasy' },
            { id: 'ya4', title: 'An Ember in the Ashes', author: 'Sabaa Tahir', price: 16.49, cover: '🔥', rating: 4.4, genre: 'ya-fantasy' },
            { id: 'ya5', title: 'Shadow and Bone', author: 'Leigh Bardugo', price: 15.49, cover: '🌑', rating: 4.2, genre: 'ya-fantasy' },
            { id: 'ya6', title: 'Daughter of the Moon Goddess', author: 'Sue Lynn Tan', price: 17.49, cover: '🌙', rating: 4.3, genre: 'ya-fantasy' },
            { id: 'ya7', title: 'The Gilded Wolves', author: 'Roshani Chokshi', price: 16.99, cover: '🐺', rating: 4.1, genre: 'ya-fantasy' },
            { id: 'ya8', title: 'Jade City', author: 'Fonda Lee', price: 18.49, cover: '💚', rating: 4.5, genre: 'ya-fantasy' },
            { id: 'ya9', title: 'Spin the Dawn', author: 'Elizabeth Lim', price: 15.99, cover: '🧵', rating: 4.2, genre: 'ya-fantasy' },
            { id: 'ya10', title: 'These Violent Delights', author: 'Chloe Gong', price: 17.99, cover: '🗡️', rating: 4.3, genre: 'ya-fantasy' }
        ],
        'memoir': [
            { id: 'me1', title: 'Educated', author: 'Tara Westover', price: 18.99, cover: '📖', rating: 4.6, genre: 'memoir' },
            { id: 'me2', title: 'Becoming', author: 'Michelle Obama', price: 21.99, cover: '🌟', rating: 4.7, genre: 'memoir' },
            { id: 'me3', title: 'The Glass Castle', author: 'Jeannette Walls', price: 15.99, cover: '🏠', rating: 4.4, genre: 'memoir' },
            { id: 'me4', title: 'Born a Crime', author: 'Trevor Noah', price: 17.99, cover: '🎤', rating: 4.5, genre: 'memoir' },
            { id: 'me5', title: 'When Breath Becomes Air', author: 'Paul Kalanithi', price: 16.49, cover: '🫁', rating: 4.6, genre: 'memoir' },
            { id: 'me6', title: 'I Know Why the Caged Bird Sings', author: 'Maya Angelou', price: 14.99, cover: '🐦', rating: 4.5, genre: 'memoir' },
            { id: 'me7', title: 'The Year of Magical Thinking', author: 'Joan Didion', price: 15.49, cover: '✨', rating: 4.3, genre: 'memoir' },
            { id: 'me8', title: 'In the Dream House', author: 'Carmen Maria Machado', price: 16.99, cover: '🏡', rating: 4.2, genre: 'memoir' },
            { id: 'me9', title: 'Just Kids', author: 'Patti Smith', price: 17.49, cover: '📷', rating: 4.4, genre: 'memoir' },
            { id: 'me10', title: 'Crying in H Mart', author: 'Michelle Zauner', price: 18.49, cover: '🍜', rating: 4.5, genre: 'memoir' }
        ]
    };

    getGenres(): Genre[] {
        return this.genres();
    }

    getGenreById(id: string): Genre | undefined {
        return this.genres().find(g => g.id === id);
    }

    getBooksByGenre(genreId: string): Book[] {
        return this.books[genreId] || [];
    }
}
