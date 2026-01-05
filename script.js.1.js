// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    // تعيين تاريخ اليوم كقيمة افتراضية
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('planDate').value = today;
    document.getElementById('diaryDate').value = today;
    
    // تحديث قيمة التقدم في المهارات
    const progressSlider = document.getElementById('skillProgress');
    const progressValue = document.getElementById('progressValue');
    progressSlider.addEventListener('input', function() {
        progressValue.textContent = this.value;
    });
    
    // تهيئة التنقل بين الأقسام
    initTabs();
    
    // تحميل البيانات المحفوظة
    loadPlans();
    loadSkills();
    loadDiaryEntries();
    
    // إضافة مستمعي الأحداث
    document.getElementById('savePlan').addEventListener('click', savePlan);
    document.getElementById('saveSkill').addEventListener('click', saveSkill);
    document.getElementById('saveDiary').addEventListener('click', saveDiary);
    
    // إضافة بعض المهارات الافتراضية في أول زيارة
    initDefaultSkills();
});

// وظيفة التنقل بين الأقسام
function initTabs() {
    const tabs = document.querySelectorAll('.tab');
    const sections = document.querySelectorAll('.section');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // إزالة النشاط من جميع الألسنة والأقسام
            tabs.forEach(t => t.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // إضافة النشاط للسان والقسم المحدد
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// وظيفة حفظ التخطيط
function savePlan() {
    const date = document.getElementById('planDate').value;
    const type = document.getElementById('planType').value;
    const content = document.getElementById('planContent').value.trim();
    
    if (!content) {
        showNotification('من فضلك اكتبي شيئًا في تخطيطك!');
        return;
    }
    
    // الحصول على التخطيطات الحالية
    const plans = JSON.parse(localStorage.getItem('personalPlannerPlans')) || [];
    
    // إضافة التخطيط الجديد
    const newPlan = {
        id: Date.now(),
        date: date,
        type: type,
        content: content,
        created: new Date().toISOString()
    };
    
    plans.unshift(newPlan); // إضافة في البداية
    localStorage.setItem('personalPlannerPlans', JSON.stringify(plans));
    
    // تحديث العرض
    loadPlans();
    
    // مسح الحقول
    document.getElementById('planContent').value = '';
    
    // إظهار إشعار
    showNotification('تم حفظ تخطيطك بنجاح! 💖');
}

// وظيفة تحميل التخطيطات
function loadPlans() {
    const plansList = document.getElementById('plansList');
    const plans = JSON.parse(localStorage.getItem('personalPlannerPlans')) || [];
    
    if (plans.length === 0) {
        plansList.innerHTML = '<p style="text-align: center; color: #888; padding: 40px;">لا توجد تخطيطات بعد. ابدئي بتخطيط يومك الآن! 🌸</p>';
        return;
    }
    
    let html = '';
    const typeNames = {
        'time': 'تنظيم الوقت',
        'goals': 'تحديد الأهداف',
        'stress': 'إدارة الضغط',
        'study': 'تنظيم الدراسة',
        'self': 'تطوير الذات'
    };
    
    plans.forEach(plan => {
        const dateObj = new Date(plan.date);
        const formattedDate = dateObj.toLocaleDateString('ar-SA', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        html += `
        <div class="planning-item">
            <div class="planning-content">
                <div class="planning-date">
                    <i class="far fa-calendar"></i> ${formattedDate} 
                    <span style="background-color: var(--light-color); padding: 3px 10px; border-radius: 20px; font-size: 0.9rem; margin-right: 10px;">
                        ${typeNames[plan.type] || plan.type}
                    </span>
                </div>
                <div class="planning-text">${plan.content}</div>
            </div>
            <button class="delete-btn" onclick="deletePlan(${plan.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
        `;
    });
    
    plansList.innerHTML = html;
}

// وظيفة حذف تخطيط
function deletePlan(id) {
    const plans = JSON.parse(localStorage.getItem('personalPlannerPlans')) || [];
    const filteredPlans = plans.filter(plan => plan.id !== id);
    localStorage.setItem('personalPlannerPlans', JSON.stringify(filteredPlans));
    loadPlans();
    showNotification('تم حذف التخطيط بنجاح');
}

// وظيفة حفظ المهارة
function saveSkill() {
    const skillSelect = document.getElementById('skillSelect');
    const skillType = skillSelect.value;
    const skillName = skillSelect.options[skillSelect.selectedIndex].text;
    const progress = document.getElementById('skillProgress').value;
    const notes = document.getElementById('skillNotes').value.trim();
    
    if (!notes) {
        showNotification('من فضلك اكتبي ملاحظات عن تقدمك في المهارة!');
        return;
    }
    
    // الحصول على المهارات الحالية
    const skills = JSON.parse(localStorage.getItem('personalPlannerSkills')) || [];
    
    // إضافة المهارة الجديدة
    const newSkill = {
        id: Date.now(),
        type: skillType,
        name: skillName,
        progress: progress,
        notes: notes,
        created: new Date().toISOString()
    };
    
    skills.unshift(newSkill);
    localStorage.setItem('personalPlannerSkills', JSON.stringify(skills));
    
    // تحديث العرض
    loadSkills();
    
    // مسح الحقول (حفظ الملاحظات فقط)
    document.getElementById('skillNotes').value = '';
    
    // إظهار إشعار
    showNotification('تم حفظ تقدمك في المهارة بنجاح! ✨');
}

// وظيفة تحميل المهارات
function loadSkills() {
    const skillsList = document.getElementById('skillsList');
    const skills = JSON.parse(localStorage.getItem('personalPlannerSkills')) || [];
    
    if (skills.length === 0) {
        skillsList.innerHTML = '<p style="text-align: center; color: #888; padding: 40px; grid-column: 1/-1;">لا توجد مهارات مسجلة بعد. ابدئي بتسجيل تقدمك في مهارة الآن! 🌟</p>';
        return;
    }
    
    let html = '';
    
    skills.forEach(skill => {
        const dateObj = new Date(skill.created);
        const formattedDate = dateObj.toLocaleDateString('ar-SA', {
            month: 'short',
            day: 'numeric'
        });
        
        // إنشاء شريط التقدم
        let progressBar = '';
        for (let i = 1; i <= 10; i++) {
            if (i <= skill.progress) {
                progressBar += '<i class="fas fa-circle" style="color: var(--secondary-color); margin: 0 2px;"></i>';
            } else {
                progressBar += '<i class="far fa-circle" style="color: #ddd; margin: 0 2px;"></i>';
            }
        }
        
        html += `
        <div class="skill-card">
            <div class="skill-title">
                <i class="fas fa-star"></i> ${skill.name}
                <span style="margin-right: auto; font-size: 0.9rem; color: #888;">${formattedDate}</span>
            </div>
            <div class="skill-desc">
                ${skill.notes}
            </div>
            <div>
                <div style="margin-bottom: 10px; font-size: 0.9rem; color: #666;">تقدمي في هذه المهارة:</div>
                <div style="font-size: 1.5rem; text-align: center; margin-bottom: 15px;">
                    ${progressBar}
                </div>
                <div style="text-align: center; font-weight: 600; color: var(--text-color);">
                    ${skill.progress}/10
                </div>
            </div>
            <button class="delete-btn" onclick="deleteSkill(${skill.id})" style="margin-top: 15px;">
                <i class="fas fa-trash"></i> حذف
            </button>
        </div>
        `;
    });
    
    skillsList.innerHTML = html;
}

// وظيفة حذف مهارة
function deleteSkill(id) {
    const skills = JSON.parse(localStorage.getItem('personalPlannerSkills')) || [];
    const filteredSkills = skills.filter(skill => skill.id !== id);
    localStorage.setItem('personalPlannerSkills', JSON.stringify(filteredSkills));
    loadSkills();
    showNotification('تم حذف المهارة بنجاح');
}

// وظيفة حفظ اليومية
function saveDiary() {
    const date = document.getElementById('diaryDate').value;
    const title = document.getElementById('diaryTitle').value.trim();
    const content = document.getElementById('diaryContent').value.trim();
    
    if (!content) {
        showNotification('من فضلك اكتبي شيئًا في يومياتك!');
        return;
    }
    
    // الحصول على اليوميات الحالية
    const entries = JSON.parse(localStorage.getItem('personalPlannerDiary')) || [];
    
    // إضافة اليومية الجديدة
    const newEntry = {
        id: Date.now(),
        date: date,
        title: title || 'بدون عنوان',
        content: content,
        created: new Date().toISOString()
    };
    
    entries.unshift(newEntry);
    localStorage.setItem('personalPlannerDiary', JSON.stringify(entries));
    
    // تحديث العرض
    loadDiaryEntries();
    
    // مسح الحقول
    document.getElementById('diaryTitle').value = '';
    document.getElementById('diaryContent').value = '';
    
    // إظهار إشعار
    showNotification('تم حفظ يومياتك بنجاح! 🤫</br>تذكرين، هذا مكانك الآمن الخاص جدًا');
}

// وظيفة تحميل اليوميات
function loadDiaryEntries() {
    const diaryEntries = document.getElementById('diaryEntries');
    const entries = JSON.parse(localStorage.getItem('personalPlannerDiary')) || [];
    
    if (entries.length === 0) {
        diaryEntries.innerHTML = '<p style="text-align: center; color: #888; padding: 40px;">لا توجد يوميات بعد. ابدئي بكتابة أول يومية لك الآن! 🌷</p>';
        return;
    }
    
    let html = '';
    
    entries.forEach(entry => {
        const dateObj = new Date(entry.date);
        const formattedDate = dateObj.toLocaleDateString('ar-SA', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        html += `
        <div class="diary-entry">
            <div class="entry-date">
                <i class="far fa-calendar"></i> ${formattedDate}
                ${entry.title !== 'بدون عنوان' ? `<strong> | ${entry.title}</strong>` : ''}
                <button class="delete-btn" onclick="deleteDiaryEntry(${entry.id})" style="float: left;">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
            <div class="entry-content">
                ${entry.content.replace(/\n/g, '<br>')}
            </div>
        </div>
        `;
    });
    
    diaryEntries.innerHTML = html;
}

// وظيفة حذف يومية
function deleteDiaryEntry(id) {
    if (!confirm('هل أنت متأكدة من حذف هذه اليومية؟ لا يمكن استعادتها.')) {
        return;
    }
    
    const entries = JSON.parse(localStorage.getItem('personalPlannerDiary')) || [];
    const filteredEntries = entries.filter(entry => entry.id !== id);
    localStorage.setItem('personalPlannerDiary', JSON.stringify(filteredEntries));
    loadDiaryEntries();
    showNotification('تم حذف اليومية بنجاح');
}

// وظيفة إظهار الإشعار
function showNotification(message) {
    const notification = document.getElementById('notification');
    const notificationText = document.getElementById('notificationText');
    
    notificationText.innerHTML = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// وظيفة تهيئة مهارات افتراضية في أول زيارة
function initDefaultSkills() {
    // التحقق مما إذا كانت هذه أول زيارة
    if (!localStorage.getItem('personalPlannerFirstVisit')) {
        // إضافة بعض المهارات الافتراضية
        const defaultSkills = [
            {
                id: 1,
                type: 'confidence',
                name: 'الثقة بالنفس',
                progress: '6',
                notes: 'الثقة بالنفس تبدأ بقبول الذات والتحدث بإيجابية مع النفس. خطتي هي ممارسة التأكيدات الإيجابية يوميًا.',
                created: new Date().toISOString()
            },
            {
                id: 2,
                type: 'time',
                name: 'مهارات تنظيم الوقت',
                progress: '7',
                notes: 'أحاول استخدام تقنية بومودورو (25 دقيقة عمل، 5 دقيقة راحة) لإدارة وقتي بشكل أفضل.',
                created: new Date().toISOString()
            },
            {
                id: 3,
                type: 'health',
                name: 'عادات صحية ونفسية',
                progress: '5',
                notes: 'أحاول ممارسة 10 دقائق من التمارين الخفيفة يوميًا وشرب 8 أكواب ماء.',
                created: new Date().toISOString()
            }
        ];
        
        localStorage.setItem('personalPlannerSkills', JSON.stringify(defaultSkills));
        localStorage.setItem('personalPlannerFirstVisit', 'true');
        
        // إعادة تحميل المهارات
        setTimeout(() => {
            loadSkills();
            showNotification('مرحبًا! أضفنا لكِ بعض المهارات لتبدئي رحلتك 🎀');
        }, 500);
    }
}