   gsap.registerPlugin(ScrollTrigger);

        // --- 1. Smooth Scrolling (Lenis) ---
        const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time)=>{ lenis.raf(time * 1000) });
        gsap.ticker.lagSmoothing(0);

        // --- 2. Custom Cursor Enhancement (Native cursor restored in CSS) ---
        const cursor = document.querySelector('.cursor');
        const hoverTargets = document.querySelectorAll('.hover-target, a, button, input, textarea');
        
        // Only run custom cursor logic if screen is large
        if (window.innerWidth > 1024) {
            document.addEventListener('mousemove', (e) => {
                gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.15, ease: "power2.out" });
            });

            hoverTargets.forEach(target => {
                target.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
                target.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
            });
        }

        // Magnetic effect on CTA button
        const magBtn = document.querySelector('.magnetic-btn');
        if(magBtn) {
            magBtn.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                gsap.to(this, { x: x * 0.4, y: y * 0.4, duration: 0.5, ease: "power2.out" });
            });
            magBtn.addEventListener('mouseleave', function() {
                gsap.to(this, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.3)" });
            });
        }

        // --- 3. Three.js Interactive Hero Background ---
        const initThreeJS = () => {
            const container = document.getElementById('canvas-container');
            if (!container || typeof THREE === 'undefined') return;

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
            
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
            container.appendChild(renderer.domElement);

            const material = new THREE.MeshPhysicalMaterial({ color: 0xD4AF37, metalness: 0.3, roughness: 0.4, wireframe: true });
            const materialSolid = new THREE.MeshPhysicalMaterial({ color: 0x1A1A1A, metalness: 0.8, roughness: 0.2 });

            const objects = [];
            const geo1 = new THREE.IcosahedronGeometry(1.5, 0);
            const mesh1 = new THREE.Mesh(geo1, material);
            mesh1.position.set(-4, 1, -5);
            scene.add(mesh1); objects.push(mesh1);

            const geo2 = new THREE.TorusGeometry(1, 0.3, 16, 100);
            const mesh2 = new THREE.Mesh(geo2, materialSolid);
            mesh2.position.set(4, -1.5, -4);
            scene.add(mesh2); objects.push(mesh2);

            const geo3 = new THREE.TetrahedronGeometry(1.2, 0);
            const mesh3 = new THREE.Mesh(geo3, material);
            mesh3.position.set(2, 2.5, -6);
            scene.add(mesh3); objects.push(mesh3);

            const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); scene.add(ambientLight);
            const dirLight = new THREE.DirectionalLight(0xffffff, 1); dirLight.position.set(5, 5, 5); scene.add(dirLight);

            camera.position.z = 5;

            let mouseX = 0; let mouseY = 0; let targetX = 0; let targetY = 0;
            const windowHalfX = window.innerWidth / 2; const windowHalfY = window.innerHeight / 2;

            document.addEventListener('mousemove', (event) => {
                mouseX = (event.clientX - windowHalfX) * 0.001;
                mouseY = (event.clientY - windowHalfY) * 0.001;
            });

            const animateThree = () => {
                requestAnimationFrame(animateThree);
                objects.forEach((obj, index) => {
                    obj.rotation.x += 0.002 * (index + 1);
                    obj.rotation.y += 0.003 * (index + 1);
                    obj.position.x += (mouseX * (index + 1) - obj.position.x + (index === 0 ? -4 : index === 1 ? 4 : 2)) * 0.02;
                    obj.position.y += (-mouseY * (index + 1) - obj.position.y + (index === 0 ? 1 : index === 1 ? -1.5 : 2.5)) * 0.02;
                });
                camera.position.x += (mouseX - camera.position.x) * 0.05;
                camera.position.y += (-mouseY - camera.position.y) * 0.05;
                camera.lookAt(scene.position);
                renderer.render(scene, camera);
            };
            animateThree();

            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });
        };
        initThreeJS();

        // --- 4. GSAP Scroll Animations ---
        gsap.fromTo(".text-reveal span",
            { y: "100%", opacity: 0 },
            { y: 0, opacity: 1, duration: 1.2, stagger: 0.15, ease: "power4.out", delay: 0.2 }
        );

        gsap.utils.toArray('.gsap-fade-up').forEach(element => {
            gsap.fromTo(element, 
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: element, start: "top 85%" } }
            );
        });

        gsap.fromTo(".img-mask", 
            { clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)" },
            { clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)", duration: 1.5, ease: "power4.inOut", scrollTrigger: { trigger: ".about-img", start: "top 80%" } }
        );

        gsap.to(".parallax-img", {
            yPercent: 20, ease: "none",
            scrollTrigger: { trigger: ".about-img", start: "top bottom", end: "bottom top", scrub: true }
        });

        const cards = gsap.utils.toArray('.program-card');
        cards.forEach((card, index) => {
            if (index !== cards.length - 1 && window.innerWidth > 768) {
                gsap.to(card, {
                    scale: 0.9, opacity: 0.5, ease: "none",
                    scrollTrigger: { trigger: cards[index + 1], start: "top 80%", end: "top 20%", scrub: true }
                });
            }
        });

        const galleryWrapper = document.querySelector('.gallery-wrapper');
        if (galleryWrapper) {
            const galleryScrollWidth = galleryWrapper.scrollWidth - window.innerWidth;
            gsap.to(galleryWrapper, {
                x: -galleryScrollWidth, ease: "none",
                scrollTrigger: { trigger: ".gallery-section", start: "top top", end: `+=${galleryScrollWidth}`, pin: true, scrub: 1, anticipatePin: 1 }
            });
        }

        gsap.to(".cta h2", { y: -50, ease: "none", scrollTrigger: { trigger: ".cta", start: "top bottom", end: "bottom top", scrub: true } });

        // --- 5. Interactive Components Logic ---

        // FAQ Accordion
        const faqQuestions = document.querySelectorAll('.faq-question');
        faqQuestions.forEach(btn => {
            btn.addEventListener('click', () => {
                const item = btn.parentElement;
                const isActive = item.classList.contains('active');
                
                // Close all others
                document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
                
                // Toggle clicked
                if (!isActive) item.classList.add('active');
                
                // Refresh scrolltrigger for height changes
                setTimeout(() => ScrollTrigger.refresh(), 400);
            });
        });

        // Form Validations & Submissions
        const admissionsForm = document.getElementById('admissions-form');
        if(admissionsForm) {
            admissionsForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const msg = document.getElementById('form-message');
                msg.style.color = "green";
                msg.textContent = document.documentElement.lang === "ar"
                    ? "شكرًا لك! تم استلام طلب القبول بنجاح، وسيتواصل معك فريق الجامعة قريبًا."
                    : "Thank you! Your admission inquiry has been received successfully. Our team will contact you soon.";
                admissionsForm.reset();
            });
        }

        const contactForm = document.getElementById('contact-form');
        if(contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const msg = document.getElementById('contact-message');
                msg.style.color = "var(--accent)";
                msg.textContent = document.documentElement.lang === "ar"
                    ? "تم إرسال الرسالة بنجاح!"
                    : "Message sent successfully!";
                contactForm.reset();
            });
        }
