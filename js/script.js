document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });

            // Close mobile nav if open
            if (document.querySelector('.navbar').classList.contains('active')) {
                document.querySelector('.navbar').classList.remove('active');
            }
        });
    });

    // Hamburger menu functionality for mobile
    const hamburger = document.querySelector('.hamburger-menu');
    const navbar = document.querySelector('.navbar');

    hamburger.addEventListener('click', () => {
        navbar.classList.toggle('active');
    });

    // Simple hover effect for buttons (already done in CSS with :hover)
    // You can add more complex JS animations if needed, e.g., using GSAP library
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('mouseover', () => {
            // Can add more complex JS animations here
        });
        button.addEventListener('mouseout', () => {
            // Reset animations
        });
    });

    // Add click animation for buttons (e.g., a slight scale down then up)
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('mousedown', () => {
            button.style.transform = 'scale(0.98)';
        });
        button.addEventListener('mouseup', () => {
            button.style.transform = 'scale(1)';
        });
        // Also reset on mouseleave in case mouseup happens off the button
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'scale(1)';
        });
    });

    // Image hover effects (already in CSS, but you could add JS for more complex ones)
    // For example, if you want a modal popup on image click in the gallery
    document.querySelectorAll('.gallery-item img').forEach(img => {
        img.addEventListener('click', () => {
            // Example: Open a light-box/modal
            // alert('Image clicked: ' + img.alt);
            // You would typically create a modal element here and populate it
        });
    });

    // Form submission (basic example, typically sent to a backend)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Prevent default form submission

            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const number = document.getElementById('number').value;
            const message = document.getElementById('message').value;

            if (name && email && message) {
                console.log('Form Submitted!');
                console.log('Name:', name);
                console.log('Email:', email);
                console.log('Number:', number);
                console.log('Message:', message);

                alert('Thank you for your message! We will get back to you shortly.');

                // Clear the form
                contactForm.reset();

                // In a real application, you would send this data to a server using fetch() or XMLHttpRequest
                /*
                fetch('/submit-form', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ name, email, message })
                })
                .then(response => response.json())
                .then(data => {
                    console.log('Success:', data);
                    alert('Message sent successfully!');
                })
                .catch((error) => {
                    console.error('Error:', error);
                    alert('There was an error sending your message.');
                });
                */
            } else {
                alert('Please fill in all fields.');
            }
        });
    }
     
    // Scroll to top button
    const scrollToTopButton = document.getElementById('scrollToTop');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollToTopButton.style.display = 'block';
        } else {
            scrollToTopButton.style.display = 'none';
        }
    });
    scrollToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
   
   
   
   
    // Optional: Add a "scroll to top" button when user scrolls down
    // const scrollToTopButton = document.createElement('button');
    // scrollToTopButton.textContent = '↑';
    // scrollToTopButton.classList.add('scroll-to-top');
    // document.body.appendChild(scrollToTopButton);

    // window.addEventListener('scroll', () => {
    //     if (window.scrollY > 300) {
    //         scrollToTopButton.style.display = 'block';
    //     } else {
    //         scrollToTopButton.style.display = 'none';
    //     }
    // });

    // scrollToTopButton.addEventListener('click', () => {
    //   window.scrollTo({
    //        top: 0,
    //       behavior: 'smooth'
    //   });
    // });
});
