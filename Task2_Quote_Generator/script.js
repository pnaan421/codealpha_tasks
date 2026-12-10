
const quotes = [
    { text: "The secret of getting ahead is getting started.", author: "Mark Twain", category: "Motivation" },
    { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt", category: "Motivation" },
    { text: "It always seems impossible until it's done.", author: "Nelson Mandela", category: "Motivation" },
    { text: "The future depends on what you do today.", author: "Mahatma Gandhi", category: "Life" },
    { text: "Stay hungry, stay foolish.", author: "Steve Jobs", category: "Success" },
    { text: "Success is not final, failure is not fatal.", author: "Winston Churchill", category: "Success" },
    { text: "Great things are done by a series of small things brought together.", author: "Vincent van Gogh", category: "Wisdom" },
    { text: "It does not matter how slowly you go as long as you do not stop.", author: "Confucius", category: "Motivation" },
    { text: "Dream big and dare to fail.", author: "Norman Vaughan", category: "Motivation" },
    { text: "Well done is better than well said.", author: "Benjamin Franklin", category: "Success" },
    { text: "Act as if what you do makes a difference. It does.", author: "William James", category: "Motivation" },
    { text: "Everything you've ever wanted is on the other side of fear.", author: "George Addair", category: "Life" },
    { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt", category: "Life" },
    { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey", category: "Wisdom" },
    { text: "The best way out is always through.", author: "Robert Frost", category: "Wisdom" },
    { text: "Happiness depends upon ourselves.", author: "Aristotle", category: "Life" },
    { text: "What we think, we become.", author: "Buddha", category: "Wisdom" },
    { text: "Great things never come from comfort zones.", author: "Unknown", category: "Motivation" },
    { text: "Small steps every day lead to big results.", author: "Unknown", category: "Motivation" },
    { text: "Your limitation is only your imagination.", author: "Unknown", category: "Motivation" },
    { text: "Never give up on something you cannot go a day without thinking about.", author: "Winston Churchill", category: "Life" },
    { text: "If opportunity doesn't knock, build a door.", author: "Milton Berle", category: "Success" },
    { text: "Quality is not an act, it is a habit.", author: "Aristotle", category: "Success" },
    { text: "The journey of a thousand miles begins with one step.", author: "Lao Tzu", category: "Life" },
    { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky", category: "Success" },
    { text: "Keep your face always toward the sunshine.", author: "Walt Whitman", category: "Life" },
    { text: "Everything has beauty, but not everyone sees it.", author: "Confucius", category: "Wisdom" },
    { text: "A person who never made a mistake never tried anything new.", author: "Albert Einstein", category: "Wisdom" },
    { text: "Opportunities don't happen. You create them.", author: "Chris Grosser", category: "Success" },
    { text: "Make each day your masterpiece.", author: "John Wooden", category: "Success" }
];

// Connect HTML elements
const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const categoryElement = document.getElementById("quote-category");
const button = document.getElementById("new-quote");
const copyButton = document.getElementById("copy-quote");
const favouriteButton = document.getElementById("favourite-quote");
const shareButton = document.getElementById("share-quote");
const favouritesList = document.getElementById("favourites-list");
const categorySelect = document.getElementById("category");

let previousIndex = -1;
let currentQuote = null;

// Load saved favourites
let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

// Generate a random quote from the selected category
function generateQuote() {
    const selectedCategory = categorySelect.value;

    const filteredQuotes = selectedCategory === "All"
        ? quotes
        : quotes.filter(function(quote) {
            return quote.category === selectedCategory;
        });

    if (filteredQuotes.length === 0) {
        return;
    }

    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * filteredQuotes.length);
    } while (
        filteredQuotes.length > 1 &&
        randomIndex === previousIndex
    );

    previousIndex = randomIndex;
    currentQuote = filteredQuotes[randomIndex];

    // Fade out current quote
    quoteElement.style.opacity = 0;
    authorElement.style.opacity = 0;

    setTimeout(function() {
        quoteElement.textContent = currentQuote.text;
        authorElement.textContent = "- " + currentQuote.author;
        categoryElement.textContent = currentQuote.category;

        quoteElement.style.opacity = 1;
        authorElement.style.opacity = 1;
    }, 300);
}

// Display saved favourite quotes
function displayFavourites() {
    favouritesList.innerHTML = "";

    if (favourites.length === 0) {
        favouritesList.innerHTML = "<p>Your favourite quotes will appear here.</p>";
        return;
    }

    favourites.forEach(function(quote, index) {
        const quoteItem = document.createElement("div");
        quoteItem.classList.add("favourite-item");

        const quoteText = document.createElement("p");
        quoteText.textContent = '"' + quote.text + '"';

        const quoteAuthor = document.createElement("h4");
        quoteAuthor.textContent = "- " + quote.author;

        const categoryText = document.createElement("small");
        categoryText.textContent = quote.category || "Uncategorised";

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";

        removeButton.addEventListener("click", function() {
            favourites.splice(index, 1);
            localStorage.setItem("favourites", JSON.stringify(favourites));
            displayFavourites();
        });

        quoteItem.appendChild(quoteText);
        quoteItem.appendChild(quoteAuthor);
        quoteItem.appendChild(categoryText);
        quoteItem.appendChild(removeButton);

        favouritesList.appendChild(quoteItem);
    });
}

// New Quote button
button.addEventListener("click", generateQuote);

// Category dropdown
categorySelect.addEventListener("change", function() {
    previousIndex = -1;
    generateQuote();
});

// Copy Quote button
copyButton.addEventListener("click", async function() {
    const quoteText = quoteElement.textContent;
    const authorText = authorElement.textContent;

    try {
        await navigator.clipboard.writeText(
            '"' + quoteText + '" ' + authorText
        );

        copyButton.textContent = "Copied!";

        setTimeout(function() {
            copyButton.textContent = "Copy Quote";
        }, 2000);

    } catch (error) {
        copyButton.textContent = "Copy unavailable";
    }
});

// Add to Favourites button
favouriteButton.addEventListener("click", function() {
    if (!currentQuote) {
        return;
    }

    const alreadySaved = favourites.some(function(quote) {
        return quote.text === currentQuote.text;
    });

    if (alreadySaved) {
        favouriteButton.textContent = "Already Saved!";
        return;
    }

    favourites.push(currentQuote);

    localStorage.setItem("favourites", JSON.stringify(favourites));

    displayFavourites();

    favouriteButton.textContent = "♥ Saved!";

    setTimeout(function() {
        favouriteButton.textContent = "♡ Add to Favourites";
    }, 2000);
});
// Share Quote button
shareButton.addEventListener("click", async function() {
    const quoteText = quoteElement.textContent;
    const authorText = authorElement.textContent;

    const shareData = {
        title: "Daily Inspiration",
        text: '"' + quoteText + '" ' + authorText
    };

    try {
        if (navigator.share) {
            await navigator.share(shareData);
        } else {
            await navigator.clipboard.writeText(shareData.text);
            shareButton.textContent = "Copied to Share!";

            setTimeout(function() {
                shareButton.textContent = "Share Quote";
            }, 2000);
        }
    } catch (error) {
        if (error.name !== "AbortError") {
            shareButton.textContent = "Sharing unavailable";
        }
    }
});
// Initialise the app
displayFavourites();
generateQuote();
