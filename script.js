/* 
   LOGIKA INTERAKTIF PORTFOLIO - M. ZAINUL ULUM
*/

document.addEventListener('DOMContentLoaded', () => {
    // ==========================================================================
    // 1. TEMA TERANG / GELAP (LIGHT & DARK MODE)
    // ==========================================================================
    const themeBtn = document.getElementById('theme-toggle-btn');
    const themeIcon = themeBtn.querySelector('ion-icon');
    const root = document.documentElement;

    // Cek preferensi tema sebelumnya dari localStorage atau setting default gelap
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';

    if (savedTheme === 'light') {
        applyLightTheme();
    } else {
        applyDarkTheme();
    }

    themeBtn.addEventListener('click', () => {
        const currentTheme = localStorage.getItem('portfolio-theme') || 'dark';
        if (currentTheme === 'dark') {
            applyLightTheme();
        } else {
            applyDarkTheme();
        }
    });

    function applyLightTheme() {
        document.body.classList.add('light-mode');
        themeIcon.setAttribute('name', 'moon-outline');
        localStorage.setItem('portfolio-theme', 'light');

        // Update CSS Variables untuk Light Mode
        root.style.setProperty('--bg-primary', 'var(--bg-light-primary)');
        root.style.setProperty('--bg-secondary', 'var(--bg-light-secondary)');
        root.style.setProperty('--bg-tertiary', 'var(--bg-light-tertiary)');
        root.style.setProperty('--card-bg', 'var(--card-bg-light)');
        root.style.setProperty('--card-border', 'var(--card-border-light)');
        root.style.setProperty('--text-primary', 'var(--text-primary-light)');
        root.style.setProperty('--text-secondary', 'var(--text-secondary-light)');
    }

    function applyDarkTheme() {
        document.body.classList.remove('light-mode');
        themeIcon.setAttribute('name', 'sunny-outline');
        localStorage.setItem('portfolio-theme', 'dark');

        // Restore CSS Variables ke Dark Mode
        root.style.setProperty('--bg-primary', 'var(--bg-dark-primary)');
        root.style.setProperty('--bg-secondary', 'var(--bg-dark-secondary)');
        root.style.setProperty('--bg-tertiary', 'var(--bg-dark-tertiary)');
        root.style.setProperty('--card-bg', 'var(--card-bg-dark)');
        root.style.setProperty('--card-border', 'var(--card-border-dark)');
        root.style.setProperty('--text-primary', 'var(--text-primary-dark)');
        root.style.setProperty('--text-secondary', 'var(--text-secondary-dark)');
    }

    // ==========================================================================
    // 2. SCROLL HEADER & MOBILE MENU
    // ==========================================================================
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const isActive = navMenu.classList.contains('active');
        mobileMenuBtn.querySelector('ion-icon').setAttribute('name', isActive ? 'close-outline' : 'menu-outline');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileMenuBtn.querySelector('ion-icon').setAttribute('name', 'menu-outline');
        });
    });

    // ==========================================================================
    // 3. EFFECT MENGETIK OTOMATIS (TYPEWRITER EFFECT)
    // ==========================================================================
    const typedTextSpan = document.querySelector(".typed-text");
    const textArray = [
        "Mobile App Developer",
        "Web Developer",
        "AI Prompt Engineer",
        "Photographer"
    ];
    const typingDelay = 100;
    const erasingDelay = 60;
    const newTextDelay = 2000;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 500);
        }
    }

    if (textArray.length && typedTextSpan) setTimeout(type, newTextDelay + 250);

    // ==========================================================================
    // 4. ANIMASI PROGRESS BAR KETERAMPILAN SAAT SCROLL (INTERSECTION OBSERVER)
    // ==========================================================================
    const skillsSection = document.getElementById('skills');
    const progressBars = document.querySelectorAll('.skill-bar-fill');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                progressBars.forEach(bar => {
                    const progress = bar.getAttribute('data-progress');
                    bar.style.width = progress + '%';
                });
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    if (skillsSection) skillObserver.observe(skillsSection);

    // ==========================================================================
    // 5. FILTER PROYEK DINAMIS
    // ==========================================================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Hapus kelas aktif di tombol lain
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    // Animasi masuk ringan
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(10px)';
                    setTimeout(() => {
                        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ==========================================================================
    // 6. POPUP DETAIL PROYEK (MODAL SYSTEM)
    // ==========================================================================
    const modal = document.getElementById('modal-project-detail');
    const modalClose = modal.querySelector('.modal-close');
    const detailBtns = document.querySelectorAll('.project-btn-detail');

    // Data Proyek Detail
    const projectData = {
        inpristech: {
            title: "INPRISTECH - Integrated Prison Security & Technology",
            category: "Aplikasi Mobile (Internship)",
            image: "images/inpristech.jpg",
            tech: ["React Native", "Expo", "TypeScript", "Expo Router", "AsyncStorage", "Reanimated"],
            desc: "INPRISTECH adalah platform digital terintegrasi yang dirancang khusus untuk meningkatkan efisiensi operasional dan keamanan di lingkungan Lembaga Pemasyarakatan (Lapas). Dikembangkan selama program magang nasional MagangHub Batch 3 Kemnaker RI di Lapas Kelas IIB Lamongan. Aplikasi ini membagi fungsi berdasarkan hak akses pengguna secara ketat (Role-Based Access Control) untuk menjamin privasi dan keamanan data sensitif Lapas.",
            features: [
                "Modul GPS Patrol: Pelacakan patroli petugas jaga keliling blok hunian secara real-time berdasarkan titik koordinat GPS guna memastikan keamanan Lapas tetap terjaga.",
                "Modul Inventra: Inventarisasi dan pencatatan aset keamanan (seperti senjata, gembok, APAR, dan atribut darurat) secara digital guna mengurangi risiko kehilangan.",
                "Modul Priass (Primary Asset): Manajemen dan pelacakan aset utama penunjang operasional kantor Lapas.",
                "Role-Based Security: Membatasi hak akses secara otomatis (contoh: Petugas Jaga hanya bisa menggunakan GPS Patrol, sedangkan Staf Adkamtib tidak diizinkan masuk ke GPS Patrol)."
            ],
            github: "Tautan internal repositori lokal (C:/inpristec)"
        },
        sigap: {
            title: "SIGAP - Sistem Registrasi & Verifikasi HP Pengunjung",
            category: "Aplikasi Web (Internship)",
            image: "images/sigap.png",
            tech: ["Laravel", "PHP", "TailwindCSS", "MySQL", "Yajra DataTables", "SimpleQRCode"],
            desc: "SIGAP dirancang sebagai solusi penanganan ponsel pintar (HP) milik pengunjung maupun petugas di dalam Lapas Kelas IIB Lamongan. Ponsel merupakan barang yang sangat diawasi di Lapas, sehingga SIGAP mempermudah proses pencatatan, verifikasi, dan audit secara transparan. Aplikasi ini terbukti mempercepat alur masuk pengunjung dan meminimalisir kesalahan manual pencatatan IMEI.",
            features: [
                "Pencatatan IMEI ganda (IMEI 1 & IMEI 2) untuk validasi perangkat seluler yang dibawa masuk.",
                "Manajemen foto ganda untuk identifikasi visual: Foto Pemilik HP (pengunjung/petugas) dan Foto Fisik HP.",
                "Sistem QR Code Dinamis: Secara otomatis men-generate QR Code unik untuk setiap ponsel yang terdaftar.",
                "Halaman Verifikasi Publik: Membuka hasil pemindaian QR Code secara real-time untuk memvalidasi apakah ponsel tersebut terdaftar resmi di sistem keamanan Lapas.",
                "Bulk Export QR: Mengemas seluruh QR Code perangkat terdaftar menjadi satu file ZIP agar mudah dicetak oleh Administrator Lapas.",
                "DataTables Server-side: Memuat ribuan data perangkat dengan cepat dan responsif menggunakan jQuery Yajra DataTables."
            ],
            github: "Tautan internal repositori lokal (C:/sigap)"
        },
        desainkreatif: {
            title: "Desain Grafis & Kreatif",
            category: "Karya Creative & Multimedia",
            image: "images/poster1.png",
            tech: ["Adobe Illustrator", "Canva", "Figma"],
            desc: "Kumpulan karya desain grafis dan aset visual kreatif yang memadukan estetika modern dan komunikasi visual efektif. Proyek ini mencakup pembuatan poster publikasi, visual branding logo, aset ilustrasi vector, hingga rancangan antarmuka pengguna (UI/UX) premium untuk aplikasi web dan mobile.",
            features: [
                "Desain Poster & Media Publikasi: Menggunakan prinsip tata letak dan tipografi harmonis untuk publikasi media.",
                "Visual Branding & Identity Mockup: Merancang konsep logo beserta aset stationary branding yang elegan.",
                "UI/UX Mobile & Web Mockup: Membuat mockup visual antarmuka pengguna yang modern dan fungsional di Figma.",
                "Aset Vektor Kreatif: Membuat grafis vektor kustom, ikon set, dan ilustrasi digital beresolusi tinggi."
            ],
            github: "#",
            gallery: [
                "images/poster1.png",
                "images/poster2.png",
                "images/poster3.png",
                "images/poster4.png",
                "images/poster5.png",
                "images/poster6.png",
                "images/poster7.png"
            ]
        },
        aiengineer: {
            title: "AI Prompt Engineering & Vibe Coding",
            category: "Keahlian AI & Software",
            image: "images/ai.png",
            tech: ["LLMs (ChatGPT, Claude)", "Vibe Coding", "Prompt Design", "AI Integration", "Fast Prototyping"],
            desc: "Sebagai AI Prompt Engineer yang menguasai metode Vibe Coding, Zainul memanfaatkan kecerdasan buatan (Artificial Intelligence) untuk menulis kode program, menyelesaikan bug secara cepat, merancang database relasional, dan mendokumentasikan aplikasi skripsi. Dengan teknik prompt terstruktur, siklus pengembangan perangkat lunak dapat dipercepat secara dramatis.",
            features: [
                "Vibe Coding & Prototyping: Membangun prototipe dan logika program secara penuh hanya dengan menggunakan instruksi bahasa alami yang terstruktur.",
                "Merancang Prompt Terstruktur: Penerapan teknik role-playing, few-shot prompting, dan chaining untuk menghasilkan cuplikan kode berkualitas tinggi.",
                "Penyelesaian Masalah Cepat (Debugging): Melokalisasi error kode PHP, JavaScript, atau SQL dalam hitungan detik dengan bantuan prompt debugging efisien."
            ],
            github: "#"
        },
        multistudio: {
            title: "Multistudio Game - Simulator Edukasi Virtual 3D",
            category: "Game 3D & Simulator",
            image: "images/multistudio.png",
            tech: ["Unity 3D", "C#", "Blender", "3D Modeling"],
            desc: "Game Multistudio adalah game edukasi berbasis virtual simulator 3D yang dirancang untuk memperkenalkan berbagai jenis studio produksi kreatif beserta peralatan teknis di dalamnya. Game ini membantu calon kreator konten, pelajar multimedia, atau masyarakat umum memahami peralatan studio secara visual dan interaktif tanpa memerlukan perangkat fisik yang mahal.",
            features: [
                "Eksplorasi Studio Virtual: Terbagi menjadi beberapa studio (Studio Musik, Studio Foto, Studio Podcast, Studio Rekaman/Audio, dan Gaming Center).",
                "Penjelasan Interaktif Alat: Klik pada objek 3D (seperti kamera DSLR, mikrofon kondenser, mixer audio, lampu studio) untuk memunculkan penjelasan fungsi dan cara kerjanya.",
                "Aset 3D Kustom: Modeling lingkungan dan perlengkapan studio menggunakan Blender secara mandiri.",
                "Mendapatkan nilai kelayakan akademik 'A-' dari tim dosen penguji Unesa."
            ],
            github: "https://github.com/TheDaydreaming/Multistudio-Game"
        }
    };

    detailBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const projectId = btn.getAttribute('data-project');
            const data = projectData[projectId];

            if (data) {
                // Isi konten modal
                modal.querySelector('.modal-title').textContent = data.title;
                modal.querySelector('.modal-category-text').textContent = data.category;
                modal.querySelector('.modal-desc').textContent = data.desc;

                // Render Cover Image or Icon
                const coverImg = document.getElementById('modal-cover-img-id');
                const coverIcon = document.getElementById('modal-cover-icon-id');

                if (data.image) {
                    coverImg.src = data.image;
                    coverImg.style.display = 'block';
                    coverIcon.style.display = 'none';

                    // Set correct icon for fallback in case image load fails
                    if (projectId === 'desainkreatif') {
                        coverIcon.setAttribute('name', 'brush-outline');
                    } else if (projectId === 'multistudio') {
                        coverIcon.setAttribute('name', 'game-controller-outline');
                    } else if (projectId === 'aiengineer') {
                        coverIcon.setAttribute('name', 'hardware-chip-outline');
                    } else {
                        coverIcon.setAttribute('name', 'code-working-outline');
                    }
                } else {
                    coverImg.style.display = 'none';
                    coverIcon.style.display = 'block';

                    if (projectId === 'desainkreatif') {
                        coverIcon.setAttribute('name', 'brush-outline');
                    } else if (projectId === 'multistudio') {
                        coverIcon.setAttribute('name', 'game-controller-outline');
                    } else if (projectId === 'aiengineer') {
                        coverIcon.setAttribute('name', 'hardware-chip-outline');
                    } else {
                        coverIcon.setAttribute('name', 'code-working-outline');
                    }
                }

                // Render Tech Tags
                const techWrap = modal.querySelector('.modal-tech-wrap');
                techWrap.innerHTML = '';
                data.tech.forEach(t => {
                    const tag = document.createElement('span');
                    tag.className = 'tech-tag';
                    tag.textContent = t;
                    techWrap.appendChild(tag);
                });

                // Render Fitur
                const featuresList = modal.querySelector('.modal-features-list');
                featuresList.innerHTML = '';
                data.features.forEach(f => {
                    const li = document.createElement('li');
                    li.innerHTML = `<ion-icon name="checkmark-circle-outline"></ion-icon> <span>${f}</span>`;
                    featuresList.appendChild(li);
                });

                // Render Galeri Desain
                const galleryWrapper = document.getElementById('modal-gallery-wrapper');
                const galleryGrid = document.getElementById('modal-gallery-grid-id');
                if (data.gallery && data.gallery.length > 0) {
                    galleryGrid.innerHTML = '';
                    data.gallery.forEach(imgSrc => {
                        const imgEl = document.createElement('img');
                        imgEl.src = imgSrc;
                        imgEl.alt = data.title;
                        imgEl.className = 'modal-gallery-img';
                        imgEl.setAttribute('onerror', "this.style.display='none';");
                        imgEl.addEventListener('click', () => {
                            openLightbox(imgSrc);
                        });
                        galleryGrid.appendChild(imgEl);
                    });
                    galleryWrapper.style.display = 'block';
                } else {
                    galleryWrapper.style.display = 'none';
                    galleryGrid.innerHTML = '';
                }

                // Tautan Proyek / GitHub
                const githubBtn = modal.querySelector('.modal-btn-link');
                if (data.github && data.github !== '#' && !data.github.startsWith('Tautan internal')) {
                    githubBtn.style.display = 'inline-flex';
                    githubBtn.setAttribute('href', data.github);
                    githubBtn.setAttribute('target', '_blank');
                    githubBtn.querySelector('span').textContent = 'Lihat di GitHub';
                } else if (data.github && data.github.startsWith('Tautan internal')) {
                    githubBtn.style.display = 'inline-flex';
                    githubBtn.setAttribute('href', '#');
                    githubBtn.querySelector('span').textContent = 'Proyek Internal Magang';
                    githubBtn.onclick = (e) => {
                        e.preventDefault();
                        showToast('Proyek ini disimpan di repositori server lokal Lapas Lamongan.');
                    };
                } else {
                    githubBtn.style.display = 'none';
                }

                // Tampilkan Modal
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Kunci scroll layar utama
            }
        });
    });

    // Lightbox Zoom Handler
    function openLightbox(src) {
        let lightbox = document.getElementById('gallery-lightbox');
        if (!lightbox) {
            lightbox = document.createElement('div');
            lightbox.id = 'gallery-lightbox';
            lightbox.className = 'lightbox-overlay';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <img id="lightbox-img" src="" alt="Zoomed Design">
                    <button class="lightbox-close">&times;</button>
                </div>
            `;
            document.body.appendChild(lightbox);
            lightbox.addEventListener('click', (e) => {
                if (e.target.id === 'gallery-lightbox' || e.target.classList.contains('lightbox-close') || e.target.id === 'lightbox-img') {
                    lightbox.classList.remove('active');
                }
            });
        }
        const lightboxImg = lightbox.querySelector('#lightbox-img');
        lightboxImg.src = src;
        lightbox.classList.add('active');
    }
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    function closeModal() {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Aktifkan kembali scroll
    }

    // ==========================================================================
    // 7. HUBUNGI FORM VALIDASI & TOAST NOTIFIKASI
    // ==========================================================================
    const contactForm = document.getElementById('contact-form-el');
    const toast = document.getElementById('toast-notification');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Ambil Input
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                showToast('Mohon lengkapi semua kolom form!');
                return;
            }

            if (!validateEmail(email)) {
                showToast('Alamat email tidak valid!');
                return;
            }

            // Simulasi pengiriman form sukses
            showToast('Pesan berhasil terkirim! Terima kasih.');
            contactForm.reset();
        });
    }

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showToast(text) {
        toast.querySelector('span').textContent = text;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 4000);
    }

});
