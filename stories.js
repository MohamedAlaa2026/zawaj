/*
 * ملف JavaScript لصفحة قصص النجاح
 * يتضمن عرض القصص والفلترة والتفاعلات
 */

document.addEventListener('DOMContentLoaded', function() {
    console.log('📖 صفحة قصص النجاح - زواج كريم');
    
    // تهيئة البيانات الوهمية للقصص
    const mockStories = generateMockStories(12);
    
    // تهيئة المكونات
    initStoriesFilter();
    initStoriesGrid(mockStories);
    initLessonsAccordion();
    initShareButtons();
    
    // عرض القصص
    displayStories();
});

// ===========================================
// إنشاء قصص وهمية
// ===========================================
function generateMockStories(count) {
    const stories = [];
    const cities = [
        { city: 'الرياض', country: 'السعودية', flag: '🇸🇦' },
        { city: 'جدة', country: 'السعودية', flag: '🇸🇦' },
        { city: 'القاهرة', country: 'مصر', flag: '🇪🇬' },
        { city: 'الإسكندرية', country: 'مصر', flag: '🇪🇬' },
        { city: 'دبي', country: 'الإمارات', flag: '🇦🇪' },
        { city: 'أبوظبي', country: 'الإمارات', flag: '🇦🇪' },
        { city: 'الكويت', country: 'الكويت', flag: '🇰🇼' },
        { city: 'المنامة', country: 'البحرين', flag: '🇧🇭' }
    ];
    
    const quotes = [
        "المراجعة الشرعية للملفات كانت العامل الحاسم في اختيارنا لبعضنا",
        "خصوصية الموقع جعلت أسرتنا مطمئنة، وكانت البداية موفقة بفضل الله",
        "التوافق في الدين والخلق كان أهم من أي شيء آخر، والحمد لله وجدناه هنا",
        "كنا نبحث عن الجدية والاحترام، فوجدنا ضالتنا في هذه المنصة المحافظة",
        "الاستشارات الشرعية قبل الزواج ساعدتنا في فهم حقوقنا وواجباتنا",
        "شعرنا بالأمان والثقة لأن جميع الأعضاء مُتحقق منهم وملتزمون شرعياً"
    ];
    
    const details = [
        "تعارفنا عبر المنصة لمدة شهرين، ثم التقينا بحضور محرم، وتزوجنا بعد ثلاثة أشهر",
        "بدأنا بالمراسلة ثم المكالمات المراقبة، وبعد شهرين من التعرف تم العقد بحمد الله",
        "تقدمت لخطبتها عبر المنصة، والتقينا بحضور والدها، والآن نحن أسرة سعيدة",
        "بحثت عن شريك حياة يشاركني القيم نفسها، والحمد لله وجدتها هنا",
        "كنا نعيش في مدن مختلفة، والتقينا عبر المنصة، والآن نحن أسرة متماسكة",
        "الخصوصية والمراقبة الشرعية جعلت العملية آمنة ومطمئنة للطرفين"
    ];
    
    for (let i = 1; i <= count; i++) {
        const location = cities[i % cities.length];
        const marriageDate = new Date();
        marriageDate.setMonth(marriageDate.getMonth() - (i * 2));
        
        stories.push({
            id: i,
            husband: `أحمد ${i}`,
            wife: `سارة ${i}`,
            husbandAge: 28 + (i % 10),
            wifeAge: 24 + (i % 8),
            location: location,
            marriageDate: marriageDate,
            marriageDuration: `${3 + (i % 5)} أشهر`,
            hasChildren: i % 3 === 0,
            childrenCount: i % 3 === 0 ? 1 + (i % 3) : 0,
            quote: quotes[i % quotes.length],
            details: details[i % details.length],
            tags: i % 4 === 0 ? ['سعوديون', 'تعارف سريع'] : 
                  i % 4 === 1 ? ['مصريون', 'تعارف طويل'] :
                  i % 4 === 2 ? ['خليجيون', 'نصيحة مهمة'] : 
                  ['عرب', 'قصة ملهمة'],
            storyType: i % 4 === 0 ? 'saudi' : 
                      i % 4 === 1 ? 'arab' : 
                      i % 4 === 2 ? 'recent' : 'long'
        });
    }
    
    return stories;
}

// ===========================================
// فلترة القصص
// ===========================================
function initStoriesFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // إزالة النشاط من جميع الأزرار
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // إضافة النشاط للزر المختار
            this.classList.add('active');
            
            // تطبيق الفلترة
            const filter = this.getAttribute('data-filter');
            filterStories(filter);
        });
    });
}

function initStoriesGrid(stories) {
    window.allStories = stories;
    window.filteredStories = [...stories];
    window.currentStoriesPage = 1;
    window.storiesPerPage = 6;
}

function filterStories(filter) {
    if (filter === 'all') {
        window.filteredStories = [...window.allStories];
    } else {
        window.filteredStories = window.allStories.filter(story => {
            if (filter === 'recent') {
                const storyDate = new Date(story.marriageDate);
                const sixMonthsAgo = new Date();
                sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
                return storyDate > sixMonthsAgo;
            }
            return story.storyType === filter;
        });
    }
    
    window.currentStoriesPage = 1;
    displayStories();
    
    // تحديث عدد القصص المعروضة
    updateStoriesCount();
}

function updateStoriesCount() {
    // يمكن إضافة عداد للقصص إذا لزم الأمر
    console.log(`📊 عرض ${window.filteredStories.length} قصة`);
}

// ===========================================
// عرض القصص
// ===========================================
function displayStories() {
    const storiesGrid = document.getElementById('storiesGrid');
    if (!storiesGrid) return;
    
    const startIndex = (window.currentStoriesPage - 1) * window.storiesPerPage;
    const endIndex = startIndex + window.storiesPerPage;
    const pageStories = window.filteredStories.slice(startIndex, endIndex);
    
    storiesGrid.innerHTML = pageStories.map(story => createStoryCard(story)).join('');
    
    // إضافة مستمع الأحداث لزر تحميل المزيد
    const loadMoreBtn = document.getElementById('loadMoreStories');
    if (loadMoreBtn) {
        loadMoreBtn.style.display = window.filteredStories.length > endIndex ? 'block' : 'none';
        loadMoreBtn.onclick = loadMoreStories;
    }
}

function createStoryCard(story) {
    const marriageDateStr = story.marriageDate.toLocaleDateString('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const childrenText = story.hasChildren ? 
        `👶 لديهم ${story.childrenCount} أطفال` : 
        '👫 لا يزالون حديثي الزواج';
    
    return `
        <div class="story-card-large" data-id="${story.id}">
            <div class="story-header">
                <div class="story-couple">
                    <div class="couple-avatar">
                        <div class="avatar male">
                            <i class="fas fa-mars"></i>
                        </div>
                    </div>
                    <div class="couple-avatar" style="margin-right: -15px;">
                        <div class="avatar female">
                            <i class="fas fa-venus"></i>
                        </div>
                    </div>
                    <div class="couple-info">
                        <h4>${story.husband} & ${story.wife}</h4>
                        <p>${story.husbandAge} & ${story.wifeAge} سنة</p>
                    </div>
                </div>
                
                <div class="story-meta">
                    <div class="meta-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${story.location.city}، ${story.location.country} ${story.location.flag}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-calendar-alt"></i>
                        <span>${marriageDateStr}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-clock"></i>
                        <span>${story.marriageDuration} من التعارف</span>
                    </div>
                </div>
            </div>
            
            <div class="story-content">
                <div class="story-quote">
                    <p>"${story.quote}"</p>
                </div>
                
                <div class="story-details">
                    <div class="detail-row">
                        <span class="detail-label">قصة التعارف:</span>
                        <span class="detail-value">${story.details}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">الحالة الحالية:</span>
                        <span class="detail-value">${childrenText}</span>
                    </div>
                </div>
                
                <div class="story-tags">
                    ${story.tags.map(tag => `<span class="story-tag">${tag}</span>`).join('')}
                </div>
            </div>
        </div>
    `;
}

function loadMoreStories() {
    window.currentStoriesPage++;
    displayStories();
    
    // تمرير إلى أسفل الصفحة الجديدة
    setTimeout(() => {
        const storiesGrid = document.getElementById('storiesGrid');
        if (storiesGrid) {
            const lastStory = storiesGrid.lastElementChild;
            if (lastStory) {
                lastStory.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }
    }, 100);
}

// ===========================================
// دروس مستفادة (أكورديون)
// ===========================================
function initLessonsAccordion() {
    const lessons = [
        {
            title: "الدعاء والاستخارة قبل القرار",
            icon: "fas fa-pray",
            content: "جميع الأزواج أكدوا على أن الدعاء والاستخارة قبل اتخاذ قرار الزواج كان العامل الأهم في نجاح علاقتهم. قال أحد الأزواج: 'دعوت الله أن يختار لي الزوجة الصالحة، وطلبت منه أن ييسر الأمر إن كان خيراً لي'."
        },
        {
            title: "أولوية الدين والخلق",
            icon: "fas fa-mosque",
            content: "التوافق في الدين والخلق كان أهم معيار لجميع الأزواج الناجحين. إحدى الزوجات قالت: 'بحثت عن رجل يخاف الله قبل كل شيء، لأن من يخاف الله سيراعي حقوقي'."
        },
        {
            title: "الصبر وعدم الاستعجال",
            icon: "fas fa-hourglass-half",
            content: "المتوسط الزمني للتعارف قبل الزواج كان 3-6 أشهر. الأزواج أخذوا وقتهم في التعرف على بعضهم، والتأكد من التوافق، واستشارة أهل الخبرة."
        },
        {
            title: "الوضوح والصدق منذ البداية",
            icon: "fas fa-comment-alt-check",
            content: "الصدق في عرض النفس والتوقعات وفر الكثير من الوقت والمشاكل. قال زوج: 'كنت صادقاً في كل شيء عن نفسي، وعن توقعاتي من الزواج، وهذا جعل الثقة تبنى بيننا'."
        },
        {
            title: "مراعاة الضوابط الشرعية",
            icon: "fas fa-scale-balanced",
            content: "الالتزام بالضوابط الشرعية في النظر والمحادثة كان مصدر بركة في العلاقة. جميع الأزواج التزموا بحضور المحرم في اللقاءات، وتجنبوا الخلوة."
        },
        {
            title: "استشارة أهل العلم والخبرة",
            icon: "fas fa-user-friends",
            content: "الاستفادة من استشارات الفريق الشرعي للموقع ساعدت في فهم الحقوق والواجبات، وتجنب الكثير من الأخطاء الشائعة قبل الزواج."
        }
    ];
    
    const accordion = document.getElementById('tipsAccordion');
    if (!accordion) return;
    
    accordion.innerHTML = lessons.map((lesson, index) => `
        <div class="accordion-item">
            <div class="accordion-header" data-index="${index}">
                <h4><i class="${lesson.icon}"></i> ${lesson.title}</h4>
                <button class="accordion-toggle">
                    <i class="fas fa-chevron-down"></i>
                </button>
            </div>
            <div class="accordion-content">
                <p>${lesson.content}</p>
            </div>
        </div>
    `).join('');
    
    // إضافة مستمعات الأحداث
    document.querySelectorAll('.accordion-header').forEach(header => {
        header.addEventListener('click', function() {
            const index = this.getAttribute('data-index');
            toggleAccordion(index);
        });
    });
    
    // فتح أول عنصر
    setTimeout(() => {
        toggleAccordion(0);
    }, 500);
}

function toggleAccordion(index) {
    const content = document.querySelector(`.accordion-header[data-index="${index}"]`).nextElementSibling;
    const toggleIcon = document.querySelector(`.accordion-header[data-index="${index}"] .accordion-toggle i`);
    
    if (content.classList.contains('active')) {
        content.classList.remove('active');
        toggleIcon.classList.remove('fa-chevron-up');
        toggleIcon.classList.add('fa-chevron-down');
    } else {
        // إغلاق جميع العناصر الأخرى
        document.querySelectorAll('.accordion-content').forEach(item => {
            item.classList.remove('active');
        });
        
        document.querySelectorAll('.accordion-toggle i').forEach(icon => {
            icon.classList.remove('fa-chevron-up');
            icon.classList.add('fa-chevron-down');
        });
        
        // فتح العنصر المحدد
        content.classList.add('active');
        toggleIcon.classList.remove('fa-chevron-down');
        toggleIcon.classList.add('fa-chevron-up');
    }
}

// ===========================================
// أزرار المشاركة
// ===========================================
function initShareButtons() {
    const shareBtn = document.getElementById('shareMyStory');
    const contactBtn = document.getElementById('contactForStory');
    
    if (shareBtn) {
        shareBtn.addEventListener('click', showShareStoryForm);
    }
    
    if (contactBtn) {
        contactBtn.addEventListener('click', showContactForm);
    }
}

function showShareStoryForm() {
    const modal = document.createElement('div');
    modal.className = 'modal share-story-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3><i class="fas fa-pen"></i> شارك قصتك</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="share-form">
                    <div class="form-intro">
                        <p>شاركنا قصتك الملهمة لتنير الطريق للآخرين. نضمن خصوصيتك ولن ننشر أي معلومات شخصية دون موافقتك.</p>
                    </div>
                    
                    <div class="form-group">
                        <label for="storyTitle">عنوان القصة *</label>
                        <input type="text" id="storyTitle" placeholder="مثال: لقاء عبر المنصة وزواج مبارك" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="storyContent">محتوى القصة *</label>
                        <textarea id="storyContent" rows="8" placeholder="اكتب قصتك هنا... يمكنك التحدث عن:
• كيف تعرفتم على بعض؟
• ما الذي أعجبك في شريكك؟
• كيف كانت رحلة التعارف؟
• نصائحك للآخرين" required></textarea>
                        <small class="form-help">يرجى عدم ذكر أي معلومات شخصية (أسماء، أرقام هواتف، عناوين)</small>
                    </div>
                    
                    <div class="form-group">
                        <label for="permissionType">نوع الإذن بالنشر</label>
                        <select id="permissionType">
                            <option value="anonymous">نشر القصة بدون أسماء (مجهول)</option>
                            <option value="firstNames">نشر الأسماء الأولى فقط</option>
                            <option value="review">مراجعة القصة معي قبل النشر</option>
                        </select>
                    </div>
                    
                    <div class="form-agreement">
                        <div class="agreement-check">
                            <input type="checkbox" id="storyAgreement" required>
                            <label for="storyAgreement">
                                أوافق على أن قصتي صحيحة وحقيقية، وأتحمل المسؤولية الكاملة عن محتواها
                            </label>
                        </div>
                        
                        <div class="agreement-check">
                            <input type="checkbox" id="privacyAgreement" required>
                            <label for="privacyAgreement">
                                أوافق على سياسة الخصوصية، وأعلم أن فريق الموقع سيتواصل معي للتحقق من القصة
                            </label>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-outline" id="cancelStory">إلغاء</button>
                <button class="btn btn-primary" id="submitStory">
                    <i class="fas fa-paper-plane"></i> إرسال القصة
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    addModalStyles();
    
    // مستمعات الأحداث
    modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
    modal.querySelector('#cancelStory').addEventListener('click', () => modal.remove());
    modal.querySelector('#submitStory').addEventListener('click', () => submitStoryHandler(modal));
    
    // إغلاق عند النقر خارج المحتوى
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function showContactForm() {
    const modal = document.createElement('div');
    modal.className = 'modal contact-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3><i class="fas fa-headset"></i> تواصل مع فريق القصص</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="modal-body">
                <div class="contact-options">
                    <div class="contact-option">
                        <div class="option-icon">
                            <i class="fas fa-phone"></i>
                        </div>
                        <div class="option-content">
                            <h4>الاتصال الهاتفي</h4>
                            <p>اتصل بنا على الرقم التالي:</p>
                            <a href="tel:+966551234567" class="contact-link">+966 55 123 4567</a>
                            <p class="option-note">من الساعة 9 صباحاً حتى 5 مساءً (بتوقيت الرياض)</p>
                        </div>
                    </div>
                    
                    <div class="contact-option">
                        <div class="option-icon">
                            <i class="fas fa-envelope"></i>
                        </div>
                        <div class="option-content">
                            <h4>البريد الإلكتروني</h4>
                            <p>أرسل قصتك إلى:</p>
                            <a href="mailto:stories@zawaj-kareem.com" class="contact-link">stories@zawaj-kareem.com</a>
                            <p class="option-note">سيتم الرد خلال 48 ساعة عمل</p>
                        </div>
                    </div>
                    
                    <div class="contact-option">
                        <div class="option-icon">
                            <i class="fas fa-comments"></i>
                        </div>
                        <div class="option-content">
                            <h4>محادثة مباشرة</h4>
                            <p>تواصل مع مستشار القصص عبر الواتساب:</p>
                            <a href="https://wa.me/966551234567" class="contact-link" target="_blank">
                                <i class="fab fa-whatsapp"></i> ابدأ المحادثة
                            </a>
                            <p class="option-note">متاح من الأحد إلى الخميس</p>
                        </div>
                    </div>
                </div>
                
                <div class="contact-note">
                    <i class="fas fa-info-circle"></i>
                    <p>فريق القصص متخصص في جمع وتوثيق قصص الزواج الناجحة، مع الحفاظ الكامل على خصوصية الأزواج</p>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary" id="closeContact">تم</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    addModalStyles();
    
    // مستمعات الأحداث
    modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
    modal.querySelector('#closeContact').addEventListener('click', () => modal.remove());
    
    // إغلاق عند النقر خارج المحتوى
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function submitStoryHandler(modal) {
    const title = modal.querySelector('#storyTitle').value;
    const content = modal.querySelector('#storyContent').value;
    const permission = modal.querySelector('#permissionType').value;
    const agreement1 = modal.querySelector('#storyAgreement').checked;
    const agreement2 = modal.querySelector('#privacyAgreement').checked;
    
    if (!title.trim() || !content.trim()) {
        showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
        return;
    }
    
    if (content.length < 100) {
        showNotification('القصة قصيرة جداً، يرجى كتابة قصة مفصلة', 'error');
        return;
    }
    
    if (!agreement1 || !agreement2) {
        showNotification('يجب الموافقة على جميع الاتفاقيات', 'error');
        return;
    }
    
    // محاكاة إرسال القصة
    const submitBtn = modal.querySelector('#submitStory');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // في التطبيق الحقيقي، هنا طلب AJAX
        console.log('📤 إرسال قصة:', { title, content, permission });
        
        modal.remove();
        
        // عرض رسالة النجاح
        showStorySuccess();
        
    }, 2000);
}

function showStorySuccess() {
    const successModal = document.createElement('div');
    successModal.className = 'modal success-modal';
    successModal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3><i class="fas fa-check-circle"></i> تم استلام قصتك</h3>
            </div>
            <div class="modal-body">
                <div class="success-content">
                    <div class="success-icon">
                        <i class="fas fa-heart"></i>
                    </div>
                    <h4>شكراً لك على مشاركة قصتك</h4>
                    <p>تم استلام قصتك بنجاح وسيتم مراجعتها من قبل فريق القصص. سنتواصل معك خلال 3 أيام عمل.</p>
                    
                    <div class="success-details">
                        <div class="detail">
                            <i class="fas fa-clipboard-check"></i>
                            <div>
                                <strong>الخطوات التالية:</strong>
                                <ul>
                                    <li>مراجعة القصة من الفريق الشرعي</li>
                                    <li>التواصل معك للتحقق من التفاصيل</li>
                                    <li>طلب الإذن النهائي للنشر</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    
                    <div class="prayer-note">
                        <i class="fas fa-hands-praying"></i>
                        <p>نسأل الله أن يبارك في زواجك، وأن يجعل قصتك سبباً في هداية وتوفيق غيرك</p>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary" id="closeSuccess">تم</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(successModal);
    
    // مستمعات الأحداث
    successModal.querySelector('#closeSuccess').addEventListener('click', () => {
        successModal.remove();
    });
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
                z-index: 3000;
                padding: 20px;
            }
            
            .modal-content {
                background-color: white;
                border-radius: var(--radius-lg);
                max-width: 700px;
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
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .modal-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                color: var(--text-light);
                cursor: pointer;
                transition: var(--transition);
                width: 30px;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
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