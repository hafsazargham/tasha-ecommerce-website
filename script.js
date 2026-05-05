


$(document).ready(function() {
    
    
    let cartCount = 0;
    
    
    const carouselElement = $('#heroCarousel');
    if (carouselElement.length) {
        carouselElement.carousel({
            interval: 5000,
            ride: 'carousel',
            pause: 'hover'
        });
    }
    
    
    $('.add-to-cart').on('click', function(e) {
        e.preventDefault();
        
        const $button = $(this);
        const productCard = $button.closest('.product-card');
        const productName = productCard.find('.card-title').text();
        const productPrice = productCard.find('.product-price').text();
        
        
        $button.html('<i class="bi bi-check2"></i> Added!');
        $button.removeClass('btn-primary').addClass('btn-success');
        
        
        cartCount++;
        
        
        showNotification(`${productName} added to cart!`, 'success');
        
        
        setTimeout(function() {
            $button.html('<i class="bi bi-cart-plus"></i> Add to Cart');
            $button.removeClass('btn-success').addClass('btn-primary');
        }, 2000);
        
        
        console.log('Product added:', {
            name: productName,
            price: productPrice,
            totalItems: cartCount
        });
    });
    
    
    $('form[role="search"]').on('submit', function(e) {
        e.preventDefault();
        const searchQuery = $(this).find('input[type="search"]').val();
        
        if (searchQuery.trim()) {
            showNotification(`Searching for "${searchQuery}"...`, 'info');
            console.log('Search query:', searchQuery);
            
            
            setTimeout(function() {
                showNotification('Search feature coming soon!', 'info');
            }, 1000);
        } else {
            showNotification('Please enter a search term', 'warning');
        }
    });
    
    
    $('a[href^="#"]').on('click', function(e) {
        const target = $(this.getAttribute('href'));
        
        if (target.length) {
            e.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 100
            }, 800, 'swing');
        }
    });
    
    
    $('form[data-testid="form-complaint"]').on('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: $('#complaint-name').val(),
            email: $('#complaint-email').val(),
            phone: $('#complaint-phone').val(),
            product: $('#complaint-product').val(),
            message: $('#complaint-message').val()
        };
        
        console.log('Complaint submitted:', formData);
        showNotification('Thank you! Your complaint has been submitted successfully.', 'success');
        
        
        this.reset();
    });
    
    $('form[data-testid="form-feedback"]').on('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: $('#feedback-name').val(),
            email: $('#feedback-email').val(),
            rating: $('#feedback-rating').val(),
            message: $('#feedback-message').val()
        };
        
        console.log('Feedback submitted:', formData);
        showNotification('Thank you for your feedback! We appreciate your input.', 'success');
        
        
        this.reset();
    });
    
    
    $('button[data-testid^="button-download"]').on('click', function(e) {
        e.preventDefault();
        const manualName = $(this).siblings('span').text();
        showNotification(`Downloading ${manualName}...`, 'info');
        console.log('Manual download:', manualName);
    });
    
    
    $('button[data-testid^="button-directions"]').on('click', function(e) {
        e.preventDefault();
        const storeCard = $(this).closest('.store-card');
        const storeName = storeCard.find('h3').text();
        showNotification(`Opening directions to ${storeName}...`, 'info');
        console.log('Directions requested for:', storeName);
    });
    
    
    let lastScrollTop = 0;
    $(window).on('scroll', function() {
        const currentScroll = $(this).scrollTop();
        
        if (currentScroll > lastScrollTop && currentScroll > 100) {
            
            $('.navbar').css('transform', 'translateY(-100%)');
        } else {
            
            $('.navbar').css('transform', 'translateY(0)');
        }
        
        lastScrollTop = currentScroll;
    });
    
    
    $('.navbar').css('transition', 'transform 0.3s ease-in-out');
    
    
    $('.product-card').hover(
        function() {
            $(this).find('.card-img-top').css('transform', 'scale(1.05)');
        },
        function() {
            $(this).find('.card-img-top').css('transform', 'scale(1)');
        }
    );
    
    
    $('.category-card').on('click', function() {
        const link = $(this).find('a.btn').attr('href');
        if (link) {
            window.location.href = link;
        }
    });
    
    
    $('.navbar-nav .nav-link').on('click', function() {
        if ($(window).width() < 992) {
            $('.navbar-collapse').collapse('hide');
        }
    });
    
    
    function showNotification(message, type = 'info') {
        
        $('.custom-notification').remove();
        
        const iconMap = {
            success: 'bi-check-circle-fill',
            error: 'bi-x-circle-fill',
            warning: 'bi-exclamation-triangle-fill',
            info: 'bi-info-circle-fill'
        };
        
        const colorMap = {
            success: '#28a745',
            error: '#dc3545',
            warning: '#ffc107',
            info: '#17a2b8'
        };
        
        const notification = $(`
            <div class="custom-notification" style="
                position: fixed;
                top: 100px;
                right: 20px;
                background: white;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                display: flex;
                align-items: center;
                gap: 1rem;
                z-index: 9999;
                max-width: 350px;
                border-left: 4px solid ${colorMap[type]};
                animation: slideInRight 0.3s ease-out;
            ">
                <i class="bi ${iconMap[type]}" style="font-size: 1.5rem; color: ${colorMap[type]};"></i>
                <span style="flex: 1; color: #212529; font-weight: 500;">${message}</span>
                <button class="btn-close" style="font-size: 0.75rem;"></button>
            </div>
        `);
        
        $('body').append(notification);
        
        
        notification.find('.btn-close').on('click', function() {
            notification.fadeOut(300, function() {
                $(this).remove();
            });
        });
        
        
        setTimeout(function() {
            notification.fadeOut(300, function() {
                $(this).remove();
            });
        }, 4000);
    }
    
    
    if (!$('#custom-animations').length) {
        $('head').append(`
            <style id="custom-animations">
                @keyframes slideInRight {
                    from {
                        transform: translateX(400px);
                        opacity: 0;
                    }
                    to {
                        transform: translateX(0);
                        opacity: 1;
                    }
                }
                
                @keyframes pulse {
                    0%, 100% {
                        transform: scale(1);
                    }
                    50% {
                        transform: scale(1.05);
                    }
                }
            </style>
        `);
    }
    
    
    $('.product-card, .category-card, .support-card, .store-card').each(function(index) {
        $(this).css({
            opacity: 0,
            transform: 'translateY(20px)'
        });
        
        setTimeout(() => {
            $(this).css({
                transition: 'all 0.5s ease-out',
                opacity: 1,
                transform: 'translateY(0)'
            });
        }, index * 50);
    });
    
    
    $('.carousel-indicators button').on('click', function() {
        const index = $(this).data('bs-slide-to');
        console.log('Carousel slide:', index);
    });
    
    
    console.log('Page loaded:', window.location.pathname);
    console.log('TASHA website initialized successfully');
});


function formatPrice(price) {
    return `$${parseFloat(price).toFixed(2)}`;
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
}
