// Reviews Management System
class ReviewsManager {
    constructor() {
        this.reviews = this.loadReviews();
    }

    loadReviews() {
        const saved = localStorage.getItem('trendbuzzers_reviews');
        return saved ? JSON.parse(saved) : {};
    }

    saveReviews() {
        localStorage.setItem('trendbuzzers_reviews', JSON.stringify(this.reviews));
    }

    // Get all reviews for a product
    getProductReviews(productId) {
        return this.reviews[productId] || {
            reviews: [],
            averageRating: 0,
            totalReviews: 0,
            ratingBreakdown: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
        };
    }

    // Add a new review
    addReview(productId, reviewData) {
        if (!this.reviews[productId]) {
            this.reviews[productId] = {
                reviews: [],
                averageRating: 0,
                totalReviews: 0,
                ratingBreakdown: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
            };
        }

        const review = {
            id: `review-${Date.now()}`,
            userId: reviewData.userId || 'guest',
            userName: reviewData.userName,
            rating: reviewData.rating,
            title: reviewData.title,
            comment: reviewData.comment,
            date: new Date().toISOString().split('T')[0],
            helpful: 0,
            verified: reviewData.verified || false
        };

        this.reviews[productId].reviews.unshift(review);
        this.updateProductStats(productId);
        this.saveReviews();

        return { success: true, review };
    }

    // Update product statistics
    updateProductStats(productId) {
        const productData = this.reviews[productId];
        const reviews = productData.reviews;

        // Calculate total and average
        productData.totalReviews = reviews.length;
        const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0);
        productData.averageRating = reviews.length > 0
            ? (totalRating / reviews.length).toFixed(1)
            : 0;

        // Calculate rating breakdown
        productData.ratingBreakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
        reviews.forEach(r => {
            productData.ratingBreakdown[r.rating]++;
        });
    }

    // Mark review as helpful
    markHelpful(productId, reviewId) {
        const productData = this.reviews[productId];
        if (!productData) return { success: false };

        const review = productData.reviews.find(r => r.id === reviewId);
        if (review) {
            review.helpful++;
            this.saveReviews();
            return { success: true, helpful: review.helpful };
        }

        return { success: false };
    }

    // Sort reviews
    sortReviews(productId, sortBy = 'recent') {
        const productData = this.reviews[productId];
        if (!productData) return [];

        let sorted = [...productData.reviews];

        switch (sortBy) {
            case 'recent':
                sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
                break;
            case 'highest':
                sorted.sort((a, b) => b.rating - a.rating);
                break;
            case 'lowest':
                sorted.sort((a, b) => a.rating - b.rating);
                break;
            case 'helpful':
                sorted.sort((a, b) => b.helpful - a.helpful);
                break;
        }

        return sorted;
    }

    // Get rating summary
    getRatingSummary(productId) {
        const productData = this.getProductReviews(productId);
        const total = productData.totalReviews;

        return {
            average: productData.averageRating,
            total: total,
            breakdown: Object.entries(productData.ratingBreakdown).map(([stars, count]) => ({
                stars: parseInt(stars),
                count: count,
                percentage: total > 0 ? Math.round((count / total) * 100) : 0
            })).reverse()
        };
    }
}

// Create singleton instance
const reviewsManager = new ReviewsManager();

// Initialize with sample reviews for demo
function initializeSampleReviews() {
    const sampleReviews = {
        '2': [ // ChatGPT Prompt Engineering Mastery
            {
                userName: 'Sarah Johnson',
                rating: 5,
                title: 'Excellent Resource!',
                comment: 'This guide completely transformed how I use ChatGPT. The prompts are incredibly useful and well-explained.',
                verified: true
            },
            {
                userName: 'Mike Chen',
                rating: 4,
                title: 'Very Helpful',
                comment: 'Great content overall. Would love to see more advanced techniques in future updates.',
                verified: true
            },
            {
                userName: 'Emily Rodriguez',
                rating: 5,
                title: 'Worth Every Penny',
                comment: 'Best investment for anyone serious about AI productivity. Highly recommended!',
                verified: false
            }
        ],
        '3': [ // AI Image Generation Complete Guide
            {
                userName: 'Alex Turner',
                rating: 5,
                title: 'Amazing Guide',
                comment: 'The step-by-step tutorials are perfect. I created stunning images within hours!',
                verified: true
            },
            {
                userName: 'Lisa Park',
                rating: 4,
                title: 'Good for Beginners',
                comment: 'Easy to follow and understand. Great starting point for AI image generation.',
                verified: true
            }
        ],
        '1': [ // Master AI Tools in 2024
            {
                userName: 'David Kim',
                rating: 5,
                title: 'Comprehensive Guide',
                comment: 'Covers everything you need to know about AI tools. Excellent value!',
                verified: true
            }
        ],
        '4': [ // Digital Marketing Playbook 2024
            {
                userName: 'Jessica Brown',
                rating: 5,
                title: 'Game Changer',
                comment: 'This playbook helped me triple my website traffic in just 2 months!',
                verified: true
            }
        ]
    };

    // Only initialize if no reviews exist
    if (Object.keys(reviewsManager.reviews).length === 0) {
        Object.entries(sampleReviews).forEach(([productId, reviews]) => {
            reviews.forEach(review => {
                reviewsManager.addReview(productId, review);
            });
        });
    }
}

// Initialize sample reviews on load
initializeSampleReviews();

export default reviewsManager;
