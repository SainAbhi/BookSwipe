const Books = [
    {
        id: 1,
        title: "The Silent Patient",
        author: "Alex Michaelides",
        genre: "Psychological Thriller",
        premise: "A woman's silence hides a mysterious story.",
        publishedYear: 2019,
        language: "English",
        coverImage: "https://images.example.com/the-silent-patient.jpg",
        fullDescription: "Alicia Berenson is a famous painter whose seemingly perfect life takes a shocking turn when her husband is found murdered. After the incident, Alicia stops speaking entirely. Her silence turns her into a mystery that captures public attention. Theo Faber, a criminal psychotherapist, becomes determined to uncover the truth behind her silence. As he investigates her past and attempts to understand her, he finds himself drawn into a complicated mystery involving secrets, relationships and hidden motives.",
        publisher: "Celadon Books",
        isbn: "9781250301697",
        pages: 336
    },
    {
        id: 2,
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        genre: "Fantasy, Adventure",
        premise: "A quiet hobbit is unexpectedly pulled into an extraordinary adventure involving dwarves, lost treasure and a powerful dragon.",
        publishedYear: 1937,
        language: "English",
        coverImage: "https://images.example.com/the-hobbit.jpg",
        fullDescription: "Bilbo Baggins is a hobbit who enjoys a peaceful and comfortable life in his home. Everything changes when the wizard Gandalf and a group of dwarves arrive with an invitation to join an adventure. Their mission is to reclaim a lost kingdom and its treasure from a dangerous dragon. Along the journey, Bilbo encounters mysterious creatures, dangerous situations and challenges that test his courage and intelligence.",
        publisher: "George Allen & Unwin",
        isbn: "VERIFY-ISBN-THE-HOBBIT",
        pages: 310
    },
    {
        id: 3,
        title: "1984",
        author: "George Orwell",
        genre: "Dystopian, Political Fiction, Science Fiction",
        premise: "In a world where every action is watched, one man begins questioning the government that controls his reality.",
        publishedYear: 1949,
        language: "English",
        coverImage: "https://images.example.com/1984.jpg",
        fullDescription: "Winston Smith lives in a society controlled by an authoritarian government that monitors its citizens and controls information. Independent thought is treated as a crime, and even personal memories are subject to manipulation. As Winston begins questioning the system around him, he secretly searches for truth, freedom and a life beyond constant surveillance.",
        publisher: "Secker & Warburg",
        isbn: "VERIFY-ISBN-1984",
        pages: 328
    },
    {
        id: 4,
        title: "The Book Thief",
        author: "Markus Zusak",
        genre: "Historical Fiction, Drama, War",
        premise: "A young girl discovers the power of words and books while growing up in Nazi Germany.",
        publishedYear: 2005,
        language: "English",
        coverImage: "https://images.example.com/the-book-thief.jpg",
        fullDescription: "Set in Nazi Germany during the Second World War, the story follows Liesel Meminger, a young girl sent to live with foster parents. As she adjusts to her new surroundings, she develops a deep love for books and begins collecting them in unusual ways. Through friendship, family relationships and the power of storytelling, Liesel discovers how words can provide comfort and hope during difficult times.",
        publisher: "Picador",
        isbn: "VERIFY-ISBN-THE-BOOK-THIEF",
        pages: 584
    },
    {
        id: 5,
        title: "The Girl with the Dragon Tattoo",
        author: "Stieg Larsson",
        genre: "Crime, Mystery, Psychological Thriller",
        premise: "A journalist and a brilliant hacker investigate the mysterious disappearance of a young woman from a wealthy family.",
        publishedYear: 2005,
        language: "Swedish",
        coverImage: "https://images.example.com/the-girl-with-the-dragon-tattoo.jpg",
        fullDescription: "Journalist Mikael Blomkvist is hired by a wealthy businessman to investigate the decades-old disappearance of his niece. He eventually works with Lisbeth Salander, an exceptionally intelligent and unconventional computer hacker. Together, they investigate a complicated family history filled with secrets, disturbing discoveries and unanswered questions.",
        publisher: "Norstedts Förlag",
        isbn: "VERIFY-ISBN-DRAGON-TATTOO",
        pages: 465
    },
    {
        id: 6,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        genre: "Romance, Classic Fiction",
        premise: "A sharp-minded young woman navigates love, family expectations and her complicated feelings toward a wealthy gentleman.",
        publishedYear: 1813,
        language: "English",
        coverImage: "https://images.example.com/pride-and-prejudice.jpg",
        fullDescription: "Elizabeth Bennet lives with her family in a society where marriage and social position play important roles. When she meets the wealthy and reserved Mr. Darcy, their first impressions of each other are far from positive. Through misunderstandings, family complications and changing circumstances, Elizabeth begins to question her assumptions about love, pride and personal judgment.",
        publisher: "T. Egerton",
        isbn: "VERIFY-ISBN-PRIDE-AND-PREJUDICE",
        pages: 432
    },
    {
        id: 7,
        title: "Dune",
        author: "Frank Herbert",
        genre: "Science Fiction, Adventure, Political Fiction",
        premise: "A young nobleman arrives on a dangerous desert planet where control of a rare resource determines the fate of an empire.",
        publishedYear: 1965,
        language: "English",
        coverImage: "https://images.example.com/dune.jpg",
        fullDescription: "Paul Atreides is the son of a powerful noble family assigned to govern the desert planet Arrakis. The planet is extremely valuable because it produces a rare substance essential to interstellar travel and political power. As rival forces compete for control, Paul and his family become involved in a dangerous struggle involving politics, religion, survival and the future of an entire civilization.",
        publisher: "Chilton Books",
        isbn: "VERIFY-ISBN-DUNE",
        pages: 688
    },
    {
        id: 8,
        title: "The Fault in Our Stars",
        author: "John Green",
        genre: "Romance, Young Adult, Drama",
        premise: "Two teenagers meet unexpectedly and discover a meaningful connection while navigating the uncertainties of life.",
        publishedYear: 2012,
        language: "English",
        coverImage: "https://images.example.com/the-fault-in-our-stars.jpg",
        fullDescription: "Hazel Grace Lancaster is a teenager whose life has been shaped by illness and treatment. At a support group, she meets Augustus Waters, a charming young man with his own complicated experiences. Their friendship gradually develops into a relationship filled with humor, meaningful conversations, shared interests and reflections on love, life and mortality.",
        publisher: "Dutton Books",
        isbn: "VERIFY-ISBN-FAULT-IN-OUR-STARS",
        pages: 313
    },
    {
        id: 9,
        title: "Gone Girl",
        author: "Gillian Flynn",
        genre: "Psychological Thriller, Mystery, Crime",
        premise: "A woman's disappearance turns a seemingly ordinary marriage into a mystery filled with suspicion and secrets.",
        publishedYear: 2012,
        language: "English",
        coverImage: "https://images.example.com/gone-girl.jpg",
        fullDescription: "Nick and Amy Dunne appear to have a normal marriage until Amy mysteriously disappears on their wedding anniversary. As the investigation develops, Nick becomes the center of public attention and suspicion. The story explores their relationship through conflicting perspectives, revealing the complicated nature of marriage, identity, trust and manipulation.",
        publisher: "Crown Publishing Group",
        isbn: "VERIFY-ISBN-GONE-GIRL",
        pages: 432
    },
    {
        id: 10,
        title: "The Kite Runner",
        author: "Khaled Hosseini",
        genre: "Historical Fiction, Drama",
        premise: "A man revisits his childhood in Afghanistan and confronts the memories of a friendship that changed his life.",
        publishedYear: 2003,
        language: "English",
        coverImage: "https://images.example.com/the-kite-runner.jpg",
        fullDescription: "Amir grows up in Kabul alongside Hassan, the son of his father's servant. Their childhood friendship is shaped by loyalty, social differences and shared experiences. As political changes transform Afghanistan, Amir eventually moves away and builds a new life. Years later, an opportunity to revisit his past forces him to confront difficult memories, personal responsibility and the possibility of redemption.",
        publisher: "Riverhead Books",
        isbn: "VERIFY-ISBN-KITE-RUNNER",
        pages: 371
    },
    {
        id: 11,
        title: "The Hunger Games",
        author: "Suzanne Collins",
        genre: "Dystopian, Science Fiction, Adventure",
        premise: "A young woman volunteers for a televised survival competition in a society divided by wealth and power.",
        publishedYear: 2008,
        language: "English",
        coverImage: "https://images.example.com/the-hunger-games.jpg",
        fullDescription: "In the nation of Panem, society is divided into wealthy districts and poorer regions controlled by a powerful central government. Every year, young representatives are selected to participate in a televised competition designed to demonstrate the government's authority. When Katniss Everdeen volunteers to take her sister's place, she enters a dangerous environment where survival requires courage, intelligence and difficult decisions.",
        publisher: "Scholastic Press",
        isbn: "VERIFY-ISBN-HUNGER-GAMES",
        pages: 374
    },
    {
        id: 12,
        title: "The Martian",
        author: "Andy Weir",
        genre: "Science Fiction, Survival",
        premise: "An astronaut stranded alone on Mars must use science, creativity and determination to stay alive.",
        publishedYear: 2011,
        language: "English",
        coverImage: "https://images.example.com/the-martian.jpg",
        fullDescription: "Astronaut Mark Watney becomes stranded on Mars after his crew mistakenly believes he has died during an emergency evacuation. With limited supplies and no immediate way to contact Earth, he must find ways to produce food, manage equipment and survive the planet's harsh environment. His scientific knowledge and sense of humor become essential tools in his struggle to return home.",
        publisher: "Crown Publishing Group",
        isbn: "VERIFY-ISBN-THE-MARTIAN",
        pages: 369
    },
    {
        id: 13,
        title: "And Then There Were None",
        author: "Agatha Christie",
        genre: "Mystery, Crime, Thriller",
        premise: "Ten strangers arrive at an isolated island, where an unsettling series of events makes everyone question who can be trusted.",
        publishedYear: 1939,
        language: "English",
        coverImage: "https://images.example.com/and-then-there-were-none.jpg",
        fullDescription: "Ten people with different backgrounds receive invitations to visit a remote island. Once they arrive, they discover that their mysterious host is absent and that each visitor has been connected to a troubling incident in the past. As strange events unfold, suspicion grows among the group, creating an atmosphere of fear and uncertainty.",
        publisher: "Collins Crime Club",
        isbn: "VERIFY-ISBN-AND-THEN-THERE-WERE-NONE",
        pages: 272
    },
    {
        id: 14,
        title: "A Man Called Ove",
        author: "Fredrik Backman",
        genre: "Contemporary Fiction, Comedy, Drama",
        premise: "A lonely and grumpy man finds his carefully organized life changing after a lively family moves into his neighborhood.",
        publishedYear: 2012,
        language: "Swedish",
        coverImage: "https://images.example.com/a-man-called-ove.jpg",
        fullDescription: "Ove is a strict and routine-loving man who believes that the world should follow clear rules. After experiencing personal loss, he becomes increasingly isolated from those around him. His quiet life takes an unexpected turn when new neighbors arrive and repeatedly involve him in their everyday problems. Through these interactions, Ove gradually discovers the importance of friendship, kindness and human connection.",
        publisher: "Forum",
        isbn: "VERIFY-ISBN-A-MAN-CALLED-OVE",
        pages: 337
    },
    {
        id: 15,
        title: "The Shining",
        author: "Stephen King",
        genre: "Horror, Psychological Thriller, Supernatural",
        premise: "A family moves into an isolated hotel for the winter, where strange occurrences begin to disturb their peaceful stay.",
        publishedYear: 1977,
        language: "English",
        coverImage: "https://images.example.com/the-shining.jpg",
        fullDescription: "Jack Torrance accepts a winter caretaker position at the remote Overlook Hotel and moves there with his wife Wendy and young son Danny. The hotel is isolated by snow during the winter months, leaving the family largely alone. As the days pass, the building's disturbing history and unusual atmosphere begin to affect the family in increasingly frightening ways.",
        publisher: "Doubleday",
        isbn: "VERIFY-ISBN-THE-SHINING",
        pages: 447
    },
    {
        id: 16,
        title: "The Midnight Library",
        author: "Matt Haig",
        genre: "Fantasy, Contemporary Fiction, Philosophy",
        premise: "A mysterious library offers a woman the chance to explore the different lives she could have lived.",
        publishedYear: 2020,
        language: "English",
        coverImage: "https://images.example.com/the-midnight-library.jpg",
        fullDescription: "Nora Seed finds herself in a strange library located between life and death. Each book on its shelves represents a different version of her life based on choices she could have made. As she explores these alternate realities, she encounters different careers, relationships and experiences. Her journey leads her to reflect on regret, happiness, identity and the meaning of a fulfilling life.",
        publisher: "Canongate Books",
        isbn: "VERIFY-ISBN-MIDNIGHT-LIBRARY",
        pages: 304
    }
];

const Premise = document.getElementById('Premise');
const Genre = document.getElementById('Genre');
const liked = document.getElementById('Likebutton');
const pass = document.getElementById('Passbutton');

let currIndex = 0;
let currBook = Books[currIndex];

let likedBook = [];
let passedBook = [];

function showBook() {
    if (currIndex >= Books.length) {
        Premise.innerText = "You've gone through all the books!";
        Genre.innerText = "";
        liked.disabled = true;
        pass.disabled = true;
        console.log(likedBook);
        console.log(likedBook.length);
        console.log(passedBook);
        console.log(passedBook.length);
        return;
    }
    Premise.innerText = Books[currIndex].premise;
    Genre.innerText = Books[currIndex].genre;
}

function buttonPressed(button) {
    if (currIndex >= Books.length) return;
    else if (button === liked) {
        likedBook.push(currBook);
    } else {
        passedBook.push(currBook);
    }
    currIndex++;
    currBook = Books[currIndex];
    showBook();
}

showBook();

const wellcome = (name) => console.log(`wellcome ${name}`);

// wellcome('Abhijeet');
 
const getBookTitle = () => {
    for(book of Books){
        const {title, author, pages} = book;
        console.log(title);
        console.log(author);
        console.log(pages);
    }
}

// getBookTitle();

