/*
 * ملف JavaScript لصفحة البحث
 * يتضمن فلترة البحث وعرض النتائج
 */

document.addEventListener('DOMContentLoaded', function() {
    console.log('🔍 صفحة البحث - زواج كريم');
    
    // تهيئة البيانات الوهمية
    const mockProfiles = generateMockProfiles(48);
    
    // تهيئة المكونات
    initSearchFilters();
    initSearchResults(mockProfiles);
    initSorting();
    initPagination();
    
    // البحث الأولي
    performSearch();
});

// ===========================================
// إنشاء بيانات وهمية للعرض
// ===========================================
function generateMockProfiles(count) {
    const profiles = [];
    const cities = ['الرياض', 'جدة', 'الدمام', 'القاهرة', 'الإسكندرية', 'دبي', 'أبوظبي', 'الكويت'];
    const jobs = ['مهندس', 'طبيب', 'معلم', 'محاسب', 'مبرمج', 'تاجر', 'موظف حكومي', 'صاحب عمل'];
    const educations = ['بكالوريوس', 'ماجستير', 'دكتوراه', 'دبلوم', 'ثانوي'];
    
    for (let i = 1; i <= count; i++) {
        const gender = i % 2 === 0 ? 'female' : 'male';
        const age = 22 + (i % 15);
        const hasPhoto = i % 3 !== 0;
        const isVerified = i % 5 !== 0;
        const isActive = i % 7 !== 0;
        
        profiles.push({
            id: i,
            name: gender === 'male' ? `أحمد ${i}` : `سارة ${i}`,
            age: age,
            gender: gender,
            city: cities[i % cities.length],
            job: jobs[i % jobs.length],
            education: educations[i % educations.length],
            religion: i % 10 === 0 ? 'shia' : 'sunni',
            prayer: i % 4 === 0 ? 'sometimes' : i % 4 === 1 ? 'mostly' : 'always',
            maritalStatus: i % 6 === 0 ? 'divorced' : i % 6 === 1 ? 'widowed' : 'single',
            hasChildren: i % 8 === 0,
            hasPhoto: hasPhoto,
            isVerified: isVerified,
            isActive: isActive,
            compatibility: 60 + (i % 40), // توافق 60-100%
            lastActive: new Date(Date.now() - (i * 1000 * 60 * 60)).toISOString(),
            about: `أبحث عن شريك/ة حياة يشاركني القيم نفسها، أحب ${gender === 'male' ? 'القراءة والسفر' : 'الطبخ والرسم'} وأسعى لبناء أسرة مسلمة سعيدة.`
        });
    }
    
    return profiles;
}

// ===========================================
// فلترة البحث
// ===========================================
function initSearchFilters() {
    const searchForm = document.getElementById('searchForm');
    const resetBtn = document.getElementById('resetFilters');
    
    if (searchForm) {
        searchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            performSearch();
        });
    }
    
    if (resetBtn) {
        resetBtn.addEventListener('click', resetFilters);
    }
    
    // البحث عند تغيير أي فلتر
    document.querySelectorAll('.filter-form select, .filter-form input[type="checkbox"]').forEach(element => {
        element.addEventListener('change', function() {
            // تأخير البحث قليلاً لتحسين الأداء
            clearTimeout(window.searchTimeout);
            window.searchTimeout = setTimeout(performSearch, 500);
        });
    });
}

function resetFilters() {
    // إعادة تعيين جميع الحقول
    document.querySelectorAll('.filter-form select').forEach(select => {
        select.value = '';
    });
    
    document.querySelectorAll('.filter-form input[type="checkbox"]').forEach(checkbox => {
        checkbox.checked = true;
    });
    
    // إعادة البحث
    performSearch();
    
    // عرض إشعار
    showNotification('تم إعادة تعيين جميع الفلاتر', 'success');
}

// ===========================================
// عرض نتائج البحث
// ===========================================
function initSearchResults(profiles) {
    window.allProfiles = profiles;
    window.filteredProfiles = [...profiles];
    window.currentPage = 1;
    window.profilesPerPage = 12;
}

function performSearch() {
    const filters = getCurrentFilters();
    window.filteredProfiles = filterProfiles(window.allProfiles, filters);
    window.currentPage = 1;
    
    updateResultsCount();
    displayCurrentPage();
    updatePagination();
}

function getCurrentFilters() {
    return {
        gender: document.getElementById('filterGender').value,
        age: document.getElementById('filterAge').value,
        maritalStatus: document.getElementById('filterMaritalStatus').value,
        country: document.getElementById('filterCountry').value,
        religion: document.getElementById('filterReligion').value,
        prayer: document.getElementById('filterPrayer').value,
        hijab: document.getElementById('filterHijab').value,
        quran: document.getElementById('filterQuran').value,
        education: document.getElementById('filterEducation').value,
        job: document.getElementById('filterJob').value,
        income: document.getElementById('filterIncome').value,
        verifiedOnly: document.getElementById('verifiedOnly').checked,
        activeOnly: document.getElementById('activeOnly').checked,
        photoOnly: document.getElementById('photoOnly').checked
    };
}

function filterProfiles(profiles, filters) {
    return profiles.filter(profile => {
        // فلترة الجنس
        if (filters.gender && profile.gender !== filters.gender) return false;
        
        // فلترة العمر
        if (filters.age) {
            const [min, max] = filters.age.split('-').map(Number);
            if (filters.age.endsWith('+')) {
                const minAge = parseInt(filters.age);
                if (profile.age < minAge) return false;
            } else if (profile.age < min || profile.age > max) {
                return false;
            }
        }
        
        // فلترة الحالة الاجتماعية
        if (filters.maritalStatus && profile.maritalStatus !== filters.maritalStatus) return false;
        
        // فلترة الدين
        if (filters.religion && profile.religion !== filters.religion) return false;
        
        // فلترة الصلاة
        if (filters.prayer && profile.prayer !== filters.prayer) return false;
        
        // فلترة التعليم
        if (filters.education && profile.education !== filters.education) return false;
        
        // فلترة العمل
        if (filters.job && profile.job !== filters.job) return false;
        
        // فلترة الأعضاء المُتحقق منهم
        if (filters.verifiedOnly && !profile.isVerified) return false;
        
        // فلترة الأعضاء النشطين
        if (filters.activeOnly && !profile.isActive) return false;
        
        // فلترة الأعضاء الذين لديهم صورة
        if (filters.photoOnly && !profile.hasPhoto) return false;
        
        return true;
    });
}

function updateResultsCount() {
    const countElement = document.getElementById('resultsCount');
    if (countElement) {
        const count = window.filteredProfiles.length;
        countElement.textContent = `تم العثور على ${count} عضواً`;
    }
}

// ===========================================
// عرض صفحة النتائج
// ===========================================
function displayCurrentPage() {
    const resultsGrid = document.getElementById('resultsGrid');
    if (!resultsGrid) return;
    
    const startIndex = (window.currentPage - 1) * window.profilesPerPage;
    const endIndex = startIndex + window.profilesPerPage;
    const pageProfiles = window.filteredProfiles.slice(startIndex, endIndex);
    
    resultsGrid.innerHTML = pageProfiles.map(profile => createProfileCard(profile)).join('');
    
    // إضافة مستمعات الأحداث للأزرار
    addProfileCardEventListeners();
}

function createProfileCard(profile) {
    const genderIcon = profile.gender === 'male' ? 'fas fa-mars' : 'fas fa-venus';
    const genderText = profile.gender === 'male' ? 'ذكر' : 'أنثى';
    const prayerText = getPrayerText(profile.prayer);
    const maritalText = getMaritalText(profile.maritalStatus);
    const lastActive = getTimeAgo(profile.lastActive);
    
    return `
        <div class="profile-card ${profile.isVerified ? 'verified' : ''}">
            <div class="profile-header">
                <div class="profile-avatar">
                    <div class="avatar-placeholder">
                        <i class="${profile.hasPhoto ? 'fas fa-user' : 'fas fa-user-secret'}"></i>
                    </div>
                    <div class="avatar-overlay">
                        <button class="view-profile-btn" data-id="${profile.id}">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
                <h3 class="profile-name">${profile.name}</h3>
                <p class="profile-info">${profile.age} سنة • ${genderText} • ${profile.city}</p>
            </div>
            
            <div class="profile-details">
                <div class="detail-item">
                    <span class="detail-label">
                        <i class="fas fa-briefcase"></i> العمل
                    </span>
                    <span class="detail-value">${profile.job}</span>
                </div>
                
                <div class="detail-item">
                    <span class="detail-label">
                        <i class="fas fa-graduation-cap"></i> التعليم
                    </span>
                    <span class="detail-value">${profile.education}</span>
                </div>
                
                <div class="detail-item">
                    <span class="detail-label">
                        <i class="fas fa-mosque"></i> الصلاة
                    </span>
                    <span class="detail-value">${prayerText}</span>
                </div>
                
                <div class="detail-item">
                    <span class="detail-label">
                        <i class="fas fa-heart"></i> الحالة
                    </span>
                    <span class="detail-value">${maritalText}</span>
                </div>
                
                <div class="compatibility-meter">
                    <div class="compatibility-label">
                        <span>التوافق</span>
                        <span class="compatibility-percentage">${profile.compatibility}%</span>
                    </div>
                    <div class="compatibility-bar">
                        <div class="compatibility-fill" style="width: ${profile.compatibility}%"></div>
                    </div>
                </div>
            </div>
            
            <div class="profile-actions">
                <button class="btn btn-outline btn-small view-profile" data-id="${profile.id}">
                    <i class="fas fa-eye"></i> عرض الملف
                </button>
                <button class="btn btn-primary btn-small send-message" data-id="${profile.id}">
                    <i class="fas fa-envelope"></i> مراسلة
                </button>
            </div>
        </div>
    `;
}

function getPrayerText(prayerCode) {
    const prayers = {
        'always': 'دائماً في وقتها',
        'mostly': 'غالباً في وقتها',
        'sometimes': 'أحياناً'
    };
    return prayers[prayerCode] || 'غير محدد';
}

function getMaritalText(statusCode) {
    const statuses = {
        'single': 'أعزب/عزباء',
        'divorced': 'مطلق/مطلقة',
        'widowed': 'أرمل/أرملة'
    };
    return statuses[statusCode] || 'غير محدد';
}

function getTimeAgo(isoDate) {
    const date = new Date(isoDate);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 60) return `قبل ${diffMins} دقيقة`;
    if (diffMins < 1440) return `قبل ${Math.floor(diffMins / 60)} ساعة`;
    return `قبل ${Math.floor(diffMins / 1440)} يوم`;
}

function addProfileCardEventListeners() {
    // أزرار عرض الملف الشخصي
    document.querySelectorAll('.view-profile-btn, .view-profile').forEach(btn => {
        btn.addEventListener('click', function() {
            const profileId = this.getAttribute('data-id');
            viewProfile(profileId);
        });
    });
    
    // أزرار المراسلة
    document.querySelectorAll('.send-message').forEach(btn => {
        btn.addEventListener('click', function() {
            const profileId = this.getAttribute('data-id');
            sendMessage(profileId);
        });
    });
}

// ===========================================
// التصنيف
// ===========================================
function initSorting() {
    const sortSelect = document.getElementById('sortBy');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            sortProfiles(this.value);
            window.currentPage = 1;
            displayCurrentPage();
            updatePagination();
        });
    }
}

function sortProfiles(sortBy) {
    switch (sortBy) {
        case 'relevance':
            window.filteredProfiles.sort((a, b) => b.compatibility - a.compatibility);
            break;
        case 'recent':
            window.filteredProfiles.sort((a, b) => new Date(b.lastActive) - new Date(a.lastActive));
            break;
        case 'active':
            window.filteredProfiles.sort((a, b) => (b.isActive === a.isActive) ? 0 : b.isActive ? -1 : 1);
            break;
        case 'verified':
            window.filteredProfiles.sort((a, b) => (b.isVerified === a.isVerified) ? 0 : b.isVerified ? -1 : 1);
            break;
    }
}

// ===========================================
// التصفح
// ===========================================
function initPagination() {
    // أزرار الصفحات
    document.querySelectorAll('.page-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (!this.classList.contains('active')) {
                window.currentPage = parseInt(this.textContent);
                displayCurrentPage();
                updateActivePage();
            }
        });
    });
    
    // زر التالي
    const nextBtn = document.querySelector('.pagination-btn:not([disabled])');
    if (nextBtn) {
        nextBtn.addEventListener('click', goToNextPage);
    }
    
    // زر السابق
    const prevBtn = document.querySelector('.pagination-btn[disabled]');
    if (prevBtn) {
        prevBtn.addEventListener('click', goToPrevPage);
    }
}

function updatePagination() {
    const totalPages = Math.ceil(window.filteredProfiles.length / window.profilesPerPage);
    const paginationPages = document.querySelector('.pagination-pages');
    
    if (!paginationPages) return;
    
    // إنشاء أزرار الصفحات
    let pagesHTML = '';
    const maxVisiblePages = 5;
    
    if (totalPages <= maxVisiblePages) {
        // عرض جميع الصفحات
        for (let i = 1; i <= totalPages; i++) {
            pagesHTML += `<button class="page-btn ${i === window.currentPage ? 'active' : ''}">${i}</button>`;
        }
    } else {
        // منطق معقد لعرض الصفحات مع "..."
        let startPage = Math.max(1, window.currentPage - 2);
        let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
        
        if (endPage - startPage + 1 < maxVisiblePages) {
            startPage = Math.max(1, endPage - maxVisiblePages + 1);
        }
        
        if (startPage > 1) {
            pagesHTML += '<button class="page-btn">1</button>';
            if (startPage > 2) pagesHTML += '<span>...</span>';
        }
        
        for (let i = startPage; i <= endPage; i++) {
            pagesHTML += `<button class="page-btn ${i === window.currentPage ? 'active' : ''}">${i}</button>`;
        }
        
        if (endPage < totalPages) {
            if (endPage < totalPages - 1) pagesHTML += '<span>...</span>';
            pagesHTML += `<button class="page-btn">${totalPages}</button>`;
        }
    }
    
    paginationPages.innerHTML = pagesHTML;
    
    // تحديث أزرار التنقل
    updateNavigationButtons(totalPages);
    
    // إعادة إضافة مستمعات الأحداث
    document.querySelectorAll('.page-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            if (!this.classList.contains('active')) {
                window.currentPage = parseInt(this.textContent);
                displayCurrentPage();
                updateActivePage();
                updateNavigationButtons(totalPages);
            }
        });
    });
}

function updateActivePage() {
    document.querySelectorAll('.page-btn').forEach(btn => {
        const pageNum = parseInt(btn.textContent);
        if (pageNum === window.currentPage) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function updateNavigationButtons(totalPages) {
    const prevBtn = document.querySelector('.pagination-btn:first-child');
    const nextBtn = document.querySelector('.pagination-btn:last-child');
    
    if (prevBtn) {
        prevBtn.disabled = window.currentPage === 1;
    }
    
    if (nextBtn) {
        nextBtn.disabled = window.currentPage === totalPages;
    }
}

function goToNextPage() {
    const totalPages = Math.ceil(window.filteredProfiles.length / window.profilesPerPage);
    if (window.currentPage < totalPages) {
        window.currentPage++;
        displayCurrentPage();
        updateActivePage();
        updateNavigationButtons(totalPages);
    }
}

function goToPrevPage() {
    if (window.currentPage > 1) {
        window.currentPage--;
        displayCurrentPage();
        updateActivePage();
        updateNavigationButtons(totalPages);
    }
}

// ===========================================
// التفاعلات
// ===========================================
function viewProfile(profileId) {
    // في التطبيق الحقيقي، هنا توجيه إلى صفحة الملف الشخصي
    console.log(`👁️ عرض الملف الشخصي #${profileId}`);
    showNotification(`جاري تحميل الملف الشخصي #${profileId}`, 'info');
    
    // محاكاة التحميل
    setTimeout(() => {
        // يمكن توجيه المستخدم إلى صفحة الملف الشخصي
        // window.location.href = `profile.html?id=${profileId}`;
        
        // عرض نموذج معاينة مؤقت
        showProfilePreview(profileId);
    }, 1000);
}

function sendMessage(profileId) {
    console.log(`✉️ مراسلة العضو #${profileId}`);
    
    // التحقق من تسجيل الدخول
    const isLoggedIn = true; // في التطبيق الحقيقي، هنا تحقق من حالة المستخدم
    
    if (!isLoggedIn) {
        showNotification('يجب تسجيل الدخول لإرسال الرسائل', 'warning');
        return;
    }
    
    // فتح نموذج المراسلة
    showMessageModal(profileId);
}

// ===========================================
// النماذج المنبثقة
// ===========================================
function showProfilePreview(profileId) {
    const profile = window.allProfiles.find(p => p.id == profileId);
    if (!profile) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal profile-preview-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>معاينة الملف الشخصي</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="profile-preview">
                    <div class="preview-header">
                        <div class="preview-avatar">
                            <i class="fas fa-user-circle"></i>
                        </div>
                        <div class="preview-info">
                            <h4>${profile.name}</h4>
                            <p>${profile.age} سنة • ${profile.gender === 'male' ? 'ذكر' : 'أنثى'} • ${profile.city}</p>
                        </div>
                    </div>
                    
                    <div class="preview-details">
                        <div class="detail-row">
                            <span class="detail-label">الوظيفة:</span>
                            <span class="detail-value">${profile.job}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">المستوى التعليمي:</span>
                            <span class="detail-value">${profile.education}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">الحالة الاجتماعية:</span>
                            <span class="detail-value">${getMaritalText(profile.maritalStatus)}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">المحافظة على الصلاة:</span>
                            <span class="detail-value">${getPrayerText(profile.prayer)}</span>
                        </div>
                    </div>
                    
                    <div class="preview-about">
                        <h5>نبذة عني:</h5>
                        <p>${profile.about}</p>
                    </div>
                    
                    <div class="preview-note">
                        <i class="fas fa-info-circle"></i>
                        <p>لرؤية الملف الكامل والصور، يجب تسجيل الدخول أولاً</p>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-outline" id="closePreview">إغلاق</button>
                <button class="btn btn-primary" id="loginToView">تسجيل الدخول لمشاهدة كامل الملف</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // إضافة الأنماط
    addModalStyles();
    
    // مستمعات الأحداث
    modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
    modal.querySelector('#closePreview').addEventListener('click', () => modal.remove());
    modal.querySelector('#loginToView').addEventListener('click', () => {
        modal.remove();
        window.location.href = 'login.html';
    });
    
    // إغلاق عند النقر خارج المحتوى
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function showMessageModal(profileId) {
    const profile = window.allProfiles.find(p => p.id == profileId);
    if (!profile) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal message-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3><i class="fas fa-envelope"></i> إرسال رسالة إلى ${profile.name}</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="message-form">
                    <div class="form-group">
                        <label for="messageSubject">عنوان الرسالة *</label>
                        <input type="text" id="messageSubject" placeholder="مثال: التعارف للزواج" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="messageContent">نص الرسالة *</label>
                        <textarea id="messageContent" rows="6" placeholder="اكتب رسالتك هنا..." required></textarea>
                        <small class="form-help">تذكر: الرسائل تخضع للمراقبة الشرعية</small>
                    </div>
                    
                    <div class="message-guidelines">
                        <h5><i class="fas fa-lightbulb"></i> إرشادات المراسلة:</h5>
                        <ul>
                            <li>كن محترماً وملتزماً بالأدب الإسلامي</li>
                            <li>تحدث عن نفسك واهدافك من الزواج</li>
                            <li>تجنب الأسئلة الشخصية المباشرة</li>
                            <li>الصور الشخصية تظل مخفية حتى الموافقة المبدئية</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-outline" id="cancelMessage">إلغاء</button>
                <button class="btn btn-primary" id="sendMessageBtn">
                    <i class="fas fa-paper-plane"></i> إرسال الرسالة
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // مستمعات الأحداث
    modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
    modal.querySelector('#cancelMessage').addEventListener('click', () => modal.remove());
    modal.querySelector('#sendMessageBtn').addEventListener('click', () => sendMessageHandler(profileId, modal));
    
    // إغلاق عند النقر خارج المحتوى
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function sendMessageHandler(profileId, modal) {
    const subject = modal.querySelector('#messageSubject').value;
    const content = modal.querySelector('#messageContent').value;
    
    if (!subject.trim() || !content.trim()) {
        showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
        return;
    }
    
    if (content.length < 20) {
        showNotification('الرسالة قصيرة جداً، يرجى كتابة رسالة ذات معنى', 'error');
        return;
    }
    
    // محاكاة إرسال الرسالة
    const sendBtn = modal.querySelector('#sendMessageBtn');
    const originalText = sendBtn.innerHTML;
    sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
    sendBtn.disabled = true;
    
    setTimeout(() => {
        // في التطبيق الحقيقي، هنا طلب AJAX
        console.log('📤 إرسال رسالة:', { to: profileId, subject, content });
        
        modal.remove();
        showNotification('تم إرسال رسالتك بنجاح وسيتم مراجعتها', 'success');
        
        // يمكن توجيه المستخدم إلى صفحة المحادثات
        // window.location.href = 'messages.html';
    }, 2000);
}

function addModalStyles() {
    if (!document.querySelector('#modal-styles')) {
        const style = document.createElement('style');
        style.id = 'modal-styles';
        style.textContent = `
            .modal {
                position: fixed;
                top: 0;
                right: 0;
                bottom: 0;
                left: 0;
                background-color: rgba(0, 0, 0, 0.7);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
                padding: 20px;
            }
            
            .modal-content {
                background-color: white;
                border-radius: var(--radius-lg);
                max-width: 600px;
                width: 100%;
                max-height: 90vh;
                overflow-y: auto;
                animation: slideUp 0.3s ease;
            }
            
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 20px 25px;
                border-bottom: 1px solid var(--border-color);
            }
            
            .modal-header h3 {
                margin-bottom: 0;
                color: var(--dark-color);
            }
            
            .modal-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                color: var(--text-light);
                cursor: pointer;
                transition: var(--transition);
            }
            
            .modal-close:hover {
                color: var(--primary-color);
            }
            
            .modal-body {
                padding: 25px;
            }
            
            .modal-footer {
                padding: 20px 25px;
                border-top: 1px solid var(--border-color);
                display: flex;
                justify-content: flex-end;
                gap: 15px;
            }
            
            @keyframes slideUp {
                from { transform: translateY(50px); opacity: 0; }
                to { transform: translateY(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
}

// ===========================================
// إشعارات
// ===========================================
function showNotification(message, type = 'info') {
    // استخدام الدالة من main.js إذا كانت موجودة
    if (typeof window.showNotification === 'function') {
        window.showNotification(message, type);
    } else {
        // بديل بسيط
        alert(message);
    }
}