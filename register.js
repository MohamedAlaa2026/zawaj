/*
 * ملف JavaScript لصفحة التسجيل
 * يتضمن التحقق من البيانات وتسيير الخطوات
 */

document.addEventListener('DOMContentLoaded', function() {
    console.log('📝 صفحة التسجيل - زواج كريم');
    
    // تهيئة المتغيرات
    let currentStep = 1;
    let formData = {
        step1: {},
        step2: {},
        step3: {}
    };
    
    // تهيئة المكونات
    initStepNavigation();
    initPasswordToggle();
    initDocumentUpload();
    initFormValidation();
    updateStepDisplay();
    
    // تحميل تاريخ الميلاد الافتراضي
    setDefaultBirthDate();
});

// ===========================================
// تنقل الخطوات
// ===========================================
function initStepNavigation() {
    // الزر التالي للخطوة 1
    const nextStep1Btn = document.getElementById('nextStep1');
    if (nextStep1Btn) {
        nextStep1Btn.addEventListener('click', function() {
            if (validateStep1()) {
                saveStep1Data();
                goToStep(2);
            }
        });
    }
    
    // الزر السابق للخطوة 2
    const prevStep2Btn = document.getElementById('prevStep2');
    if (prevStep2Btn) {
        prevStep2Btn.addEventListener('click', function() {
            goToStep(1);
        });
    }
    
    // الزر التالي للخطوة 2
    const nextStep2Btn = document.getElementById('nextStep2');
    if (nextStep2Btn) {
        nextStep2Btn.addEventListener('click', function() {
            if (validateStep2()) {
                saveStep2Data();
                goToStep(3);
                updateRegistrationSummary();
            }
        });
    }
    
    // الزر السابق للخطوة 3
    const prevStep3Btn = document.getElementById('prevStep3');
    if (prevStep3Btn) {
        prevStep3Btn.addEventListener('click', function() {
            goToStep(2);
        });
    }
    
    // زر إرسال التسجيل
    const submitBtn = document.getElementById('submitRegistration');
    if (submitBtn) {
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            submitRegistration();
        });
    }
}

function goToStep(stepNumber) {
    // إخفاء جميع الخطوات
    document.querySelectorAll('.form-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // إظهار الخطوة المطلوبة
    const targetStep = document.getElementById(`step${stepNumber}`);
    if (targetStep) {
        targetStep.classList.add('active');
    }
    
    // تحديث خطوات التقدم
    updateStepProgress(stepNumber);
    
    // تحديث المتغير الحالي
    currentStep = stepNumber;
    
    // تمرير إلى أعلى النموذج
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateStepProgress(stepNumber) {
    // تحديث دائرة الخطوات
    document.querySelectorAll('.steps-progress .step').forEach((step, index) => {
        const stepElement = step;
        const stepIndex = index + 1;
        
        if (stepIndex < stepNumber) {
            stepElement.classList.add('completed');
            stepElement.classList.remove('active');
        } else if (stepIndex === stepNumber) {
            stepElement.classList.add('active');
            stepElement.classList.remove('completed');
        } else {
            stepElement.classList.remove('active', 'completed');
        }
    });
}

function updateStepDisplay() {
    // تحديث عرض الخطوة الحالية
    goToStep(currentStep);
}

// ===========================================
// التحقق من البيانات
// ===========================================
function initFormValidation() {
    // التحقق من كلمة المرور في الوقت الحقيقي
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    
    if (passwordInput && confirmPasswordInput) {
        confirmPasswordInput.addEventListener('input', function() {
            validatePasswordMatch();
        });
    }
    
    // التحقق من العمر
    const birthDateInput = document.getElementById('birthDate');
    if (birthDateInput) {
        birthDateInput.addEventListener('change', function() {
            validateAge();
        });
    }
}

function validateStep1() {
    const requiredFields = [
        'fullName', 'gender', 'birthDate', 'nationality',
        'country', 'city', 'email', 'phone', 'password', 'confirmPassword'
    ];
    
    let isValid = true;
    const errors = [];
    
    // التحقق من الحقول المطلوبة
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field) {
            if (!field.value.trim()) {
                isValid = false;
                showFieldError(field, 'هذا الحقل مطلوب');
                errors.push(`حقل ${fieldId} مطلوب`);
            } else {
                clearFieldError(field);
            }
        }
    });
    
    // التحقق من صحة البريد الإلكتروني
    const emailField = document.getElementById('email');
    if (emailField && emailField.value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailField.value)) {
            isValid = false;
            showFieldError(emailField, 'البريد الإلكتروني غير صالح');
            errors.push('بريد إلكتروني غير صالح');
        }
    }
    
    // التحقق من كلمة المرور
    if (!validatePassword()) {
        isValid = false;
        errors.push('كلمة المرور غير صالحة');
    }
    
    // التحقق من العمر
    if (!validateAge()) {
        isValid = false;
        errors.push('العمر غير مناسب');
    }
    
    // التحقق من الاتفاقيات
    const agreementCheck = document.getElementById('agreement');
    const shariaAgreementCheck = document.getElementById('shariaAgreement');
    
    if (!agreementCheck.checked) {
        isValid = false;
        errors.push('يجب الموافقة على الشروط والأحكام');
        showCheckboxError(agreementCheck);
    } else {
        clearCheckboxError(agreementCheck);
    }
    
    if (!shariaAgreementCheck.checked) {
        isValid = false;
        errors.push('يجب الإقرار بالبحث عن زواج شرعي');
        showCheckboxError(shariaAgreementCheck);
    } else {
        clearCheckboxError(shariaAgreementCheck);
    }
    
    if (!isValid) {
        showNotification('يوجد أخطاء في البيانات، يرجى التصحيح', 'error');
        console.log('أخطاء التحقق:', errors);
    }
    
    return isValid;
}

function validateStep2() {
    const requiredFields = [
        'religion', 'prayer', 'maritalStatus', 'education', 'job', 'about'
    ];
    
    let isValid = true;
    const errors = [];
    
    // التحقق من الحقول المطلوبة
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field && !field.value.trim()) {
            isValid = false;
            showFieldError(field, 'هذا الحقل مطلوب');
            errors.push(`حقل ${fieldId} مطلوب`);
        } else if (field) {
            clearFieldError(field);
        }
    });
    
    // التحقق من طول النبذة الشخصية
    const aboutField = document.getElementById('about');
    if (aboutField && aboutField.value) {
        if (aboutField.value.length < 50) {
            isValid = false;
            showFieldError(aboutField, 'يجب أن تكون النبذة الشخصية 50 حرفاً على الأقل');
            errors.push('نبذة شخصية قصيرة جداً');
        } else if (aboutField.value.length > 500) {
            showFieldError(aboutField, 'يجب ألا تتجاوز النبذة الشخصية 500 حرف');
            errors.push('نبذة شخصية طويلة جداً');
        }
    }
    
    if (!isValid) {
        showNotification('يوجد أخطاء في البيانات، يرجى التصحيح', 'error');
        console.log('أخطاء التحقق:', errors);
    }
    
    return isValid;
}

function validatePassword() {
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    let isValid = true;
    const errors = [];
    
    // التحقق من طول كلمة المرور
    if (password.length < 8) {
        isValid = false;
        errors.push('كلمة المرور يجب أن تكون 8 أحرف على الأقل');
    }
    
    // التحقق من وجود أحرف وأرقام
    if (!/[a-zA-Z]/.test(password) || !/\d/.test(password)) {
        isValid = false;
        errors.push('كلمة المرور يجب أن تحتوي على حروف وأرقام');
    }
    
    // التحقق من تطابق كلمتي المرور
    if (password !== confirmPassword) {
        isValid = false;
        errors.push('كلمتا المرور غير متطابقتين');
    }
    
    // عرض الأخطاء
    const passwordField = document.getElementById('password');
    const confirmField = document.getElementById('confirmPassword');
    
    if (!isValid) {
        showFieldError(passwordField, errors.join('، '));
        showFieldError(confirmField, '');
    } else {
        clearFieldError(passwordField);
        clearFieldError(confirmField);
    }
    
    return isValid;
}

function validatePasswordMatch() {
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (confirmPassword && password !== confirmPassword) {
        showFieldError(document.getElementById('confirmPassword'), 'كلمتا المرور غير متطابقتين');
        return false;
    } else {
        clearFieldError(document.getElementById('confirmPassword'));
        return true;
    }
}

function validateAge() {
    const birthDateInput = document.getElementById('birthDate');
    if (!birthDateInput.value) return true;
    
    const birthDate = new Date(birthDateInput.value);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    
    const minAge = 18;
    const maxAge = 80;
    
    if (age < minAge) {
        showFieldError(birthDateInput, `يجب أن يكون العمر ${minAge} سنة على الأقل`);
        return false;
    } else if (age > maxAge) {
        showFieldError(birthDateInput, `يجب أن يكون العمر أقل من ${maxAge} سنة`);
        return false;
    } else {
        clearFieldError(birthDateInput);
        return true;
    }
}

function showFieldError(field, message) {
    clearFieldError(field);
    
    field.style.borderColor = 'var(--warning-color)';
    field.style.boxShadow = '0 0 0 3px rgba(216, 67, 21, 0.1)';
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.color = 'var(--warning-color)';
    errorDiv.style.fontSize = '0.85rem';
    errorDiv.style.marginTop = '8px';
    
    field.parentNode.appendChild(errorDiv);
}

function clearFieldError(field) {
    field.style.borderColor = '';
    field.style.boxShadow = '';
    
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
}

function showCheckboxError(checkbox) {
    checkbox.parentNode.style.color = 'var(--warning-color)';
    checkbox.parentNode.style.fontWeight = '600';
}

function clearCheckboxError(checkbox) {
    checkbox.parentNode.style.color = '';
    checkbox.parentNode.style.fontWeight = '';
}

// ===========================================
// حفظ البيانات
// ===========================================
function saveStep1Data() {
    formData.step1 = {
        fullName: document.getElementById('fullName').value,
        gender: document.getElementById('gender').value,
        birthDate: document.getElementById('birthDate').value,
        nationality: document.getElementById('nationality').value,
        country: document.getElementById('country').value,
        city: document.getElementById('city').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value
    };
    
    console.log('💾 حفظ بيانات الخطوة 1:', formData.step1);
}

function saveStep2Data() {
    formData.step2 = {
        religion: document.getElementById('religion').value,
        prayer: document.getElementById('prayer').value,
        hijab: document.getElementById('hijab').value,
        quran: document.getElementById('quran').value,
        maritalStatus: document.getElementById('maritalStatus').value,
        children: document.getElementById('children').value,
        education: document.getElementById('education').value,
        job: document.getElementById('job').value,
        about: document.getElementById('about').value,
        partnerAge: document.getElementById('partnerAge').value,
        partnerEducation: document.getElementById('partnerEducation').value,
        partnerExpectations: document.getElementById('partnerExpectations').value
    };
    
    console.log('💾 حفظ بيانات الخطوة 2:', formData.step2);
}

// ===========================================
// تحديث ملخص التسجيل
// ===========================================
function updateRegistrationSummary() {
    const summaryGrid = document.getElementById('registrationSummary');
    if (!summaryGrid) return;
    
    const summaryData = {
        'الاسم الكامل': formData.step1.fullName,
        'الجنس': formData.step1.gender === 'male' ? 'ذكر' : 'أنثى',
        'العمر': calculateAge(formData.step1.birthDate),
        'الجنسية': getCountryName(formData.step1.nationality),
        'البلد': getCountryName(formData.step1.country),
        'المدينة': formData.step1.city,
        'المذهب': getReligionName(formData.step2.religion),
        'المحافظة على الصلاة': getPrayerName(formData.step2.prayer),
        'الحالة الاجتماعية': getMaritalStatusName(formData.step2.maritalStatus),
        'المستوى التعليمي': getEducationName(formData.step2.education),
        'الوظيفة': getJobName(formData.step2.job)
    };
    
    summaryGrid.innerHTML = Object.entries(summaryData).map(([key, value]) => `
        <div class="summary-item">
            <h5>${key}</h5>
            <p>${value || 'غير محدد'}</p>
        </div>
    `).join('');
}

function calculateAge(birthDate) {
    if (!birthDate) return 'غير محدد';
    
    const birth = new Date(birthDate);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    return `${age} سنة`;
}

function getCountryName(code) {
    const countries = {
        'sa': 'السعودية',
        'eg': 'مصر',
        'ae': 'الإمارات',
        'kw': 'الكويت',
        'qa': 'قطر',
        'other': 'أخرى'
    };
    return countries[code] || code;
}

function getReligionName(code) {
    const religions = {
        'sunni': 'سني',
        'shia': 'شيعي',
        'other': 'آخر'
    };
    return religions[code] || code;
}

function getPrayerName(code) {
    const prayers = {
        'always': 'دائماً في وقتها',
        'mostly': 'غالباً في وقتها',
        'sometimes': 'أحياناً',
        'learning': 'أتعلم الصلاة'
    };
    return prayers[code] || code;
}

function getMaritalStatusName(code) {
    const statuses = {
        'single': 'أعزب/عزباء',
        'divorced': 'مطلق/مطلقة',
        'widowed': 'أرمل/أرملة'
    };
    return statuses[code] || code;
}

function getEducationName(code) {
    const educations = {
        'phd': 'دكتوراه',
        'master': 'ماجستير',
        'bachelor': 'بكالوريوس',
        'diploma': 'دبلوم',
        'highschool': 'ثانوي',
        'other': 'أخرى'
    };
    return educations[code] || code;
}

function getJobName(code) {
    const jobs = {
        'government': 'موظف حكومي',
        'private': 'موظف خاص',
        'business': 'صاحب عمل',
        'student': 'طالب/طالبة',
        'not_working': 'لا أعمل',
        'other': 'أخرى'
    };
    return jobs[code] || code;
}

// ===========================================
// رفع المستندات
// ===========================================
function initDocumentUpload() {
    // مستند الهوية الوطنية
    const nationalIdInput = document.getElementById('nationalId');
    const nationalIdStatus = document.getElementById('nationalIdStatus');
    
    if (nationalIdInput && nationalIdStatus) {
        nationalIdInput.addEventListener('change', function(e) {
            handleDocumentUpload(e, nationalIdStatus, 'الهوية الوطنية');
        });
    }
    
    // الصورة الشخصية
    const personalPhotoInput = document.getElementById('personalPhoto');
    const personalPhotoStatus = document.getElementById('personalPhotoStatus');
    
    if (personalPhotoInput && personalPhotoStatus) {
        personalPhotoInput.addEventListener('change', function(e) {
            handleDocumentUpload(e, personalPhotoStatus, 'الصورة الشخصية');
        });
    }
    
    // الإقرار الشرعي
    const shariaStatementInput = document.getElementById('shariaStatement');
    if (shariaStatementInput) {
        shariaStatementInput.addEventListener('change', function(e) {
            handleDocumentUpload(e, null, 'الإقرار الشرعي');
        });
    }
}

function handleDocumentUpload(event, statusElement, documentName) {
    const file = event.target.files[0];
    if (!file) return;
    
    // التحقق من نوع الملف
    const validImageTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    const validFileTypes = [...validImageTypes, 'application/pdf'];
    
    if (!validFileTypes.includes(file.type)) {
        showNotification('نوع الملف غير مدعوم. يرجى رفع صورة أو ملف PDF', 'error');
        event.target.value = '';
        return;
    }
    
    // التحقق من حجم الملف (5MB كحد أقصى)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
        showNotification('حجم الملف كبير جداً. الحد الأقصى 5MB', 'error');
        event.target.value = '';
        return;
    }
    
    // عرض حالة الرفع
    if (statusElement) {
        statusElement.textContent = 'جاري الرفع...';
        statusElement.className = 'upload-status';
        
        // محاكاة عملية الرفع
        setTimeout(() => {
            statusElement.textContent = 'تم الرفع ✓';
            statusElement.classList.add('uploaded');
            
            // حفظ معلومات الملف
            formData.step3[documentName] = {
                name: file.name,
                size: formatFileSize(file.size),
                type: file.type,
                lastModified: new Date(file.lastModified).toLocaleDateString('ar-SA')
            };
            
            console.log(`📄 تم رفع ${documentName}:`, formData.step3[documentName]);
            showNotification(`تم رفع ${documentName} بنجاح`, 'success');
        }, 1500);
    } else {
        showNotification(`تم رفع ${documentName} بنجاح`, 'success');
    }
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// ===========================================
// إرسال التسجيل
// ===========================================
function submitRegistration() {
    // التحقق من الاتفاقيات النهائية
    const finalAgreement = document.getElementById('finalAgreement');
    const reviewAgreement = document.getElementById('reviewAgreement');
    const privacyAgreement = document.getElementById('privacyAgreement');
    
    if (!finalAgreement.checked || !reviewAgreement.checked || !privacyAgreement.checked) {
        showNotification('يجب الموافقة على جميع الإقرارات النهائية', 'error');
        return;
    }
    
    // التحقق من رفع المستندات المطلوبة
    const requiredDocuments = ['الهوية الوطنية', 'الصورة الشخصية'];
    const missingDocuments = requiredDocuments.filter(doc => !formData.step3[doc]);
    
    if (missingDocuments.length > 0) {
        showNotification(`يرجى رفع المستندات التالية: ${missingDocuments.join('، ')}`, 'error');
        return;
    }
    
    // جمع جميع البيانات
    const registrationData = {
        ...formData.step1,
        ...formData.step2,
        documents: formData.step3,
        registrationDate: new Date().toISOString(),
        registrationId: 'ZK-' + Date.now(),
        status: 'under_review'
    };
    
    console.log('📤 بيانات التسجيل النهائية:', registrationData);
    
    // محاكاة إرسال البيانات
    simulateRegistrationSubmission(registrationData);
}

function simulateRegistrationSubmission(data) {
    // عرض حالة التحميل
    const submitBtn = document.getElementById('submitRegistration');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
    submitBtn.disabled = true;
    
    // محاكاة طلب API
    setTimeout(() => {
        // في التطبيق الحقيقي، هنا يكون طلب AJAX إلى الخادم
        
        // عرض رسالة النجاح
        showRegistrationSuccess(data.registrationId);
        
        // إعادة تعيين الزر
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // إعادة تعيين النموذج
        resetRegistrationForm();
        
    }, 3000);
}

function showRegistrationSuccess(registrationId) {
    // إنشاء نافذة النجاح
    const successModal = document.createElement('div');
    successModal.className = 'success-modal';
    successModal.innerHTML = `
        <div class="success-content">
            <div class="success-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h3>تم إرسال طلب التسجيل بنجاح!</h3>
            <p>شكراً لك على ثقتك بمنصة زواج كريم. تم استلام طلب تسجيلك وسيتم مراجعته من قبل الفريق الشرعي.</p>
            
            <div class="registration-details">
                <div class="detail">
                    <i class="fas fa-hashtag"></i>
                    <div>
                        <strong>رقم الطلب</strong>
                        <p>${registrationId}</p>
                    </div>
                </div>
                <div class="detail">
                    <i class="fas fa-clock"></i>
                    <div>
                        <strong>مدة المراجعة</strong>
                        <p>24-48 ساعة</p>
                    </div>
                </div>
            </div>
            
            <div class="next-steps">
                <h4><i class="fas fa-list-check"></i> الخطوات التالية:</h4>
                <ul>
                    <li>سيقوم الفريق الشرعي بمراجعة ملفك</li>
                    <li>ستتلقى رسالة تأكيد على بريدك الإلكتروني</li>
                    <li>يمكنك متابعة حالة طلبك من خلال صفحتك الشخصية</li>
                </ul>
            </div>
            
            <div class="success-actions">
                <button class="btn btn-primary" id="goToHome">
                    <i class="fas fa-home"></i> العودة للرئيسية
                </button>
                <button class="btn btn-outline" id="trackApplication">
                    <i class="fas fa-eye"></i> متابعة الطلب
                </button>
            </div>
            
            <div class="prayer-note">
                <i class="fas fa-hands-praying"></i>
                <p>نسأل الله أن يوفقك للزواج الصالح، وأن يجعل هذا الموقع سبباً في سعادتك</p>
            </div>
        </div>
    `;
    
    document.body.appendChild(successModal);
    
    // إضافة الأنماط
    const style = document.createElement('style');
    style.textContent = `
        .success-modal {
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
            animation: fadeIn 0.3s ease;
        }
        
        .success-content {
            background-color: white;
            padding: 40px;
            border-radius: var(--radius-lg);
            max-width: 600px;
            width: 100%;
            animation: slideUp 0.3s ease;
            text-align: center;
        }
        
        .success-icon {
            font-size: 4rem;
            color: var(--success-color);
            margin-bottom: 20px;
        }
        
        .success-content h3 {
            color: var(--dark-color);
            margin-bottom: 15px;
        }
        
        .success-content > p {
            color: var(--text-light);
            margin-bottom: 30px;
            line-height: 1.6;
        }
        
        .registration-details {
            background-color: #f8f4e9;
            padding: 20px;
            border-radius: var(--radius-md);
            margin: 20px 0;
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 20px;
        }
        
        .detail {
            display: flex;
            align-items: center;
            gap: 15px;
        }
        
        .detail i {
            font-size: 1.5rem;
            color: var(--primary-color);
        }
        
        .detail strong {
            display: block;
            color: var(--dark-color);
            font-size: 0.9rem;
            margin-bottom: 5px;
        }
        
        .detail p {
            color: var(--text-color);
            font-weight: 600;
            margin-bottom: 0;
            font-size: 1.1rem;
        }
        
        .next-steps {
            text-align: right;
            margin: 25px 0;
            padding: 20px;
            background-color: #f0f7ff;
            border-radius: var(--radius-md);
            border-right: 4px solid var(--primary-color);
        }
        
        .next-steps h4 {
            color: var(--dark-color);
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 1.1rem;
        }
        
        .next-steps ul {
            list-style: none;
            padding: 0;
        }
        
        .next-steps li {
            color: var(--text-color);
            margin-bottom: 10px;
            padding-right: 20px;
            position: relative;
        }
        
        .next-steps li:before {
            content: '✓';
            position: absolute;
            right: 0;
            color: var(--success-color);
            font-weight: bold;
        }
        
        .success-actions {
            display: flex;
            gap: 15px;
            margin: 30px 0;
            justify-content: center;
        }
        
        .prayer-note {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 15px;
            padding: 20px;
            background: linear-gradient(135deg, rgba(139, 69, 19, 0.05), rgba(212, 167, 106, 0.05));
            border-radius: var(--radius-md);
        }
        
        .prayer-note i {
            font-size: 2rem;
            color: var(--primary-color);
        }
        
        .prayer-note p {
            color: var(--dark-color);
            font-style: italic;
            margin-bottom: 0;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        @keyframes slideUp {
            from { transform: translateY(50px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    // إضافة مستمعات الأحداث للأزرار
    successModal.querySelector('#goToHome').addEventListener('click', function() {
        window.location.href = 'index.html';
    });
    
    successModal.querySelector('#trackApplication').addEventListener('click', function() {
        window.location.href = 'track.html?id=' + registrationId;
    });
    
    // إغلاق عند النقر خارج المحتوى
    successModal.addEventListener('click', function(e) {
        if (e.target === successModal) {
            successModal.remove();
            style.remove();
        }
    });
}

function resetRegistrationForm() {
    // إعادة تعيين جميع النماذج
    document.querySelectorAll('form').forEach(form => form.reset());
    
    // إعادة تعيين خطوات التقدم
    document.querySelectorAll('.steps-progress .step').forEach(step => {
        step.classList.remove('active', 'completed');
    });
    
    // العودة للخطوة الأولى
    currentStep = 1;
    formData = { step1: {}, step2: {}, step3: {} };
    updateStepDisplay();
    
    // إعادة تعيين حالة رفع المستندات
    document.querySelectorAll('.upload-status').forEach(status => {
        status.textContent = 'لم يتم الرفع';
        status.className = 'upload-status';
    });
}

// ===========================================
// وظائف مساعدة
// ===========================================
function initPasswordToggle() {
    document.querySelectorAll('.toggle-password').forEach(button => {
        button.addEventListener('click', function() {
            const input = this.parentNode.querySelector('input');
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
            }
        });
    });
}

function setDefaultBirthDate() {
    const birthDateInput = document.getElementById('birthDate');
    if (birthDateInput) {
        // تعيين تاريخ ميلاد يكون عمره 25 سنة (كمثال)
        const defaultDate = new Date();
        defaultDate.setFullYear(defaultDate.getFullYear() - 25);
        birthDateInput.valueAsDate = defaultDate;
    }
}

function showNotification(message, type = 'info') {
    // استخدام الدالة من main.js إذا كانت موجودة
    if (typeof window.showNotification === 'function') {
        window.showNotification(message, type);
    } else {
        // بديل بسيط
        alert(message);
    }
}