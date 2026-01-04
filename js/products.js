// Product data and rendering
import cart from './cart.js';
import reviewsManager from './reviews.js';

const products = [
    // AI Tools Category
    {
        id: 1,
        title: 'Master AI Tools in 2024',
        description: 'Complete guide to ChatGPT, Midjourney, Claude, and cutting-edge AI platforms. Learn prompt engineering, automation, and productivity hacks.',
        price: 499,
        icon: '🤖',
        category: 'ai',
        rating: 4.8,
        reviews: 156,
        benefits: [
            'Master 10+ AI tools',
            'Advanced prompt engineering',
            'Automation workflows',
            'Real-world case studies'
        ]
    },
    {
        id: 2,
        title: 'ChatGPT Prompt Engineering Mastery',
        description: 'Unlock the full potential of ChatGPT with advanced prompting techniques, templates, and real-world applications for business and creativity.',
        price: 399,
        icon: '💬',
        category: 'ai',
        rating: 4.9,
        reviews: 203,
        benefits: [
            '100+ proven prompt templates',
            'Advanced techniques',
            'Business applications',
            'Creative use cases'
        ]
    },
    {
        id: 3,
        title: 'AI Image Generation Complete Guide',
        description: 'Master Midjourney, DALL-E, and Stable Diffusion. Create stunning visuals with AI for marketing, design, and personal projects.',
        price: 449,
        icon: '🎨',
        category: 'ai',
        rating: 4.7,
        reviews: 128,
        benefits: [
            'Master 3 major platforms',
            'Professional techniques',
            'Commercial applications',
            'Style guide included'
        ]
    },

    // Business & Marketing Category
    {
        id: 4,
        title: 'Digital Marketing Playbook 2024',
        description: 'Comprehensive guide to modern digital marketing strategies, SEO, social media, content marketing, and growth hacking techniques.',
        price: 599,
        icon: '📈',
        category: 'business',
        rating: 4.8,
        reviews: 187,
        benefits: [
            'Complete marketing strategies',
            'SEO optimization guide',
            'Social media mastery',
            'Growth hacking tactics'
        ]
    },
    {
        id: 5,
        title: 'Startup Fundraising Blueprint',
        description: 'Everything you need to raise capital for your startup. Pitch decks, investor outreach, term sheets, and negotiation strategies.',
        price: 799,
        icon: '💰',
        category: 'business',
        rating: 4.9,
        reviews: 94,
        benefits: [
            'Pitch deck templates',
            'Investor database access',
            'Term sheet guide',
            'Negotiation strategies'
        ]
    },
    {
        id: 6,
        title: 'E-commerce Success Formula',
        description: 'Build and scale a profitable online store. Product sourcing, Shopify setup, marketing automation, and conversion optimization.',
        price: 549,
        icon: '🛒',
        category: 'business',
        rating: 4.7,
        reviews: 142,
        benefits: [
            'Store setup guide',
            'Product sourcing secrets',
            'Marketing automation',
            'Conversion optimization'
        ]
    },

    // Programming & Development Category
    {
        id: 7,
        title: 'Full-Stack Web Development 2024',
        description: 'Modern web development with React, Node.js, MongoDB, and deployment. Build production-ready applications from scratch.',
        price: 899,
        icon: '💻',
        category: 'dev',
        rating: 4.9,
        reviews: 312,
        benefits: [
            'React & Node.js mastery',
            '10+ real projects',
            'Deployment strategies',
            'Best practices guide'
        ]
    },
    {
        id: 8,
        title: 'Python for Data Science & AI',
        description: 'Master Python, pandas, NumPy, and machine learning. Build data analysis pipelines and AI models with practical projects.',
        price: 749,
        icon: '🐍',
        category: 'dev',
        rating: 4.8,
        reviews: 245,
        benefits: [
            'Python fundamentals to advanced',
            'Data analysis with pandas',
            'Machine learning basics',
            '15+ hands-on projects'
        ]
    },
    {
        id: 9,
        title: 'Mobile App Development Guide',
        description: 'Build iOS and Android apps with React Native. From basics to app store deployment with real-world examples.',
        price: 699,
        icon: '📱',
        category: 'dev',
        rating: 4.7,
        reviews: 178,
        benefits: [
            'Cross-platform development',
            'React Native mastery',
            'App store deployment',
            '8+ complete apps'
        ]
    },

    // Design & Creativity Category
    {
        id: 10,
        title: 'UI/UX Design Masterclass',
        description: 'Complete guide to user interface and experience design. Figma, design systems, user research, and portfolio building.',
        price: 649,
        icon: '🎨',
        category: 'design',
        rating: 4.9,
        reviews: 267,
        benefits: [
            'Figma mastery',
            'Design systems',
            'User research methods',
            'Portfolio projects'
        ]
    },
    {
        id: 11,
        title: 'Graphic Design Fundamentals',
        description: 'Master Adobe Creative Suite, typography, color theory, and branding. Create professional designs for print and digital.',
        price: 549,
        icon: '🖌️',
        category: 'design',
        rating: 4.7,
        reviews: 198,
        benefits: [
            'Adobe Suite mastery',
            'Typography & color theory',
            'Branding essentials',
            '20+ design projects'
        ]
    },
    {
        id: 12,
        title: 'Video Editing & Motion Graphics',
        description: 'Professional video editing with Premiere Pro and After Effects. Create stunning videos, animations, and motion graphics.',
        price: 699,
        icon: '🎬',
        category: 'design',
        rating: 4.8,
        reviews: 156,
        benefits: [
            'Premiere Pro & After Effects',
            'Motion graphics techniques',
            'Color grading mastery',
            'Portfolio-ready projects'
        ]
    },

    // Academic & Research Category
    {
        id: 13,
        title: 'Research Paper Writing Guide',
        description: 'Academic writing excellence. Literature review, methodology, data analysis, and publication strategies for researchers.',
        price: 449,
        icon: '📚',
        category: 'academic',
        rating: 4.8,
        reviews: 134,
        benefits: [
            'Academic writing mastery',
            'Research methodology',
            'Publication strategies',
            'Citation management'
        ]
    },
    {
        id: 14,
        title: 'Thesis & Dissertation Handbook',
        description: 'Complete guide to writing and defending your thesis. Structure, research methods, writing tips, and defense preparation.',
        price: 599,
        icon: '🎓',
        category: 'academic',
        rating: 4.9,
        reviews: 89,
        benefits: [
            'Thesis structure guide',
            'Research frameworks',
            'Writing strategies',
            'Defense preparation'
        ]
    },
    {
        id: 15,
        title: 'Statistical Analysis for Research',
        description: 'Master statistical methods for research. SPSS, R, hypothesis testing, and data interpretation for academic papers.',
        price: 549,
        icon: '📊',
        category: 'academic',
        rating: 4.7,
        reviews: 112,
        benefits: [
            'SPSS & R programming',
            'Statistical methods',
            'Data interpretation',
            'Research applications'
        ]
    },

    // Additional Popular Products
    {
        id: 16,
        title: 'Personal Branding Blueprint',
        description: 'Build a powerful personal brand online. LinkedIn optimization, content strategy, and thought leadership development.',
        price: 399,
        icon: '👤',
        category: 'business',
        rating: 4.8,
        reviews: 176,
        benefits: [
            'LinkedIn mastery',
            'Content strategy',
            'Thought leadership',
            'Network building'
        ]
    },
    {
        id: 17,
        title: 'Productivity Hacks for Gen Z',
        description: 'Time management strategies that actually work for young professionals. Tools, techniques, and systems for peak productivity.',
        price: 349,
        icon: '⚡',
        category: 'business',
        rating: 4.7,
        reviews: 223,
        benefits: [
            'Time management systems',
            'Productivity tools',
            'Focus techniques',
            'Habit building'
        ]
    },
    {
        id: 18,
        title: 'Blockchain & Web3 Essentials',
        description: 'Understand blockchain technology, cryptocurrencies, NFTs, and Web3. Future-proof your knowledge in decentralized tech.',
        price: 649,
        icon: '🔗',
        category: 'dev',
        rating: 4.6,
        reviews: 98,
        benefits: [
            'Blockchain fundamentals',
            'Smart contracts',
            'Web3 development',
            'Crypto & NFT guide'
        ]
    }
];

// Product Card Creation
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.category = product.category;
    card.dataset.price = product.price;

    // Get review data
    const reviewData = reviewsManager.getProductReviews(product.id);
    const avgRating = parseFloat(reviewData.averageRating) || 0;
    const totalReviews = reviewData.totalReviews || 0;

    // Generate star rating HTML
    const fullStars = Math.floor(avgRating);
    const hasHalfStar = avgRating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    const starsHTML = '★'.repeat(fullStars) +
        (hasHalfStar ? '⯨' : '') +
        '☆'.repeat(emptyStars);

    card.innerHTML = `
        <div class="product-icon">${product.icon}</div>
        <h3 class="product-title">${product.title}</h3>
        <p class="product-description">${product.description}</p>
        
        ${totalReviews > 0 ? `
            <div class="product-rating" style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">
                <div class="star-rating" style="color: #fbbf24; font-size: 1rem;">
                    ${starsHTML}
                </div>
                <span style="color: #6b7280; font-size: 0.85rem;">${avgRating.toFixed(1)} (${totalReviews})</span>
            </div>
        ` : ''}
        
        <div class="product-price">₹${product.price}</div>
        <div class="product-actions">
            <button class="btn btn-primary add-to-cart" data-product-id="${product.id}">
                Add to Cart
            </button>
            <button class="wishlist-btn" data-product-id="${product.id}" 
                    aria-label="Add to wishlist">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" 
                     stroke="currentColor" stroke-width="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
            </button>
        </div>
    `;

    return card;
}

function renderProducts() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;

    grid.innerHTML = ''; // Clear existing content

    products.forEach(product => {
        const card = createProductCard(product);
        grid.appendChild(card);
    });

    // Add event listeners
    grid.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = parseInt(btn.dataset.productId);
            const product = products.find(p => p.id === productId);

            const result = cart.addItem(product);

            // Show feedback
            if (result.success) {
                btn.textContent = '✓ Added';
                btn.style.background = '#10B981';
                setTimeout(() => {
                    btn.textContent = 'Add to Cart';
                    btn.style.background = '';
                }, 2000);
            } else {
                btn.textContent = 'Already in Cart';
                setTimeout(() => {
                    btn.textContent = 'Add to Cart';
                }, 2000);
            }
        });
    });

    grid.querySelectorAll('.view-details').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const productId = btn.dataset.id;
            window.location.href = `/product.html?id=${productId}`;
        });
    });

    // Card click to view details
    grid.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', () => {
            const productId = card.dataset.id;
            window.location.href = `/product.html?id=${productId}`;
        });
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', renderProducts);

export { products, renderProducts };
