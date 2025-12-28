// ============================================
// ナビゲーション制御
// ============================================
const navbar = document.getElementById('navbar');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

// スクロール時のナビゲーション処理
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// モバイルメニューのトグル
mobileMenuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // ハンバーガーアイコンのアニメーション
    const spans = mobileMenuToggle.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translateY(8px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translateY(-8px)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
    }
});

// メニューリンククリック時にモバイルメニューを閉じる
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = mobileMenuToggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
    });
});

// ============================================
// スムーズスクロール
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // 空のハッシュの場合は処理をスキップ
        if (href === '#') {
            e.preventDefault();
            return;
        }

        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            const navHeight = navbar.offsetHeight;
            const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
// Intersection Observer によるスクロールアニメーション
// ============================================
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observerCallback = (entries, observer) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // 遅延を追加してカスケード効果を作成
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100);

            // 一度表示されたら監視を停止（パフォーマンス向上）
            observer.unobserve(entry.target);
        }
    });
};

const observer = new IntersectionObserver(observerCallback, observerOptions);

// アニメーション対象の要素を監視
const animatedElements = document.querySelectorAll(
    '.feature-card, .service-section, .treatment-highlight, .screening-card, .other-treatment-card, .access-left, .access-right, .reservation-content'
);

animatedElements.forEach((el, index) => {
    // 初期状態を設定
    el.style.transitionDelay = `${index * 0.1}s`;
    observer.observe(el);
});

// ============================================
// ページ読み込み時のアニメーション
// ============================================
window.addEventListener('load', () => {
    // ヒーローセクションのアニメーション
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '1';
    }

    // 初期表示の要素にアニメーションを適用
    const initialElements = document.querySelectorAll('.hero-badge, .hero-title-main, .hero-title-sub, .hero-description, .hero-buttons, .hero-info');
    initialElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// ============================================
// スクロールインジケーターの制御
// ============================================
const scrollIndicator = document.querySelector('.scroll-indicator');
if (scrollIndicator) {
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollIndicator.style.opacity = '0';
            scrollIndicator.style.pointerEvents = 'none';
        } else {
            scrollIndicator.style.opacity = '1';
            scrollIndicator.style.pointerEvents = 'all';
        }
    });
}

// ============================================
// パフォーマンス最適化：Passive Event Listeners
// ============================================
const passiveSupported = (() => {
    let passive = false;
    try {
        const options = {
            get passive() {
                passive = true;
                return false;
            }
        };
        window.addEventListener('test', null, options);
        window.removeEventListener('test', null, options);
    } catch (err) {
        passive = false;
    }
    return passive;
})();

// スクロールイベントのパフォーマンス最適化
let ticking = false;
const scrollHandler = () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // スクロール処理
            ticking = false;
        });
        ticking = true;
    }
};

window.addEventListener('scroll', scrollHandler, passiveSupported ? { passive: true } : false);

// ============================================
// 電話番号リンクのトラッキング（オプション）
// ============================================
const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
phoneLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        // アナリティクスなどのトラッキングをここに追加可能
        console.log('Phone link clicked:', link.getAttribute('href'));
    });
});

// ============================================
// フォーム送信処理（将来の拡張用）
// ============================================
// WEB予約ボタンのクリックイベント
const reservationButtons = document.querySelectorAll('a[href="#reservation"]');
reservationButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // 実際の予約システムと連携する場合はここに処理を追加
        console.log('Reservation button clicked');
    });
});

// ============================================
// アクセシビリティ向上：キーボードナビゲーション
// ============================================
document.addEventListener('keydown', (e) => {
    // Escapeキーでモバイルメニューを閉じる
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const spans = mobileMenuToggle.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
    }
});

// ============================================
// デバッグ用：コンソールログ
// ============================================
console.log('🏥 エルーラクリニック ランディングページ');
console.log('✅ JavaScript loaded successfully');
console.log('📱 Responsive design: Active');
console.log('✨ Animations: Enabled');

// ============================================
// Service Worker登録（PWA化の準備、オプション）
// ============================================
if ('serviceWorker' in navigator) {
    // Service Workerがある場合は登録
    // navigator.serviceWorker.register('/sw.js')
    //     .then(registration => console.log('ServiceWorker registered'))
    //     .catch(err => console.log('ServiceWorker registration failed'));
}
