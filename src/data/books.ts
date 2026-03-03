import type { Book, Category, FlashSale, FilterState } from '@/types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Fiction',
    slug: 'fiction',
    description: 'Immerse yourself in captivating stories and narratives',
    image: 'https://images.unsplash.com/photo-1474932430478-367dbb6832c1?w=800&q=80',
    subcategories: ['Contemporary', 'Literary', 'Historical', 'Science Fiction', 'Fantasy'],
    bookCount: 1245,
  },
  {
    id: '2',
    name: 'Non-Fiction',
    slug: 'non-fiction',
    description: 'Discover real stories, knowledge, and insights',
    image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?w=800&q=80',
    subcategories: ['Biography', 'Self-Help', 'Business', 'Science', 'History'],
    bookCount: 892,
  },
  {
    id: '3',
    name: 'Academic',
    slug: 'academic',
    description: 'Educational resources for students and scholars',
    image: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80',
    subcategories: ['Textbooks', 'Research', 'Reference', 'Study Guides'],
    bookCount: 567,
  },
  {
    id: '4',
    name: 'Islamic',
    slug: 'islamic',
    description: 'Quran, Hadith, and Islamic literature',
    image: 'https://images.unsplash.com/photo-1564121211835-e88c852648ab?w=800&q=80',
    subcategories: ['Quran', 'Hadith', 'Fiqh', 'History', 'Spirituality'],
    bookCount: 423,
  },
  {
    id: '5',
    name: "Children's",
    slug: 'children',
    description: 'Books for young readers of all ages',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80',
    subcategories: ['Picture Books', 'Early Readers', 'Middle Grade', 'Young Adult'],
    bookCount: 678,
  },
  {
    id: '6',
    name: 'History',
    slug: 'history',
    description: 'Journey through time with historical accounts',
    image: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?w=800&q=80',
    subcategories: ['Ancient', 'Medieval', 'Modern', 'Regional', 'Military'],
    bookCount: 534,
  },
  {
    id: '7',
    name: 'Literature',
    slug: 'literature',
    description: 'Classic and contemporary literary works',
    image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80',
    subcategories: ['Classics', 'Poetry', 'Drama', 'Essays'],
    bookCount: 789,
  },
];

export const books: Book[] = [
  {
    id: '1',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    price: 1299,
    originalPrice: 1599,
    cover: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80',
    rating: 4.5,
    reviewCount: 2847,
    category: 'Fiction',
    subcategory: 'Contemporary',
    description: 'Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived. To see how things would be if you had made other choices... Would you have done anything different, if you had the chance to undo your regrets?',
    isbn: '978-0525559474',
    publisher: 'Viking',
    publicationDate: '2020-08-13',
    pages: 304,
    language: 'English',
    format: 'Paperback',
    inStock: true,
    stockQuantity: 45,
    isNew: false,
    isBestseller: true,
    isOnSale: true,
    discount: 20,
    tags: ['bestseller', 'contemporary', 'philosophical'],
    images: [
      'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80',
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80',
    ],
    authorBio: 'Matt Haig is the number one bestselling author of Reasons to Stay Alive and Notes on a Nervous Planet.',
  },
  {
    id: '2',
    title: 'Atomic Habits',
    author: 'James Clear',
    price: 1899,
    cover: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=600&q=80',
    rating: 4.8,
    reviewCount: 5234,
    category: 'Non-Fiction',
    subcategory: 'Self-Help',
    description: 'No matter your goals, Atomic Habits offers a proven framework for improving--every day. James Clear, one of the world\'s leading experts on habit formation, reveals practical strategies that will teach you exactly how to form good habits, break bad ones, and master the tiny behaviors that lead to remarkable results.',
    isbn: '978-0735211292',
    publisher: 'Avery',
    publicationDate: '2018-10-16',
    pages: 320,
    language: 'English',
    format: 'Hardcover',
    inStock: true,
    stockQuantity: 120,
    isNew: false,
    isBestseller: true,
    isOnSale: false,
    tags: ['bestseller', 'productivity', 'self-improvement'],
    images: [
      'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800&q=80',
      'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=800&q=80',
    ],
    authorBio: 'James Clear is a writer and speaker focused on habits, decision making, and continuous improvement.',
  },
  {
    id: '3',
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    price: 1099,
    originalPrice: 1399,
    cover: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600&q=80',
    rating: 4.3,
    reviewCount: 3156,
    category: 'Fiction',
    subcategory: 'Mystery',
    description: 'Alicia Berenson\'s life is seemingly perfect. A famous painter married to an in-demand fashion photographer, she lives in a grand house with big windows overlooking a park in one of London\'s most desirable areas. One evening her husband Gabriel returns home late from a fashion shoot, and Alicia shoots him five times in the face, and then never speaks another word.',
    isbn: '978-1250301697',
    publisher: 'Celadon Books',
    publicationDate: '2019-02-05',
    pages: 336,
    language: 'English',
    format: 'Paperback',
    inStock: true,
    stockQuantity: 32,
    isNew: false,
    isBestseller: true,
    isOnSale: true,
    discount: 21,
    tags: ['thriller', 'psychological', 'mystery'],
    images: [
      'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=800&q=80',
      'https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=800&q=80',
    ],
    authorBio: 'Alex Michaelides was born in Cyprus in 1977 to a Greek father and English mother.',
  },
  {
    id: '4',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    price: 2199,
    cover: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=600&q=80',
    rating: 4.6,
    reviewCount: 4123,
    category: 'Non-Fiction',
    subcategory: 'History',
    description: 'From a renowned historian comes a groundbreaking narrative of humanity\'s creation and evolution—a #1 international bestseller—that explores the ways in which biology and history have defined us and enhanced our understanding of what it means to be "human."',
    isbn: '978-0062316097',
    publisher: 'Harper',
    publicationDate: '2015-02-10',
    pages: 464,
    language: 'English',
    format: 'Paperback',
    inStock: true,
    stockQuantity: 67,
    isNew: false,
    isBestseller: true,
    isOnSale: false,
    tags: ['history', 'anthropology', 'science'],
    images: [
      'https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=800&q=80',
      'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80',
    ],
    authorBio: 'Yuval Noah Harari is a historian, philosopher, and the bestselling author of Sapiens and Homo Deus.',
  },
  {
    id: '5',
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    price: 899,
    cover: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80',
    rating: 4.4,
    reviewCount: 8921,
    category: 'Fiction',
    subcategory: 'Fantasy',
    description: 'Paulo Coelho\'s enchanting novel has inspired a devoted following around the world. This story, dazzling in its powerful simplicity and inspiring wisdom, is about an Andalusian shepherd boy named Santiago who travels from his homeland in Spain to the Egyptian desert in search of a treasure buried in the Pyramids.',
    isbn: '978-0062315007',
    publisher: 'HarperOne',
    publicationDate: '2014-04-15',
    pages: 208,
    language: 'English',
    format: 'Paperback',
    inStock: true,
    stockQuantity: 89,
    isNew: false,
    isBestseller: true,
    isOnSale: false,
    tags: ['classic', 'spiritual', 'adventure'],
    images: [
      'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80',
      'https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=800&q=80',
    ],
    authorBio: 'Paulo Coelho is a Brazilian lyricist and novelist, best known for his novel The Alchemist.',
  },
  {
    id: '6',
    title: 'Educated',
    author: 'Tara Westover',
    price: 1599,
    cover: 'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=600&q=80',
    rating: 4.7,
    reviewCount: 3678,
    category: 'Non-Fiction',
    subcategory: 'Biography',
    description: 'Born to survivalists in the mountains of Idaho, Tara Westover was seventeen the first time she set foot in a classroom. Her family was so isolated from mainstream society that there was no one to ensure the children received an education, and no one to intervene when one of Tara\'s older brothers became violent.',
    isbn: '978-0399590504',
    publisher: 'Random House',
    publicationDate: '2018-02-20',
    pages: 352,
    language: 'English',
    format: 'Hardcover',
    inStock: true,
    stockQuantity: 54,
    isNew: false,
    isBestseller: true,
    isOnSale: false,
    tags: ['memoir', 'inspiring', 'bestseller'],
    images: [
      'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=800&q=80',
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&q=80',
    ],
    authorBio: 'Tara Westover is an American historian and writer known for her memoir Educated.',
  },
  {
    id: '7',
    title: 'Project Hail Mary',
    author: 'Andy Weir',
    price: 1799,
    originalPrice: 2199,
    cover: 'https://images.unsplash.com/photo-1614544048536-0d28caf77f41?w=600&q=80',
    rating: 4.9,
    reviewCount: 2156,
    category: 'Fiction',
    subcategory: 'Science Fiction',
    description: 'Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish. Except that right now, he doesn\'t know that. He can\'t even remember his own name, let alone the nature of his assignment or how to complete it.',
    isbn: '978-0593135204',
    publisher: 'Ballantine Books',
    publicationDate: '2021-05-04',
    pages: 496,
    language: 'English',
    format: 'Hardcover',
    inStock: true,
    stockQuantity: 38,
    isNew: true,
    isBestseller: true,
    isOnSale: true,
    discount: 18,
    tags: ['sci-fi', 'space', 'adventure'],
    images: [
      'https://images.unsplash.com/photo-1614544048536-0d28caf77f41?w=800&q=80',
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
    ],
    authorBio: 'Andy Weir is the author of The Martian and Artemis. He is a lifelong space nerd.',
  },
  {
    id: '8',
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    price: 1499,
    cover: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600&q=80',
    rating: 4.6,
    reviewCount: 1876,
    category: 'Non-Fiction',
    subcategory: 'Business',
    description: 'Doing well with money isn\'t necessarily about what you know. It\'s about how you behave. And behavior is hard to teach, even to really smart people. Money—investing, personal finance, and business decisions—is typically taught as a math-based field.',
    isbn: '978-0857197689',
    publisher: 'Harriman House',
    publicationDate: '2020-09-08',
    pages: 256,
    language: 'English',
    format: 'Paperback',
    inStock: true,
    stockQuantity: 72,
    isNew: false,
    isBestseller: true,
    isOnSale: false,
    tags: ['finance', 'psychology', 'investing'],
    images: [
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80',
      'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&q=80',
    ],
    authorBio: 'Morgan Housel is a partner at The Collaborative Fund and a former columnist at The Motley Fool.',
  },
  {
    id: '9',
    title: 'Where the Crawdads Sing',
    author: 'Delia Owens',
    price: 1199,
    cover: 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=600&q=80',
    rating: 4.5,
    reviewCount: 4521,
    category: 'Fiction',
    subcategory: 'Literary',
    description: 'For years, rumors of the "Marsh Girl" have haunted Barkley Cove, a quiet town on the North Carolina coast. So in late 1969, when handsome Chase Andrews is found dead, the locals immediately suspect Kya Clark, the so-called Marsh Girl.',
    isbn: '978-0735219090',
    publisher: 'G.P. Putnam\'s Sons',
    publicationDate: '2018-08-14',
    pages: 384,
    language: 'English',
    format: 'Paperback',
    inStock: true,
    stockQuantity: 95,
    isNew: false,
    isBestseller: true,
    isOnSale: false,
    tags: ['literary', 'mystery', 'nature'],
    images: [
      'https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=800&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    ],
    authorBio: 'Delia Owens is an American author and zoologist. Where the Crawdads Sing is her first novel.',
  },
  {
    id: '10',
    title: 'The Four Agreements',
    author: 'Don Miguel Ruiz',
    price: 799,
    cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80',
    rating: 4.4,
    reviewCount: 5634,
    category: 'Non-Fiction',
    subcategory: 'Self-Help',
    description: 'In The Four Agreements, bestselling author Don Miguel Ruiz reveals the source of self-limiting beliefs that rob us of joy and create needless suffering. Based on ancient Toltec wisdom, The Four Agreements offer a powerful code of conduct.',
    isbn: '978-1878424310',
    publisher: 'Amber-Allen Publishing',
    publicationDate: '1997-11-07',
    pages: 160,
    language: 'English',
    format: 'Paperback',
    inStock: true,
    stockQuantity: 110,
    isNew: false,
    isBestseller: true,
    isOnSale: false,
    tags: ['spiritual', 'wisdom', 'self-improvement'],
    images: [
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80',
      'https://images.unsplash.com/photo-1509021436665-8f07dbf5bf1d?w=800&q=80',
    ],
    authorBio: 'Don Miguel Ruiz is a Mexican author of Toltec spiritualist and neoshamanistic texts.',
  },
  {
    id: '11',
    title: 'Becoming',
    author: 'Michelle Obama',
    price: 1999,
    originalPrice: 2499,
    cover: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=600&q=80',
    rating: 4.8,
    reviewCount: 6789,
    category: 'Non-Fiction',
    subcategory: 'Biography',
    description: 'In a life filled with meaning and accomplishment, Michelle Obama has emerged as one of the most iconic and compelling women of our era. As First Lady of the United States of America, she helped create the most welcoming and inclusive White House in history.',
    isbn: '978-1524763138',
    publisher: 'Crown',
    publicationDate: '2018-11-13',
    pages: 448,
    language: 'English',
    format: 'Hardcover',
    inStock: true,
    stockQuantity: 43,
    isNew: false,
    isBestseller: true,
    isOnSale: true,
    discount: 20,
    tags: ['memoir', 'inspiring', 'politics'],
    images: [
      'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=800&q=80',
      'https://images.unsplash.com/photo-1531988042231-d39a9cc12a9a?w=800&q=80',
    ],
    authorBio: 'Michelle Obama is the wife of the forty-fourth President of the United States, Barack Obama.',
  },
  {
    id: '12',
    title: 'Dune',
    author: 'Frank Herbert',
    price: 1399,
    cover: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&q=80',
    rating: 4.7,
    reviewCount: 3892,
    category: 'Fiction',
    subcategory: 'Science Fiction',
    description: 'Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the "spice" melange.',
    isbn: '978-0441172719',
    publisher: 'Ace',
    publicationDate: '1965-06-01',
    pages: 896,
    language: 'English',
    format: 'Paperback',
    inStock: true,
    stockQuantity: 56,
    isNew: false,
    isBestseller: true,
    isOnSale: false,
    tags: ['classic', 'sci-fi', 'epic'],
    images: [
      'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800&q=80',
      'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80',
    ],
    authorBio: 'Frank Herbert was an American science fiction author best known for the novel Dune.',
  },
  {
    id: '13',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    price: 699,
    cover: 'https://images.unsplash.com/photo-1629196911514-cfd8d63f6c25?w=600&q=80',
    rating: 4.3,
    reviewCount: 7234,
    category: 'Literature',
    subcategory: 'Classics',
    description: 'The Great Gatsby, F. Scott Fitzgerald\'s third book, stands as the supreme achievement of his career. This exemplary novel of the Jazz Age has been acclaimed by generations of readers.',
    isbn: '978-0743273565',
    publisher: 'Scribner',
    publicationDate: '1925-04-10',
    pages: 180,
    language: 'English',
    format: 'Paperback',
    inStock: true,
    stockQuantity: 150,
    isNew: false,
    isBestseller: true,
    isOnSale: false,
    tags: ['classic', 'american', 'literature'],
    images: [
      'https://images.unsplash.com/photo-1629196911514-cfd8d63f6c25?w=800&q=80',
      'https://images.unsplash.com/photo-1505664194779-8beaceb93744?w=800&q=80',
    ],
    authorBio: 'F. Scott Fitzgerald was an American novelist, essayist, and short story writer.',
  },
  {
    id: '14',
    title: '1984',
    author: 'George Orwell',
    price: 799,
    cover: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&q=80',
    rating: 4.6,
    reviewCount: 8923,
    category: 'Literature',
    subcategory: 'Classics',
    description: 'Among the seminal texts of the 20th century, Nineteen Eighty-Four is a rare work that grows more haunting as its futuristic purgatory becomes more real.',
    isbn: '978-0451524935',
    publisher: 'Signet Classic',
    publicationDate: '1949-06-08',
    pages: 328,
    language: 'English',
    format: 'Paperback',
    inStock: true,
    stockQuantity: 125,
    isNew: false,
    isBestseller: true,
    isOnSale: false,
    tags: ['classic', 'dystopian', 'political'],
    images: [
      'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&q=80',
      'https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=800&q=80',
    ],
    authorBio: 'George Orwell was an English novelist, essayist, journalist and critic.',
  },
  {
    id: '15',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    price: 899,
    cover: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=600&q=80',
    rating: 4.8,
    reviewCount: 6234,
    category: 'Literature',
    subcategory: 'Classics',
    description: 'One of the best-loved stories of all time, To Kill a Mockingbird has been translated into more than forty languages, sold more than forty million copies worldwide.',
    isbn: '978-0061120084',
    publisher: 'Harper Perennial Modern Classics',
    publicationDate: '1960-07-11',
    pages: 376,
    language: 'English',
    format: 'Paperback',
    inStock: true,
    stockQuantity: 98,
    isNew: false,
    isBestseller: true,
    isOnSale: false,
    tags: ['classic', 'american', 'literature'],
    images: [
      'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=800&q=80',
      'https://images.unsplash.com/photo-1460518451285-97b6aa326961?w=800&q=80',
    ],
    authorBio: 'Harper Lee was an American novelist widely known for To Kill a Mockingbird.',
  },
];

export const flashSale: FlashSale = {
  id: '1',
  title: 'Flash Sale - Up to 50% Off!',
  endTime: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(), // 24 hours from now
  books: [
    { book: books[0], discount: 30 },
    { book: books[2], discount: 40 },
    { book: books[6], discount: 25 },
    { book: books[10], discount: 35 },
  ],
};

export const getBookById = (id: string): Book | undefined => {
  return books.find((book) => book.id === id);
};

export const getBooksByCategory = (category: string): Book[] => {
  return books.filter((book) => book.category.toLowerCase() === category.toLowerCase());
};

export const getBestsellers = (): Book[] => {
  return books.filter((book) => book.isBestseller);
};

export const getNewArrivals = (): Book[] => {
  return books.filter((book) => book.isNew);
};

export const getOnSale = (): Book[] => {
  return books.filter((book) => book.isOnSale);
};

export const searchBooks = (query: string): Book[] => {
  const lowercaseQuery = query.toLowerCase();
  return books.filter(
    (book) =>
      book.title.toLowerCase().includes(lowercaseQuery) ||
      book.author.toLowerCase().includes(lowercaseQuery) ||
      book.isbn.includes(lowercaseQuery) ||
      book.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery))
  );
};

export const filterBooks = (filters: FilterState): Book[] => {
  let filtered = [...books];
  
  if (filters.categories.length > 0) {
    filtered = filtered.filter((book) =>
      filters.categories.includes(book.category)
    );
  }
  
  if (filters.languages.length > 0) {
    filtered = filtered.filter((book) =>
      filters.languages.includes(book.language)
    );
  }
  
  if (filters.formats.length > 0) {
    filtered = filtered.filter((book) =>
      filters.formats.includes(book.format)
    );
  }
  
  if (filters.rating) {
    filtered = filtered.filter((book) => book.rating >= filters.rating!);
  }
  
  filtered = filtered.filter(
    (book) => book.price >= filters.priceRange[0] && book.price <= filters.priceRange[1]
  );
  
  // Sort
  switch (filters.sortBy) {
    case 'price-low':
      filtered.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      filtered.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      filtered.sort((a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime());
      break;
    case 'bestselling':
      filtered.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
    default:
      // popularity - default order
      break;
  }
  
  return filtered;
};
