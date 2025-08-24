// انتظار تحميل المحتوى بالكامل قبل تشغيل السكربت
document.addEventListener('DOMContentLoaded', function () {
    // الحصول على جميع العناصر الرئيسية من صفحة HTML
    const ruleToggles = document.querySelectorAll('.rule-toggle');
    const searchInput = document.getElementById('searchInput');
    const ruleSections = document.querySelectorAll('.rule-section');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    const dividers = document.querySelectorAll('.glow-divider');
    const tabButtons = document.querySelectorAll('.tab-button');
    const contentSections = document.querySelectorAll('.content-section');

    // وظيفة للتبديل بين التبويبات (القوانين ومن نحن)
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // الحصول على اسم التبويب المستهدف من الخاصية data-tab
            const targetTab = button.dataset.tab;

            // إزالة حالة "active" من جميع أزرار التبويبات
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // إخفاء جميع أقسام المحتوى
            contentSections.forEach(section => section.classList.add('hidden'));

            // إظهار القسم المستهدف وإضافة حالة "active" للزر
            document.getElementById(`${targetTab}-section`).classList.remove('hidden');
            button.classList.add('active');

            // إعادة تعيين حالة أقسام القوانين عند التبديل إلى تبويب آخر
            if (targetTab !== 'rules') {
                searchInput.value = '';
                ruleSections.forEach(section => {
                    section.style.display = 'block';
                    section.classList.remove('active');
                });
                dividers.forEach(divider => divider.style.display = 'block');
            }
        });
    });

    // وظيفة لفتح/إغلاق الأقسام (القوانين) عند النقر
    ruleToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const section = toggle.parentElement;

            // إغلاق أي قسم آخر مفتوح قبل فتح القسم الحالي
            ruleSections.forEach(otherSection => {
                if (otherSection !== section) {
                    otherSection.classList.remove('active');
                }
            });

            // تبديل حالة "active" للقسم الحالي
            section.classList.toggle('active');
        });
    });

    // وظيفة لفلترة أقسام القوانين بناءً على مربع البحث
    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.trim().toLowerCase();

        // تكرار على جميع أقسام القوانين
        ruleSections.forEach((section, index) => {
            // الحصول على محتوى العنوان والنص للبحث
            const title = section.querySelector('h2').textContent.toLowerCase();
            const content = section.querySelector('.rule-content').textContent.toLowerCase();
            const isVisible = title.includes(searchTerm) || content.includes(searchTerm);

            // إظهار أو إخفاء القسم بناءً على نتيجة البحث
            section.style.display = isVisible ? 'block' : 'none';
            // إظهار أو إخفاء الفاصل بين الأقسام
            if (dividers[index]) {
                dividers[index].style.display = isVisible ? 'block' : 'none';
            }

            // فتح القسم تلقائياً إذا تم العثور على نتيجة بحث
            if (isVisible && searchTerm.length > 2) {
                section.classList.add('active');
            } else if (searchTerm.length === 0) {
                // إغلاق القسم إذا تم مسح مربع البحث
                section.classList.remove('active');
            }
        });
    });

    // وظيفة إظهار/إخفاء زر "العودة للأعلى" عند التمرير
    window.addEventListener('scroll', () => {
        // إظهار الزر إذا كان التمرير أكثر من 400 بكسل
        if (window.scrollY > 400) {
            scrollTopBtn.classList.remove('opacity-0', 'pointer-events-none');
        } else {
            // إخفاء الزر إذا كان التمرير أقل من 400 بكسل
            scrollTopBtn.classList.add('opacity-0', 'pointer-events-none');
        }
    });

    // وظيفة للعودة إلى أعلى الصفحة عند النقر على الزر
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth' // إضافة تأثير سلس للتمرير
        });
    });
});
