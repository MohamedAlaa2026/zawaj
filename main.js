/*
 * زواج كريم - منصة الزواج الإسلامي
 * ملف JavaScript الرئيسي
 * يتضمن تفاعلات الموقع مع مراعاة الضوابط الشرعية
 */

// ===========================================
// تهيئة الموقع عند التحميل
// ===========================================
document.addEventListener('DOMContentLoaded', function() {
    console.log('📖 موقع زواج كريم - منصة الزواج الإسلامي المحافظة');
    console.log('🤲 بسم الله الرحمن الرحيم');
    
    // تهيئة المكونات
    initMobileMenu();
    initScrollEffects();
    initQuranVerses();
    initCountdownTimer();
    initSuccessStories();
    initPrivacyProtection();
    initIslamicDateDisplay();
    initPrayerTimes();
    
    // عرض دعاء البداية
    showOpeningDua();
});

// ===========================================
// القائمة المتنقلة
// ===========================================
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navbar = document.querySelector('.navbar');
    
    if (!menuToggle) return;
    
    menuToggle.addEventListener('click', function() {
        // إنشاء أو عرض القائمة المتنقلة
        let mobileMenu = document.getElementById('mobileMenu');
        
        if (!mobileMenu) {
            mobileMenu = createMobileMenu();
            document.body.appendChild(mobileMenu);
        }
        
        // تبديل العرض
        mobileMenu.style.display = mobileMenu.style.display === 'block' ? 'none' : 'block';
    });
    
    // إغلاق القائمة عند النقر خارجها
    document.addEventListener('click', function(e) {
        const mobileMenu = document.getElementById('mobileMenu');
        if (mobileMenu && 
            !e.target.closest('.navbar') && 
            !e.target.closest('#mobileMenu') &&
            mobileMenu.style.display === 'block') {
            mobileMenu.style.display = 'none';
        }
    });
}

function createMobileMenu() {
    const mobileMenu = document.createElement('div');
    mobileMenu.id = 'mobileMenu';
    mobileMenu.className = 'mobile-menu';
    
    // قائمة التنقل
    const navMenu = document.createElement('ul');
    navMenu.className = 'mobile-nav-menu';
    
    const menuItems = [
        { icon: 'fas fa-home', text: 'الرئيسية', href: 'index.html' },
        { icon: 'fas fa-user-plus', text: 'التسجيل', href: 'register.html' },
        { icon: 'fas fa-search', text: 'البحث', href: 'search.html' },
        { icon: 'fas fa-heart-circle-check', text: 'قصص النجاح', href: 'stories.html' },
        { icon: 'fas fa-hands-praying', text: 'استشارات شرعية', href: 'consultation.html' },
        { icon: 'fas fa-book-quran', text: 'المكتبة', href: 'library.html' },
        { icon: 'fas fa-headset', text: 'اتصل بنا', href: 'contact.html' }
    ];
    
    menuItems.forEach(item => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = item.href;
        a.innerHTML = `<i class="${item.icon}"></i> ${item.text}`;
        li.appendChild(a);
        navMenu.appendChild(li);
    });
    
    mobileMenu.appendChild(navMenu);
    
    // أزرار التنقل
    const mobileActions = document.createElement('div');
    mobileActions.className = 'mobile-nav-actions';
    mobileActions.innerHTML = `
        <a href="login.html" class="btn btn-outline btn-block">
            <i class="fas fa-sign-in"></i> دخول
        </a>
        <a href="register.html" class="btn btn-primary btn-block">
            <i class="fas fa-user-plus"></i> سجل مجاناً
        </a>
    `;
    
    mobileMenu.appendChild(mobileActions);
    
    // إضافة الأنماط
    addMobileMenuStyles();
    
    return mobileMenu;
}

function addMobileMenuStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .mobile-menu {
            position: fixed;
            top: 70px;
            right: 0;
            left: 0;
            background-color: white;
            box-shadow: 0 10px 30px rgba(0,0,0,0.1);
            z-index: 999;
            display: none;
            padding: 20px;
            border-top: 3px solid var(--primary-color);
            max-height: 80vh;
            overflow-y: auto;
        }
        
        .mobile-nav-menu {
            list-style: none;
            margin-bottom: 20px;
        }
        
        .mobile-nav-menu li {
            margin-bottom: 10px;
        }
        
        .mobile-nav-menu li a {
            display: flex;
            align-items: center;
            gap: 15px;
            padding: 15px 20px;
            background-color: #f8f4e9;
            border-radius: var(--radius-md);
            color: var(--text-color);
            text-decoration: none;
            font-weight: 500;
            transition: var(--transition);
        }
        
        .mobile-nav-menu li a:hover {
            background-color: rgba(139, 69, 19, 0.1);
            color: var(--primary-color);
        }
        
        .mobile-nav-menu li a i {
            color: var(--primary-color);
            font-size: 1.2rem;
        }
        
        .mobile-nav-actions {
            display: flex;
            flex-direction: column;
            gap: 15px;
        }
        
        .btn-block {
            display: block;
            width: 100%;
        }
    `;
    document.head.appendChild(style);
}

// ===========================================
// تأثيرات التمرير
// ===========================================
function initScrollEffects() {
    // تأثير الشريط العلوي
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        const scrollY = window.scrollY;
        
        if (scrollY > 100) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 5px 20px rgba(139, 69, 19, 0.1)';
            navbar.style.backdropFilter = 'blur(15px)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 8px rgba(139, 69, 19, 0.1)';
            navbar.style.backdropFilter = 'blur(10px)';
        }
        
        // إظهار العناصر عند التمرير
        animateOnScroll();
    });
    
    // التمرير السلس للروابط الداخلية
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

function animateOnScroll() {
    const elements = document.querySelectorAll('.verse-card, .step, .feature-card, .story-card');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementTop < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// ===========================================
// آيات قرآنية عشوائية
// ===========================================
function initQuranVerses() {
    const quranVerses = [
        {
            verse: "﴿ وَأَنكِحُوا الْأَيَامَىٰ مِنكُمْ وَالصَّالِحِينَ مِنْ عِبَادِكُمْ وَإِمَائِكُمْ إِن يَكُونُوا فُقَرَاءَ يُغْنِهِمُ اللَّهُ مِن فَضْلِهِ وَاللَّهُ وَاسِعٌ عَلِيمٌ ﴾",
            ref: "سورة النور - الآية 32"
        },
        {
            verse: "﴿ هُنَّ لِبَاسٌ لَّكُمْ وَأَنتُمْ لِبَاسٌ لَّهُنَّ ﴾",
            ref: "سورة البقرة - الآية 187"
        },
        {
            verse: "﴿ وَاللَّهُ جَعَلَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا وَجَعَلَ لَكُم مِّنْ أَزْوَاجِكُم بَنِينَ وَحَفَدَةً وَرَزَقَكُم مِّنَ الطَّيِّبَاتِ ﴾",
            ref: "سورة النحل - الآية 72"
        },
        {
            verse: "﴿ وَعَاشِرُوهُنَّ بِالْمَعْرُوفِ ﴾",
            ref: "سورة النساء - الآية 19"
        },
        {
            verse: "﴿ فَإِنْ أَرْضَعْنَ لَكُمْ فَآتُوهُنَّ أُجُورَهُنَّ ﴾",
            ref: "سورة الطلاق - الآية 6"
        }
    ];
    
    // تغيير الآية في البانر الرئيسي كل 30 ثانية
    const verseElement = document.querySelector('.quran-verse h1');
    const refElement = document.querySelector('.verse-ref');
    
    if (verseElement && refElement) {
        let currentVerse = 0;
        
        setInterval(() => {
            currentVerse = (currentVerse + 1) % quranVerses.length;
            const verse = quranVerses[currentVerse];
            
            // تأثير التلاشي
            verseElement.style.opacity = '0';
            refElement.style.opacity = '0';
            
            setTimeout(() => {
                verseElement.textContent = verse.verse;
                refElement.textContent = verse.ref;
                
                verseElement.style.opacity = '1';
                refElement.style.opacity = '1';
            }, 500);
        }, 30000);
    }
}

// ===========================================
// عداد مواعيد الصلاة
// ===========================================
function initPrayerTimes() {
    const prayerTimes = {
        fajr: '04:30',
        sunrise: '05:45',
        dhuhr: '12:30',
        asr: '15:45',
        maghrib: '18:30',
        isha: '20:00'
    };
    
    // عرض وقت الصلاة الحالية
    displayCurrentPrayerTime(prayerTimes);
    
    // تحديث كل دقيقة
    setInterval(() => {
        displayCurrentPrayerTime(prayerTimes);
    }, 60000);
}

function displayCurrentPrayerTime(times) {
    const now = new Date();
    const currentTime = now.getHours().toString().padStart(2, '0') + ':' + 
                       now.getMinutes().toString().padStart(2, '0');
    
    let currentPrayer = '';
    let nextPrayer = '';
    let nextPrayerTime = '';
    
    // تحديد الصلاة الحالية والتالية
    if (currentTime < times.fajr) {
        currentPrayer = 'العشاء';
        nextPrayer = 'الفجر';
        nextPrayerTime = times.fajr;
    } else if (currentTime < times.sunrise) {
        currentPrayer = 'الفجر';
        nextPrayer = 'الشروق';
        nextPrayerTime = times.sunrise;
    } else if (currentTime < times.dhuhr) {
        currentPrayer = 'الشروق';
        nextPrayer = 'الظهر';
        nextPrayerTime = times.dhuhr;
    } else if (currentTime < times.asr) {
        currentPrayer = 'الظهر';
        nextPrayer = 'العصر';
        nextPrayerTime = times.asr;
    } else if (currentTime < times.maghrib) {
        currentPrayer = 'العصر';
        nextPrayer = 'المغرب';
        nextPrayerTime = times.maghrib;
    } else if (currentTime < times.isha) {
        currentPrayer = 'المغرب';
        nextPrayer = 'العشاء';
        nextPrayerTime = times.isha;
    } else {
        currentPrayer = 'العشاء';
        nextPrayer = 'الفجر';
        nextPrayerTime = times.fajr;
    }
    
    // حساب الوقت المتبقي
    const [nextHour, nextMinute] = nextPrayerTime.split(':').map(Number);
    let nextTime = new Date();
    nextTime.setHours(nextHour, nextMinute, 0);
    
    if (nextTime < now) {
        nextTime.setDate(nextTime.getDate() + 1);
    }
    
    const diffMs = nextTime - now;
    const diffMins = Math.floor(diffMs / 60000);
    const hours = Math.floor(diffMins / 60);
    const minutes = diffMins % 60;
    
    // عرض التنبيه
    const prayerAlert = document.getElementById('prayerAlert');
    if (!prayerAlert) return;
    
    prayerAlert.innerHTML = `
        <div class="prayer-alert-content">
            <i class="fas fa-mosque"></i>
            <div>
                <strong>${nextPrayer}</strong>
                <p>بعد ${hours} ساعة و ${minutes} دقيقة</p>
            </div>
        </div>
    `;
}

// ===========================================
// قصص النجاح العشوائية
// ===========================================
function initSuccessStories() {
    const stories = [
        {
            name: "أحمد وسلمى",
            city: "القاهرة",
            year: "2025",
            profession: "مهندس",
            quote: "التقينا عبر الموقع وكان أول ما شد انتباهنا المراجعة الشرعية للملفات، شعرنا بالأمان والثقة"
        },
        {
            name: "خالد وفاطمة",
            city: "الرياض",
            year: "2024",
            profession: "طبيب",
            quote: "الاستشارات الشرعية قبل الزواج ساعدتنا في فهم حقوقنا وواجباتنا، فجزى الله القائمين خيراً"
        },
        {
            name: "محمد وآمنة",
            city: "دبي",
            year: "2023",
            profession: "معلمة",
            quote: "خصوصية الموقع وشروطه الشرعية جعلت أسرتنا مطمئنة، والآن نحن أسرة سعيدة بفضل الله"
        },
        {
            name: "يوسف وزينب",
            city: "الكويت",
            year: "2024",
            profession: "محاسب",
            quote: "كنا نبحث عن شريك حياة يشاركنا القيم نفسها، فوجدنا ضالتنا هنا حيث الجدية والاحترام"
        },
        {
            name: "عمر وهدى",
            city: "الدمام",
            year: "2023",
            profession: "مبرمج",
            quote: "النظام الأمني في التواصل جعل العملية آمنة ومطمئنة للطرفين، وكانت بداية موفقة بفضل الله"
        }
    ];
    
    // عرض قصص عشوائية
    displayRandomStories(stories);
    
    // تغيير القصص كل ساعة
    setInterval(() => {
        displayRandomStories(stories);
    }, 3600000);
}

function displayRandomStories(stories) {
    const storiesGrid = document.querySelector('.stories-grid');
    if (!storiesGrid) return;
    
    // اختيار 3 قصص عشوائية
    const shuffled = [...stories].sort(() => 0.5 - Math.random());
    const selectedStories = shuffled.slice(0, 3);
    
    storiesGrid.innerHTML = selectedStories.map(story => `
        <div class="story-card">
            <div class="story-header">
                <div class="story-avatar">
                    <i class="fas fa-user-tie"></i>
                </div>
                <div class="story-info">
                    <h4>${story.name}</h4>
                    <span>${story.city} - متزوجان منذ ${story.year}</span>
                </div>
            </div>
            <div class="story-content">
                <p>"${story.quote}"</p>
                <div class="story-quote">
                    <i class="fas fa-quote-right"></i>
                </div>
            </div>
        </div>
    `).join('');
}

// ===========================================
// حماية الخصوصية
// ===========================================
function initPrivacyProtection() {
    // منع نسخ الصور
    document.addEventListener('contextmenu', function(e) {
        if (e.target.tagName === 'IMG') {
            e.preventDefault();
            showPrivacyNotification('حفاظاً على الخصوصية، لا يسمح بنسخ الصور');
        }
    });
    
    // منع النقر الأيمن على الصور
    document.querySelectorAll('img').forEach(img => {
        img.addEventListener('dragstart', function(e) {
            e.preventDefault();
        });
    });
    
    // إخفاء المعلومات الحساسة عند فقدان التركيز
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            // يمكن إضافة إجراءات إضافية هنا
            console.log('🔒 تم تفعيل وضع الخصوصية');
        }
    });
}

// ===========================================
// التاريخ الإسلامي
// ===========================================
function initIslamicDateDisplay() {
    const islamicMonths = [
        'المحرم', 'صفر', 'ربيع الأول', 'ربيع الآخر',
        'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان',
        'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'
    ];
    
    // حساب تاريخ إسلامي تقريبي (لأغراض العرض فقط)
    const today = new Date();
    const islamicDate = calculateIslamicDate(today);
    
    const dateElement = document.getElementById('islamicDate');
    if (dateElement) {
        dateElement.innerHTML = `
            <i class="fas fa-calendar-days"></i>
            <span>${islamicDate.day} ${islamicMonths[islamicDate.month - 1]} ${islamicDate.year} هـ</span>
        `;
    }
}

function calculateIslamicDate(gregorianDate) {
    // حساب تقريبي (لأغراض العرض فقط)
    // في التطبيق الحقيقي، يجب استخدام مكتبة متخصصة
    const hijriYear = 1445 + Math.floor((gregorianDate.getFullYear() - 2023) * 0.97);
    const hijriMonth = (gregorianDate.getMonth() + 1) % 12 || 12;
    const hijriDay = gregorianDate.getDate() % 30 || 30;
    
    return {
        year: hijriYear,
        month: hijriMonth,
        day: hijriDay
    };
}

// ===========================================
// عداد تنازلي للزواج الجماعي
// ===========================================
function initCountdownTimer() {
    // تاريخ افتراضي لحدث قادم (يمكن تغييره)
    const nextEvent = new Date();
    nextEvent.setDate(nextEvent.getDate() + 45); // بعد 45 يوم
    
    updateCountdown(nextEvent);
    
    // تحديث كل ثانية
    setInterval(() => {
        updateCountdown(nextEvent);
    }, 1000);
}

function updateCountdown(targetDate) {
    const countdownElement = document.getElementById('marriageCountdown');
    if (!countdownElement) return;
    
    const now = new Date();
    const diff = targetDate - now;
    
    if (diff <= 0) {
        countdownElement.innerHTML = `
            <div class="countdown-finished">
                <i class="fas fa-heart-circle-check"></i>
                <span>انتهى الحدث، سنعلن عن موعد جديد قريباً</span>
            </div>
        `;
        return;
    }
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    
    countdownElement.innerHTML = `
        <div class="countdown-timer">
            <div class="countdown-unit">
                <span>${days}</span>
                <small>يوم</small>
            </div>
            <div class="countdown-unit">
                <span>${hours}</span>
                <small>ساعة</small>
            </div>
            <div class="countdown-unit">
                <span>${minutes}</span>
                <small>دقيقة</small>
            </div>
            <div class="countdown-unit">
                <span>${seconds}</span>
                <small>ثانية</small>
            </div>
        </div>
        <p class="countdown-label">للقاء الزواج الجماعي القادم بإذن الله</p>
    `;
}

// ===========================================
// عرض دعاء البداية
// ===========================================
function showOpeningDua() {
    const duas = [
        "اللهم إني أسألك علماً نافعاً، ورزقاً طيباً، وعملاً متقبلاً",
        "رب اغفر وارحم وأنت خير الراحمين",
        "اللهم افتح لي أبواب رحمتك، ويسر لي أموري",
        "بسم الله توكلت على الله، لا حول ولا قوة إلا بالله"
    ];
    
    const randomDua = duas[Math.floor(Math.random() * duas.length)];
    
    // يمكن إضافة تأثير ظهور
    console.log(`📿 ${randomDua}`);
}

// ===========================================
// إشعارات الموقع
// ===========================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    // إضافة الأنماط إذا لم تكن موجودة
    if (!document.querySelector('#notification-styles')) {
        addNotificationStyles();
    }
    
    // إغلاق الإشعار
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
    
    // إزالة تلقائية بعد 5 ثوانٍ
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function showPrivacyNotification(message) {
    showNotification(message, 'warning');
}

function addNotificationStyles() {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            background-color: white;
            border-radius: var(--radius-md);
            box-shadow: var(--shadow-lg);
            padding: 15px 20px;
            display: flex;
            align-items: center;
            gap: 15px;
            z-index: 2000;
            animation: slideIn 0.3s ease, fadeOut 0.3s ease 4.7s forwards;
            max-width: 400px;
            border-right: 4px solid var(--primary-color);
        }
        
        .notification-success {
            border-right-color: var(--success-color);
        }
        
        .notification-error {
            border-right-color: var(--warning-color);
        }
        
        .notification-warning {
            border-right-color: #ff9800;
        }
        
        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
            flex: 1;
        }
        
        .notification-content i {
            font-size: 1.2rem;
        }
        
        .notification-success .notification-content i {
            color: var(--success-color);
        }
        
        .notification-error .notification-content i {
            color: var(--warning-color);
        }
        
        .notification-warning .notification-content i {
            color: #ff9800;
        }
        
        .notification-content span {
            color: var(--text-color);
            font-weight: 500;
        }
        
        .notification-close {
            background: none;
            border: none;
            color: var(--text-light);
            cursor: pointer;
            font-size: 1rem;
            transition: var(--transition);
            padding: 5px;
            border-radius: 4px;
        }
        
        .notification-close:hover {
            background-color: rgba(0,0,0,0.05);
            color: var(--text-color);
        }
        
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes fadeOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// ===========================================
// تهيئة الصفحة بعد التحميل
// ===========================================
window.addEventListener('load', function() {
    // إخفاء شاشة التحميل
    const loader = document.getElementById('pageLoader');
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 300);
        }, 500);
    }
    
    // عرض رسالة ترحيبية
    setTimeout(() => {
        showNotification('مرحباً بك في زواج كريم، منصة الزواج الإسلامي المحافظة', 'info');
    }, 1000);
    
    // تسجيل زيارات الصفحة (محلي)
    trackPageView();
});

// ===========================================
// تتبع الزيارات (محلي)
// ===========================================
function trackPageView() {
    try {
        const pageViews = localStorage.getItem('zawaj_kareem_views') || 0;
        const newViews = parseInt(pageViews) + 1;
        localStorage.setItem('zawaj_kareem_views', newViews);
        
        console.log(`👁️ عدد زيارات الموقع: ${newViews}`);
    } catch (e) {
        // تجاهل الأخطاء في وضع الخصوصية
    }
}

// ===========================================
// التحديث التلقائي للمحتوى
// ===========================================
// يمكن إضافة وظيفة للتحديث التلقائي للمحتوى الديني
function updateIslamicContent() {
    // يمكن جلب محتوى جديد من API هنا
    console.log('🔄 تحديث المحتوى الإسلامي...');
}

// ===========================================
// التحقق من الاتصال
// ===========================================
function checkConnection() {
    if (!navigator.onLine) {
        showNotification('أنت غير متصل بالإنترنت، بعض الميزات قد لا تعمل', 'warning');
    }
}

window.addEventListener('online', () => {
    showNotification('تم استعادة الاتصال بالإنترنت', 'success');
    updateIslamicContent();
});

window.addEventListener('offline', () => {
    showNotification('فقدت الاتصال بالإنترنت', 'warning');
});

// ===========================================
// تهيئة كاملة
// ===========================================
// التحقق من الاتصال عند التحميل
checkConnection();

// تهيئة التحديث التلقائي كل ساعة
setInterval(updateIslamicContent, 3600000);

// تهيئة تحديث وقت الصلاة كل دقيقة
setInterval(() => {
    const prayerTimes = {
        fajr: '04:30',
        sunrise: '05:45',
        dhuhr: '12:30',
        asr: '15:45',
        maghrib: '18:30',
        isha: '20:00'
    };
    displayCurrentPrayerTime(prayerTimes);
}, 60000);