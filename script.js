document.addEventListener('DOMContentLoaded', () => {
    // Intro Splash Screen & Scroll Reveal Animation
    const introScreen = document.getElementById('intro-screen');
    const enterBtn = document.getElementById('enter-btn');
    const revealElements = document.querySelectorAll('[data-reveal]');
    
    // Freeze vertical scroll on load if intro screen is present
    if (introScreen) {
        document.body.style.overflow = 'hidden';
        // Ensure scroll position starts at top
        window.scrollTo(0, 0);
    }
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                // Once revealed, no need to observe again
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    function startRevealObserver() {
        revealElements.forEach(element => {
            revealObserver.observe(element);
        });
    }

    if (introScreen && enterBtn) {
        enterBtn.addEventListener('click', () => {
            // Add fade-out transition class (slides up and fades out)
            introScreen.classList.add('fade-out');
            
            // Restore vertical scrolling
            document.body.style.overflow = '';
            
            // Start scroll reveal animations
            startRevealObserver();
            
            // Remove intro screen from DOM after transition completes (1.2s cubic-bezier in css)
            setTimeout(() => {
                introScreen.remove();
            }, 1200);
        });
    } else {
        // Fallback: If intro screen elements are not present, observe reveals immediately
        startRevealObserver();
    }

    // 2. Header Scroll Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 3. Navigation Active Link Highlighting on Scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            // Check if section is currently scrolled into view
            if (window.scrollY >= (sectionTop - 150)) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // 4. Projects Lightbox Modal Setup
    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const projectCards = document.querySelectorAll('.project-card');

    // Modal Content Elements
    const mTitle = document.getElementById('modal-title');
    const mCategory = document.getElementById('modal-category');
    const mDescription = document.getElementById('modal-description');
    const mLinkBtn = document.getElementById('modal-link-btn');

    // Media Elements
    const mImg = document.getElementById('modal-img');
    const mIframe = document.getElementById('modal-iframe');
    const mPlaylistContainer = document.getElementById('modal-playlist-container');
    const mPlaylistPlayer = document.getElementById('modal-playlist-player');
    const mPlaceholder = document.getElementById('modal-placeholder');

    let currentPlaylist = [];

    // Hide all media helper
    function hideAllModalMedia() {
        mImg.classList.add('hidden');
        mImg.src = '';
        
        if (mIframe) {
            mIframe.classList.add('hidden');
            mIframe.src = '';
        }
        
        mPlaylistContainer.classList.add('hidden');
        if (mPlaylistPlayer) {
            mPlaylistPlayer.src = '';
        }
        currentPlaylist = [];
        
        mPlaceholder.classList.add('hidden');

        // Reset caption
        const mCaption = document.getElementById('modal-media-caption');
        if (mCaption) {
            mCaption.classList.add('hidden');
            mCaption.textContent = '';
        }
    }

    // Open Modal function
    function openModal(card) {
        const dataEl = card.querySelector('.project-data');
        if (!dataEl) return;

        // Retrieve data values
        const title = dataEl.getAttribute('data-title');
        const category = dataEl.getAttribute('data-category');
        const desc = dataEl.getAttribute('data-desc');
        const link = dataEl.getAttribute('data-link');
        const mediaType = dataEl.getAttribute('data-media-type');
        const mediaSrc = dataEl.getAttribute('data-media-src');
        const poster = dataEl.getAttribute('data-poster');
        const mediaCaption = dataEl.getAttribute('data-media-caption');

        // Populate basic info
        mTitle.textContent = title;
        mCategory.textContent = category;
        mDescription.textContent = desc;

        // Set up Media Caption
        const mCaption = document.getElementById('modal-media-caption');
        if (mCaption) {
            if (mediaCaption && mediaCaption.trim() !== '') {
                mCaption.textContent = mediaCaption;
                mCaption.classList.remove('hidden');
            } else {
                mCaption.classList.add('hidden');
                mCaption.textContent = '';
            }
        }

        // Set up Link Button
        if (link && link.trim() !== '') {
            mLinkBtn.href = link;
            mLinkBtn.classList.remove('hidden');
            
            const btnTextOverride = dataEl.getAttribute('data-btn-text');
            if (btnTextOverride && btnTextOverride.trim() !== '') {
                mLinkBtn.innerHTML = `${btnTextOverride} 
                    <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>`;
            } else if (link.includes('youtube.com') || link.includes('youtu.be')) {
                mLinkBtn.innerHTML = `WATCH ON YOUTUBE 
                    <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>`;
            } else {
                mLinkBtn.innerHTML = `VISIT LIVE SITE 
                    <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                    </svg>`;
            }
        } else {
            mLinkBtn.classList.add('hidden');
        }

        // Reset and load media
        hideAllModalMedia();

        if (mediaType === 'image') {
            mImg.src = mediaSrc;
            mImg.classList.remove('hidden');
        } else if (mediaType === 'video') {
            if (mIframe) {
                mIframe.src = mediaSrc;
                mIframe.classList.remove('hidden');
            }
        } else if (mediaType === 'video-playlist') {
            const rawVideos = dataEl.getAttribute('data-videos');
            if (rawVideos) {
                try {
                    currentPlaylist = JSON.parse(rawVideos);
                    if (currentPlaylist.length > 0) {
                        if (mPlaylistPlayer) {
                            mPlaylistPlayer.src = currentPlaylist[0];
                        }
                        mPlaylistContainer.classList.remove('hidden');
                        
                        // Set up tabs triggers
                        const tabs = mPlaylistContainer.querySelectorAll('.playlist-tab-btn');
                        tabs.forEach((tab, index) => {
                            tab.classList.remove('active');
                            if (index === 0) tab.classList.add('active');
                        });
                    }
                } catch (e) {
                    console.error("Error parsing video playlist", e);
                }
            }
        } else {
            // Placeholder (Link only)
            mPlaceholder.classList.remove('hidden');
        }

        // Show Modal overlay
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop page scrolling
        
        // Calculate dynamic transform-origin relative to the modal container center
        const modalContainer = modal.querySelector('.modal-container');
        if (modalContainer) {
            const rect = card.getBoundingClientRect();
            const cardCenterX = rect.left + rect.width / 2;
            const cardCenterY = rect.top + rect.height / 2;
            
            const mWidth = modalContainer.offsetWidth || 950;
            const mHeight = modalContainer.offsetHeight || 600;
            const vpCenterX = window.innerWidth / 2;
            const vpCenterY = window.innerHeight / 2;
            const mLeft = vpCenterX - mWidth / 2;
            const mTop = vpCenterY - mHeight / 2;
            
            const originPercentX = ((cardCenterX - mLeft) / mWidth) * 100;
            const originPercentY = ((cardCenterY - mTop) / mHeight) * 100;
            
            modalContainer.style.transformOrigin = `${originPercentX}% ${originPercentY}%`;
        }
    }

    // Close Modal function
    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Resume page scrolling
        
        // Clean up media (to stop audio/video playing in background)
        setTimeout(hideAllModalMedia, 300);
    }

    // Attach click events to Project Cards
    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            openModal(card);
        });
    });

    // Close triggers
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Esc key close
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (modal.classList.contains('active')) {
                closeModal();
            }
            if (imageZoomModal && imageZoomModal.classList.contains('active')) {
                closeImageZoom();
            }
        }
    });

    // 4b. Project Thumbnail Zoom Lightbox Setup
    const imageZoomModal = document.getElementById('image-zoom-modal');
    const imageZoomClose = document.getElementById('image-zoom-close');
    const zoomModalImg = document.getElementById('zoom-modal-img');
    const projectThumbnails = document.querySelectorAll('.project-card:not(.coming-soon-card) .project-media-preview');

    function closeImageZoom() {
        if (imageZoomModal) {
            imageZoomModal.classList.remove('active');
            document.body.style.overflow = '';
            setTimeout(() => {
                if (zoomModalImg) zoomModalImg.src = '';
            }, 300);
        }
    }

    projectThumbnails.forEach(thumb => {
        thumb.addEventListener('click', (e) => {
            e.stopPropagation(); // Stop opening the details modal
            
            const imgEl = thumb.querySelector('img');
            if (imgEl && imgEl.style.display !== 'none') {
                if (imageZoomModal && zoomModalImg) {
                    zoomModalImg.src = imgEl.src;
                    imageZoomModal.classList.add('active');
                    document.body.style.overflow = 'hidden';

                    // Dynamic transform origin matching the clicked thumbnail position on viewport
                    const rect = thumb.getBoundingClientRect();
                    const centerX = rect.left + rect.width / 2;
                    const centerY = rect.top + rect.height / 2;

                    const mWidth = window.innerWidth * 0.8;
                    const mHeight = window.innerHeight * 0.8;
                    const vpCenterX = window.innerWidth / 2;
                    const vpCenterY = window.innerHeight / 2;
                    const mLeft = vpCenterX - mWidth / 2;
                    const mTop = vpCenterY - mHeight / 2;

                    const originPercentX = ((centerX - mLeft) / mWidth) * 100;
                    const originPercentY = ((centerY - mTop) / mHeight) * 100;

                    const container = imageZoomModal.querySelector('.image-zoom-container');
                    if (container) {
                        container.style.transformOrigin = `${originPercentX}% ${originPercentY}%`;
                    }
                }
            }
        });
    });

    if (imageZoomClose) {
        imageZoomClose.addEventListener('click', closeImageZoom);
    }
    if (imageZoomModal) {
        imageZoomModal.addEventListener('click', (e) => {
            if (e.target === imageZoomModal) {
                closeImageZoom();
            }
        });
    }

    // Playlist Tab button switches
    const playlistTabs = document.querySelectorAll('.playlist-tab-btn');
    playlistTabs.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.stopPropagation(); // prevent modal close or click-through
            
            const index = parseInt(tab.getAttribute('data-index'), 10);
            if (currentPlaylist[index]) {
                if (mPlaylistPlayer) {
                    mPlaylistPlayer.src = currentPlaylist[index];
                }

                // Switch active class
                playlistTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
            }
        });
    });

    // 5. Interactive 3D Tilt Effect and Global Starlight Effect (Desktop only)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    if (!isTouchDevice) {
        const tiltCards = document.querySelectorAll('.project-card:not(.coming-soon-card)');
        
        // Dynamic starlight particle generator (appends to body for global overlay)
        function createGlitterParticle(x, y) {
            const particle = document.createElement('span');
            particle.className = 'glitter-particle';
            
            // Random size between 0.8px and 2.8px (extremely tiny stardust)
            const size = Math.random() * 2 + 0.8;
            particle.style.width = `${size}px`;
            particle.style.height = `${size}px`;
            
            // Random offset from cursor (within 12px radius)
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * 12;
            const startX = x + Math.cos(angle) * radius;
            const startY = y + Math.sin(angle) * radius;
            
            particle.style.left = `${startX}px`;
            particle.style.top = `${startY}px`;
            
            // Gentle upward drift for starry galaxy feel (mostly upward movement, slight horizontal drift)
            const tx = (Math.random() - 0.5) * 12; // minimal sway left/right
            const ty = -Math.random() * 20 - 8;    // float upwards
            
            particle.style.setProperty('--tx', `${tx}px`);
            particle.style.setProperty('--ty', `${ty}px`);
            
            // Real Star Colors: Pure White, Ice Blue, Warm Gold, Soft Peach/Cream
            const rand = Math.random();
            if (rand < 0.35) {
                // Pure White Star
                particle.style.background = '#ffffff';
                particle.style.boxShadow = '0 0 5px #ffffff, 0 0 10px rgba(255, 255, 255, 0.4)';
            } else if (rand < 0.65) {
                // Ice Blue / Diamond Blue Star
                particle.style.background = '#e0f7ff';
                particle.style.boxShadow = '0 0 5px #80d8ff, 0 0 10px rgba(128, 216, 255, 0.4)';
            } else if (rand < 0.88) {
                // Warm Gold / Starlight Gold Star
                particle.style.background = '#fff3b0';
                particle.style.boxShadow = '0 0 5px #ffdf6d, 0 0 10px rgba(255, 223, 109, 0.4)';
            } else {
                // Soft Peach / Warm Cream Star
                particle.style.background = '#ffebee';
                particle.style.boxShadow = '0 0 5px #ffcdd2';
            }
            
            document.body.appendChild(particle);
            
            // Remove particle after animation completes (1600ms)
            setTimeout(() => {
                particle.remove();
            }, 1600);
        }

        // Global Mouse Tracking & Spawning
        let clientX = 0;
        let clientY = 0;
        let lastSpawnTime = 0;
        let isMouseActive = false;
        
        window.addEventListener('mousemove', (e) => {
            clientX = e.clientX;
            clientY = e.clientY;
            isMouseActive = true;
            
            const x = e.pageX;
            const y = e.pageY;
            
            const now = Date.now();
            if (now - lastSpawnTime > 25) {
                createGlitterParticle(x, y);
                createGlitterParticle(x, y);
                lastSpawnTime = now;
            }
        });
        
        // Spawn stardust on scroll event (uses current mouse viewport position + scroll offsets)
        window.addEventListener('scroll', () => {
            if (!isMouseActive) return;
            
            const x = clientX + window.scrollX;
            const y = clientY + window.scrollY;
            
            const now = Date.now();
            if (now - lastSpawnTime > 25) {
                createGlitterParticle(x, y);
                lastSpawnTime = now;
            }
        });

        // 3D Tilt Effect on Project Cards (keeping card-relative spotlight coordinates)
        tiltCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                // Set CSS variables for spotlight position (still local to card)
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
                
                const cardWidth = rect.width;
                const cardHeight = rect.height;
                
                // Calculate normalized values from -0.5 to 0.5
                const rotateY = ((x / cardWidth) - 0.5) * 16;
                const rotateX = ((y / cardHeight) - 0.5) * -16;
                
                // Add smoothing transition on mousemove to avoid jitter
                card.style.transition = 'transform 0.45s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.45s ease, border-color 0.45s ease';
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.1, 1.1, 1.1) translateY(-8px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                // Smooth reset transition
                card.style.transition = 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.5s ease, border-color 0.5s ease';
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateY(0px)';
                
                // Reset style attributes to default after transition completes
                setTimeout(() => {
                    if (!card.matches(':hover')) {
                        card.style.transition = '';
                        card.style.transform = '';
                    }
                }, 500);
            });
        });

        // 6. Aurora Wind Canvas Animation (Dynamic space-wind & starry stream backdrop)
        const neonBg = document.querySelector('.neon-bg');
        if (neonBg) {
            const canvas = document.createElement('canvas');
            canvas.id = 'aurora-canvas';
            const gridOverlay = neonBg.querySelector('.grid-overlay');
            if (gridOverlay) {
                neonBg.insertBefore(canvas, gridOverlay);
            } else {
                neonBg.appendChild(canvas);
            }
            
            const ctx = canvas.getContext('2d');
            let width = canvas.width = window.innerWidth;
            let height = canvas.height = window.innerHeight;
            
            window.addEventListener('resize', () => {
                width = canvas.width = window.innerWidth;
                height = canvas.height = window.innerHeight;
            });
            
            // Stardust Particle Class
            class Stardust {
                constructor(w, h) {
                    this.reset(w, h, true);
                }
                
                reset(w, h, isInit = false) {
                    this.x = isInit ? Math.random() * w : w + 10;
                    this.y = Math.random() * h;
                    this.size = Math.random() * 1.5 + 0.4;
                    this.speedX = -(Math.random() * 0.7 + 0.3); // drifting left (wind)
                    this.baseSpeedY = (Math.random() - 0.5) * 0.1;
                    this.opacity = Math.random() * 0.5 + 0.15;
                    this.currentOpacity = isInit ? this.opacity : 0;
                    this.color = Math.random() < 0.65 ? '#ffffff' : (Math.random() < 0.6 ? '#ffb3d1' : '#9d4edd');
                }
                
                update(w, h, t) {
                    this.x += this.speedX;
                    this.y += this.baseSpeedY + Math.sin(this.x * 0.003 + t) * 0.12;
                    
                    if (this.currentOpacity < this.opacity) {
                        this.currentOpacity += 0.02;
                    }
                    
                    if (this.x < -10 || this.y < -10 || this.y > h + 10) {
                        this.reset(w, h);
                    }
                }
                
                draw(c) {
                    c.fillStyle = this.color;
                    c.globalAlpha = this.currentOpacity;
                    c.beginPath();
                    c.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                    c.fill();
                }
            }

            // Aurora Ribbon drawing helper
            function drawAuroraStream(c, w, h, t, config) {
                const { centerY, amp, freq, speed, offsetShift, lineCount, color } = config;
                
                for (let i = 0; i < lineCount; i++) {
                    const opacity = (1 - (i / lineCount)) * 0.12;
                    c.strokeStyle = color.replace('opacity', opacity);
                    c.lineWidth = 1.1 - (i * 0.04);
                    c.beginPath();
                    
                    for (let x = 0; x <= w; x += 10) {
                        const phase = t * speed + i * offsetShift;
                        const xFactor = x * freq;
                        
                        const wave1 = Math.sin(xFactor + phase) * amp;
                        const wave2 = Math.cos(xFactor * 0.5 - phase * 0.7) * (amp * 0.4);
                        
                        const y = centerY + wave1 + wave2;
                        
                        if (x === 0) {
                            c.moveTo(x, y);
                        } else {
                            c.lineTo(x, y);
                        }
                    }
                    c.stroke();
                }
            }

            // Stardust particles list
            const stardustList = [];
            const particleCount = 95;
            for (let i = 0; i < particleCount; i++) {
                stardustList.push(new Stardust(width, height));
            }
            
            // Aurora ribbon configurations
            const auroraConfigs = [
                {
                    centerY: height * 0.28,
                    amp: 85,
                    freq: 0.0016,
                    speed: 0.22,
                    offsetShift: 0.024,
                    lineCount: 16,
                    color: 'rgba(255, 42, 122, opacity)'
                },
                {
                    centerY: height * 0.52,
                    amp: 110,
                    freq: 0.0011,
                    speed: -0.16,
                    offsetShift: 0.02,
                    lineCount: 20,
                    color: 'rgba(157, 78, 221, opacity)'
                },
                {
                    centerY: height * 0.76,
                    amp: 75,
                    freq: 0.002,
                    speed: 0.14,
                    offsetShift: 0.035,
                    lineCount: 12,
                    color: 'rgba(255, 179, 209, opacity)'
                }
            ];
            
            let animTime = 0;
            
            function animate() {
                ctx.clearRect(0, 0, width, height);
                animTime += 0.04;
                
                // Draw flowing, wavy aurora streams (similar to reference image 2)
                auroraConfigs.forEach(config => {
                    const currentConfig = { ...config };
                    if (config.centerY === height * 0.28) currentConfig.centerY = height * 0.28;
                    else if (config.centerY === height * 0.52) currentConfig.centerY = height * 0.52;
                    else currentConfig.centerY = height * 0.76;
                    
                    drawAuroraStream(ctx, width, height, animTime, currentConfig);
                });
                
                // Update and draw flowing sand/stardust particles (similar to reference image 1)
                stardustList.forEach(star => {
                    star.update(width, height, animTime * 0.08);
                    star.draw(ctx);
                });
                
                requestAnimationFrame(animate);
            }
            
            // Start loop
            animate();
        }
    }

    // 7. Projects Filtering System (Responsive filter menu with smooth fade animation)
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCardsToFilter = document.querySelectorAll('.projects-grid .project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.classList.contains('active')) return;
            
            // Toggle active state
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // 1. Fade out cards first
            projectCardsToFilter.forEach(card => {
                card.classList.add('fade-out');
                card.classList.remove('fade-in');
            });

            // 2. Filter display and fade back in
            setTimeout(() => {
                projectCardsToFilter.forEach(card => {
                    const categories = card.getAttribute('data-categories') || '';
                    const isMatch = filterValue === 'all' || categories.split(' ').includes(filterValue);

                    if (isMatch) {
                        card.style.display = 'flex';
                        card.classList.remove('fade-out');
                        card.classList.add('fade-in');
                        card.classList.add('revealed'); // Force scroll reveal state
                        
                        // Remove fade-in class after animation completes so 3D tilt styles can apply
                        setTimeout(() => {
                            card.classList.remove('fade-in');
                        }, 500);
                    } else {
                        card.style.display = 'none';
                    }
                });
            }, 300);
        });
    });

    // 8. Custom Neon Cursor (Desktop only)
    if (!isTouchDevice) {
        const cursor = document.querySelector('.custom-cursor');
        const dot = document.querySelector('.cursor-dot');
        const outline = document.querySelector('.cursor-outline');

        if (cursor && dot && outline) {
            let mouseX = 0;
            let mouseY = 0;
            let outlineX = 0;
            let outlineY = 0;
            let isVisible = false;

            cursor.style.opacity = '0';
            cursor.style.transition = 'opacity 0.25s ease';

            window.addEventListener('mousemove', (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;

                if (!isVisible) {
                    cursor.style.opacity = '1';
                    isVisible = true;
                }

                dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
            });

            function animateCursorOutline() {
                const ease = 0.16;
                outlineX += (mouseX - outlineX) * ease;
                outlineY += (mouseY - outlineY) * ease;

                outline.style.transform = `translate3d(${outlineX}px, ${outlineY}px, 0) translate(-50%, -50%)`;

                requestAnimationFrame(animateCursorOutline);
            }
            requestAnimationFrame(animateCursorOutline);

            window.addEventListener('mouseover', (e) => {
                const target = e.target;
                if (target && (
                    target.closest('a') || 
                    target.closest('button') || 
                    target.closest('.project-card') || 
                    target.closest('.filter-btn') || 
                    target.closest('.playlist-tab-btn') || 
                    target.closest('.btn') || 
                    target.closest('.logo') || 
                    target.closest('.modal-close-btn') ||
                    target.closest('[role="button"]')
                )) {
                    cursor.classList.add('cursor-hover');
                }
            });

            window.addEventListener('mouseout', (e) => {
                const target = e.target;
                if (target && (
                    target.closest('a') || 
                    target.closest('button') || 
                    target.closest('.project-card') || 
                    target.closest('.filter-btn') || 
                    target.closest('.playlist-tab-btn') || 
                    target.closest('.btn') || 
                    target.closest('.logo') || 
                    target.closest('.modal-close-btn') ||
                    target.closest('[role="button"]')
                )) {
                    const related = e.relatedTarget;
                    if (!related || !related.closest('a, button, .project-card, .filter-btn, .playlist-tab-btn, .btn, .logo, .modal-close-btn, [role="button"]')) {
                        cursor.classList.remove('cursor-hover');
                    }
                }
            });

            document.addEventListener('mouseleave', () => {
                cursor.style.opacity = '0';
                isVisible = false;
            });

            document.addEventListener('mouseenter', () => {
                cursor.style.opacity = '1';
                isVisible = true;
            });
        }
    }

    // 9. Coming Soon Progress Bar Simulation
    const percentVal = document.querySelector('.percent-val');
    const progressFill = document.querySelector('.upload-progress-fill');
    
    if (percentVal && progressFill) {
        let progress = 0;
        
        function updateUploadProgress() {
            // Random increment to simulate real upload speed jitter
            const increment = Math.floor(Math.random() * 4) + 1;
            progress += increment;
            
            if (progress > 100) {
                progress = 100;
            }
            
            percentVal.textContent = progress.toString().padStart(2, '0');
            progressFill.style.width = `${progress}%`;
            
            if (progress >= 100) {
                // Pause at 100% for a bit, then reset
                setTimeout(() => {
                    progress = 0;
                    percentVal.textContent = '00';
                    progressFill.style.width = '0%';
                    setTimeout(updateUploadProgress, 800);
                }, 1500);
            } else {
                // Next update in 80ms to 250ms
                const nextDelay = Math.floor(Math.random() * 170) + 80;
                setTimeout(updateUploadProgress, nextDelay);
            }
        }
        
        // Start the simulation after a short delay
        setTimeout(updateUploadProgress, 1000);
    }
});

