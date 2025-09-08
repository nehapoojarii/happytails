// Pet data with real images
const dogs = [
    {
        name: "Buddy",
        age: "1 year",
        breed: "Golden Retriever",
        description: "Buddy is a friendly and energetic dog who loves playing fetch and swimming. He's great with kids and gets along well with other dogs. Buddy is house-trained and knows basic commands.",
        image: "https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        price: 25000
    },
    {
        name: "Luna",
        age: "2 years",
        breed: "Labrador Mix",
        description: "Luna is a gentle and loving companion who's perfect for families. She's incredibly patient with children and loves to cuddle. Luna enjoys long walks and playing in the yard.",
        image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        price: 18500
    },
    {
        name: "Max",
        age: "5 years",
        breed: "German Shepherd",
        description: "Max is a loyal and protective dog who makes an excellent family guardian. He's well-trained, intelligent, and forms strong bonds with his family. Max loves outdoor activities and hiking.",
        image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        price: 32000
    },
    {
        name: "Bella and Beli",
        age: "3 Months",
        breed: "Beagle",
        description: "Bella and Beli is a curious and playful puppies who loves exploring and meeting new people. They are energetic and would do best with an active family. They are currently learning basic training commands.",
        image: "images pets/ben-michel-Uyn3kXAaZX8-unsplash.jpg",
        price: 45000

    },
    {
        name: "Charlie",
        age: "4 years",
        breed: "French Bulldog",
        description: "Charlie is a calm and friendly dog who enjoys lounging and short walks. He's perfect for apartment living and gets along well with other pets. Charlie loves attention and belly rubs.",
        image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        price: 28000
    },
    {
        name: "Daisy",
        age: "3 years",
        breed: "Poodle",
        description: "Daisy is a smart and elegant dog who's hypoallergenic and great for families with allergies. She's well-mannered, loves to learn new tricks, and enjoys being groomed and pampered.",
        image: "images pets/nordwood-themes-Z1-yorzKan8-unsplash.jpg",
        price: 22000
    },
    {
        name: "Rocky",
        age: "7 Months",
        breed: "Boxer",
        description: "Rocky is an energetic and playful dog who loves outdoor activities and games. He's great with children and has a protective nature. Rocky needs an active family who can match his energy level.",
        image: "images pets/debbie-campbell-6el9poQDfpg-unsplash.jpg",
        price: 35000
    },
    {
        name: "Molly",
        age: "4 Months",
        breed: "Border Collie",
        description: "Molly is an intelligent and active dog who's perfect for families who love outdoor activities. She's highly trainable, loves to work, and needs mental stimulation to stay happy.",
        image: "images pets/igor-bumba-h8DTsURdYM4-unsplash.jpg",
        price: 30000
    },
    {
        name: "Duke",
        age: "3 years",
        breed: "Rottweiler",
        description: "Duke is a gentle giant with a loving heart who's surprisingly good with children. Despite his size, he's calm and well-behaved. Duke enjoys leisurely walks and spending time with his family.",
        image: "https://images.unsplash.com/photo-1567752881298-894bb81f9379?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        price: 38000
    },
    {
        name: "Sadie",
        age: "3 Months",
        breed: "Siberian Husky",
        description: "Sadie is an adventurous and vocal puppy who loves cold weather and long walks. She's independent but affectionate, and would do best with an experienced dog owner who understands the breed.",
        image: "images pets/image.png",
        price: 42000
    }
];

const cats = [
    {
        name: "Whiskers",
        age: "2 years",
        breed: "Persian",
        description: "Whiskers is a fluffy and calm cat who loves being pampered and enjoys quiet environments. She's perfect for someone looking for a low-maintenance, affectionate companion who loves to be brushed.",
        image: "images pets/elena-mozhvilo-AGehl6k8xVo-unsplash.jpg",
        price: 15000
    },
    {
        name: "Shadow",
        age: "3 years",
        breed: "Maine Coon",
        description: "Shadow is a large and gentle cat who's very social and loves attention from everyone. He's great with other cats and enjoys interactive play. Shadow has a beautiful long coat that requires regular grooming.",
        image: "images pets/image copy 3.png",
        price: 20000
    },
    {
        name: "Mittens",
        age: "1 year",
        breed: "Siamese",
        description: "Mittens is a vocal and affectionate kitten who loves to be around people. She's very social and enjoys interactive play. Mittens would do best in a home where she gets plenty of attention.",
        image: "images pets/kristin-brown-ougV1Hh60ig-unsplash.jpg",
        price: 12000
    },
    {
        name: "Tiger",
        age: "5 years",
        breed: "Orange Tabby",
        description: "Tiger is an independent but loving cat who's a great hunter and an excellent lap cat. He enjoys both indoor and outdoor time, and is perfect for someone who wants a well-balanced feline companion.",
        image: "images pets/mi-nu--hB7IZSCHvI-unsplash.jpg",
        price: 8500
    },
    {
        name: "Princess",
        age: "4 years",
        breed: "Ragdoll",
        description: "Princess is a docile and sweet cat who loves being held and cuddled. She's very relaxed and goes limp when picked up, true to her breed. Princess is perfect for someone who wants a calm, affectionate pet.",
        image: "images pets/image copy.png",
        price: 18000
    },
    {
        name: "Smokey",
        age: "6 years",
        breed: "Russian Blue",
        description: "Smokey is a quiet and reserved cat who bonds closely with one person. He's independent but affectionate with his chosen human. Smokey enjoys quiet environments and routine.",
        image: "images pets/katharina-gloth-okadgSh7Ark-unsplash.jpg",
        price: 14000
    },
    {
        name: "Ginger",
        age: "2 years",
        breed: "American Bobtail",
        description: "Ginger is a playful and energetic cat who loves toys and climbing. She's very active and would do best with someone who can provide plenty of entertainment and interactive play sessions.",
        image: "images pets/image copy 2.png",
        price: 16000
    },
    {
        name: "Patches",
        age: "3 years",
        breed: "Calico",
        description: "Patches has a unique personality - she's independent but affectionate on her own terms. She's a beautiful calico with distinctive markings and would do well with an experienced cat owner.",
        image: "images pets/hadley-woodall-QJZa-89K3jE-unsplash.jpg",
        price: 11000
    },
    {
        name: "Midnight",
        age: "1 year",
        breed: "Bombay Cat",
        description: "Midnight is a mysterious and playful kitten who loves hiding and pouncing on toys. She's very active and curious, always exploring her surroundings. Midnight would love a home with lots of hiding spots.",
        image: "images pets/image copy 7.png",
        price: 13500
    },
    {
        name: "Snowball",
        age: "4 years",
        breed: "White Persian",
        description: "Snowball is an elegant and calm cat who enjoys sunbathing and grooming. She's very clean and well-mannered, perfect for someone who appreciates a refined feline companion with beautiful white fur.",
        image: "images pets/image copy 6.png",
        price: 17000
    }
];

// Current page state
let currentPage = 'home';

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Remove no-js class if JavaScript is enabled
    document.documentElement.classList.remove('no-js');
    
    populatePets();
    setupEventListeners();
    checkAuthStatus();
    
    // Check for URL parameters to navigate to specific sections
    const urlParams = new URLSearchParams(window.location.search);
    const page = urlParams.get('page');
    if (page) {
        showPage(page);
    }
});

function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    document.getElementById(pageId).classList.add('active');
    
    // Update nav active state
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
    });
    
    // Find and activate the correct nav link
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        if (link.getAttribute('onclick') && link.getAttribute('onclick').includes(pageId)) {
            link.classList.add('active');
        }
    });
    
    currentPage = pageId;
    
    // Close mobile menu if open
    document.querySelector('.nav-links').classList.remove('open');
    document.querySelector('.hamburger').classList.remove('active');
}

function populatePets() {
    populateDogsGrid();
    populateCatsGrid();
}

function populateDogsGrid() {
    const container = document.getElementById('dogsGrid');
    container.innerHTML = '';

    dogs.forEach((dog, index) => {
        const petCard = document.createElement('div');
        petCard.className = 'pet-card';
        petCard.innerHTML = `
            <img src="${dog.image}" alt="${dog.name}" class="pet-image">
            <div class="pet-info">
                <h3>${dog.name}</h3>
                <div class="pet-details">
                    <span><strong>Age:</strong> ${dog.age}</span>
                    <span><strong>Breed:</strong> ${dog.breed}</span>
                </div>
                <p class="pet-description">${dog.description.substring(0, 100)}...</p>
                <div class="pet-price"><strong>Price:</strong> ₹${dog.price.toLocaleString()}</div>
                <div class="pet-actions">
                    <button class="adopt-btn learn-more-btn" data-type="dog" data-index="${index}">Learn More</button>
                    <button class="add-to-cart-btn" data-pet='${JSON.stringify(dog).replace(/'/g, "&apos;")}'>
                        <span class="cart-icon-btn">🛒</span> Add to Cart
                    </button>
                </div>
            </div>
        `;
        container.appendChild(petCard);
    });

    // Add event listeners for Learn More buttons
    container.querySelectorAll('.learn-more-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const idx = this.getAttribute('data-index');
            const dog = dogs[idx];
            showPetDetails(dog.name, dog.description, dog.image, dog.age, dog.breed);
        });
    });

    // Add event listeners for Add to Cart buttons
    container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const petData = JSON.parse(this.getAttribute('data-pet').replace(/&apos;/g, "'"));
            window.cartUtils.addPetToCart(petData);
        });
    });
}

function populateCatsGrid() {
    const container = document.getElementById('catsGrid');
    container.innerHTML = '';

    cats.forEach((cat, index) => {
        const petCard = document.createElement('div');
        petCard.className = 'pet-card';
        petCard.innerHTML = `
            <img src="${cat.image}" alt="${cat.name}" class="pet-image">
            <div class="pet-info">
                <h3>${cat.name}</h3>
                <div class="pet-details">
                    <span><strong>Age:</strong> ${cat.age}</span>
                    <span><strong>Breed:</strong> ${cat.breed}</span>
                </div>
                <p class="pet-description">${cat.description.substring(0, 100)}...</p>
                <div class="pet-price"><strong>Price:</strong> ₹${cat.price.toLocaleString()}</div>
                <div class="pet-actions">
                    <button class="adopt-btn learn-more-btn" data-type="cat" data-index="${index}">Learn More</button>
                    <button class="add-to-cart-btn" data-pet='${JSON.stringify(cat).replace(/'/g, "&apos;")}'>
                        <span class="cart-icon-btn">🛒</span> Add to Cart
                    </button>
                </div>
            </div>
        `;
        container.appendChild(petCard);
    });

    // Add event listeners for Learn More buttons
    container.querySelectorAll('.learn-more-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const idx = this.getAttribute('data-index');
            const cat = cats[idx];
            showPetDetails(cat.name, cat.description, cat.image, cat.age, cat.breed);
        });
    });

    // Add event listeners for Add to Cart buttons
    container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const petData = JSON.parse(this.getAttribute('data-pet').replace(/&apos;/g, "'"));
            window.cartUtils.addPetToCart(petData);
        });
    });
}

function showPetDetails(name, description, image, age, breed) {
    // Find the pet's price from the data
    let petPrice = 299; // default fallback
    const allPets = [...dogs, ...cats];
    const pet = allPets.find(p => p.name === name);
    if (pet && pet.price) {
        petPrice = pet.price;
    }
    
    openModal(pet);
}

function openModal(pet) {
    const modal = document.getElementById('petModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalContent = document.getElementById('modalContent');
    const modalImage = document.getElementById('modalPetImage');
    
    modalTitle.textContent = pet.name;
    modalImage.src = pet.image;
    modalImage.alt = pet.name;
    
    const isInCart = window.cartManager.isPetInCart(pet.name);
    const quantity = window.cartManager.getPetQuantity(pet.name);
    
    modalContent.innerHTML = `
        <p><strong>Age:</strong> ${pet.age}</p>
        <p><strong>Breed:</strong> ${pet.breed}</p>
        <p><strong>Price:</strong> ₹${pet.price.toLocaleString()}</p>
        <p><strong>Description:</strong> ${pet.description}</p>
        <div style="margin-top: 2rem; display: flex; gap: 1rem; flex-wrap: wrap;">
            <button class="submit-btn add-to-cart-modal-btn" 
                    data-pet='${JSON.stringify(pet).replace(/'/g, "&apos;")}'>
                ${isInCart ? `🛒 In Cart (${quantity})` : '🛒 Add to Cart'}
            </button>
            <button class="submit-btn adopt-direct-btn" 
                    onclick="adoptPet('${pet.name}', ${pet.price}, '${getPetType(pet.breed)}')" 
                    style="background: #4CAF50;">
                💕 Adopt Now
            </button>
        </div>
    `;
    
    // Add event listener for add to cart button in modal
    const addToCartModalBtn = modalContent.querySelector('.add-to-cart-modal-btn');
    if (addToCartModalBtn) {
        addToCartModalBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const petData = JSON.parse(this.getAttribute('data-pet').replace(/&apos;/g, "'"));
            window.cartUtils.addPetToCart(petData);
            
            // Update button text
            const newQuantity = window.cartManager.getPetQuantity(petData.name);
            this.innerHTML = `🛒 In Cart (${newQuantity})`;
        });
    }
    
    document.getElementById('petModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('petModal').style.display = 'none';
}

// Function to proceed to payment
function proceedToPayment(petName, breed, age, price) {
    // Store pet details in sessionStorage for payment page
    sessionStorage.setItem('adoptionDetails', JSON.stringify({
        petName: petName,
        breed: breed,
        age: age,
        price: price
    }));
    
    // Close modal and redirect to payment page
    closeModal();
    window.location.href = '/payment';
}

function toggleMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
}

function setupEventListeners() {
    // Donation amount buttons
    document.querySelectorAll('.amount-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
            document.getElementById('customAmount').value = this.dataset.amount;
        });
    });

    // Form submissions
    document.getElementById('volunteerForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = {
            firstName: document.getElementById('volFirstName').value,
            lastName: document.getElementById('volLastName').value,
            email: document.getElementById('volEmail').value,
            phone: document.getElementById('volPhone').value,
            address: document.getElementById('volAddress').value,
            age: document.getElementById('volAge').value,
            availability: document.getElementById('volAvailability').value,
            interests: document.getElementById('volInterests').value,
            experience: document.getElementById('volExperience').value
        };
        
        try {
            const response = await fetch('/api/volunteer', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            
            const result = await response.json();
            
            if (result.success) {
                alert(`Thank you ${formData.firstName} ${formData.lastName} for your interest in volunteering! We will review your application and contact you within 48 hours.`);
                this.reset();
            } else {
                alert('Error submitting application: ' + result.message);
            }
        } catch (error) {
            alert('Error submitting application. Please try again.');
        }
    });

    document.getElementById('donationForm').addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const amount = document.getElementById('customAmount').value;
        const formData = {
            firstName: document.getElementById('donorFirstName').value,
            lastName: document.getElementById('donorLastName').value,
            email: document.getElementById('donorEmail').value,
            amount: parseFloat(amount),
            type: document.getElementById('donationType').value,
            message: document.getElementById('donationMessage').value
        };
        
        if (!amount || amount <= 0) {
            alert('Please select or enter a donation amount.');
            return;
        }
        
        try {
            const response = await fetch('/api/donate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            });
            
            const result = await response.json();
            
            if (result.success) {
                alert(`Thank you ${formData.firstName} ${formData.lastName} for your generous donation of $${amount}! Your support helps us provide better care for our animals. You will receive a confirmation email shortly.`);
                this.reset();
                document.querySelectorAll('.amount-btn').forEach(b => b.classList.remove('selected'));
            } else {
                alert('Error processing donation: ' + result.message);
            }
        } catch (error) {
            alert('Error processing donation. Please try again.');
        }
    });

    // Modal close events
    document.querySelector('.close').addEventListener('click', closeModal);
    window.addEventListener('click', function(e) {
        if (e.target === document.getElementById('petModal')) {
            closeModal();
        }
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function() {
            document.querySelector('.nav-links').classList.remove('open');
            document.querySelector('.hamburger').classList.remove('active');
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        const nav = document.querySelector('nav');
        if (!nav.contains(e.target)) {
            document.querySelector('.nav-links').classList.remove('open');
            document.querySelector('.hamburger').classList.remove('active');
        }
    });
}

// Authentication functions
async function checkAuthStatus() {
    try {
        const response = await fetch('/api/auth-status');
        const result = await response.json();
        
        if (result.authenticated) {
            showUserInfo(result.user);
        } else {
            showAuthLinks();
        }
    } catch (error) {
        // If server is not running, just show auth links
        showAuthLinks();
    }
}

function showUserInfo(user) {
    const navLinks = document.querySelector('.nav-links');
    const userInfo = document.getElementById('userInfo');
    
    // Hide login/register links in both desktop and mobile menu
    const authLinks = navLinks.querySelectorAll('a[href="/login"], a[href="/register"]');
    authLinks.forEach(link => link.parentElement.style.display = 'none');
    
    // Add admin link if user is admin
    if (user.role === 'admin') {
        const adminLinkExists = navLinks.querySelector('a[href="/admin"]');
        if (!adminLinkExists) {
            const adminLi = document.createElement('li');
            adminLi.innerHTML = '<a href="/admin">Admin</a>';
            // Insert before the last li (which should be Contact)
            const contactLi = navLinks.children[navLinks.children.length - 1];
            navLinks.insertBefore(adminLi, contactLi);
        }
    }
    
    // Show user info
    document.getElementById('userGreeting').textContent = `Welcome, ${user.firstName}!`;
    userInfo.style.display = 'flex';
    
    // Setup logout functionality
    document.getElementById('logoutLink').addEventListener('click', async (e) => {
        e.preventDefault();
        await logout();
    });
}

function showAuthLinks() {
    const navLinks = document.querySelector('.nav-links');
    const userInfo = document.getElementById('userInfo');
    
    // Show login/register links
    const authLinks = navLinks.querySelectorAll('a[href="/login"], a[href="/register"]');
    authLinks.forEach(link => link.parentElement.style.display = 'block');
    
    // Remove admin link if it exists
    const adminLink = navLinks.querySelector('a[href="/admin"]');
    if (adminLink) {
        adminLink.parentElement.remove();
    }
    
    // Hide user info
    userInfo.style.display = 'none';
}

async function logout() {
    try {
        const response = await fetch('/api/logout', {
            method: 'POST'
        });
        
        const result = await response.json();
        
        if (result.success) {
            showAuthLinks();
            // Optionally redirect to home page
            showPage('home');
        }
    } catch (error) {
        console.error('Logout error:', error);
        // Force show auth links even if logout fails
        showAuthLinks();
    }
}

// Handle Find Your Pet button click
function handleFindYourPet() {
    // Check if user is authenticated
    const userInfo = document.getElementById('userInfo');
    const isAuthenticated = userInfo.style.display !== 'none';
    
    if (isAuthenticated) {
        // User is logged in, show dogs page
        showPage('dogs');
    } else {
        // User is not logged in, redirect to login page
        window.location.href = '/login';
    }
}

// Helper function to determine pet type from breed
function getPetType(breed) {
    const breedLower = breed.toLowerCase();
    const catBreeds = [
        'cat', 'persian', 'siamese', 'maine coon', 'ragdoll', 'russian blue', 
        'american bobtail', 'calico', 'bombay cat', 'bengal', 'british shorthair',
        'scottish fold', 'sphynx', 'abyssinian', 'birman', 'burmese', 'chartreux',
        'cornish rex', 'devon rex', 'egyptian mau', 'exotic shorthair', 'havana brown',
        'japanese bobtail', 'korat', 'laperm', 'manx', 'norwegian forest', 'ocicat',
        'oriental', 'pixie-bob', 'selkirk rex', 'siberian', 'singapura', 'somali',
        'tonkinese', 'turkish angora', 'turkish van'
    ];
    
    // Check if breed contains any cat-related keywords
    const isCat = catBreeds.some(catBreed => breedLower.includes(catBreed));
    return isCat ? 'cat' : 'dog';
}

// Function to proceed to payment
async function adoptPet(petName, price, petType) {
    console.log('adoptPet called with:', { petName, price, petType });
    
    try {
        // Check authentication first
        const authResponse = await fetch('/api/auth-status');
        const authResult = await authResponse.json();
        
        if (!authResult.authenticated) {
            alert('Please log in to adopt a pet.');
            window.location.href = '/login';
            return;
        }
        
        // Record the purchase
        const response = await fetch('/api/purchase', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                petType: petType,
                petName: petName,
                price: price
            })
        });
        
        const result = await response.json();
        console.log('Purchase result:', result);
        
        if (result.success) {
            // Store pet details for payment page
            sessionStorage.setItem('adoptionDetails', JSON.stringify({
                petName: petName,
                price: price,
                petType: petType
            }));
            
            // Ensure price is a number and properly encoded
            const encodedPetName = encodeURIComponent(petName);
            const numericPrice = parseInt(price) || price;
            
            console.log('Redirecting to payment with:', { encodedPetName, numericPrice });
            
            // Redirect to payment page with pet details
            window.location.href = `/payment?pet=${encodedPetName}&price=${numericPrice}`;
        } else {
            alert('Error processing adoption: ' + result.message);
        }
    } catch (error) {
        console.error('Error in adoptPet:', error);
        alert('Error processing adoption. Please try again.');
    }
}

// Handle image loading errors
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.style.backgroundColor = '#f0f0f0';
        e.target.style.color = '#999';
        e.target.style.display = 'flex';
        e.target.style.alignItems = 'center';
        e.target.style.justifyContent = 'center';
        e.target.style.fontSize = '3rem';
        e.target.innerHTML = e.target.alt.includes('dog') ? '🐕' : '🐱';
    }
}, true);