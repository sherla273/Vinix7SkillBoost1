// ===========================================
// NAVIGATION & HAMBURGER MENU
// ===========================================
document.addEventListener('DOMContentLoaded', function() {
    // Hamburger toggle
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Swiper testimonial initialization
    if (document.querySelector(".mySwiper")) {
        const swiper = new Swiper(".mySwiper", {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            autoplay: {
                delay: 4000,
                disableOnInteraction: false
            },
            pagination: {
                el: ".swiper-pagination",
                clickable: true
            },
            breakpoints: {
                768: {
                    slidesPerView: 2,
                    spaceBetween: 30
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 40
                }
            }
        });
    }

    // Initialize page-specific functions
    initializePageFunctions();
});

// ===========================================
// KATEGORI.HTML FUNCTIONALITY
// ===========================================
const categoryDetails = {
    'data_scientist': {
        heroTitle: "Kelas Data Scientist",
        heroDescription: "Kuasai analisis data, machine learning, dan visualisasi untuk mengambil keputusan berbasis data.",
        classes: [
            { 
                id: 1, 
                name: "Data Science Fundamental", 
                duration: "Beginner", 
                features: ["Pengenalan Data Science", "Dasar Python untuk Data Science", "Data Cleaning & Data Wrangling","Exploratory Data Analysis (EDA)","Mini Project"], 
                price: "Rp 250.000",
                classImage: "assets/images/paket1.jpg",
                detail: {
                    description: "Paket ini dirancang untuk peserta yang baru mulai memasuki dunia data science. Materi disusun dengan bahasa yang mudah dipahami dan latihan praktis sehingga cocok untuk pemula tanpa latar belakang IT. Peserta akan mempelajari dasar-dasar pemrograman Python, cara mengolah data, hingga mampu membuat analisis sederhana sendiri.",
                    mentor: "Rizky Firmansyah, M.Kom (Senior Data Analyst)",
                    schedule: "Setiap Sabtu & Minggu, 19.00 – 20.30 WIB",
                    duration_hours: "6 Jam Live + 10 Jam Materi Mandiri",
                    outcomes: {
                        main: [
                            { icon: "fas fa-award", text: "Sertifikat Penyelesaian (CoC)" },
                            { icon: "fas fa-clipboard-check", text: "Sertifikat Kehadiran (CoA)" },
                            { icon: "fas fa-star", text: "Skill Badge Digital" }
                        ],
                        material: "5 Video, 15 PDF, 20 Tes, 1 Proyek Akhir",
                        benefits: ["Akses ke Grup Diskusi Eksklusif", "Bertemu dengan Expert Industry", "Praktik Langsung (Hands-on)", "Pengembangan Softskill"]
                    },
                    core_outcomes: [
                        "Memahami alur kerja Data Science",
                        "Mampu mengolah data mentah menjadi informasi",
                        "Membuat grafik profesional untuk laporan",
                        "Menyelesaikan mini project berbasis dataset real",
                        "Siap melanjutkan ke Machine Learning"
                    ]
                }
            },
            { 
                id: 2, 
                name: "Machine Learning Applied", 
                duration: "Intermediate", 
                features: ["Review Python & Data Science Workflow", "Supervised Learning", "Unsupervised Learning", "Model Evaluation & Training","Feature Engineering","Mini Project"], 
                price: "Rp 300.000",
                classImage: "assets/images/paket2.jpg",
                detail: {
                    description: "Paket intermediate dirancang untuk peserta yang sudah memahami dasar Python dan ingin naik level ke pembuatan model machine learning. Pada paket ini, peserta belajar berbagai algoritma populer, cara melatih model, mengevaluasi performa, dan membuat prediksi dengan data nyata.",
                    mentor: "Dr. Citra Dewi (Lead Data Scientist at TechCorp)",
                    schedule: "Senin – Kamis, 19.00 – 20.30 WIB",
                    duration_hours: "6 Jam Live + 12 Jam Mandiri",
                    outcomes: {
                        main: [
                            { icon: "fas fa-award", text: "Sertifikat Penyelesaian (CoC)" },
                            { icon: "fas fa-clipboard-check", text: "Sertifikat Kehadiran (CoA)" },
                            { icon: "fas fa-star", text: "Skill Badge Premium" }
                        ],
                        material: "10 Video, 30 PDF, 40 Tes, 2 Proyek Utama",
                        benefits: ["Akses Komunitas Eksklusif", "Sesi Mentoring 1-on-1", "Bimbingan Portofolio", "Akses Materi Seumur Hidup"]
                    },
                    core_outcomes: [
                        "Menguasai alur kerja Machine Learning dari A-Z",
                        "Mampu membuat model prediksi Supervised dan Unsupervised",
                        "Melakukan evaluasi model secara mendalam",
                        "Membuat solusi berbasis Machine Learning dengan data nyata"
                    ]
                }
            },
            { 
                id: 3, 
                name: "Deep Learning & Deployment", 
                duration: "Advanced", 
                features: ["Advanced Machine Learning", "Deep Learning (TensorFlow / PyTorch)", "Natural Language Processing (NLP)", "Model Deployment", "Capstone Project"], 
                price: "Rp 350.000",
                classImage: "assets/images/paket3.jpg",
                detail: {
                    description: "Paket advanced difokuskan pada skill yang dibutuhkan data scientist profesional: deep learning, NLP, computer vision, hingga deployment model ke aplikasi web. Peserta akan mempelajari framework TensorFlow / PyTorch dan membuat model end-to-end yang siap digunakan.",
                    mentor: "Bambang Wijaya, Ph.D (CTO & AI Consultant)",
                    schedule: "Selasa – Sabtu, 19.00 – 21.00 WIB (2 jam per sesi)",
                    duration_hours: "10 Jam Live + 15 Jam Mandiri",
                    outcomes: {
                        main: [
                            { icon: "fas fa-trophy", text: "Sertifikat Kelulusan + Cap Kompetensi" },
                            { icon: "fas fa-clipboard-check", text: "Sertifikat Kehadiran (CoA)" },
                            { icon: "fas fa-certificate", text: "Sertifikasi Partner Industri" }
                        ],
                        material: "20 Video, 50 PDF, 80 Tes, 4 Proyek Industri",
                        benefits: ["Job Connect Program", "Bimbingan Karir Personal", "Akses Seumur Hidup ke Materi", "Jaminan Retake (Syarat Berlaku)"]
                    },
                    core_outcomes: [
                        "Membangun model Deep Learning tingkat lanjut (NLP/Vision)",
                        "Menguasai Framework TensorFlow/PyTorch",
                        "Mampu melakukan deployment model ke lingkungan produksi",
                        "Menyelesaikan Capstone Project berstandar industri"
                    ]
                }
            }
        ]
    }
    // Tambahkan kategori lain di sini
};

let currentCategory = null;

function initializePageFunctions() {
    const currentPage = window.location.pathname.split('/').pop();
    
    switch(currentPage) {
        case 'kategori.html':
            loadCategoryContent();
            break;
        case 'checkout.html':
            initializeCheckout();
            break;
        case 'receipt.html':
            loadReceipt();
            break;
        case 'proof_of_registration.html':
            loadRegistrationProof();
            break;
        case 'sertifikat.html':
            initializeCertificateSearch();
            break;
        case 'admin.html':
            initializeAdminPanel();
            break;
    }
}

function loadCategoryContent() {
    const urlParams = new URLSearchParams(window.location.search);
    const categoryId = urlParams.get('id');
    const data = categoryDetails[categoryId]; 

    const heroTitleElement = document.getElementById('heroCategoryTitle');
    const heroDescriptionElement = document.getElementById('heroCategoryDescription');
    const classListContainer = document.getElementById('classListContainer');
    const notFoundElement = document.getElementById('notFound');
    const classListWrapper = document.getElementById('classListWrapper');
    const classDetailWrapper = document.getElementById('classDetailWrapper');
    
    // Sembunyikan Detail, Tampilkan Daftar Kelas
    classListWrapper.style.display = 'block';
    classDetailWrapper.style.display = 'none';

    if (data) {
        currentCategory = data;
        
        // Perbarui Hero Section
        heroTitleElement.textContent = data.heroTitle;
        heroDescriptionElement.textContent = data.heroDescription;
        document.getElementById('pageTitle').textContent = `${data.heroTitle} - Vinix SkillBoost`;

        // Tampilkan Daftar Kelas
        if (data.classes && data.classes.length > 0) {
            classListContainer.innerHTML = ''; // Bersihkan kontainer
            notFoundElement.style.display = 'none';
            
            data.classes.forEach(cls => {
                const featuresList = cls.features.map(f => `<li><i class="fas fa-check-circle"></i>${f}</li>`).join('');
                
                const card = document.createElement('div');
                card.classList.add('class-card');
                
                card.innerHTML = `
                    <img src="${cls.classImage}" alt="Cover Kelas ${cls.name}" class="class-card-image">

                    <div class="class-content-wrapper"> 
                        <span class="badge">${cls.duration}</span>
                        <h3>${cls.name}</h3>
                        <ul>${featuresList}</ul>
                    </div>
                    
                    <div class="price">${cls.price}</div>
                    
                    <div class="card-actions">
                        <a href="#" onclick="event.preventDefault(); showClassDetail(${cls.id})" class="btn-detail">
                            <i class="fas fa-eye"></i> Detail
                        </a>
                        <a href="checkout.html?classId=${cls.id}" class="btn-buy">
                            <i class="fas fa-shopping-cart"></i> Beli Kelas
                        </a>
                    </div>
                `;

                classListContainer.appendChild(card);
            });
        } else {
            classListContainer.style.display = 'none';
            notFoundElement.style.display = 'block';
            heroTitleElement.textContent = `Kelas ${data.heroTitle}`;
            heroDescriptionElement.textContent = `Mohon maaf, daftar kelas untuk kategori ini belum tersedia.`;
        }
    } else {
        // Jika kategori tidak ditemukan
        classListWrapper.style.display = 'none';
        notFoundElement.style.display = 'block';
        notFoundElement.querySelector('h3').textContent = "Kategori Tidak Ditemukan 🚫";
        notFoundElement.querySelector('p').textContent = "Kami tidak dapat menemukan kategori yang Anda minta. Silakan kembali ke beranda.";
        heroTitleElement.textContent = "Kategori Tidak Ditemukan";
        heroDescriptionElement.textContent = "Mohon maaf, kategori yang Anda cari tidak tersedia.";
    }
}

function showClassDetail(classId) {
    if (!currentCategory) return;
    
    const selectedClass = currentCategory.classes.find(cls => cls.id === classId);
    if (!selectedClass) return;

    const classListWrapper = document.getElementById('classListWrapper');
    const classDetailWrapper = document.getElementById('classDetailWrapper');
    const detailContainer = document.getElementById('classDetailContainer');
    
    // 1. Sembunyikan daftar dan tampilkan detail
    classListWrapper.style.display = 'none';
    classDetailWrapper.style.display = 'block';

    // 2. Perbarui Hero Section untuk fokus pada kelas
    document.getElementById('heroCategoryTitle').textContent = selectedClass.name;
    document.getElementById('heroCategoryDescription').textContent = selectedClass.detail.description.split('. ')[0] + '.'; 
    document.getElementById('pageTitle').textContent = `${selectedClass.name} - Detail Kelas`;

    // 3. Render Detail Kelas dengan checklist
    const mentorInfo = selectedClass.detail.mentor;
    const mentorName = mentorInfo.includes('(') ? mentorInfo.split('(')[0].trim() : mentorInfo;
    const mentorDescription = mentorInfo.includes('(') ? mentorInfo.split('(')[1].replace(')', '') : 'Expert Industry Professional';

    detailContainer.innerHTML = `
        <div class="class-detail-container">
            <div class="class-detail-grid">

                <!-- MAIN CONTENT -->
                <div class="class-detail-main">

                    <!-- Deskripsi Kelas -->
                    <div class="class-detail-section">
                        <h3><i class="fas fa-info-circle"></i> Deskripsi Kelas</h3>
                        <p class="class-detail-description">
                            ${selectedClass.detail.description}
                        </p>
                    </div>

                    <hr class="section-divider">

                    <!-- Yang Akan Dipelajari -->
                    <div class="class-detail-section">
                        <h3><i class="fas fa-book-open"></i> Yang Akan Dipelajari</h3>
                        <ul class="checklist">
                            ${selectedClass.features.map(feature => `
                                <li>
                                    <i class="fas fa-check-circle"></i>
                                    ${feature}
                                </li>
                            `).join('')}
                        </ul>
                    </div>

                    <hr class="section-divider">

                    <!-- Skill yang Akan Dikuasai -->
                    <div class="class-detail-section">
                        <h3><i class="fas fa-brain"></i> Skill yang Akan Dikuasai</h3>
                        <ul class="checklist">
                            ${selectedClass.detail.core_outcomes.map(outcome => `
                                <li>
                                    <i class="fas fa-check-circle"></i>
                                    ${outcome}
                                </li>
                            `).join('')}
                        </ul>
                    </div>

                    <hr class="section-divider">

                    <!-- Benefit -->
                    <div class="class-detail-section">
                        <h3><i class="fas fa-gift"></i> Apa yang Akan Anda Dapatkan?</h3>
                        <ul class="checklist">
                            ${selectedClass.detail.outcomes.benefits.map(benefit => `
                                <li>
                                    <i class="fas fa-check-circle"></i>
                                    ${benefit}
                                </li>
                            `).join('')}
                            <li>
                                <i class="fas fa-check-circle"></i>
                                Pengembangan Softskill
                            </li>
                        </ul>
                    </div>

                </div>

                <!-- SIDEBAR -->
                <div class="class-detail-sidebar">

                    <!-- Price Section -->
                    <div class="detail-price-section">
                        <h3><i class="fas fa-tag"></i> Harga Paket</h3>
                        <div class="detail-price">${selectedClass.price}</div>
                        <a href="checkout.html?classId=${selectedClass.id}" class="btn-buy-large">
                            <i class="fas fa-shopping-cart"></i> Beli Kelas
                        </a>
                    </div>

                    <!-- Informasi Kelas -->
                    <div class="detail-info-card">
                        <h4><i class="fas fa-info-circle"></i> Informasi Kelas</h4>

                        <div class="info-item">
                            <span class="info-label">Mentor:</span>
                            <span class="info-value">${selectedClass.detail.mentor}</span>
                        </div>

                        <div class="info-item">
                            <span class="info-label">Jadwal:</span>
                            <span class="info-value">${selectedClass.detail.schedule}</span>
                        </div>

                        <div class="info-item">
                            <span class="info-label">Total Durasi:</span>
                            <span class="info-value">${selectedClass.detail.duration_hours}</span>
                        </div>
                    </div>

                    <!-- Sertifikasi & Materi -->
                    <div class="detail-info-card">
                        <h4><i class="fas fa-award"></i> Sertifikasi & Materi</h4>

                        <ul class="checklist certification-list">
                            ${selectedClass.detail.outcomes.main.map(cert => `
                                <li>
                                    <i class="fas fa-check-circle"></i>
                                    ${cert.text}
                                </li>
                            `).join('')}
                        </ul>

                        <div class="materials-info">
                            <span class="info-label">Materi Tambahan:</span>
                            <span class="info-value">${selectedClass.detail.outcomes.material}</span>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    `;

    addDetailAnimations();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function addDetailAnimations() {
    const checklistItems = document.querySelectorAll('.checklist li');
    const cards = document.querySelectorAll('.detail-info-card, .detail-price-section');
    
    // Animate checklist items
    checklistItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 100);
    });
    
    // Animate cards
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 300 + (index * 200));
    });
}

// ===========================================
// CHECKOUT.HTML FUNCTIONALITY
// ===========================================
function initializeCheckout() {
    loadOrderSummary();
    
    // Setup form submission
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }
}

function fetchClassDetail(classId) {
    for (const category in categoryDetails) {
        const classFound = categoryDetails[category].classes.find(cls => cls.id == classId);
        if (classFound) {
            return classFound;
        }
    }
    return null;
}

function updateSummaryUserData() {
    const nama = document.getElementById('nama');
    const email = document.getElementById('email');
    const phone = document.getElementById('phone');

    const summaryNama = document.getElementById('summaryNama');
    const summaryEmail = document.getElementById('summaryEmail');
    const summaryPhone = document.getElementById('summaryPhone');

    if (nama && summaryNama) {
        if (nama.value) {
            summaryNama.textContent = nama.value;
            summaryNama.classList.remove('placeholder');
        } else {
            summaryNama.textContent = '(Belum diisi)';
            summaryNama.classList.add('placeholder');
        }
    }

    if (email && summaryEmail) {
        if (email.value) {
            summaryEmail.textContent = email.value;
            summaryEmail.classList.remove('placeholder');
        } else {
            summaryEmail.textContent = '(Belum diisi)';
            summaryEmail.classList.add('placeholder');
        }
    }

    if (phone && summaryPhone) {
        if (phone.value) {
            summaryPhone.textContent = phone.value;
            summaryPhone.classList.remove('placeholder');
        } else {
            summaryPhone.textContent = '(Belum diisi)';
            summaryPhone.classList.add('placeholder');
        }
    }
}

function loadOrderSummary() {
    const urlParams = new URLSearchParams(window.location.search);
    const classId = urlParams.get('classId');
    const summaryContent = document.getElementById('summaryContent');

    const userDataHtml = `
        <div class="summary-item">
            <span class="label">Nama:</span>
            <span class="value placeholder" id="summaryNama">(Belum diisi)</span>
        </div>
        <div class="summary-item">
            <span class="label">Email:</span>
            <span class="value placeholder" id="summaryEmail">(Belum diisi)</span>
        </div>
        <div class="summary-item">
            <span class="label">Telepon:</span>
            <span class="value placeholder" id="summaryPhone">(Belum diisi)</span>
        </div>
        <hr class="summary-divider" style="margin-top: 20px;">
    `;

    if (!classId) {
        summaryContent.innerHTML = '<p style="color:red; text-align: left;">Kelas tidak teridentifikasi. Kembali ke <a href="index.html">daftar kelas</a>.</p>';
        const checkoutForm = document.getElementById('checkoutForm');
        if (checkoutForm) checkoutForm.style.display = 'none';
        return;
    }

    const classData = fetchClassDetail(classId);

    if (classData) {
        const priceString = classData.price.replace(/[^0-9]/g, '');
        const priceValue = parseInt(priceString);
        
        const totalFormatted = new Intl.NumberFormat('id-ID', { 
            style: 'currency', 
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(priceValue);
        
        const orderDataHtml = `
            <div class="summary-item">
                <span class="label">Kelas:</span>
                <span class="value">${classData.name}</span>
            </div>
            <div class="summary-item">
                <span class="label">Durasi:</span>
                <span class="value">${classData.duration}</span>
            </div>
            <hr class="summary-divider">
            <div class="summary-item">
                <span class="label">Harga Kelas:</span>
                <span class="value">${classData.price}</span>
            </div>
            
            <div class="total-price">
                <span class="label">Total Tagihan:</span>
                <span class="value">${totalFormatted}</span>
            </div>
            <input type="hidden" id="selectedClassId" value="${classId}">
            <input type="hidden" id="selectedClassPrice" value="${totalFormatted}">
            <input type="hidden" id="selectedClassName" value="${classData.name}">
        `;

        summaryContent.innerHTML = userDataHtml + orderDataHtml;

    } else {
        summaryContent.innerHTML = '<p style="color:red; text-align: left;">Data kelas tidak ditemukan.</p>';
        const checkoutForm = document.getElementById('checkoutForm');
        if (checkoutForm) checkoutForm.style.display = 'none';
    }
}

function handleCheckoutSubmit(event) {
    event.preventDefault();
    
    const nama = document.getElementById('nama').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const proofFile = document.getElementById('proof').files[0];
    
    const classId = document.getElementById('selectedClassId').value;
    const className = document.getElementById('selectedClassName').value;
    const price = document.getElementById('selectedClassPrice').value;
    
    // Validasi
    if (!classId) {
        alert('Error: ID Kelas tidak ditemukan. Silakan kembali ke halaman kelas.');
        return;
    }
    if (!nama || !email || !phone) {
        alert('Mohon lengkapi semua data diri Anda.');
        return;
    }
    if (!proofFile) {
        alert('Mohon unggah bukti transfer Anda.');
        return;
    }
    if (proofFile.type !== 'image/jpeg' && proofFile.type !== 'image/png') {
        alert('Format file tidak didukung. Harap unggah file JPG atau PNG.');
        return;
    }

    // Batasan ukuran (opsional, misalnya 2MB)
    if (proofFile.size > 2097152) { 
        alert('Ukuran file terlalu besar. Maksimal 2MB.');
        return;
    }
    
    // Inisiasi FileReader untuk membaca file
    const reader = new FileReader();
    
    reader.onload = function(e) {
        const proofBase64 = e.target.result; // Data gambar dalam format Base64
        
        // Generate order ID
        const orderId = "VNSB-" + Date.now() + "-" + Math.floor(Math.random() * 1000);
        
        const registrationData = {
            orderId: orderId,
            className: className,
            price: price,
            userName: nama,
            userEmail: email,
            userPhone: phone,
            classId: classId,
            proofImageURL: proofBase64,
            registrationDate: new Date().toISOString(),
            status: 'pending'
        };
        
        // Simpan data ke localStorage
        saveRegistrationData(orderId, registrationData);
        
        // Simpan juga di sessionStorage untuk receipt
        sessionStorage.setItem('currentRegistration', JSON.stringify(registrationData));
        
        alert('Konfirmasi pembayaran berhasil dikirim! ID Pesanan Anda: ' + orderId);
        
        // Arahkan ke halaman struk
        window.location.href = `receipt.html?orderId=${orderId}`;
    };
    
    // Baca file sebagai Data URL (Base64)
    reader.readAsDataURL(proofFile);
}

function saveRegistrationData(orderId, data) {
    // Ambil data yang sudah ada
    let allRegistrations = JSON.parse(localStorage.getItem('vinixRegistrations')) || {};
    
    // Tambahkan data baru
    allRegistrations[orderId] = data;
    
    // Simpan kembali ke localStorage
    localStorage.setItem('vinixRegistrations', JSON.stringify(allRegistrations));
    
    console.log('Data registrasi disimpan dengan ID:', orderId);
}

// ===========================================
// RECEIPT.HTML FUNCTIONALITY
// ===========================================
function loadReceipt() {
    const data = JSON.parse(sessionStorage.getItem('currentRegistration'));
    const receiptDetails = document.getElementById('receiptDetails');
    const proofImageContainer = document.getElementById('proofImageContainer');
    const actionButtons = document.querySelector('.action-buttons');
    
    if (!data) {
        receiptDetails.innerHTML = '<p style="color:red; text-align: center;">Data pesanan tidak ditemukan. Silakan kembali ke halaman checkout.</p>';
        return;
    }

    // Membangun konten detail struk
    const htmlContent = `
        <div class="receipt-detail-item">
            <span class="label">ID Pesanan:</span>
            <span class="value">${data.orderId}</span>
        </div>
        <div class="receipt-detail-item">
            <span class="label">Tanggal:</span>
            <span class="value">${new Date().toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
        <hr style="border: 0; border-top: 1px dashed var(--border-light); margin: 15px 0;">
        
        <div class="receipt-detail-item">
            <span class="label">Nama Kelas:</span>
            <span class="value" style="font-weight: 700;">${data.className}</span>
        </div>
        <div class="receipt-detail-item">
            <span class="label">Total Pembayaran:</span>
            <span class="value" style="color: var(--vinix-blue);">${data.price}</span>
        </div>
        <hr style="border: 0; border-top: 1px dashed var(--border-light); margin: 15px 0;">
        
        <div class="receipt-detail-item">
            <span class="label">Nama Pendaftar:</span>
            <span class="value">${data.userName}</span>
        </div>
        <div class="receipt-detail-item">
            <span class="label">Email:</span>
            <span class="value">${data.userEmail}</span>
        </div>
        <div class="receipt-detail-item">
            <span class="label">Telp/WA:</span>
            <span class="value">${data.userPhone}</span>
        </div>

        <div class="receipt-total">
            <span>Total Tagihan:</span>
            <span>${data.price}</span>
        </div>
    `;
    
    receiptDetails.innerHTML = htmlContent;

    // --- Menampilkan Bukti Transfer ---
    if (data.proofImageURL) {
        proofImageContainer.innerHTML = `<img src="${data.proofImageURL}" alt="Bukti Transfer Pembayaran">`;
    } else {
        proofImageContainer.innerHTML = `<p style="color: red;">Gambar bukti transfer tidak ditemukan.</p>`;
    }

    // --- Logika Tombol WhatsApp ---
    const whatsappText = encodeURIComponent(
        `Halo Admin Vinix SkillBoost, saya telah melakukan pendaftaran dan konfirmasi pembayaran untuk kelas:\n\n` +
        `*Nama Kelas:* ${data.className}\n` +
        `*ID Pesanan:* ${data.orderId}\n` +
        `*Atas Nama:* ${data.userName}\n` +
        `*Total Bayar:* ${data.price}\n\n` +
        `Mohon segera diproses. Bukti transfer sudah saya upload. Terima kasih.`
    );
    
    const whatsappLink = `https://wa.me/628123456789?text=${whatsappText}`; 
    
    const actionHtml = `
        <a href="${whatsappLink}" target="_blank" class="btn btn-whatsapp">
            <i class="fab fa-whatsapp"></i> Kirim Bukti via WhatsApp
        </a>
    `;
    actionButtons.insertAdjacentHTML('beforeend', actionHtml);
}

// ===========================================
// PROOF OF REGISTRATION FUNCTIONALITY
// ===========================================
const ADMIN_WA_NUMBER = '6281234567890';

function loadRegistrationProof() {
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('orderId'); 
    const regData = JSON.parse(sessionStorage.getItem('currentRegistration'));
    
    if (!orderId || !regData || regData.orderId != orderId) {
        document.querySelector('.proof-container').innerHTML = `
            <i class="fas fa-exclamation-triangle" style="font-size: 5rem; color: #ffc107;"></i>
            <h2>Data Pendaftaran Hilang!</h2>
            <p>Mohon maaf, data pendaftaran tidak ditemukan. Silakan ulangi proses dari awal.</p>
            <a href="index.html" class="btn-primary" style="margin-top: 20px;">Kembali ke Beranda</a>
        `;
        return;
    }

    // Isi Placeholder dengan data pendaftaran
    document.getElementById('proofOrderId').textContent = `ORD-${regData.orderId}`;
    document.getElementById('proofName').textContent = regData.userName;
    document.getElementById('proofClass').textContent = regData.className;
    document.getElementById('proofPrice').textContent = regData.price;
    
    // Buat pesan WhatsApp otomatis
    const waMessage = `Halo Admin Vinix, saya ingin mendaftar kelas. Berikut detail pendaftaran saya:\n\n` +
                      `*ID Pendaftaran:* ORD-${regData.orderId}\n` +
                      `*Nama:* ${regData.userName}\n` +
                      `*Nomor HP:* ${regData.userPhone}\n` +
                      `*Kelas:* ${regData.className} (${regData.price})\n\n` +
                      `Mohon kirimkan detail rekening transfer dan instruksi pembayaran selanjutnya. Terima kasih.`;
    
    const encodedMessage = encodeURIComponent(waMessage);
    const waLink = `https://wa.me/${ADMIN_WA_NUMBER}?text=${encodedMessage}`;
    
    document.getElementById('whatsappButton').href = waLink;
}

// ===========================================
// SERTIFICATE SEARCH FUNCTIONALITY
// ===========================================
function initializeCertificateSearch() {
    // Inisialisasi data dummy
    initializeDummyData();
    
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('orderId');
    
    if (orderId) {
        document.getElementById('orderId').value = orderId;
        searchCertificate(orderId);
    }
    
    // Setup form submission
    const certificateForm = document.getElementById('certificateForm');
    if (certificateForm) {
        certificateForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const orderId = document.getElementById('orderId').value.trim();
            searchCertificate(orderId);
        });
    }
}

function initializeDummyData() {
    const allRegistrations = JSON.parse(localStorage.getItem('vinixRegistrations')) || {};
    
    // Cek jika sudah ada data, jangan timpa
    if (Object.keys(allRegistrations).length > 0) {
        return;
    }
    
    // Data dummy dengan sertifikat tersedia
    const dummyData = {
        'VNSB-1702456789012-001': {
            orderId: 'VNSB-1702456789012-001',
            className: 'Data Science Fundamental',
            price: 'Rp 1.500.000',
            userName: 'Ahmad Rizky',
            userEmail: 'ahmad.rizky@email.com',
            userPhone: '081234567890',
            classId: '1',
            proofImageURL: '',
            registrationDate: new Date('2024-12-10').toISOString(),
            status: 'certified',
            completionDate: new Date('2024-12-15').toISOString()
        },
        'VNSB-1702456789012-002': {
            orderId: 'VNSB-1702456789012-002',
            className: 'Machine Learning Applied',
            price: 'Rp 3.800.000',
            userName: 'Siti Rahayu',
            userEmail: 'siti.rahayu@email.com',
            userPhone: '081298765432',
            classId: '2',
            proofImageURL: '',
            registrationDate: new Date('2024-12-05').toISOString(),
            status: 'completed',
            completionDate: new Date('2024-12-12').toISOString()
        },
        'VNSB-1702456789012-003': {
            orderId: 'VNSB-1702456789012-003',
            className: 'Digital Marketing Specialist',
            price: 'Rp 2.500.000',
            userName: 'Budi Santoso',
            userEmail: 'budi.santoso@email.com',
            userPhone: '081112223334',
            classId: '3',
            proofImageURL: '',
            registrationDate: new Date('2024-12-08').toISOString(),
            status: 'pending'
        },
        'VNSB-1702456789012-004': {
            orderId: 'VNSB-1702456789012-004',
            className: 'Web Development & UI/UX',
            price: 'Rp 3.200.000',
            userName: 'Dewi Anggraini',
            userEmail: 'dewi.anggraini@email.com',
            userPhone: '081556667778',
            classId: '4',
            proofImageURL: '',
            registrationDate: new Date('2024-12-03').toISOString(),
            status: 'certified',
            completionDate: new Date('2024-12-14').toISOString()
        },
        'VNSB-1702456789012-005': {
            orderId: 'VNSB-1702456789012-005',
            className: 'Cybersecurity Engineer',
            price: 'Rp 4.500.000',
            userName: 'Rizki Pratama',
            userEmail: 'rizki.pratama@email.com',
            userPhone: '081998887776',
            classId: '5',
            proofImageURL: '',
            registrationDate: new Date('2024-12-01').toISOString(),
            status: 'certified',
            completionDate: new Date('2024-12-16').toISOString()
        }
    };
    
    // Simpan data dummy ke localStorage
    localStorage.setItem('vinixRegistrations', JSON.stringify(dummyData));
}

function searchCertificate(orderId) {
    // Hide all states first
    hideError();
    document.getElementById('certificateResult').style.display = 'none';
    document.getElementById('certificateWaiting').style.display = 'none';

    // Ambil data dari localStorage
    const allRegistrations = JSON.parse(localStorage.getItem('vinixRegistrations')) || {};
    const registration = allRegistrations[orderId];

    if (registration) {
        // Tampilkan state berdasarkan status
        if (registration.status === 'pending') {
            displayWaitingState(orderId, registration);
        } else if (registration.status === 'completed') {
            displayCompletedState(orderId, registration);
        } else if (registration.status === 'certified') {
            displayCertifiedState(orderId, registration);
        }
    } else {
        showError('ID Pesanan tidak ditemukan. Pastikan ID yang dimasukkan sesuai dengan bukti transfer Anda.');
    }
}

function displayWaitingState(orderId, registration) {
    const waitingContainer = document.getElementById('certificateWaiting');
    const detailsContainer = document.getElementById('waitingDetails');
    
    // Update progress tracker berdasarkan status
    updateProgressTracker(registration.status);
    
    // Populate waiting details
    detailsContainer.innerHTML = `
        <div class="detail-item">
            <div class="detail-label">ID Pesanan</div>
            <div class="detail-value">${orderId}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Nama Peserta</div>
            <div class="detail-value">${registration.userName}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Kelas</div>
            <div class="detail-value">${registration.className}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Status</div>
            <div class="detail-value">
                <span class="status-pending">Menunggu Verifikasi</span>
            </div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Tanggal Pendaftaran</div>
            <div class="detail-value">${new Date(registration.registrationDate).toLocaleDateString('id-ID')}</div>
        </div>
    `;
    
    // Show waiting state
    waitingContainer.style.display = 'block';
    
    // Scroll to waiting state
    waitingContainer.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

function displayCompletedState(orderId, registration) {
    const resultContainer = document.getElementById('certificateResult');
    const detailsContainer = document.getElementById('certificateDetails');
    const actionsContainer = document.getElementById('certificateActions');
    const statusContainer = document.getElementById('certificateStatus');
    
    // Update status
    statusContainer.innerHTML = `<span class="status-completed">Kelas Selesai - Sertifikat Diproses</span>`;
    
    // Populate details
    const classInfo = findClassInfo(registration.classId, registration.className);
    detailsContainer.innerHTML = `
        <div class="detail-item">
            <div class="detail-label">Nama Peserta</div>
            <div class="detail-value">${registration.userName}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Kelas</div>
            <div class="detail-value">${registration.className}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Tanggal Penyelesaian</div>
            <div class="detail-value">${new Date().toLocaleDateString('id-ID')}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Mentor</div>
            <div class="detail-value">${classInfo.mentor}</div>
        </div>
    `;
    
    // Set actions for completed state
    actionsContainer.innerHTML = `
        <div style="text-align: center; width: 100%;">
            <p style="color: var(--text-secondary); margin-bottom: 15px;">
                <i class="fas fa-clock"></i> Sertifikat sedang dalam proses finalisasi. Akan tersedia dalam 1x24 jam.
            </p>
            <a href="index.html#category" class="btn-primary">
                <i class="fas fa-graduation-cap"></i> Jelajahi Kelas Lainnya
            </a>
        </div>
    `;
    
    // Show result container
    resultContainer.style.display = 'block';
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function displayCertifiedState(orderId, registration) {
    const resultContainer = document.getElementById('certificateResult');
    const detailsContainer = document.getElementById('certificateDetails');
    const actionsContainer = document.getElementById('certificateActions');
    const statusContainer = document.getElementById('certificateStatus');
    
    // Cari info kelas lengkap
    const classInfo = findClassInfo(registration.classId, registration.className);
    
    // Update status
    statusContainer.innerHTML = `<span class="status-certified">Sertifikat Tersedia</span>`;
    
    // Generate certificate ID dan verification code
    const certificateId = "VNCERT-" + orderId.split('-')[1].substring(0, 8);
    const verifyCode = "VNX7" + orderId.split('-')[1];
    
    // Populate certificate details
    detailsContainer.innerHTML = `
        <div class="detail-item">
            <div class="detail-label">Nama Peserta</div>
            <div class="detail-value">${registration.userName}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Kelas</div>
            <div class="detail-value">${registration.className}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Tanggal Penyelesaian</div>
            <div class="detail-value">${new Date().toLocaleDateString('id-ID')}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">ID Pesanan</div>
            <div class="detail-value">${orderId}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">ID Sertifikat</div>
            <div class="detail-value">${certificateId}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Kode Verifikasi</div>
            <div class="detail-value">${verifyCode}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Mentor</div>
            <div class="detail-value">${classInfo.mentor}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Durasi</div>
            <div class="detail-value">${classInfo.duration}</div>
        </div>
    `;
    
    // Update certificate title
    document.getElementById('certificateTitle').textContent = `Sertifikat ${registration.className}`;
    
    // Set actions for certified state
    actionsContainer.innerHTML = `
        <button class="btn-download" onclick="downloadCertificate('${orderId}')">
            <i class="fas fa-download"></i> Download Sertifikat
        </button>
        <button class="btn-verify" onclick="verifyCertificate('${orderId}')">
            <i class="fas fa-shield-alt"></i> Verifikasi Keaslian
        </button>
        <a href="index.html#category" class="btn-primary">
            <i class="fas fa-graduation-cap"></i> Ikuti Kelas Lainnya
        </a>
    `;
    
    // Show result container
    resultContainer.style.display = 'block';
    resultContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function updateProgressTracker(status) {
    const stepVerification = document.getElementById('stepVerification');
    const stepCertificate = document.getElementById('stepCertificate');
    
    // Reset all steps
    stepVerification.className = 'step-icon';
    stepCertificate.className = 'step-icon';
    
    // Update based on status
    if (status === 'pending') {
        stepVerification.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        stepVerification.className = 'step-icon active';
    } else if (status === 'completed') {
        stepVerification.innerHTML = '<i class="fas fa-check"></i>';
        stepVerification.className = 'step-icon completed';
        stepCertificate.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        stepCertificate.className = 'step-icon active';
    } else if (status === 'certified') {
        stepVerification.innerHTML = '<i class="fas fa-check"></i>';
        stepVerification.className = 'step-icon completed';
        stepCertificate.innerHTML = '<i class="fas fa-check"></i>';
        stepCertificate.className = 'step-icon completed';
    }
}

function findClassInfo(classId, className) {
    // Fallback berdasarkan nama kelas
    const fallbackData = {
        'Data Science Fundamental': {
            mentor: "Rizky Firmansyah, M.Kom (Senior Data Analyst)",
            duration: "4 Minggu"
        },
        'Machine Learning Applied': {
            mentor: "Dr. Citra Dewi (Lead Data Scientist at TechCorp)",
            duration: "8 Minggu"
        },
        'Digital Marketing Specialist': {
            mentor: "Sarah Johnson (Digital Marketing Director)",
            duration: "6 Minggu"
        },
        'Web Development & UI/UX': {
            mentor: "Bambang Wijaya, Ph.D (CTO & Fullstack Developer)",
            duration: "8 Minggu"
        },
        'Cybersecurity Engineer': {
            mentor: "Alex Chen (Chief Security Officer)",
            duration: "10 Minggu"
        }
    };
    
    return fallbackData[className] || {
        mentor: "Mentor Profesional Vinix",
        duration: "4 Minggu"
    };
}

function showError(message) {
    document.getElementById('errorMessage').textContent = message;
    document.getElementById('certificateError').style.display = 'block';
    document.getElementById('certificateError').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function hideError() {
    document.getElementById('certificateError').style.display = 'none';
}

function downloadCertificate(orderId) {
    const allRegistrations = JSON.parse(localStorage.getItem('vinixRegistrations')) || {};
    const registration = allRegistrations[orderId];
    
    if (registration && registration.status === 'certified') {
        const downloadBtn = document.querySelector('.btn-download');
        const originalText = downloadBtn.innerHTML;
        downloadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Membuka Sertifikat...';
        downloadBtn.disabled = true;
        
        setTimeout(() => {
            window.open(`certificate-template.html?orderId=${orderId}`, '_blank');
            downloadBtn.innerHTML = originalText;
            downloadBtn.disabled = false;
        }, 1000);
    }
}

function verifyCertificate(orderId) {
    const allRegistrations = JSON.parse(localStorage.getItem('vinixRegistrations')) || {};
    const registration = allRegistrations[orderId];
    
    if (registration) {
        const verifyCode = "VNX7" + orderId.split('-')[1];
        alert(`Sertifikat dengan kode ${verifyCode} terverifikasi keasliannya.\n\nNama: ${registration.userName}\nKelas: ${registration.className}\nStatus: VALID\n\nSertifikat ini dikeluarkan secara resmi oleh Vinix SkillBoost.`);
    }
}

// ===========================================
// ADMIN PANEL FUNCTIONALITY
// ===========================================
function initializeAdminPanel() {
    refreshData();
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            refreshData();
        });
    }
    
    // Filter functionality
    const statusFilter = document.getElementById('statusFilter');
    if (statusFilter) {
        statusFilter.addEventListener('change', function() {
            refreshData();
        });
    }
}

// Fungsi untuk mengambil data dari localStorage
function getRegistrationsData() {
    return JSON.parse(localStorage.getItem('vinixRegistrations')) || {};
}

// Fungsi untuk menyimpan data ke localStorage
function saveRegistrationsData(data) {
    localStorage.setItem('vinixRegistrations', JSON.stringify(data));
}

// Fungsi untuk mengupdate status
function updateStatus(orderId, newStatus) {
    const data = getRegistrationsData();
    if (data[orderId]) {
        data[orderId].status = newStatus;
        data[orderId].updatedAt = new Date().toISOString();
        saveRegistrationsData(data);
        return true;
    }
    return false;
}

// Fungsi untuk menghitung statistik
function calculateStats() {
    const data = getRegistrationsData();
    const stats = {
        total: 0,
        pending: 0,
        completed: 0,
        certified: 0
    };

    Object.values(data).forEach(registration => {
        stats.total++;
        if (registration.status === 'pending') stats.pending++;
        if (registration.status === 'completed') stats.completed++;
        if (registration.status === 'certified') stats.certified++;
    });

    return stats;
}

// Fungsi untuk menampilkan statistik
function displayStats() {
    const stats = calculateStats();
    const statsContainer = document.getElementById('adminStats');
    
    if (statsContainer) {
        statsContainer.innerHTML = `
            <div class="stat-card">
                <div class="stat-number">${stats.total}</div>
                <div class="stat-label">Total Pendaftaran</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${stats.pending}</div>
                <div class="stat-label">Menunggu Konfirmasi</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${stats.completed}</div>
                <div class="stat-label">Kelas Selesai</div>
            </div>
            <div class="stat-card">
                <div class="stat-number">${stats.certified}</div>
                <div class="stat-label">Sertifikat Tersedia</div>
            </div>
        `;
    }
}

// Fungsi untuk menampilkan data registrasi
function displayRegistrations(filter = 'all', search = '') {
    const data = getRegistrationsData();
    const container = document.getElementById('registrationsList');
    
    if (!container) return;
    
    // Convert object to array and sort by date (newest first)
    const registrationsArray = Object.entries(data)
        .map(([orderId, registration]) => ({ orderId, ...registration }))
        .sort((a, b) => new Date(b.registrationDate) - new Date(a.registrationDate));
    
    // Apply filters
    let filteredData = registrationsArray;
    
    if (filter !== 'all') {
        filteredData = filteredData.filter(item => item.status === filter);
    }
    
    if (search) {
        const searchLower = search.toLowerCase();
        filteredData = filteredData.filter(item => 
            item.userName.toLowerCase().includes(searchLower) ||
            item.userEmail.toLowerCase().includes(searchLower) ||
            item.orderId.toLowerCase().includes(searchLower) ||
            item.className.toLowerCase().includes(searchLower)
        );
    }
    
    if (filteredData.length === 0) {
        container.innerHTML = `
            <div class="no-data">
                <i class="fas fa-inbox"></i>
                <h3>Tidak ada data</h3>
                <p>Tidak ditemukan registrasi yang sesuai dengan filter</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    filteredData.forEach(registration => {
        const date = new Date(registration.registrationDate).toLocaleDateString('id-ID');
        
        html += `
            <div class="table-row">
                <div>
                    <strong>${registration.orderId}</strong>
                </div>
                <div>
                    <div><strong>${registration.userName}</strong></div>
                    <div style="font-size: 0.8rem; color: var(--text-secondary);">${registration.userEmail}</div>
                    <div style="font-size: 0.8rem; color: var(--text-secondary);">${registration.userPhone}</div>
                </div>
                <div class="mobile-hidden">
                    <strong>${registration.className}</strong>
                    <div style="font-size: 0.8rem; color: var(--text-secondary);">${registration.price}</div>
                </div>
                <div>${date}</div>
                <div class="mobile-hidden">
                    <span class="status-badge status-${registration.status}">
                        ${getStatusText(registration.status)}
                    </span>
                </div>
                <div>
                    ${registration.proofImageURL ? 
                        `<img src="${registration.proofImageURL}" alt="Bukti" class="proof-image" onclick="showProof('${registration.orderId}')">` : 
                        '<span style="color: var(--text-secondary);">-</span>'
                    }
                </div>
                <div class="action-buttons">
                    ${registration.status !== 'completed' && registration.status !== 'certified' ? 
                        `<button class="btn-action btn-complete" onclick="markAsCompleted('${registration.orderId}')">
                            <i class="fas fa-check"></i> Selesai
                        </button>` : ''
                    }
                    ${registration.status !== 'certified' ? 
                        `<button class="btn-action btn-certify" onclick="markAsCertified('${registration.orderId}')">
                            <i class="fas fa-award"></i> Sertifikat
                        </button>` : ''
                    }
                    ${registration.status !== 'pending' ? 
                        `<button class="btn-action btn-reset" onclick="resetToPending('${registration.orderId}')">
                            <i class="fas fa-undo"></i> Reset
                        </button>` : ''
                    }
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Helper function untuk teks status
function getStatusText(status) {
    const statusMap = {
        'pending': 'Menunggu',
        'completed': 'Selesai',
        'certified': 'Bersertifikat'
    };
    return statusMap[status] || status;
}

// Fungsi aksi admin
function markAsCompleted(orderId) {
    if (updateStatus(orderId, 'completed')) {
        alert(`Status ${orderId} berhasil diubah menjadi SELESAI`);
        refreshData();
    } else {
        alert('Gagal mengupdate status');
    }
}

function markAsCertified(orderId) {
    if (updateStatus(orderId, 'certified')) {
        alert(`Status ${orderId} berhasil diubah menjadi BERSERTIFIKAT`);
        refreshData();
    } else {
        alert('Gagal mengupdate status');
    }
}

function resetToPending(orderId) {
    if (updateStatus(orderId, 'pending')) {
        alert(`Status ${orderId} berhasil direset menjadi PENDING`);
        refreshData();
    } else {
        alert('Gagal mengupdate status');
    }
}

// Fungsi untuk menampilkan bukti transfer
function showProof(orderId) {
    const data = getRegistrationsData();
    const registration = data[orderId];
    
    if (registration && registration.proofImageURL) {
        document.getElementById('proofFullImage').src = registration.proofImageURL;
        document.getElementById('proofInfo').innerHTML = `
            <p><strong>ID Pesanan:</strong> ${registration.orderId}</p>
            <p><strong>Nama:</strong> ${registration.userName}</p>
            <p><strong>Kelas:</strong> ${registration.className}</p>
            <p><strong>Status:</strong> ${getStatusText(registration.status)}</p>
        `;
        document.getElementById('proofModal').style.display = 'flex';
    }
}

function closeModal() {
    document.getElementById('proofModal').style.display = 'none';
}

// Fungsi refresh data
function refreshData() {
    displayStats();
    const filter = document.getElementById('statusFilter') ? document.getElementById('statusFilter').value : 'all';
    const search = document.getElementById('searchInput') ? document.getElementById('searchInput').value : '';
    displayRegistrations(filter, search);
}

// Fungsi export data
function exportData() {
    const data = getRegistrationsData();
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `vinix-registrations-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
}

// Close modal on background click
document.addEventListener('DOMContentLoaded', function() {
    const proofModal = document.getElementById('proofModal');
    if (proofModal) {
        proofModal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
    }
});