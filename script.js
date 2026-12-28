// ===========================
// Language Toggle
// ===========================
const japaneseTranslations = {
    navHome: 'ホーム',
    navAbout: 'プロフィール',
    navSkills: 'スキル',
    navInterests: '関心分野',
    navProjects: 'プロジェクト',
    navExperience: '経歴',
    navContact: 'お問い合わせ',
    heroGreeting: 'こんにちは、',
    heroSubtitle: 'AI・MLエンジニア | 営業・マーケティング | ソフトウェアシステム',
    heroDescription: '生成AI、機械学習、LLMの安全性評価、Human-in-the-loop運用、API駆動型アプリケーション、フルスタック開発、デジタルマーケティングを経験したAI・ソフトウェア専門家です。',
    heroWork: '実績を見る',
    heroResume: '履歴書をダウンロード',
    heroContact: '連絡する',
    aboutTitle: 'プロフィール',
    aboutOne: 'AIエンジニアリング、フルスタック開発、AI製品評価、デジタルマーケティング、営業を実践してきたAI・ソフトウェア専門家です。API駆動型アプリケーションや生成AI・機械学習ワークフローを構築し、技術製品の価値を効果的に伝えています。',
    aboutTwo: 'RAG・エージェント型AI、因果推論、マルチモーダル予測、産業安全監視、本番Webプラットフォームを開発しています。AIシステム、技術営業、デジタルトランスフォーメーション、品質重視のエンジニアリングに取り組めるクロスファンクショナルな実践経験があります。',
    aboutFocus: '分析的思考、品質保証、信頼性の高いAIシステムに注力しています。',
    statProjects: '主なプロジェクト',
    statRoles: '職務経験',
    statPublication: '研究論文',
    educationTitle: '学歴',
    locationTitle: '所在地・言語',
    skillsTitle: '技術スキル',
    interestsTitle: '関心分野',
    skillProgramming: 'プログラミング言語',
    skillWeb: 'Web技術',
    skillDatabases: 'データベース',
    skillSafety: 'AI安全性・評価',
    skillGenerative: '生成AI・自然言語処理',
    skillML: '機械学習・データ',
    skillCausal: '因果AI・クオンツファイナンス',
    skillCloud: 'データベース・クラウド・ツール',
    skillSales: '営業・マーケティング',
    skillSoft: 'ソフトスキル',
    projectsTitle: '主なプロジェクト',
    projectGuardian: '開発中のAI監視プラットフォームです。ライブCCTV映像を解析し、不審な行動、不正侵入、暴行、武器を伴う可能性のある脅威、強盗関連の事案を検出することを目指しています。事案を脅威または警告に分類し、リアルタイム通知とエスカレーションのワークフローをサポートします。',
    projectIntelliMaintain: '機械学習で産業設備の故障を予測し、センサー異常を検知する開発中の予知保全プラットフォームです。説明可能なAIを活用し、計画的な保守判断を支援します。',
    projectInPilot: '戦略立案、コンテンツ生成、ソーシャルメディア管理、広告推奨、パフォーマンス分析を提供するサブスクリプション型AIマーケティング・SaaSプラットフォームです。',
    projectSafeSight: 'PPE違反や職場の危険を検出し、視覚的な証拠と人による確認が必要な安全イベントを生成する産業安全監視プラットフォームです。',
    projectDigiCanteen: '複数店舗管理、決済確認、QRピックアップトークン、ロールベース管理、レポート機能を備えたモバイル向けデジタル事前注文プラットフォームです。',
    projectEcono: 'Double Machine Learningを用いて個人別の処置効果を推定し、予算制約の下でパーソナライズされた割引配分を最適化する因果AIプラットフォームです。',
    projectQuant: 'L2オーダーブックデータと金融ニュース感情を組み合わせ、Temporal Fusion Transformerを使用して短期的な市場動向を予測する定量ファイナンスプロトタイプです。',
    projectAgentic: 'LangGraphのWriter-Criticワークフローに、自動批評・再生成ガードレール、JWT認証、Dockerデプロイを組み込んだドキュメントレビューシステムです。',
    projectTutor: '会話メモリ、ベクトル検索アダプター、根拠のないプロンプトへのフォールバック処理を備えたコンテキスト対応チューターです。',
    projectCafe: 'メニュー閲覧、リアルタイムな注文同期、決済連携を備えたQRコードベースの注文プラットフォームです。',
    projectManufacturing: '在庫、バッチ処理、スタッフシフト、注文ワークフロー、ビジュアル分析を管理するポータルです。',
    projectVacci: '妊婦、母親、医療従事者向けに、文脈に応じたワクチン情報を提供するAI/ML搭載のRAGチャットボットです。Mistral、Gemma 2、LLaMA 2を回答精度、関連性、処理効率の観点から比較評価し、LLaMA 2は約81%の回答精度を達成しました。',
    experienceTitle: '職務経歴',
    expMercor1: 'マラヤーラム語のスクリプトとコードスイッチングを含むマルチターンプロンプトでLLMの安全性を検証',
    expMercor2: '有害コンテンツの失敗、セキュリティリスク、過剰拒否を含む応答ペアを評価',
    expMercor3: '論理的な失敗、応答の不整合、挙動の逸脱を簡潔な英語評価メモとして記録',
    expQA1: '構造化されたユーザー受入テストを通じてAI学習プラットフォームを検証し、コース生成ワークフローを確認',
    expQA2: 'AI生成出力を評価し、機能上の問題を記録して製品品質とリリース準備を支援',
    expQA3: '製品認知とデジタルマーケティングを支援するプロモーション動画、ポスター、マーケティングコンテンツを制作',
    expData1: 'Python/scikit-learnによる予測パイプラインを開発し、予測精度を28%向上',
    expData2: '100万件以上のデータに対してデータクリーニング、特徴量エンジニアリング、探索的データ分析を自動化し、特徴量抽出時間を30%削減',
    expData3: 'PyTorch/TensorFlowで予測モデルを構築し、MAEを18%削減',
    expData4: 'FastAPIとDockerにモデルを統合',
    expGen1: 'Python、RAG、埋め込み、LangChain、Hugging Face、PyTorchを使用したLLMワークフローを構築',
    expGen2: 'AIパイプラインの自動化に貢献',
    expAI1: 'HITLレビューを通じて米国のヘルスケアAIワークフローを支援し、1万件以上のモデル出力を監査',
    expAI2: 'データ検証と意図分類を実施し、学習データの精度向上に18%寄与',
    expAI3: '会話データセットのバイアス、ハルシネーション、アラインメント課題をレビュー',
    expFull1: 'React、Node.js/Express、Python、MySQLを使用したフルスタックアプリケーションを構築',
    expFull2: 'REST APIとChart.jsによる分析機能を設計',
    expFull3: 'データベースクエリと静的アセットの最適化により、ページ読み込み速度を25%改善',
    certificationsTitle: '資格・認定',
    certificatesVisit: '資格一覧を見る',
    researchTitle: '研究論文',
    activitiesTitle: '活動・趣味',
    activitiesInterests: '趣味：技術文献の学習・研究、サイクリング・スポーツ、音楽、ニュース、映画。',
    contactTitle: 'お問い合わせ',
    contactPhone: '電話',
    contactEmail: 'メール',
    contactLocation: '所在地',
    formName: 'お名前',
    formEmail: 'メールアドレス',
    formSubject: '件名',
    formMessage: 'メッセージ',
    formSend: '送信'
};

document.querySelectorAll('[data-i18n]').forEach(element => {
    element.dataset.enText = element.textContent.trim();
});

document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
    element.dataset.enPlaceholder = element.getAttribute('placeholder');
});

function applyLanguage(language) {
    const isJapanese = language === 'ja';
    document.documentElement.lang = isJapanese ? 'ja' : 'en';

    const resumeLink = document.querySelector('[data-resume-en][data-resume-ja]');
    if (resumeLink) {
        const resumeFile = isJapanese ? resumeLink.dataset.resumeJa : resumeLink.dataset.resumeEn;
        resumeLink.href = resumeFile;
        resumeLink.download = resumeFile;
    }

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.dataset.i18n;
        element.textContent = isJapanese && japaneseTranslations[key]
            ? japaneseTranslations[key]
            : element.dataset.enText;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        element.setAttribute(
            'placeholder',
            isJapanese && japaneseTranslations[key] ? japaneseTranslations[key] : element.dataset.enPlaceholder
        );
    });

    document.querySelectorAll('.language-option').forEach(button => {
        const active = button.dataset.language === language;
        button.classList.toggle('active', active);
        button.setAttribute('aria-pressed', String(active));
    });

    document.title = isJapanese
        ? 'Adarsh M K - AI・営業・マーケティング専門家'
        : 'Adarsh M K - AI, Sales & Marketing Professional';

    const description = document.querySelector('meta[name="description"]');
    if (description) {
        description.content = isJapanese
            ? 'Adarsh M K - AI・ML、営業、マーケティング、デジタル製品を専門とする専門家'
            : 'Adarsh M K - AI and ML engineer, sales and marketing professional, and digital product specialist.';
    }

    localStorage.setItem('portfolio-language', language);
}

document.querySelectorAll('.language-option').forEach(button => {
    button.addEventListener('click', () => applyLanguage(button.dataset.language));
});

applyLanguage(localStorage.getItem('portfolio-language') || 'en');

// ===========================
// Mobile Menu Toggle
// ===========================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.style.display = 'none';
        hamburger.classList.remove('active');
    });
});

// ===========================
// Smooth Scrolling
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ===========================
// Contact Form Handling
// ===========================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form values
        const name = this.querySelector('input[type="text"]').value;
        const email = this.querySelector('input[type="email"]').value;
        const subject = this.querySelectorAll('input[type="text"]')[1].value;
        const message = this.querySelector('textarea').value;

        // Validate form
        if (!name || !email || !message) {
            alert(document.documentElement.lang === 'ja'
                ? '必須項目をすべて入力してください'
                : 'Please fill in all required fields');
            return;
        }

        // Create mailto link
        const defaultSubject = document.documentElement.lang === 'ja'
            ? 'ポートフォリオへのお問い合わせ'
            : 'Portfolio Inquiry';
        const nameLabel = document.documentElement.lang === 'ja' ? 'お名前' : 'Name';
        const emailLabel = document.documentElement.lang === 'ja' ? 'メールアドレス' : 'Email';
        const mailtoLink = `mailto:mkadarsh0105@gmail.com?subject=${encodeURIComponent(subject || defaultSubject)}&body=${encodeURIComponent(`${nameLabel}: ${name}\n${emailLabel}: ${email}\n\n${message}`)}`;

        // Open mailto
        window.location.href = mailtoLink;

        // Reset form
        this.reset();
    });
}

// ===========================
// Scroll Animation
// ===========================
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                if (entry.target.classList.contains('section-reveal')) {
                    entry.target.classList.add('is-visible');
                } else {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('section:not(.hero)').forEach(section => {
        section.classList.add('section-reveal');
        observer.observe(section);
    });

    document.querySelectorAll('.project-card, .cert-card, .timeline-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===========================
// Active Navigation Link on Scroll
// ===========================
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ===========================
// Add active state styling
// ===========================
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: var(--primary-color);
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// ===========================
// Animate counters on scroll
// ===========================
const stats = document.querySelectorAll('.stat h3');

const animateCounter = (element) => {
    const target = parseInt(element.textContent);
    const increment = target / 50;
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + '+';
        }
    }, 30);
};

const statsObserver = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounter(entry.target);
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

stats.forEach(stat => statsObserver.observe(stat));

// ===========================
// Mobile menu responsive styles
// ===========================
const addMobileStyles = () => {
    const mobileStyle = document.createElement('style');
    mobileStyle.textContent = `
        @media (max-width: 768px) {
            .nav-menu {
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: var(--bg-white);
                flex-direction: column;
                gap: 1rem;
                padding: 1rem;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            }

            .hamburger.active span:nth-child(1) {
                transform: rotate(45deg) translate(10px, 10px);
            }

            .hamburger.active span:nth-child(2) {
                opacity: 0;
            }

            .hamburger.active span:nth-child(3) {
                transform: rotate(-45deg) translate(7px, -7px);
            }
        }
    `;
    document.head.appendChild(mobileStyle);
};

addMobileStyles();

// ===========================
// Debounce function for resize events
// ===========================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===========================
// Handle window resize
// ===========================
window.addEventListener('resize', debounce(() => {
    if (window.innerWidth > 768) {
        navMenu.style.display = 'flex';
        hamburger.classList.remove('active');
    } else {
        navMenu.style.display = 'none';
        hamburger.classList.remove('active');
    }
}, 250));

// ===========================
// Parallax effect on hero section
// ===========================
const hero = document.querySelector('.hero');
window.addEventListener('scroll', () => {
    if (hero) {
        const scrollPosition = window.pageYOffset;
        hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
    }
});

// ===========================
// Add loading animation
// ===========================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ===========================
// Scroll to top button (optional enhancement)
// ===========================
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.className = 'scroll-to-top';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 45px;
    height: 45px;
    border-radius: 50%;
    background: var(--primary-color);
    color: white;
    border: none;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    z-index: 999;
    transition: all 0.3s ease;
    box-shadow: 0 5px 15px rgba(99, 102, 241, 0.3);
`;

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = 'flex';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

scrollTopBtn.addEventListener('mouseover', () => {
    scrollTopBtn.style.background = 'var(--accent-color)';
});

scrollTopBtn.addEventListener('mouseout', () => {
    scrollTopBtn.style.background = 'var(--primary-color)';
});

// ===========================
// Add keyboard navigation support
// ===========================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.style.display === 'flex') {
        navMenu.style.display = 'none';
        hamburger.classList.remove('active');
    }
});

// ===========================
// Log to console for debugging
// ===========================
console.log('%cAdarsh M K\'s Portfolio', 'font-size: 20px; font-weight: bold; color: #6366f1;');
console.log('%cWelcome to my portfolio! Feel free to explore my projects and get in touch.', 'font-size: 14px; color: #64748b;');
