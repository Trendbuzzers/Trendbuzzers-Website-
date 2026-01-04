// Star Rating Component
class StarRating {
    constructor(container, options = {}) {
        this.container = container;
        this.rating = options.rating || 0;
        this.maxStars = options.maxStars || 5;
        this.interactive = options.interactive || false;
        this.size = options.size || 'medium';
        this.onChange = options.onChange || null;

        this.render();
    }

    render() {
        this.container.innerHTML = '';
        this.container.className = `star-rating star-rating-${this.size}`;

        for (let i = 1; i <= this.maxStars; i++) {
            const star = document.createElement('span');
            star.className = 'star';
            star.innerHTML = '★';
            star.dataset.rating = i;

            // Determine star state
            if (i <= Math.floor(this.rating)) {
                star.classList.add('filled');
            } else if (i === Math.ceil(this.rating) && this.rating % 1 !== 0) {
                star.classList.add('half-filled');
            }

            // Add interactivity
            if (this.interactive) {
                star.addEventListener('click', () => this.setRating(i));
                star.addEventListener('mouseenter', () => this.highlightStars(i));
                star.addEventListener('mouseleave', () => this.render());
            }

            this.container.appendChild(star);
        }

        // Add rating text if not interactive
        if (!this.interactive && this.rating > 0) {
            const ratingText = document.createElement('span');
            ratingText.className = 'rating-text';
            ratingText.textContent = this.rating.toFixed(1);
            this.container.appendChild(ratingText);
        }
    }

    highlightStars(count) {
        const stars = this.container.querySelectorAll('.star');
        stars.forEach((star, index) => {
            if (index < count) {
                star.classList.add('filled');
            } else {
                star.classList.remove('filled');
            }
        });
    }

    setRating(rating) {
        this.rating = rating;
        this.render();
        if (this.onChange) {
            this.onChange(rating);
        }
    }

    getRating() {
        return this.rating;
    }
}

// Review UI Components
class ReviewUI {
    constructor(productId) {
        this.productId = productId;
    }

    // Render rating summary
    renderRatingSummary(container) {
        const summary = reviewsManager.getRatingSummary(this.productId);

        container.innerHTML = `
            <div class="rating-summary">
                <div class="rating-overview">
                    <div class="rating-score">
                        <div class="rating-number">${summary.average}</div>
                        <div class="rating-stars" id="summary-stars"></div>
                        <div class="rating-count">${summary.total} review${summary.total !== 1 ? 's' : ''}</div>
                    </div>
                    <div class="rating-breakdown">
                        ${summary.breakdown.map(item => `
                            <div class="rating-bar">
                                <span class="rating-bar-label">${item.stars} ★</span>
                                <div class="rating-bar-track">
                                    <div class="rating-bar-fill" style="width: ${item.percentage}%"></div>
                                </div>
                                <span class="rating-bar-count">${item.count}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;

        // Render stars
        const starsContainer = container.querySelector('#summary-stars');
        new StarRating(starsContainer, { rating: parseFloat(summary.average) });
    }

    // Render review form
    renderReviewForm(container) {
        container.innerHTML = `
            <div class="review-form">
                <h3>Write a Review</h3>
                <form id="review-form">
                    <div class="form-group">
                        <label>Your Rating *</label>
                        <div class="rating-input" id="rating-input"></div>
                    </div>
                    <div class="form-group">
                        <label for="reviewer-name">Your Name *</label>
                        <input type="text" id="reviewer-name" required placeholder="Enter your name">
                    </div>
                    <div class="form-group">
                        <label for="review-title">Review Title *</label>
                        <input type="text" id="review-title" required placeholder="Sum up your experience">
                    </div>
                    <div class="form-group">
                        <label for="review-comment">Your Review *</label>
                        <textarea id="review-comment" required placeholder="Share your thoughts about this product..."></textarea>
                    </div>
                    <button type="submit" class="submit-review-btn">Submit Review</button>
                </form>
            </div>
        `;

        // Initialize rating input
        const ratingInput = container.querySelector('#rating-input');
        const ratingComponent = new StarRating(ratingInput, {
            interactive: true,
            size: 'large'
        });

        // Handle form submission
        const form = container.querySelector('#review-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.submitReview(ratingComponent.getRating());
        });
    }

    // Submit review
    submitReview(rating) {
        if (rating === 0) {
            alert('Please select a rating');
            return;
        }

        const reviewData = {
            userName: document.getElementById('reviewer-name').value,
            rating: rating,
            title: document.getElementById('review-title').value,
            comment: document.getElementById('review-comment').value,
            verified: false
        };

        const result = reviewsManager.addReview(this.productId, reviewData);

        if (result.success) {
            alert('Thank you for your review!');
            document.getElementById('review-form').reset();

            // Refresh reviews display
            this.refreshReviews();
        }
    }

    // Render reviews list
    renderReviewsList(container, sortBy = 'recent') {
        const reviews = reviewsManager.sortReviews(this.productId, sortBy);

        if (reviews.length === 0) {
            container.innerHTML = `
                <div class="no-reviews">
                    <div class="no-reviews-icon">📝</div>
                    <h3>No reviews yet</h3>
                    <p>Be the first to review this product!</p>
                </div>
            `;
            return;
        }

        container.innerHTML = `
            <div class="reviews-list">
                <div class="reviews-header">
                    <h3>Customer Reviews</h3>
                    <select class="sort-dropdown" id="sort-reviews">
                        <option value="recent">Most Recent</option>
                        <option value="highest">Highest Rated</option>
                        <option value="lowest">Lowest Rated</option>
                        <option value="helpful">Most Helpful</option>
                    </select>
                </div>
                <div id="reviews-container">
                    ${reviews.map(review => this.renderReviewCard(review)).join('')}
                </div>
            </div>
        `;

        // Handle sort change
        const sortDropdown = container.querySelector('#sort-reviews');
        sortDropdown.value = sortBy;
        sortDropdown.addEventListener('change', (e) => {
            this.renderReviewsList(container, e.target.value);
        });

        // Add helpful button handlers
        this.attachHelpfulHandlers();
    }

    // Render single review card
    renderReviewCard(review) {
        const initial = review.userName.charAt(0).toUpperCase();
        const starsHtml = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);

        return `
            <div class="review-card" data-review-id="${review.id}">
                <div class="review-header">
                    <div class="reviewer-info">
                        <div class="reviewer-avatar">${initial}</div>
                        <div class="reviewer-details">
                            <h4>${review.userName}</h4>
                            <div class="review-meta">
                                <span>${review.date}</span>
                                ${review.verified ? '<span class="verified-badge">✓ Verified Purchase</span>' : ''}
                            </div>
                        </div>
                    </div>
                    <div class="review-rating">
                        <span class="stars">${starsHtml}</span>
                    </div>
                </div>
                <h4 class="review-title">${review.title}</h4>
                <p class="review-comment">${review.comment}</p>
                <div class="review-footer">
                    <button class="helpful-btn" data-review-id="${review.id}">
                        <span>👍</span>
                        <span>Helpful (${review.helpful})</span>
                    </button>
                </div>
            </div>
        `;
    }

    // Attach helpful button handlers
    attachHelpfulHandlers() {
        const helpfulBtns = document.querySelectorAll('.helpful-btn');
        helpfulBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const reviewId = btn.dataset.reviewId;
                const result = reviewsManager.markHelpful(this.productId, reviewId);

                if (result.success) {
                    btn.classList.add('active');
                    btn.querySelector('span:last-child').textContent = `Helpful (${result.helpful})`;
                }
            });
        });
    }

    // Refresh all reviews
    refreshReviews() {
        const summaryContainer = document.getElementById('rating-summary');
        const reviewsContainer = document.getElementById('reviews-list');

        if (summaryContainer) {
            this.renderRatingSummary(summaryContainer);
        }

        if (reviewsContainer) {
            this.renderReviewsList(reviewsContainer);
        }
    }
}

export { StarRating, ReviewUI };
