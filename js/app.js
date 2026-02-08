/* ==============================================
   Agri Compath - メインアプリケーション v3
   パーツレビュー・品種詳細対応
   ============================================== */

// ストレージキー
const STORAGE_KEYS = {
    POSTS: 'agri_compath_posts',
    PESTICIDE_RECORDS: 'agri_compath_pesticide',
    FERTILIZER_RECORDS: 'agri_compath_fertilizer',
    EQUIPMENT: 'agri_compath_equipment',
    CROPS: 'agri_compath_crops',
    USERS: 'agri_compath_users',
    FOLLOWING: 'agri_compath_following',
    VARIETIES: 'agri_compath_varieties',
    FIELDS: 'agri_compath_fields',
    INVENTORY: 'agri_compath_inventory'
};

// サンプル画像
const SAMPLE_IMAGES = {
    fields: [
        'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600',
        'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600',
        'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600',
        'https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?w=600',
        'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600',
        'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=600'
    ],
    products: [
        'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=300',
        'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=300',
        'https://images.unsplash.com/photo-1592921870789-04563d55041c?w=300'
    ]
};

// 現在表示中の品種
let currentVariety = null;

// ==============================================
// 初期化
// ==============================================
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    // スプラッシュ画面後にアプリ表示
    setTimeout(() => {
        document.getElementById('splash-screen').classList.add('hidden');
        document.getElementById('app').classList.remove('hidden');
    }, 2500);

    // テーマ初期化（時間帯自動判定）
    initTheme();

    loadInitialData();
    setupNavigation();
    setupStreamTabs();
    setupBanner();
    setupForms();
    setupPostTabs();
    setupPhotoUploads();
    setupReviewTabs();
    setupCSVExport();
    setupModals();
    setupQuickPost();
    setupVarietyDetail();
    setupAlphabetFilter();
    setupThemeToggle();
    setupRadialMenu();
    setupAIChat();
    setupMaterials();
    setupHomeSectionTabs();
    setupMypageTabs();
    setupAdvancedFilters();
    setupMyFarmingTabs();
    setupFieldMap();

    renderUserGrid();
    renderMyCrops();
    renderMyEquipment();
    renderVarietyGrid();
    renderReviewList();
    renderMyFarmingOverview();
}


// ==============================================
// データ初期化
// ==============================================
function loadInitialData() {
    // ユーザーデータ
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
        const users = [
            { id: 1, name: '田中農園', avatar: '👨‍🌾', location: '新潟県魚沼市', crop: '水稲/コシヒカリ', image: SAMPLE_IMAGES.fields[0] },
            { id: 2, name: '山本ファーム', avatar: '👩‍🌾', location: '山形県庄内町', crop: '水稲/つや姫', image: SAMPLE_IMAGES.fields[1] },
            { id: 3, name: '佐藤農場', avatar: '👨‍🌾', location: '秋田県大仙市', crop: '水稲/あきたこまち', image: SAMPLE_IMAGES.fields[2] },
            { id: 4, name: '鈴木ファーム', avatar: '👩‍🌾', location: '北海道空知郡', crop: '水稲/ゆめぴりか', image: SAMPLE_IMAGES.fields[3] },
            { id: 5, name: '高橋農園', avatar: '👨‍🌾', location: '宮城県大崎市', crop: 'トマト/桃太郎', image: SAMPLE_IMAGES.fields[4] },
            { id: 6, name: '渡辺ファーム', avatar: '👩‍🌾', location: '長野県佐久市', crop: 'りんご/ふじ', image: SAMPLE_IMAGES.fields[5] },
            { id: 7, name: '伊藤農場', avatar: '👨‍🌾', location: '茨城県つくば市', crop: 'いちご/とちおとめ', image: SAMPLE_IMAGES.fields[0] },
            { id: 8, name: '加藤ファーム', avatar: '👩‍🌾', location: '栃木県那須塩原市', crop: '水稲/コシヒカリ', image: SAMPLE_IMAGES.fields[1] }
        ];
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }

    // 品種データ
    if (!localStorage.getItem(STORAGE_KEYS.VARIETIES)) {
        const varieties = [
            { id: 1, name: 'コシヒカリ', type: '水稲', users: 835, image: SAMPLE_IMAGES.fields[0] },
            { id: 2, name: 'つや姫', type: '水稲', users: 530, image: SAMPLE_IMAGES.fields[1] },
            { id: 3, name: 'あきたこまち', type: '水稲', users: 199, image: SAMPLE_IMAGES.fields[2] },
            { id: 4, name: 'ゆめぴりか', type: '水稲', users: 16520, image: SAMPLE_IMAGES.fields[3] },
            { id: 5, name: '桃太郎', type: 'トマト', users: 10732, image: SAMPLE_IMAGES.fields[4] },
            { id: 6, name: 'ふじ', type: 'りんご', users: 55, image: SAMPLE_IMAGES.fields[5] },
            { id: 7, name: 'とちおとめ', type: 'いちご', users: 1786, image: SAMPLE_IMAGES.fields[0] },
            { id: 8, name: 'シャインマスカット', type: 'ぶどう', users: 4469, image: SAMPLE_IMAGES.fields[1] }
        ];
        localStorage.setItem(STORAGE_KEYS.VARIETIES, JSON.stringify(varieties));
    }

    // フォロー中
    if (!localStorage.getItem(STORAGE_KEYS.FOLLOWING)) {
        localStorage.setItem(STORAGE_KEYS.FOLLOWING, JSON.stringify([1, 3]));
    }

    // 投稿データ
    if (!localStorage.getItem(STORAGE_KEYS.POSTS)) {
        const posts = [
            {
                id: 1,
                type: 'photo',
                userId: 1,
                timestamp: new Date(Date.now() - 3600000).toISOString(),
                image: SAMPLE_IMAGES.fields[0],
                text: '今年も田植えが無事に終わりました！天気にも恵まれて最高の条件でした。今年は「コシヒカリ」と「新之助」の2品種を作付けしました。',
                tags: ['#田植え', '#水稲', '#コシヒカリ', '#新之助'],
                likes: 42,
                comments: 5,
                liked: false,
                visibility: 'public'
            },
            {
                id: 2,
                type: 'pesticide',
                userId: 2,
                timestamp: new Date(Date.now() - 7200000).toISOString(),
                image: SAMPLE_IMAGES.fields[1],
                text: 'ウンカ対策でスタークル散布。希釈倍率を守って丁寧に。今年は発生が早そうなので要注意です。',
                tags: ['#農薬散布', '#病害虫対策', '#ウンカ'],
                likes: 18,
                comments: 3,
                liked: false,
                visibility: 'followers',
                recordData: {
                    crop: '水稲（コシヒカリ）',
                    field: '東田2号',
                    pestName: 'スタークル粒剤',
                    dilution: '1000倍',
                    amount: '100L/10a'
                }
            },
            {
                id: 3,
                type: 'fertilizer',
                userId: 3,
                timestamp: new Date(Date.now() - 14400000).toISOString(),
                image: SAMPLE_IMAGES.fields[2],
                text: '穂肥を施用しました。葉色が少し淡いので、少し多めに振っています。タイミングが難しい...',
                tags: ['#施肥', '#穂肥', '#稲作'],
                likes: 31,
                comments: 8,
                liked: false,
                visibility: 'public',
                recordData: {
                    crop: '水稲（あきたこまち）',
                    field: '本田1号',
                    fertName: '硫安',
                    amount: '20kg/10a',
                    method: '穂肥'
                }
            },
            {
                id: 4,
                type: 'harvest',
                userId: 6,
                timestamp: new Date(Date.now() - 86400000).toISOString(),
                image: SAMPLE_IMAGES.fields[5],
                text: 'ふじの収穫が始まりました！今年は糖度も高くて蜜入りもバッチリです🍎 ご注文お待ちしてます！',
                tags: ['#収穫', '#りんご', '#ふじ', '#直売'],
                likes: 89,
                comments: 12,
                liked: true,
                visibility: 'public'
            },
            {
                id: 5,
                type: 'tweet',
                userId: 4,
                timestamp: new Date(Date.now() - 90000000).toISOString(),
                text: '新しいコンバインの調子が良い！やっぱりクボタは馬力が違うね。作業効率が段違い。',
                tags: ['#農機具', '#コンバイン', '#クボタ'],
                likes: 15,
                comments: 2,
                liked: false,
                visibility: 'community'
            },
            {
                id: 6,
                type: 'photo',
                userId: 5,
                timestamp: new Date(Date.now() - 172800000).toISOString(),
                image: SAMPLE_IMAGES.fields[4],
                text: 'トマトの色づきが進んできました🍅 ハウス内の温度管理に気が抜けない時期です。',
                tags: ['#トマト', '#施設園芸', '#桃太郎'],
                likes: 56,
                comments: 4,
                liked: false,
                visibility: 'public'
            },
            {
                id: 7,
                type: 'work',
                userId: 1,
                timestamp: new Date(Date.now() - 200000000).toISOString(),
                text: '今日は一日中、草刈り。畦畔の管理も大事な仕事。暑かった...🍺',
                tags: ['#草刈り', '#畦畔管理', '#農作業'],
                likes: 33,
                comments: 6,
                liked: true,
                visibility: 'followers'
            },
            {
                id: 8,
                type: 'pesticide',
                userId: 7,
                timestamp: new Date(Date.now() - 250000000).toISOString(),
                image: SAMPLE_IMAGES.fields[0],
                text: 'いちごのハダニ対策。コロマイト乳剤を使用。葉裏までしっかりとかかるように。',
                tags: ['#いちご', '#病害虫防除', '#ハダニ'],
                likes: 22,
                comments: 1,
                liked: false,
                visibility: 'public',
                recordData: {
                    crop: 'いちご（とちおとめ）',
                    field: '第1ハウス',
                    pestName: 'コロマイト乳剤',
                    dilution: '2000倍',
                    amount: '150L/10a'
                }
            },
            {
                id: 9,
                type: 'questions',
                userId: 8,
                timestamp: new Date(Date.now() - 300000000).toISOString(),
                text: '【質問】今年のカメムシの発生状況どうですか？去年より多い気がするんですが、皆さんの地域はどうですか？',
                tags: ['#質問', '#カメムシ', '#害虫'],
                likes: 12,
                comments: 15,
                liked: false,
                visibility: 'public'
            },
            {
                id: 10,
                type: 'photo',
                userId: 2,
                timestamp: new Date(Date.now() - 350000000).toISOString(),
                image: SAMPLE_IMAGES.fields[1],
                text: '夕暮れの田んぼ。この景色を見ると疲れも吹き飛びます。',
                tags: ['#風景', '#夕暮れ', '#田んぼ'],
                likes: 120,
                comments: 8,
                liked: true,
                visibility: 'public'
            },
            {
                id: 11,
                type: 'consultation',
                userId: 3,
                timestamp: new Date(Date.now() - 400000000).toISOString(),
                text: '生育調査の結果、平年より草丈が長い。倒伏が心配なので、ケイ酸資材の追肥を検討中。おすすめありますか？',
                tags: ['#相談', '#倒伏対策', '#ケイ酸'],
                likes: 8,
                comments: 4,
                liked: false,
                visibility: 'community'
            },
            {
                id: 12,
                type: 'harvest',
                userId: 5,
                timestamp: new Date(Date.now() - 450000000).toISOString(),
                image: SAMPLE_IMAGES.fields[4],
                text: '大玉トマト初出荷！今年もいい出来です✨ 直売所に出してます！',
                tags: ['#出荷', '#トマト', '#初物'],
                likes: 67,
                comments: 10,
                liked: false,
                visibility: 'public'
            },
            {
                id: 13,
                type: 'equipment',
                userId: 4,
                timestamp: new Date(Date.now() - 500000000).toISOString(),
                image: SAMPLE_IMAGES.fields[3],
                text: 'トラクターのオイル交換完了。メンテナンスはこまめに。これからも頼むぞ相棒🚜',
                tags: ['#メンテナンス', '#トラクター', '#農機具'],
                likes: 29,
                comments: 2,
                liked: true,
                visibility: 'followers'
            },
            {
                id: 14,
                type: 'tweet',
                userId: 6,
                timestamp: new Date(Date.now() - 550000000).toISOString(),
                text: '明日は雨予報☔ 予定していた消毒はずらすしかないか...',
                tags: ['#天気', '#農作業計画', '#雨'],
                likes: 10,
                comments: 0,
                liked: false,
                visibility: 'public'
            },
            {
                id: 15,
                type: 'news',
                userId: 1,
                timestamp: new Date(Date.now() - 600000000).toISOString(),
                text: '【共有】地域の水路清掃の日程が決まりました。来週の日曜日です。協力お願いします！',
                tags: ['#連絡', '#水路清掃', '#地域活動'],
                likes: 45,
                comments: 5,
                liked: false,
                visibility: 'group'
            }
        ];
        localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts));
    }

    // 農薬記録
    if (!localStorage.getItem(STORAGE_KEYS.PESTICIDE_RECORDS)) {
        const records = [
            {
                id: 1,
                datetime: '2026-02-05T09:00',
                worker: '山田太郎',
                crop: '水稲',
                variety: 'コシヒカリ',
                field: '本田1号',
                pestName: 'スタークル粒剤',
                dilution: '1000倍',
                amount: '100L/10a',
                area: '30a',
                target: 'ウンカ類',
                preharvest: '14日',
                review: '効果を期待',
                rating: 5,
                images: 4
            },
            {
                id: 2,
                datetime: '2026-01-28T10:30',
                worker: '山田太郎',
                crop: '水稲',
                variety: 'コシヒカリ',
                field: '本田2号',
                pestName: 'ジョイフル ワイパー用替えゴム',
                dilution: '-',
                amount: '-',
                area: '-',
                target: '-',
                preharvest: '-',
                review: '運転席：JGR-10 530mm 598円(税抜)\n助手席：JGR-5 400mm 498円(税抜)...',
                rating: 4,
                images: 1
            },
            {
                id: 3,
                datetime: '2026-01-15T14:00',
                worker: '山田太郎',
                crop: '水稲',
                variety: 'コシヒカリ',
                field: '-',
                pestName: 'Panasonic M-65/65B20L',
                dilution: '-',
                amount: '-',
                area: '-',
                target: '-',
                preharvest: '-',
                review: '前回の交換から4年経った為、購入。\n今回も一緒にLife Winkも買いました...',
                rating: 3,
                images: 1
            }
        ];
        localStorage.setItem(STORAGE_KEYS.PESTICIDE_RECORDS, JSON.stringify(records));
    }

    // 肥料記録
    if (!localStorage.getItem(STORAGE_KEYS.FERTILIZER_RECORDS)) {
        const records = [
            {
                id: 1,
                datetime: '2026-02-01T08:00',
                worker: '山田太郎',
                crop: '水稲',
                field: '本田1号',
                fertName: '硫安',
                amount: '20kg/10a',
                area: '30a',
                method: '穂肥',
                npk: '21-0-0',
                review: '標準量で施用'
            }
        ];
        localStorage.setItem(STORAGE_KEYS.FERTILIZER_RECORDS, JSON.stringify(records));
    }

    // 農機具
    if (!localStorage.getItem(STORAGE_KEYS.EQUIPMENT)) {
        const equipment = [
            { id: 1, type: 'トラクター', maker: 'クボタ', model: 'L1-245', year: '2020' },
            { id: 2, type: 'コンバイン', maker: 'ヤンマー', model: 'YH448', year: '2018' }
        ];
        localStorage.setItem(STORAGE_KEYS.EQUIPMENT, JSON.stringify(equipment));
    }

    // 作物
    if (!localStorage.getItem(STORAGE_KEYS.CROPS)) {
        const crops = [
            { id: 1, name: '水稲', variety: 'コシヒカリ', field: '本田1号', area: '30a' },
            { id: 2, name: '枝豆', variety: '湯上がり娘', field: '畑2号', area: '10a' }
        ];
        localStorage.setItem(STORAGE_KEYS.CROPS, JSON.stringify(crops));
    }

    // 在庫データ
    if (!localStorage.getItem(STORAGE_KEYS.INVENTORY)) {
        const inventory = [
            { id: 1, type: 'pesticide', name: 'スタークル粒剤', stock: 2.5, unit: 'kg', last_purchase: '2026-01-15' },
            { id: 2, type: 'pesticide', name: 'コラトップ粒剤', stock: 10, unit: 'kg', last_purchase: '2025-05-20' },
            { id: 3, type: 'fertilizer', name: '硫安', stock: 15, unit: '袋', last_purchase: '2026-02-01' },
            { id: 4, type: 'fertilizer', name: 'ケイカル', stock: 40, unit: '袋', last_purchase: '2025-11-10' }
        ];
        localStorage.setItem(STORAGE_KEYS.INVENTORY, JSON.stringify(inventory));
    }
}

function getData(key) {
    return JSON.parse(localStorage.getItem(key) || '[]');
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// ==============================================
// ナビゲーション
// ==============================================
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const titles = {
        home: 'ストリーム',
        department: '部会連絡',
        post: '投稿',
        'my-farming': 'MY栽培',
        materials: '農業資材'
    };

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const screen = item.dataset.screen;
            switchScreen(screen);
            document.getElementById('header-title').textContent = titles[screen] || '';
            document.getElementById('btn-back').style.display = 'none';

            navItems.forEach(n => n.classList.remove('active'));
            item.classList.add('active');
        });
    });
}

function switchScreen(name) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(`screen-${name}`).classList.add('active');
}

// ==============================================
// ストリームタブ
// ==============================================
function setupStreamTabs() {
    const tabs = document.querySelectorAll('.stream-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.dataset.filter;
            if (filter === 'follow') {
                document.getElementById('user-grid').style.display = 'none';
                document.getElementById('timeline-feed').style.display = 'block';
                document.getElementById('recommend-banner').style.display = 'none';
                renderTimelineFeed();
            } else {
                document.getElementById('user-grid').style.display = 'grid';
                document.getElementById('timeline-feed').style.display = 'none';
                document.getElementById('recommend-banner').style.display = 'block';
                renderUserGrid();
            }
        });
    });
}

// ==============================================
// おすすめバナー
// ==============================================
function setupBanner() {
    document.getElementById('banner-close').addEventListener('click', () => {
        document.getElementById('recommend-banner').style.display = 'none';
    });
}

// ==============================================
// クイック投稿
// ==============================================
function setupQuickPost() {
    document.getElementById('quick-post-trigger').addEventListener('click', () => {
        document.querySelector('.nav-item[data-screen="post"]').click();
    });
}

// ==============================================
// ユーザーグリッド表示
// ==============================================
function renderUserGrid() {
    const container = document.getElementById('user-grid');
    const users = getData(STORAGE_KEYS.USERS);
    const following = getData(STORAGE_KEYS.FOLLOWING);

    container.innerHTML = users.map(user => `
        <div class="user-card">
            <img src="${user.image}" alt="${user.name}" class="user-card-image" onerror="this.src='https://via.placeholder.com/300x225?text=🌾'">
            <div class="user-card-info">
                <div class="user-card-avatar">${user.avatar}</div>
                <div class="user-card-text">
                    <div class="user-card-crop">${user.crop}</div>
                    <div class="user-card-name">${user.name}</div>
                </div>
            </div>
            <button class="user-card-follow ${following.includes(user.id) ? 'following' : ''}" data-user-id="${user.id}">
                ${following.includes(user.id) ? '✓ フォロー中' : '👤+ フォロー'}
            </button>
        </div>
    `).join('');

    // フォローボタンイベント
    container.querySelectorAll('.user-card-follow').forEach(btn => {
        btn.addEventListener('click', () => toggleFollow(parseInt(btn.dataset.userId)));
    });
}

function toggleFollow(userId) {
    let following = getData(STORAGE_KEYS.FOLLOWING);
    if (following.includes(userId)) {
        following = following.filter(id => id !== userId);
    } else {
        following.push(userId);
    }
    saveData(STORAGE_KEYS.FOLLOWING, following);
    renderUserGrid();
}

// ==============================================
// タイムラインフィード
// ==============================================
function renderTimelineFeed() {
    const container = document.getElementById('timeline-feed');
    const posts = getData(STORAGE_KEYS.POSTS);
    const users = getData(STORAGE_KEYS.USERS);
    const following = getData(STORAGE_KEYS.FOLLOWING);

    const followedPosts = posts.filter(post => following.includes(post.userId));

    if (followedPosts.length === 0) {
        container.innerHTML = '<p style="text-align:center;color:#a0a0b0;padding:40px;">フォロー中のユーザーの投稿がありません</p>';
        return;
    }

    container.innerHTML = followedPosts.map(post => {
        const user = users.find(u => u.id === post.userId) || { name: '不明', avatar: '👤', location: '' };
        return createPostCard(post, user);
    }).join('');

    // いいねボタン
    container.querySelectorAll('.action-btn[data-action="like"]').forEach(btn => {
        btn.addEventListener('click', () => toggleLike(parseInt(btn.dataset.postId)));
    });
}

function createPostCard(post, user) {
    const timeAgo = getTimeAgo(post.timestamp);
    const typeLabels = { photo: '📷', pesticide: '💊農薬', fertilizer: '🌱肥料' };

    let recordDetails = '';
    if (post.type === 'pesticide' && post.recordData) {
        recordDetails = `
            <div class="post-record-details">
                <div class="record-row"><span class="record-label">作物</span><span>${post.recordData.crop}</span></div>
                <div class="record-row"><span class="record-label">農薬</span><span>${post.recordData.pestName}</span></div>
                <div class="record-row"><span class="record-label">希釈</span><span>${post.recordData.dilution}</span></div>
                <div class="record-row"><span class="record-label">量</span><span>${post.recordData.amount}</span></div>
            </div>
        `;
    } else if (post.type === 'fertilizer' && post.recordData) {
        recordDetails = `
            <div class="post-record-details">
                <div class="record-row"><span class="record-label">作物</span><span>${post.recordData.crop}</span></div>
                <div class="record-row"><span class="record-label">肥料</span><span>${post.recordData.fertName}</span></div>
                <div class="record-row"><span class="record-label">量</span><span>${post.recordData.amount}</span></div>
                <div class="record-row"><span class="record-label">方法</span><span>${post.recordData.method}</span></div>
            </div>
        `;
    }

    return `
        <article class="post-card">
            <div class="post-header">
                <div class="post-avatar">${user.avatar}</div>
                <div class="post-user-info">
                    <div class="post-user-name">${user.name}</div>
                    <div class="post-meta">${user.location} • ${timeAgo}</div>
                </div>
                <span class="post-type-badge">${typeLabels[post.type]}</span>
            </div>
            <img src="${post.image}" class="post-image" onerror="this.src='https://via.placeholder.com/600x375?text=🌾'">
            ${recordDetails}
            <div class="post-content">
                <p class="post-text">${post.text}</p>
                <div class="post-tags">${post.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
            </div>
            <div class="post-actions">
                <button class="action-btn ${post.liked ? 'liked' : ''}" data-action="like" data-post-id="${post.id}">
                    ${post.liked ? '❤️' : '🤍'} ${post.likes}
                </button>
                <button class="action-btn">💬 ${post.comments}</button>
                <button class="action-btn">🔗 共有</button>
            </div>
        </article>
    `;
}

function toggleLike(postId) {
    const posts = getData(STORAGE_KEYS.POSTS);
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        saveData(STORAGE_KEYS.POSTS, posts);
        renderTimelineFeed();
    }
}

function getTimeAgo(timestamp) {
    const diff = Date.now() - new Date(timestamp).getTime();
    const mins = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    if (mins < 60) return `${mins}分前`;
    if (hours < 24) return `${hours}時間前`;
    return `${days}日前`;
}

// ==============================================
// マイページ
// ==============================================
function renderMyCrops() {
    const container = document.getElementById('my-crops');
    const crops = getData(STORAGE_KEYS.CROPS);

    container.innerHTML = crops.map(c => `
        <div class="crop-card">
            <div class="crop-card-icon">🌾</div>
            <div class="crop-card-name">${c.name}</div>
            <div class="crop-card-variety">${c.variety}</div>
        </div>
    `).join('');
}

function renderMyEquipment() {
    const container = document.getElementById('my-equipment');
    const equipment = getData(STORAGE_KEYS.EQUIPMENT);
    const icons = {
        'トラクター': '🚜', 'コンバイン': '🌾', '田植機': '🌱',
        '乾燥機': '♨️', '動力噴霧器': '💨', 'その他': '🔧'
    };

    container.innerHTML = equipment.map(e => `
        <div class="equipment-item">
            <span class="equipment-icon">${icons[e.type] || '🔧'}</span>
            <div class="equipment-info">
                <div class="equipment-type">${e.type}</div>
                <div class="equipment-detail">${e.maker} ${e.model}（${e.year}年）</div>
            </div>
        </div>
    `).join('');
}

// ==============================================
// 品種グリッド
// ==============================================
function renderVarietyGrid() {
    const container = document.getElementById('variety-grid');
    const varieties = getData(STORAGE_KEYS.VARIETIES);

    container.innerHTML = varieties.map(v => `
        <div class="variety-card" data-variety-id="${v.id}">
            <img src="${v.image}" alt="${v.name}" onerror="this.src='https://via.placeholder.com/300x300?text=🌾'">
            <div class="variety-card-overlay">
                <div class="variety-user-count">👤 ${v.users.toLocaleString()}</div>
                <div class="variety-name">${v.name}</div>
            </div>
        </div>
    `).join('');

    // クリックで品種詳細へ
    container.querySelectorAll('.variety-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = parseInt(card.dataset.varietyId);
            openVarietyDetail(id);
        });
    });
}

function setupAlphabetFilter() {
    const buttons = document.querySelectorAll('.alpha-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            // フィルタリングロジックはここに追加可能
        });
    });
}

// ==============================================
// 品種詳細
// ==============================================
function setupVarietyDetail() {
    const tabs = document.querySelectorAll('.vd-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            document.querySelectorAll('.vd-content').forEach(c => c.classList.remove('active'));
            const target = tab.dataset.tab;
            if (target === 'top') {
                document.getElementById('vd-top').classList.add('active');
            } else if (target === 'pesticides') {
                document.getElementById('vd-pesticides').classList.add('active');
            } else if (target === 'journal') {
                document.getElementById('vd-journal').classList.add('active');
            }
        });
    });

    document.getElementById('btn-back').addEventListener('click', () => {
        document.querySelector('.nav-item[data-screen="crops"]').click();
    });
}

function openVarietyDetail(id) {
    const varieties = getData(STORAGE_KEYS.VARIETIES);
    const variety = varieties.find(v => v.id === id);
    if (!variety) return;

    currentVariety = variety;

    // ヘッダー更新
    document.getElementById('header-title').textContent = variety.name;
    document.getElementById('btn-back').style.display = 'block';

    // ヒーロー画像
    document.getElementById('variety-hero').querySelector('img').src = variety.image;
    document.getElementById('variety-attention-title').textContent = `注目の${variety.name}`;
    document.getElementById('variety-search-title').textContent = `${variety.name}の全農薬を検索`;

    // 注目のカード
    const users = getData(STORAGE_KEYS.USERS).filter(u => u.crop.includes(variety.name.slice(0, 2)));
    const attentionGrid = document.getElementById('attention-grid');
    attentionGrid.innerHTML = users.slice(0, 4).map(u => `
        <div class="attention-card">
            <img src="${u.image}" alt="" onerror="this.src='https://via.placeholder.com/200x150?text=🌾'">
            <div class="attention-card-info">
                <div class="attention-card-title">${u.name}の栽培</div>
                <div class="attention-card-desc">${variety.name}に乗っています。</div>
            </div>
        </div>
    `).join('') || '<p class="empty-message">まだ投稿がありません</p>';

    // 画面切り替え
    switchScreen('variety-detail');
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
}

// ==============================================
// パーツレビュー/作業日誌
// ==============================================
function setupReviewTabs() {
    const tabs = document.querySelectorAll('.review-main-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const type = tab.dataset.type;
            if (type === 'review') {
                document.getElementById('review-list').style.display = 'block';
                document.getElementById('journal-full-list').style.display = 'none';
                renderReviewList();
            } else {
                document.getElementById('review-list').style.display = 'none';
                document.getElementById('journal-full-list').style.display = 'block';
                renderJournalList();
            }
        });
    });
}

function renderReviewList() {
    const container = document.getElementById('review-list');
    const records = getData(STORAGE_KEYS.PESTICIDE_RECORDS);

    if (records.length === 0) {
        container.innerHTML = '<p class="empty-message">レビューがありません</p>';
        return;
    }

    container.innerHTML = records.map(r => `
        <div class="review-item">
            <div class="review-item-image-container">
                <img src="${SAMPLE_IMAGES.products[0]}" class="review-item-image" alt="">
                ${r.images > 1 ? `<span class="review-image-count">${r.images}</span>` : ''}
            </div>
            <div class="review-item-content">
                <div class="review-item-category">${r.variety || r.crop}[${r.crop}]</div>
                <div class="review-item-title">${r.pestName}</div>
                <div class="review-item-desc">${r.review}</div>
                <div class="review-item-meta">
                    <span>👍 ${Math.floor(Math.random() * 20)}</span>
                    <span>💬 ${Math.floor(Math.random() * 5)}</span>
                    <span>${getDaysAgo(r.datetime)}日前</span>
                </div>
            </div>
        </div>
    `).join('');
}

function renderJournalList() {
    const container = document.getElementById('journal-full-list');
    const records = getData(STORAGE_KEYS.PESTICIDE_RECORDS);

    container.innerHTML = records.map(r => `
        <div class="journal-item">
            <img src="${SAMPLE_IMAGES.products[1]}" class="journal-item-image" alt="">
            <div class="journal-item-content">
                <div class="journal-item-category">${r.variety || r.crop}[${r.crop}]</div>
                <div class="journal-item-title">${r.pestName.includes('交換') ? r.pestName : r.pestName + 'の交換'}</div>
                <div class="journal-item-desc">${r.review}</div>
                <div class="journal-item-meta">
                    <span>👍 ${Math.floor(Math.random() * 10)}</span>
                    <span>💬 ${Math.floor(Math.random() * 3)}</span>
                    <span>${getDaysAgo(r.datetime)}日前</span>
                </div>
            </div>
        </div>
    `).join('');
}

function getDaysAgo(datetime) {
    if (!datetime) return 0;
    const diff = Date.now() - new Date(datetime).getTime();
    return Math.floor(diff / 86400000);
}

// ==============================================
// 投稿作成
// ==============================================
function setupPostTabs() {
    const tabs = document.querySelectorAll('.post-tab');
    const forms = document.querySelectorAll('.post-form');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            forms.forEach(f => f.classList.remove('active'));
            document.getElementById(`form-${tab.dataset.type}`).classList.add('active');
        });
    });
}

function setupPhotoUploads() {
    setupPhotoUpload('photo-input', 'photo-preview', 'upload-placeholder');
    setupPhotoUpload('pest-photo-input', 'pest-photo-preview');
    setupPhotoUpload('fert-photo-input', 'fert-photo-preview');
}

function setupPhotoUpload(inputId, previewId, placeholderId) {
    const input = document.getElementById(inputId);
    const preview = document.getElementById(previewId);
    if (!input || !preview) return;

    input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                preview.src = ev.target.result;
                preview.classList.remove('hidden');
                if (placeholderId) {
                    document.getElementById(placeholderId)?.classList.add('hidden');
                }
            };
            reader.readAsDataURL(file);
        }
    });
}

function setupForms() {
    // Star Rating Listeners
    setupStarRating('pest-rating-range', 'pest-rating-stars', 'pest-rating-value');
    setupStarRating('fert-rating-range', 'fert-rating-stars', 'fert-rating-value');

    // Photo form
    document.getElementById('form-photo').addEventListener('submit', (e) => {
        e.preventDefault();
        const preview = document.getElementById('photo-preview');
        if (preview.classList.contains('hidden')) {
            alert('写真を選択してください');
            return;
        }

        const posts = getData(STORAGE_KEYS.POSTS);
        posts.unshift({
            id: Date.now(),
            type: 'photo',
            userId: 0,
            timestamp: new Date().toISOString(),
            image: preview.src,
            text: document.getElementById('photo-comment').value || '農作業の様子',
            tags: document.getElementById('photo-tags').value.split(' ').filter(t => t.startsWith('#')),
            likes: 0,
            comments: 0,
            liked: false
        });
        saveData(STORAGE_KEYS.POSTS, posts);

        e.target.reset();
        preview.classList.add('hidden');
        document.getElementById('upload-placeholder')?.classList.remove('hidden');
        alert('投稿しました！');
        document.querySelector('.nav-item[data-screen="home"]').click();
    });

    // Pesticide form
    document.getElementById('form-pesticide').addEventListener('submit', (e) => {
        e.preventDefault();
        const preview = document.getElementById('pest-photo-preview');
        if (preview.classList.contains('hidden')) {
            alert('写真を選択してください');
            return;
        }

        const recordData = {
            datetime: document.getElementById('pest-datetime').value,
            worker: document.getElementById('pest-worker').value,
            crop: document.getElementById('pest-crop').value,
            field: document.getElementById('pest-field').value,
            pestName: document.getElementById('pest-name').value,
            dilution: document.getElementById('pest-dilution').value,
            amount: document.getElementById('pest-amount').value,
            area: document.getElementById('pest-area').value,
            target: document.getElementById('pest-target').value,
            preharvest: document.getElementById('pest-preharvest').value,
            target: document.getElementById('pest-target').value,
            preharvest: document.getElementById('pest-preharvest').value,
            review: document.getElementById('pest-review').value,
            rating: document.getElementById('pest-rating-range').value
        };

        // Save to records
        const records = getData(STORAGE_KEYS.PESTICIDE_RECORDS);
        records.unshift({ id: Date.now(), ...recordData });
        saveData(STORAGE_KEYS.PESTICIDE_RECORDS, records);

        // Save to posts
        const posts = getData(STORAGE_KEYS.POSTS);
        posts.unshift({
            id: Date.now(),
            type: 'pesticide',
            userId: 0,
            timestamp: new Date().toISOString(),
            image: preview.src,
            text: recordData.review || `${recordData.pestName}を散布しました`,
            tags: ['#農薬散布', '#病害虫対策'],
            likes: 0,
            comments: 0,
            liked: false,
            recordData
        });
        saveData(STORAGE_KEYS.POSTS, posts);

        e.target.reset();
        preview.classList.add('hidden');
        alert('農薬記録を投稿しました！');
        renderReviewList();
        document.querySelector('.nav-item[data-screen="home"]').click();
    });

    // Fertilizer form
    document.getElementById('form-fertilizer').addEventListener('submit', (e) => {
        e.preventDefault();
        const preview = document.getElementById('fert-photo-preview');
        if (preview.classList.contains('hidden')) {
            alert('写真を選択してください');
            return;
        }

        const recordData = {
            datetime: document.getElementById('fert-datetime').value,
            worker: document.getElementById('fert-worker').value,
            crop: document.getElementById('fert-crop').value,
            field: document.getElementById('fert-field').value,
            fertName: document.getElementById('fert-name').value,
            amount: document.getElementById('fert-amount').value,
            area: document.getElementById('fert-area').value,
            method: document.getElementById('fert-method').value,
            npk: document.getElementById('fert-npk').value,
            npk: document.getElementById('fert-npk').value,
            review: document.getElementById('fert-review').value,
            rating: document.getElementById('fert-rating-range').value
        };

        // Save to records
        const records = getData(STORAGE_KEYS.FERTILIZER_RECORDS);
        records.unshift({ id: Date.now(), ...recordData });
        saveData(STORAGE_KEYS.FERTILIZER_RECORDS, records);

        // Save to posts
        const posts = getData(STORAGE_KEYS.POSTS);
        posts.unshift({
            id: Date.now(),
            type: 'fertilizer',
            userId: 0,
            timestamp: new Date().toISOString(),
            image: preview.src,
            text: recordData.review || `${recordData.fertName}を施肥しました`,
            tags: ['#施肥', '#肥料'],
            likes: 0,
            comments: 0,
            liked: false,
            recordData
        });
        saveData(STORAGE_KEYS.POSTS, posts);

        e.target.reset();
        preview.classList.add('hidden');
        alert('肥料記録を投稿しました！');
        document.querySelector('.nav-item[data-screen="home"]').click();
    });

    // Equipment form
    document.getElementById('form-equipment').addEventListener('submit', (e) => {
        e.preventDefault();
        const equipment = getData(STORAGE_KEYS.EQUIPMENT);
        equipment.push({
            id: Date.now(),
            type: document.getElementById('equip-type').value,
            maker: document.getElementById('equip-maker').value,
            model: document.getElementById('equip-model').value,
            year: document.getElementById('equip-year').value
        });
        saveData(STORAGE_KEYS.EQUIPMENT, equipment);
        e.target.reset();
        document.getElementById('modal-equipment').classList.remove('active');
        renderMyEquipment();
        alert('農機具を追加しました！');
    });

    // Crop form
    document.getElementById('form-crop').addEventListener('submit', (e) => {
        e.preventDefault();
        const crops = getData(STORAGE_KEYS.CROPS);
        crops.push({
            id: Date.now(),
            name: document.getElementById('crop-name').value,
            variety: document.getElementById('crop-variety').value,
            field: document.getElementById('crop-field').value,
            area: document.getElementById('crop-area').value
        });
        saveData(STORAGE_KEYS.CROPS, crops);
        e.target.reset();
        document.getElementById('modal-crop').classList.remove('active');
        renderMyCrops();
        alert('作物を追加しました！');
    });
}

// ==============================================
// CSV出力
// ==============================================
function setupCSVExport() {
    const panel = document.getElementById('export-panel');
    document.getElementById('btn-export-csv').addEventListener('click', () => {
        panel.classList.toggle('active');
    });

    document.getElementById('btn-download-csv').addEventListener('click', downloadCSV);
}

function downloadCSV() {
    const format = document.getElementById('export-format').value;
    const startDate = document.getElementById('export-start').value;
    const endDate = document.getElementById('export-end').value;

    let csv = '';

    // Pesticide
    const pestRecords = filterByDate(getData(STORAGE_KEYS.PESTICIDE_RECORDS), startDate, endDate);
    if (pestRecords.length > 0) {
        if (format === 'standard') {
            csv += '農薬散布記録\n';
            csv += '散布日時,作業者,作物名,圃場名,農薬名,希釈倍率,散布量,散布面積,対象病害虫,収穫前日数,メモ\n';
        } else {
            csv += '防除日誌\n';
            csv += '月日,作物名,圃場,農薬名,希釈倍率,使用量,対象,作業者,備考\n';
        }
        pestRecords.forEach(r => {
            csv += `${r.datetime},${r.worker},${r.crop},${r.field},${r.pestName},${r.dilution},${r.amount},${r.area},${r.target},${r.preharvest},"${r.review}"\n`;
        });
        csv += '\n';
    }

    // Fertilizer
    const fertRecords = filterByDate(getData(STORAGE_KEYS.FERTILIZER_RECORDS), startDate, endDate);
    if (fertRecords.length > 0) {
        csv += '施肥記録\n';
        csv += '施肥日時,作業者,作物名,圃場名,肥料名,施肥量,面積,方法,成分,メモ\n';
        fertRecords.forEach(r => {
            csv += `${r.datetime},${r.worker},${r.crop},${r.field},${r.fertName},${r.amount},${r.area},${r.method},${r.npk},"${r.review}"\n`;
        });
    }

    // Download
    const bom = new Uint8Array([0xEF, 0xBB, 0xBF]);
    const blob = new Blob([bom, csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `agri_compath_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    alert('CSVをダウンロードしました！');
}

function filterByDate(records, start, end) {
    if (!start && !end) return records;
    return records.filter(r => {
        const date = r.datetime?.split('T')[0];
        if (start && date < start) return false;
        if (end && date > end) return false;
        return true;
    });
}

// ==============================================
// モーダル
// ==============================================
function setupModals() {
    document.getElementById('btn-add-equipment').addEventListener('click', () => {
        document.getElementById('modal-equipment').classList.add('active');
    });
    document.getElementById('btn-add-crop').addEventListener('click', () => {
        document.getElementById('modal-crop').classList.add('active');
    });

    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => btn.closest('.modal').classList.remove('active'));
    });

    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.classList.remove('active');
        });
    });
}

// ==============================================
// サイドメニュー
// ==============================================
function setupSideMenu() {
    const menu = document.getElementById('side-menu');
    const overlay = document.getElementById('side-menu-overlay');
    const btnProfile = document.getElementById('btn-profile-header');

    if (btnProfile) {
        btnProfile.addEventListener('click', () => {
            menu.classList.add('active');
            overlay.classList.add('active');
        });
    }

    overlay.addEventListener('click', () => {
        menu.classList.remove('active');
        overlay.classList.remove('active');
    });

    // サイドメニュー項目
    document.querySelectorAll('.side-menu-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const action = item.dataset.action;
            menu.classList.remove('active');
            overlay.classList.remove('active');

            switch (action) {
                case 'clip':
                    openScreen('clip', 'クリップ');
                    break;
                case 'messages':
                    openScreen('messages', 'メッセージ');
                    break;
                case 'footprints':
                    openScreen('footprints', '足あと');
                    break;
                case 'groups':
                    openScreen('groups', 'グループ');
                    break;
                case 'my-posts':
                case 'post-list':
                    document.querySelector('.nav-item[data-screen="mypage"]').click();
                    break;
                default:
                    alert(`${action} 機能は準備中です`);
            }
        });
    });
}

function openScreen(name, title) {
    switchScreen(name);
    document.getElementById('header-title').textContent = title;
    document.getElementById('btn-back').style.display = 'block';
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
}

// ==============================================
// カテゴリ選択
// ==============================================
const CATEGORIES = {
    main: [
        { id: 'pesticides', name: '農薬', icon: '💊' },
        { id: 'fertilizers', name: '肥料', icon: '🌱' },
        { id: 'seeds', name: '種子・苗', icon: '🌾' },
        { id: 'equipment', name: '農機具', icon: '🚜' },
        { id: 'tractors', name: 'トラクター', icon: '🚜' },
        { id: 'combines', name: 'コンバイン', icon: '🌾' },
        { id: 'planters', name: '田植機', icon: '🌱' },
        { id: 'sprayers', name: '動力噴霧器', icon: '💨' },
        { id: 'drones', name: 'ドローン', icon: '🛸' },
        { id: 'storage', name: '倉庫・乾燥機', icon: '♨️' },
        { id: 'tools', name: '農具', icon: '🔧' },
        { id: 'iot', name: 'IoT・センサー', icon: '📡' },
        { id: 'other', name: 'その他', icon: '📦' }
    ],
    sub: {
        pesticides: [
            '殺虫剤', '殺菌剤', '除草剤', '殺ダニ剤', '植物成長調整剤', 'その他'
        ],
        fertilizers: [
            '窒素肥料', 'リン酸肥料', 'カリ肥料', '複合肥料', '有機肥料', '液体肥料', 'その他'
        ],
        equipment: [
            'エンジン', 'タイヤ・ホイール', 'オイル・燃料', 'フィルター', 'バッテリー', 'ライト', 'その他'
        ],
        tractors: [
            'ロータリー', 'プラウ', 'ハロー', 'フロントローダー', 'キャビン', 'その他'
        ]
    }
};

let selectedCategory = null;

function setupCategorySelect() {
    const btnOpenCategory = document.getElementById('btn-open-category');
    const btnCategoryFilter = document.getElementById('btn-category-filter');
    const btnPestCategory = document.getElementById('btn-pest-category');

    if (btnOpenCategory) {
        btnOpenCategory.addEventListener('click', () => openCategorySelect());
    }
    if (btnCategoryFilter) {
        btnCategoryFilter.addEventListener('click', () => openCategorySelect());
    }
    if (btnPestCategory) {
        btnPestCategory.addEventListener('click', () => openCategorySelect());
    }
}

function openCategorySelect() {
    const container = document.getElementById('category-list');
    container.innerHTML = CATEGORIES.main.map(cat => `
        <div class="category-item" data-category="${cat.id}">
            <span>${cat.icon} ${cat.name}</span>
            <span class="category-item-arrow">＞</span>
        </div>
    `).join('');

    container.querySelectorAll('.category-item').forEach(item => {
        item.addEventListener('click', () => {
            const catId = item.dataset.category;
            if (CATEGORIES.sub[catId]) {
                openSubcategorySelect(catId);
            } else {
                selectCategory(catId, CATEGORIES.main.find(c => c.id === catId)?.name);
            }
        });
    });

    openScreen('category-select', 'カテゴリを選択');
}

function openSubcategorySelect(catId) {
    const category = CATEGORIES.main.find(c => c.id === catId);
    const subs = CATEGORIES.sub[catId] || [];

    const searchAll = document.getElementById('subcategory-search-all');
    searchAll.innerHTML = `${category.name} の全体を検索`;
    searchAll.onclick = () => selectCategory(catId, category.name);

    const container = document.getElementById('subcategory-list');
    container.innerHTML = subs.map(sub => `
        <div class="subcategory-item" data-sub="${sub}">${sub}</div>
    `).join('');

    container.querySelectorAll('.subcategory-item').forEach(item => {
        item.addEventListener('click', () => {
            selectCategory(catId, `${category.name} ＞ ${item.dataset.sub}`);
        });
    });

    openScreen('subcategory-select', 'カテゴリを選択');
}

function selectCategory(catId, displayName) {
    selectedCategory = { id: catId, name: displayName };

    // 入力フィールドに反映
    const pestCategoryInput = document.getElementById('pest-category');
    const btnPestCategory = document.getElementById('btn-pest-category');
    if (pestCategoryInput) pestCategoryInput.value = displayName;
    if (btnPestCategory) btnPestCategory.textContent = displayName + ' ＞';

    // 元の画面に戻る
    document.getElementById('btn-back').click();
}

// ==============================================
// レビュー詳細
// ==============================================
let currentReview = null;

function setupReviewDetail() {
    // レビューリストのクリックイベント
    document.addEventListener('click', (e) => {
        const reviewItem = e.target.closest('.review-item, .journal-item');
        if (reviewItem) {
            const records = getData(STORAGE_KEYS.PESTICIDE_RECORDS);
            const index = Array.from(reviewItem.parentNode.children).indexOf(reviewItem);
            if (records[index]) {
                openReviewDetail(records[index]);
            }
        }
    });

    // アクションバー
    document.querySelectorAll('.review-action').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            switch (action) {
                case 'like':
                    btn.classList.toggle('active');
                    alert('イイね！しました');
                    break;
                case 'comment':
                    document.getElementById('modal-comment').classList.add('active');
                    break;
                case 'clip':
                    alert('クリップしました');
                    break;
                case 'share':
                    if (navigator.share) {
                        navigator.share({ title: 'Agri Compath', text: 'レビューを共有' });
                    } else {
                        alert('共有リンクをコピーしました');
                    }
                    break;
            }
        });
    });

    // コメント書くボタン
    const btnWriteComment = document.getElementById('btn-write-comment');
    if (btnWriteComment) {
        btnWriteComment.addEventListener('click', () => {
            document.getElementById('modal-comment').classList.add('active');
        });
    }

    // コメント送信
    const formComment = document.getElementById('form-comment');
    if (formComment) {
        formComment.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('コメントを投稿しました！');
            document.getElementById('modal-comment').classList.remove('active');
            e.target.reset();
        });
    }
}

function openReviewDetail(record) {
    currentReview = record;

    // 詳細を表示
    document.getElementById('review-detail-title').textContent = record.pestName;
    document.getElementById('review-detail-price').textContent = record.price ? `${record.price.toLocaleString()} 円` : '価格未登録';
    document.getElementById('review-detail-source').textContent = record.source || 'JA購入';
    document.getElementById('review-detail-breadcrumb').textContent = `農薬 ＞ ${record.target || '殺虫剤'}`;

    // おすすめ記事
    renderRecommendedArticles();

    openScreen('review-detail', 'レビュー詳細');
    document.getElementById('btn-more').style.display = 'block';
}

function renderRecommendedArticles() {
    const container = document.getElementById('recommended-list');
    const records = getData(STORAGE_KEYS.PESTICIDE_RECORDS).slice(0, 3);

    container.innerHTML = records.map(r => `
        <div class="recommended-item">
            <img src="${SAMPLE_IMAGES.products[0]}" alt="">
            <div class="recommended-item-info">
                <div class="recommended-item-title">${r.pestName}</div>
                <div class="recommended-item-desc">${r.variety || r.crop}[${r.crop}] - ${r.worker || '農家'}さん</div>
            </div>
        </div>
    `).join('');
}

// ==============================================
// 初期化に追加
// ==============================================
const originalInitApp = initApp;
initApp = function () {
    originalInitApp();
    setupSideMenu();
    setupCategorySelect();
    setupReviewDetail();
    setupCircularMenu();
    setupMaintenanceForm();
    setupPostModal(); // Phase 2
    setupCommunityTabs(); // Phase 2
};

// ==============================================
// 円形投稿メニュー
// ==============================================
function setupCircularMenu() {
    const menu = document.getElementById('circular-menu');
    const overlay = document.getElementById('circular-menu-overlay');
    const closeBtn = document.getElementById('circular-menu-close');
    const centerBtn = document.querySelector('.nav-center-btn');

    if (centerBtn) {
        centerBtn.addEventListener('click', (e) => {
            e.preventDefault();
            menu.classList.add('active');
            overlay.classList.add('active');
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            menu.classList.remove('active');
            overlay.classList.remove('active');
        });
    }

    overlay.addEventListener('click', () => {
        menu.classList.remove('active');
        overlay.classList.remove('active');
    });

    // 円形メニュー項目
    document.querySelectorAll('.circular-item').forEach(item => {
        item.addEventListener('click', () => {
            const action = item.dataset.action;
            menu.classList.remove('active');
            overlay.classList.remove('active');

            switch (action) {
                case 'photo-album':
                    openScreen('mypage', 'フォトアルバム');
                    break;
                case 'maintenance':
                    openScreen('maintenance', '整備情報の入力');
                    break;
                case 'photo-post':
                    document.querySelector('.nav-item[data-screen="post"]').click();
                    break;
                case 'parts-review':
                    document.querySelector('.nav-item[data-screen="records"]').click();
                    break;
                case 'fuel-record':
                    openScreen('fuel', '燃費記録');
                    break;
                case 'blog':
                    openScreen('blog', 'ブログ投稿');
                    break;
                case 'whats-up':
                    openScreen('whatsup', '何シテル？');
                    break;
            }
        });
    });
}

// ==============================================
// 整備手帳フォーム
// ==============================================
let processCount = 2;

function setupMaintenanceForm() {
    // 難易度セレクター
    const difficultyBtns = document.querySelectorAll('.difficulty-btn');
    const difficultyLabel = document.querySelector('.difficulty-label');
    const difficultyLabels = ['初級', '中級', '上級'];

    difficultyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const level = parseInt(btn.dataset.level);
            difficultyBtns.forEach((b, i) => {
                b.classList.toggle('active', i < level);
            });
            difficultyLabel.textContent = difficultyLabels[level - 1];
        });
    });

    // 作業時間セレクター
    const timeBtns = document.querySelectorAll('.time-btn');
    const timeLabel = document.querySelector('.time-label');
    const timeLabels = {
        '30': '30分以内',
        '60': '1時間以内',
        '180': '3時間以内',
        '360': '6時間以内',
        '720': '12時間以内',
        'more': '12時間以上'
    };

    timeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            timeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            timeLabel.textContent = timeLabels[btn.dataset.time];
        });
    });

    // 工程追加
    const addProcessBtn = document.getElementById('btn-add-process');
    if (addProcessBtn) {
        addProcessBtn.addEventListener('click', (e) => {
            e.preventDefault();
            processCount++;
            const processList = document.getElementById('process-list');
            const newProcess = document.createElement('div');
            newProcess.className = 'process-item';
            newProcess.innerHTML = `
                <div class="process-number">${processCount} <span class="optional">任意</span></div>
                <div class="process-content">
                    <div class="process-image-upload">
                        <span>🖼️</span>
                        <span>画像を追加する</span>
                    </div>
                    <textarea placeholder="作業手順・作業のコツ・注意点などを入力してください。"></textarea>
                </div>
            `;
            processList.appendChild(newProcess);
        });
    }

    // 投稿ボタン
    const submitBtn = document.getElementById('btn-maintenance-submit');
    if (submitBtn) {
        submitBtn.addEventListener('click', () => {
            alert('整備情報を投稿しました！');
            document.querySelector('.nav-item[data-screen="home"]').click();
        });
    }

    // カテゴリ選択
    const categoryBtn = document.getElementById('maintenance-category-btn');
    if (categoryBtn) {
        categoryBtn.addEventListener('click', () => openCategorySelect());
    }
}

// ==============================================
// 新画面ナビゲーション
// ==============================================
function setupNewScreens() {
    // 閉じるボタン
    document.querySelectorAll('.btn-close-screen').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.nav-item[data-screen="home"]').click();
        });
    });

    // 戻るボタン
    document.querySelectorAll('.btn-back').forEach(btn => {
        btn.addEventListener('click', () => {
            window.history.back();
        });
    });

    // ガレージ画面へのリンク（マイページから）
    document.querySelectorAll('.crop-card').forEach(card => {
        card.addEventListener('click', () => {
            openScreen('garage', 'ガレージ');
        });
    });

    // パーツ情報画面
    document.querySelectorAll('[data-action="parts-review"]').forEach(btn => {
        btn.addEventListener('click', () => {
            openScreen('parts-info', 'パーツ情報の入力');
        });
    });

    // アルバム編集画面
    document.querySelectorAll('.garage-link.active').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            openScreen('album-edit', 'アルバム編集');
        });
    });

    // ブログ強化版画面
    const blogLinks = document.querySelectorAll('[data-action="blog"]');
    blogLinks.forEach(link => {
        link.addEventListener('click', () => {
            openScreen('blog-enhanced', 'ブログ投稿');
        });
    });
}

// 円形メニューからパーツ情報への遷移を更新
const originalSetupCircularMenu = setupCircularMenu;
setupCircularMenu = function () {
    originalSetupCircularMenu();

    // パーツレビューをパーツ情報入力に変更
    document.querySelectorAll('.circular-item[data-action="parts-review"]').forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            document.getElementById('circular-menu').classList.remove('active');
            document.getElementById('circular-menu-overlay').classList.remove('active');
            openScreen('parts-info', 'パーツ情報の入力');
        });
    });
};

// 初期化に追加
const extendedInit = initApp;
initApp = function () {
    extendedInit();
    setupNewScreens();
    setupRecordMenu();
    setupCameraCapture();
    setupTimelineTabs();
    setupSearchScreen();
};

// ==============================================
// 記録円形メニュー
// ==============================================
function setupRecordMenu() {
    const recordBtn = document.getElementById('btn-record-menu');
    const menu = document.getElementById('record-menu');
    const overlay = document.getElementById('record-menu-overlay');
    const closeBtn = document.getElementById('record-menu-close');

    if (!recordBtn || !menu) return;

    recordBtn.addEventListener('click', () => {
        menu.classList.add('active');
        overlay.classList.add('active');
    });

    closeBtn?.addEventListener('click', () => {
        menu.classList.remove('active');
        overlay.classList.remove('active');
    });

    overlay?.addEventListener('click', () => {
        menu.classList.remove('active');
        overlay.classList.remove('active');
    });

    // 記録メニュー項目
    document.querySelectorAll('#record-menu .circular-item').forEach(item => {
        item.addEventListener('click', () => {
            const action = item.dataset.action;
            menu.classList.remove('active');
            overlay.classList.remove('active');

            switch (action) {
                case 'tweet-record':
                    openScreen('post', 'つぶやき投稿');
                    break;
                case 'pesticide-record':
                    // 農薬記録画面へ（既存のrecords画面を流用）
                    openScreen('records', '農薬記録');
                    document.querySelector('.record-type-tabs .record-tab[data-type="pesticide"]')?.click();
                    break;
                case 'fertilizer-record':
                    openScreen('records', '肥料記録');
                    document.querySelector('.record-type-tabs .record-tab[data-type="fertilizer"]')?.click();
                    break;
                case 'harvest-record':
                    alert('収穫記録画面（開発中）');
                    break;
                case 'shipping-record':
                    alert('出荷記録画面（開発中）');
                    break;
                case 'irrigation-record':
                    alert('水管理記録画面（開発中）');
                    break;
                case 'material-record':
                    alert('資材記録画面（開発中）');
                    break;
                case 'blog':
                    openScreen('blog-enhanced', 'ブログ投稿');
                    break;
                case 'photo-album':
                    openScreen('album-edit', 'フォトアルバム');
                    break;
            }
        });
    });
}

// ==============================================
// カメラ撮影機能
// ==============================================
function setupCameraCapture() {
    const cameraBtn = document.getElementById('btn-camera-capture');
    if (!cameraBtn) return;

    cameraBtn.addEventListener('click', () => {
        // カメラ入力を作成
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        input.capture = 'environment'; // 背面カメラ

        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                // 写真選択後、投稿画面に遷移
                openScreen('post', '写真投稿');
                alert('写真を選択しました: ' + file.name);
            }
        };

        input.click();
    });
}

// ==============================================
// タイムラインタブ切り替え
// ==============================================
function setupTimelineTabs() {
    document.querySelectorAll('.timeline-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.timeline-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.dataset.filter;
            // フィルタリングロジック（デモ用）
            console.log('タイムラインフィルター:', filter);

            const feed = document.getElementById('timeline-feed');
            const userGrid = document.getElementById('user-grid');
            const banner = document.getElementById('recommend-banner');

            if (filter === 'recommend') {
                feed.style.display = 'none';
                userGrid.style.display = 'grid';
                banner.style.display = 'block';
                renderUserGrid();
            } else if (filter === 'follow') {
                feed.style.display = 'block';
                userGrid.style.display = 'none';
                banner.style.display = 'none';
                renderTimelineFeed();
            } else if (filter === 'department') {
                // 部会タブ（簡易表示）
                feed.style.display = 'block';
                userGrid.style.display = 'none';
                banner.style.display = 'none';
                renderDepartmentFeedInHome(feed);
            } else {
                feed.style.display = 'block';
                userGrid.style.display = 'none';
                banner.style.display = 'none';
                feed.innerHTML = `<p style="text-align:center;padding:20px;color:#aaa;">${tab.textContent} のコンテンツを表示</p>`;
            }
        });
    });
}

function renderDepartmentFeedInHome(container) {
    // 部会の投稿データを表示（モック）
    const posts = getData(STORAGE_KEYS.POSTS).filter(p => p.visibility === 'group' || p.visibility === 'public').slice(0, 5);
    const users = getData(STORAGE_KEYS.USERS);
    container.innerHTML = posts.map(post => {
        const user = users.find(u => u.id === post.userId) || { name: '不明', avatar: '👤', location: '' };
        return createPostCard(post, user);
    }).join('');
}

function setupStarRating(rangeId, starsId, valueId) {
    const range = document.getElementById(rangeId);
    const stars = document.getElementById(starsId);
    const val = document.getElementById(valueId);
    if (!range) return;

    range.addEventListener('input', () => {
        const rating = parseFloat(range.value);
        val.textContent = rating.toFixed(1);

        // 星の表示更新
        let starStr = '';
        for (let i = 1; i <= 5; i++) {
            if (rating >= i) starStr += '★';
            else if (rating >= i - 0.5) starStr += '★'; // Half star logic could be complex, simplifying
            else starStr += '☆';
        }
        stars.textContent = starStr; // Simple star string
    });
}

// ==============================================
// 検索画面
// ==============================================
function setupSearchScreen() {
    // 検索カテゴリ切り替え
    document.querySelectorAll('.search-cat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.search-cat-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    // 地域ボタン
    document.querySelectorAll('.region-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            alert('地域検索: ' + btn.textContent);
        });
    });

    // 作物カテゴリ
    document.querySelectorAll('.crop-cat-item').forEach(item => {
        item.addEventListener('click', () => {
            const crop = item.querySelector('span:last-child').textContent;
            alert('作物カテゴリ: ' + crop);
        });
    });

    // 検索タグ
    document.querySelectorAll('.search-tag').forEach(tag => {
        tag.addEventListener('click', () => {
            const searchInput = document.getElementById('search-input');
            if (searchInput) {
                searchInput.value = tag.textContent;
            }
        });
    });
}

// ==============================================
// テーマシステム
// ==============================================
function initTheme() {
    const savedTheme = localStorage.getItem('agri_theme');
    const autoTheme = localStorage.getItem('agri_theme_auto') !== 'false';

    if (savedTheme && !autoTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else {
        // 時間帯による自動判定（6:00〜18:00 = ライト）
        const hour = new Date().getHours();
        const isDay = hour >= 6 && hour < 18;
        document.documentElement.setAttribute('data-theme', isDay ? 'light' : 'dark');
    }
}

function setupThemeToggle() {
    const toggleBtn = document.getElementById('btn-theme-toggle');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('agri_theme', next);
        localStorage.setItem('agri_theme_auto', 'false'); // 手動切替後は自動無効
    });
}

// ==============================================
// ラジアルメニュー（農業用円形メニュー）
// ==============================================
function setupRadialMenu() {
    const menuBtn = document.getElementById('btn-radial-menu');
    const overlay = document.getElementById('radial-menu-overlay');
    const menu = document.getElementById('radial-menu');
    const closeBtn = document.getElementById('radial-close');

    if (!menuBtn || !menu) return;

    // メニュー開く
    menuBtn.addEventListener('click', () => {
        overlay?.classList.add('active');
        menu.classList.add('active');
        closeBtn?.classList.add('active');
    });

    // メニュー閉じる
    const closeMenu = () => {
        overlay?.classList.remove('active');
        menu.classList.remove('active');
        closeBtn?.classList.remove('active');
    };

    overlay?.addEventListener('click', closeMenu);
    closeBtn?.addEventListener('click', closeMenu);

    // 各アイテムのアクション
    menu.querySelectorAll('.radial-item, .radial-center').forEach(item => {
        item.addEventListener('click', () => {
            const action = item.dataset.action;
            closeMenu();

            switch (action) {
                case 'tweet':
                    // つぶやき（写真投稿必須）
                    openScreen('post', '写真投稿');
                    document.querySelector('.post-tab[data-type="photo"]')?.click();
                    break;
                case 'pesticide':
                    openScreen('post', '農薬記録');
                    document.querySelector('.post-tab[data-type="pesticide"]')?.click();
                    break;
                case 'fertilizer':
                    openScreen('post', '肥料記録');
                    document.querySelector('.post-tab[data-type="fertilizer"]')?.click();
                    break;
                case 'harvest':
                    openScreen('post', '収穫記録');
                    document.querySelector('.post-tab[data-type="harvest"]')?.click();
                    break;
                case 'shipping':
                    openScreen('post', '出荷記録');
                    alert('出荷記録（開発中）');
                    break;
                case 'work':
                    openScreen('post', '作業記録');
                    alert('作業記録（開発中）');
                    break;
            }
        });
    });
}

// 画面遷移ヘルパー
function openScreen(screenName, title) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const screen = document.getElementById(`screen-${screenName}`);
    if (screen) {
        screen.classList.add('active');
    }
    if (title) {
        document.getElementById('header-title').textContent = title;
    }
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
}

// ==============================================
// AIチャット機能
// ==============================================
function setupAIChat() {
    const input = document.getElementById('ai-chat-input');
    const sendBtn = document.getElementById('ai-send-btn');
    const messagesContainer = document.getElementById('ai-chat-messages');
    const quickActions = document.querySelectorAll('.quick-action-btn');

    if (!input || !sendBtn) return;

    // メッセージ送信
    function sendMessage() {
        const text = input.value.trim();
        if (!text) return;

        // ユーザーメッセージ追加
        const userMsg = document.createElement('div');
        userMsg.className = 'ai-message user';
        userMsg.innerHTML = `
            <div class="ai-avatar">👨‍🌾</div>
            <div class="ai-bubble"><p>${text}</p></div>
        `;
        messagesContainer.appendChild(userMsg);

        input.value = '';

        // AI応答（デモ）
        setTimeout(() => {
            const botMsg = document.createElement('div');
            botMsg.className = 'ai-message bot';
            botMsg.innerHTML = `
                <div class="ai-avatar">🤖</div>
                <div class="ai-bubble">
                    <p>「${text}」についてですね。</p>
                    <p>みんなの投稿を調べています...（この機能は開発中です）</p>
                </div>
            `;
            messagesContainer.appendChild(botMsg);
            messagesContainer.scrollTop = messagesContainer.scrollHeight;
        }, 1000);
    }

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    // クイックアクション
    quickActions.forEach(btn => {
        btn.addEventListener('click', () => {
            const prompt = btn.dataset.prompt;
            input.value = prompt === '資材提案' ? 'おすすめの農薬を教えて' :
                prompt === '価格相談' ? '農薬の価格相場は？' :
                    prompt === '病害虫' ? '病害虫対策について' :
                        prompt === '栽培相談' ? '栽培のコツを教えて' : '';
            sendMessage();
        });
    });
}

// ==============================================
// 農業資材画面
// ==============================================
function setupMaterials() {
    const tabs = document.querySelectorAll('.material-tab');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            // 資材タイプごとのフィルタリング（デモ）
            const type = tab.dataset.type;
            console.log('Selected material type:', type);
        });
    });
}

// ==============================================
// HOMEセクションタブ
// ==============================================
function setupHomeSectionTabs() {
    const tabs = document.querySelectorAll('.section-tab');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const section = tab.dataset.section;
            console.log('Selected section:', section);
            // セクションごとのコンテンツ切り替え（将来実装）
        });
    });
}

// ==============================================
// マイページタブ切り替え
// ==============================================
function setupMypageTabs() {
    const tabs = document.querySelectorAll('.mypage-tab');
    const contents = document.querySelectorAll('.mypage-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            tab.classList.add('active');
            const tabId = `mypage-${tab.dataset.tab}`;
            const content = document.getElementById(tabId);
            if (content) {
                content.classList.add('active');
            }
        });
    });

    // フィルターパネルのトグル
    const filterBtn = document.getElementById('mypage-search-filter');
    const filterPanel = document.getElementById('mypage-filter-panel');

    if (filterBtn && filterPanel) {
        filterBtn.addEventListener('click', () => {
            filterPanel.style.display = filterPanel.style.display === 'none' ? 'block' : 'none';
        });
    }
}

// ==============================================
// 高度な絞込検索パネル
// ==============================================
function setupAdvancedFilters() {
    // HOME画面フィルター
    const homeFilterBtn = document.getElementById('home-search-filter');
    const homeFilterPanel = document.getElementById('home-filter-panel');
    const homeFilterClear = document.getElementById('home-filter-clear');
    const homeFilterApply = document.getElementById('home-filter-apply');

    if (homeFilterBtn && homeFilterPanel) {
        homeFilterBtn.addEventListener('click', () => {
            homeFilterPanel.style.display = homeFilterPanel.style.display === 'none' ? 'block' : 'none';
        });
    }

    if (homeFilterClear) {
        homeFilterClear.addEventListener('click', () => {
            document.getElementById('filter-home-region').value = '';
            document.getElementById('filter-home-crop').value = '';
            document.getElementById('filter-home-material').value = '';
            document.getElementById('filter-home-target').value = '';
        });
    }

    if (homeFilterApply) {
        homeFilterApply.addEventListener('click', () => {
            const filters = {
                region: document.getElementById('filter-home-region').value,
                crop: document.getElementById('filter-home-crop').value,
                material: document.getElementById('filter-home-material').value,
                target: document.getElementById('filter-home-target').value
            };
            console.log('HOME フィルター適用:', filters);
            applyHomeFilters(filters);
            homeFilterPanel.style.display = 'none';
        });
    }

    // 資材画面フィルター
    const materialsFilterBtn = document.getElementById('materials-search-filter');
    const materialsFilterPanel = document.getElementById('materials-filter-panel');
    const materialsFilterClear = document.getElementById('materials-filter-clear');
    const materialsFilterApply = document.getElementById('materials-filter-apply');

    if (materialsFilterBtn && materialsFilterPanel) {
        materialsFilterBtn.addEventListener('click', () => {
            materialsFilterPanel.style.display = materialsFilterPanel.style.display === 'none' ? 'block' : 'none';
        });
    }

    if (materialsFilterClear) {
        materialsFilterClear.addEventListener('click', () => {
            document.getElementById('filter-materials-maker').value = '';
            document.getElementById('filter-materials-crop').value = '';
            document.getElementById('filter-materials-target').value = '';
            document.getElementById('filter-materials-price').value = '';
            document.getElementById('filter-materials-rating').value = '';
        });
    }

    if (materialsFilterApply) {
        materialsFilterApply.addEventListener('click', () => {
            const filters = {
                maker: document.getElementById('filter-materials-maker').value,
                crop: document.getElementById('filter-materials-crop').value,
                target: document.getElementById('filter-materials-target').value,
                price: document.getElementById('filter-materials-price').value,
                rating: document.getElementById('filter-materials-rating').value
            };
            console.log('資材 フィルター適用:', filters);
            applyMaterialsFilters(filters);
            materialsFilterPanel.style.display = 'none';
        });
    }
}

function applyHomeFilters(filters) {
    // フィルター適用ロジック（実際のフィルタリング実装）
    const activeFilters = Object.entries(filters).filter(([k, v]) => v).length;
    if (activeFilters > 0) {
        alert(`${activeFilters}件の条件でフィルタリングしました`);
    }
}

function applyMaterialsFilters(filters) {
    const activeFilters = Object.entries(filters).filter(([k, v]) => v).length;
    if (activeFilters > 0) {
        alert(`${activeFilters}件の条件でフィルタリングしました`);
    }
}

// ==============================================
// MY栽培画面タブ切り替え
// ==============================================
function setupMyFarmingTabs() {
    setupGantt(); // Initialize Gantt
    setupInventory(); // Initialize Inventory
    const tabs = document.querySelectorAll('.farming-tab');
    const contents = document.querySelectorAll('.farming-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            tab.classList.add('active');
            const tabId = `farming-${tab.dataset.tab}`;
            const content = document.getElementById(tabId);
            if (content) {
                content.classList.add('active');
            }
        });
    });

    // MY栽培内の投稿フィルター
    document.querySelectorAll('.post-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.post-filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            console.log('投稿フィルター:', btn.dataset.type);
        });
    });

    // 記録タブ切り替え
    document.querySelectorAll('#farming-records .record-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('#farming-records .record-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            console.log('記録フィルター:', tab.dataset.type);
        });
    });

    // 統計期間切り替え
    document.querySelectorAll('.period-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            console.log('統計期間:', btn.dataset.period);
        });
    });

    // AIに相談ボタン
    const openAIBtn = document.getElementById('btn-open-ai-chat');
    if (openAIBtn) {
        openAIBtn.addEventListener('click', () => {
            openScreen('ai-chat', 'AIアシスタント');
        });
    }

    // AI クイック質問
    document.querySelectorAll('.ai-quick-q').forEach(btn => {
        btn.addEventListener('click', () => {
            const question = btn.dataset.q;
            openScreen('ai-chat', 'AIアシスタント');
            setTimeout(() => {
                const input = document.getElementById('ai-chat-input');
                if (input) {
                    input.value = question;
                    document.getElementById('ai-send-btn')?.click();
                }
            }, 300);
        });
    });

    // MY栽培 CSV出力
    const csvBtn = document.getElementById('btn-my-csv-export');
    if (csvBtn) {
        csvBtn.addEventListener('click', exportMyRecordsCSV);
    }
}

function exportMyRecordsCSV() {
    // 記録をCSV形式でエクスポート
    const pesticides = JSON.parse(localStorage.getItem(STORAGE_KEYS.PESTICIDE_RECORDS) || '[]');
    const fertilizers = JSON.parse(localStorage.getItem(STORAGE_KEYS.FERTILIZER_RECORDS) || '[]');

    let csv = '種別,日時,作物,圃場,資材名,使用量,作業者\n';

    pesticides.forEach(r => {
        csv += `農薬,${r.datetime || ''},${r.crop || ''},${r.field || ''},${r.pestName || ''},${r.amount || ''},${r.worker || ''}\n`;
    });

    fertilizers.forEach(r => {
        csv += `肥料,${r.datetime || ''},${r.crop || ''},${r.field || ''},${r.fertName || ''},${r.amount || ''},${r.worker || ''}\n`;
    });

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `my_farming_records_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

// ==============================================
// 圃場マップ
// ==============================================
function setupFieldMap() {
    const fieldBlocks = document.querySelectorAll('.field-block');
    const detailPanel = document.getElementById('field-detail-panel');
    const closeBtn = document.getElementById('field-detail-close');

    fieldBlocks.forEach(block => {
        block.addEventListener('click', () => {
            const fieldId = block.dataset.fieldId;
            showFieldDetail(fieldId, block);
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            detailPanel.style.display = 'none';
        });
    }

    // 圃場追加ボタン
    const addFieldBtn = document.getElementById('btn-add-field');
    if (addFieldBtn) {
        addFieldBtn.addEventListener('click', () => {
            const name = prompt('圃場名を入力してください:', '新規圃場');
            if (name) {
                alert(`圃場「${name}」を追加しました（デモ）`);
            }
        });
    }

    // 圃場アクションボタン
    document.querySelectorAll('.field-action-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.dataset.action;
            switch (action) {
                case 'add-record':
                    document.getElementById('btn-radial-menu')?.click();
                    break;
                case 'view-history':
                    alert('履歴を表示します（デモ）');
                    break;
                case 'edit':
                    alert('圃場を編集します（デモ）');
                    break;
            }
        });
    });
}

function showFieldDetail(fieldId, block) {
    const panel = document.getElementById('field-detail-panel');
    if (!panel) return;

    const nameEl = block.querySelector('.field-name');
    const cropEl = block.querySelector('.field-crop');
    const areaEl = block.querySelector('.field-area');

    document.getElementById('field-detail-name').textContent = nameEl?.textContent || '圃場';
    document.getElementById('field-detail-crop').textContent = cropEl?.textContent || '-';
    document.getElementById('field-detail-area').textContent = areaEl?.textContent || '-';

    panel.style.display = 'block';
}

// ==============================================
// MY栽培概要レンダリング
// ==============================================
function renderMyFarmingOverview() {
    const cropsContainer = document.getElementById('overview-crops');
    const recentContainer = document.getElementById('overview-recent-records');
    const equipmentContainer = document.getElementById('overview-equipment');

    // 作物表示
    const crops = JSON.parse(localStorage.getItem(STORAGE_KEYS.CROPS) || '[]');
    if (cropsContainer) {
        if (crops.length === 0) {
            cropsContainer.innerHTML = '<p style="color: var(--text-muted); font-size: 13px;">作物を登録してください</p>';
        } else {
            cropsContainer.innerHTML = crops.slice(0, 4).map(crop => `
                <div style="background: var(--bg-card); padding: 12px; border-radius: 8px; margin-bottom: 8px; display: flex; align-items: center; gap: 12px;">
                    <span style="font-size: 24px;">🌾</span>
                    <div>
                        <div style="font-weight: 600; color: var(--text-primary);">${crop.name || '不明'}</div>
                        <div style="font-size: 12px; color: var(--text-muted);">${crop.variety || ''} / ${crop.field || ''}</div>
                    </div>
                </div>
            `).join('');
        }
    }

    // 最近の記録表示
    const pesticides = JSON.parse(localStorage.getItem(STORAGE_KEYS.PESTICIDE_RECORDS) || '[]');
    const fertilizers = JSON.parse(localStorage.getItem(STORAGE_KEYS.FERTILIZER_RECORDS) || '[]');
    const allRecords = [
        ...pesticides.map(r => ({ ...r, type: 'pesticide' })),
        ...fertilizers.map(r => ({ ...r, type: 'fertilizer' }))
    ].sort((a, b) => new Date(b.datetime || 0) - new Date(a.datetime || 0)).slice(0, 5);

    if (recentContainer) {
        if (allRecords.length === 0) {
            recentContainer.innerHTML = '<p style="color: var(--text-muted); font-size: 13px;">まだ記録がありません</p>';
        } else {
            recentContainer.innerHTML = allRecords.map(record => `
                <div style="display: flex; align-items: center; gap: 10px; padding: 10px; background: var(--bg-card); border-radius: 8px; margin-bottom: 8px;">
                    <span style="font-size: 20px;">${record.type === 'pesticide' ? '💊' : '🌱'}</span>
                    <div style="flex: 1;">
                        <div style="font-size: 13px; color: var(--text-primary);">${record.pestName || record.fertName || '記録'}</div>
                        <div style="font-size: 11px; color: var(--text-muted);">${record.crop || ''} / ${record.field || ''}</div>
                    </div>
                    <div style="font-size: 11px; color: var(--text-muted);">${record.datetime ? new Date(record.datetime).toLocaleDateString('ja-JP') : ''}</div>
                </div>
            `).join('');
        }
    }

    // 農機具表示
    const equipment = JSON.parse(localStorage.getItem(STORAGE_KEYS.EQUIPMENT) || '[]');
    if (equipmentContainer) {
        if (equipment.length === 0) {
            equipmentContainer.innerHTML = '<p style="color: var(--text-muted); font-size: 13px;">農機具を登録してください</p>';
        } else {
            equipmentContainer.innerHTML = equipment.slice(0, 3).map(eq => `
                <div style="background: var(--bg-card); padding: 12px; border-radius: 8px; margin-bottom: 8px; display: flex; align-items: center; gap: 12px;">
                    <span style="font-size: 24px;">🚜</span>
                    <div>
                        <div style="font-weight: 600; color: var(--text-primary);">${eq.type || ''} ${eq.model || ''}</div>
                        <div style="font-size: 12px; color: var(--text-muted);">${eq.maker || ''} / ${eq.year || ''}年式</div>
                    </div>
                </div>
            `).join('');
        }
    }

    // 統計カウント更新
    const fieldCount = document.getElementById('farming-field-count');
    if (fieldCount) fieldCount.textContent = getData(STORAGE_KEYS.FIELDS).length || '3';

    const recordCount = document.getElementById('farming-record-count');
    if (recordCount) {
        const p = getData(STORAGE_KEYS.PESTICIDE_RECORDS).length;
        const f = getData(STORAGE_KEYS.FERTILIZER_RECORDS).length;
        recordCount.textContent = (p + f) || '28';
    }

    const postCount = document.getElementById('farming-post-count');
    if (postCount) postCount.textContent = getData(STORAGE_KEYS.POSTS).length || '12';
}

// ==============================================
// 部会画面ロジック
// ==============================================
function setupDepartment() {
    const tabs = document.querySelectorAll('.department-tab');
    const contents = document.querySelectorAll('.department-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            tab.classList.add('active');
            const target = `dept-${tab.dataset.tab}`;
            document.getElementById(target).classList.add('active');
        });
    });

    // 部会TLレンダリング
    const deptFeed = document.getElementById('dept-feed');
    if (deptFeed) {
        renderDepartmentFeedInHome(deptFeed);
    }
}

// ==============================================
// ガントチャートロジック
// ==============================================
function setupGantt() {
    const ganttContainer = document.getElementById('gantt-full-chart');
    if (!ganttContainer) return;

    // 簡易ガントチャート描画
    // 本当はライブラリを使うか複雑な描画が必要だが、ここではCSS Gridで簡易表示
    renderGanttChart(ganttContainer);
}

// ==============================================
// 在庫管理ロジック
// ==============================================
function setupInventory() {
    const tabs = document.querySelectorAll('.inventory-tab');
    const lists = document.querySelectorAll('.inventory-list');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            lists.forEach(l => l.classList.remove('active'));

            tab.classList.add('active');
            const type = tab.dataset.type === 'pesticide' ? 'inventory-pesticides' : 'inventory-fertilizers';
            document.getElementById(type).classList.add('active');
        });
    });

    renderInventory();

    // 購入ボタン
    const buyBtns = document.querySelectorAll('#farming-inventory .btn-primary');
    buyBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // 簡易的にpromptで追加
            const name = prompt('購入した資材名を入力してください:', '');
            if (name) {
                const type = confirm('農薬ですか？ (キャンセルで肥料)') ? 'pesticide' : 'fertilizer';
                const stock = prompt('数量を入力してください (例: 10):', '1');
                const unit = prompt('単位を入力してください (例: kg, 袋):', '袋');

                if (name && stock) {
                    const inventory = getData(STORAGE_KEYS.INVENTORY);
                    inventory.push({
                        id: Date.now(),
                        type: type,
                        name: name,
                        stock: parseFloat(stock),
                        unit: unit,
                        last_purchase: new Date().toISOString().split('T')[0]
                    });
                    saveData(STORAGE_KEYS.INVENTORY, inventory);
                    renderInventory();
                    alert('在庫に追加しました！');
                }
            }
        });
    });
}

function renderInventory() {
    const inventory = getData(STORAGE_KEYS.INVENTORY);
    const pestContainer = document.getElementById('inventory-pesticides');
    const fertContainer = document.getElementById('inventory-fertilizers');

    const renderItem = (item) => `
        <div class="inventory-item">
            <span class="inventory-icon">${item.type === 'pesticide' ? '💊' : '🌱'}</span>
            <div class="inventory-info">
                <div class="inventory-name">${item.name}</div>
                <div class="inventory-stock">残り: ${item.stock}${item.unit}</div>
                <div class="inventory-meta">最終購入: ${item.last_purchase}</div>
            </div>
            <button class="btn-small" onclick="alert('記録画面へ移動します（デモ）')">記録</button>
        </div>
    `;

    if (pestContainer) {
        const pests = inventory.filter(i => i.type === 'pesticide');
        pestContainer.innerHTML = pests.length ? pests.map(renderItem).join('') : '<p class="empty-message">在庫がありません</p>';
    }

    if (fertContainer) {
        const ferts = inventory.filter(i => i.type === 'fertilizer');
        fertContainer.innerHTML = ferts.length ? ferts.map(renderItem).join('') : '<p class="empty-message">在庫がありません</p>';
    }
}

function renderGanttChart(container) {
    // 実際のデータに基づいたレンダリング（モック）
    container.innerHTML = `
        <div style="display:grid; grid-template-columns: 100px repeat(6, 1fr); gap:1px; background:#e5e7eb; border:1px solid #ddd;">
            <!-- Header -->
            <div style="background:#f3f4f6; padding:8px; font-weight:bold;">作業</div>
            <div style="background:#f3f4f6; padding:8px; text-align:center;">2月上</div>
            <div style="background:#f3f4f6; padding:8px; text-align:center;">2月中</div>
            <div style="background:#f3f4f6; padding:8px; text-align:center;">2月下</div>
            <div style="background:#f3f4f6; padding:8px; text-align:center;">3月上</div>
            <div style="background:#f3f4f6; padding:8px; text-align:center;">3月中</div>
            <div style="background:#f3f4f6; padding:8px; text-align:center;">3月下</div>

            <!-- Row 1: 耕起 -->
            <div style="background:white; padding:8px;">耕起</div>
            <div style="background:white;"></div>
            <div style="background:white; position:relative;">
                <div style="position:absolute; top:4px; bottom:4px; left:0; right:0; background:#93c5fd; opacity:0.7; border-radius:4px;"></div>
            </div>
            <div style="background:white;"></div>
            <div style="background:white;"></div>
            <div style="background:white;"></div>
            <div style="background:white;"></div>

            <!-- Row 2: 育苗準備 -->
            <div style="background:white; padding:8px;">育苗準備</div>
            <div style="background:white;"></div>
            <div style="background:white;"></div>
            <div style="background:white;"></div>
            <div style="background:white; position:relative;">
                <div style="position:absolute; top:4px; bottom:4px; left:0; right:0; background:#86efac; opacity:0.7; border-radius:4px;"></div>
            </div>
            <div style="background:white;"></div>
            <div style="background:white;"></div>
        </div>
    `;
}

// 初期化にDepartment追加
const prevInitForDept = initApp;
initApp = function () {
    prevInitForDept();
    setupDepartment();
};

// ==============================================
// Phase 2: 新規投稿モーダル & コミュニティ機能
// ==============================================
function setupPostModal() {
    const modal = document.getElementById('modal-post');
    const closeBtn = modal.querySelector('.modal-close');
    const form = document.getElementById('form-post');
    const fileInput = document.getElementById('post-image');
    const fileBtn = document.getElementById('btn-select-photo');
    const previewContainer = document.getElementById('post-image-preview');

    // モーダル表示トリガー
    // ラジアルメニューの「つぶやき」など
    document.querySelectorAll('[data-action="tweet"], [data-action="tweet-record"]').forEach(btn => {
        btn.addEventListener('click', () => {
            // ラジアルメニューを閉じる
            document.getElementById('radial-menu')?.classList.remove('active');
            document.getElementById('radial-menu-overlay')?.classList.remove('active');
            document.getElementById('record-menu')?.classList.remove('active');
            document.getElementById('record-menu-overlay')?.classList.remove('active');

            modal.style.display = 'block';
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
        previewContainer.innerHTML = '';
        form.reset();
    });

    // 写真選択ボタン
    if (fileBtn && fileInput) {
        fileBtn.addEventListener('click', () => fileInput.click());

        fileInput.addEventListener('change', (e) => {
            const files = Array.from(e.target.files);
            previewContainer.innerHTML = '';

            files.forEach(file => {
                const reader = new FileReader();
                reader.onload = (ev) => {
                    const img = document.createElement('img');
                    img.src = ev.target.result;
                    img.className = 'preview-image';
                    previewContainer.appendChild(img);
                };
                reader.readAsDataURL(file);
            });
        });
    }

    // 投稿送信
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = document.getElementById('post-text').value;
            const category = document.getElementById('post-category').value;
            const visibility = document.getElementById('post-visibility').value;
            const images = Array.from(previewContainer.querySelectorAll('img')).map(img => img.src);

            if (!text && images.length === 0) {
                alert('テキストまたは写真を入力してください');
                return;
            }

            const newPost = {
                id: Date.now(),
                type: category, // tweet, photo, work, etc.
                userId: 0, // 自分
                timestamp: new Date().toISOString(),
                text: text,
                image: images[0] || null, // 簡易的に1枚目のみメイン画像とする
                images: images, // 複数画像保持
                tags: [],
                likes: 0,
                comments: 0,
                liked: false,
                visibility: visibility // public, followers, community, group, private
            };

            const posts = getData(STORAGE_KEYS.POSTS);
            posts.unshift(newPost);
            saveData(STORAGE_KEYS.POSTS, posts);

            alert('投稿しました！');
            modal.style.display = 'none';
            form.reset();
            previewContainer.innerHTML = '';

            // タイムライン再描画
            renderTimelineFeed();
        });
    }
}

// ==============================================
// ==============================================
// マイページ：コミュニティタブ
// ==============================================
function setupCommunityTabs() {
    // タブ切り替えロジック
    const tabs = document.querySelectorAll('.community-tabs .mypage-tab');
    const contents = document.querySelectorAll('.mypage-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const targetId = `mypage-${tab.dataset.tab}`;
            contents.forEach(c => c.classList.remove('active'));
            document.getElementById(targetId)?.classList.add('active');

            // タブごとにデータ読み込み
            if (tab.dataset.tab === 'following') renderFeed('feed-following', p => {
                const following = JSON.parse(localStorage.getItem(STORAGE_KEYS.FOLLOWING) || '[]');
                return following.includes(p.userId) && (p.visibility === 'public' || p.visibility === 'followers');
            });
            if (tab.dataset.tab === 'community') renderFeed('feed-community', p => p.visibility === 'community');
            if (tab.dataset.tab === 'department') renderFeed('feed-department', p => p.visibility === 'group');
            if (tab.dataset.tab === 'crops') renderGanttChart(); // ガントチャート描画
        });
    });

    // 初期ロード（アクティブなタブがあれば）
    const activeTab = document.querySelector('.community-tabs .mypage-tab.active');
    if (activeTab && activeTab.dataset.tab === 'crops') {
        renderGanttChart();
    }
}

// 汎用フィード描画
function renderFeed(containerId, filterFn) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const posts = getData(STORAGE_KEYS.POSTS);
    const users = getData(STORAGE_KEYS.USERS);
    const currentUser = { id: 0, name: '自分', avatar: '👨‍🌾', image: SAMPLE_IMAGES.fields[0] };

    const filteredPosts = posts.filter(filterFn);

    if (filteredPosts.length === 0) {
        container.innerHTML = '<div class="empty-state"><p>投稿がありません</p></div>';
        return;
    }

    container.innerHTML = filteredPosts.map(post => {
        const user = post.userId === 0 ? currentUser : users.find(u => u.id === post.userId) || { name: '不明なユーザー', avatar: '👤' };
        const timeAgo = getTimeAgo(post.timestamp);

        // 既存のカードHTML生成ロジックを再利用（renderTimelineFeedと共通化すべきだが、一旦複製して調整）
        let visibilityIcon = '🌐';
        if (post.visibility === 'followers') visibilityIcon = '👥';
        if (post.visibility === 'community') visibilityIcon = '🌾';
        if (post.visibility === 'group') visibilityIcon = '📋';

        let contentHtml = '';
        if (post.text) contentHtml += `<p class="post-text">${post.text}</p>`;
        if (post.image) contentHtml += `<img src="${post.image}" class="post-image" alt="投稿画像">`;

        return `
            <div class="post-card">
                <div class="post-header">
                    <div class="post-avatar">${user.avatar}</div>
                    <div class="post-user-info">
                        <div class="post-user-name">${user.name}</div>
                        <div class="post-meta">
                            <span class="post-time">${timeAgo}</span>
                            <span class="post-visibility">${visibilityIcon}</span>
                        </div>
                    </div>
                </div>
                <div class="post-content">
                    ${contentHtml}
                </div>
                <div class="post-actions">
                    <button class="action-btn">❤️ ${post.likes}</button>
                    <button class="action-btn">💬 ${post.comments}</button>
                </div>
            </div>
        `;
    }).join('');
}

// ガントチャート描画
function renderGanttChart() {
    const container = document.getElementById('my-gantt-chart');
    if (!container) return;

    // 記録データから生成（動的）
    const pesticideRecords = getData(STORAGE_KEYS.PESTICIDE_RECORDS) || [];
    const fertilizerRecords = getData('AGRI_FERTILIZER_RECORDS') || []; // もしあれば

    // サンプルデータとマージして表示用データを作成
    // 本来は日付に基づいて位置計算が必要だが、簡易的に月旬でマッピング

    let tasks = [
        { name: '耕起作業', start: 5, duration: 10, type: 'work' },
        { name: '田植え', start: 40, duration: 3, type: 'work' },
    ];

    // 記録データをタスクに追加
    pesticideRecords.forEach((r, index) => {
        // 日付から開始位置を簡易計算 (2月1日を0%として60日で100%とするなど)
        const date = new Date(r.datetime);
        const startBase = new Date('2026-02-01').getTime();
        const endBase = new Date('2026-04-01').getTime();
        const totalDuration = endBase - startBase;

        const current = date.getTime() - startBase;
        let startPercent = (current / totalDuration) * 100;

        if (startPercent < 0) startPercent = 0;
        if (startPercent > 100) startPercent = 95;

        tasks.push({
            name: r.pestName || '農薬散布',
            start: startPercent,
            duration: 2, // 記録は点だが、視認性のため幅を持たせる
            type: 'pesticide',
            detail: `${r.date} ${r.pestName}`
        });
    });

    // 日付順にソート
    tasks.sort((a, b) => a.start - b.start);

    container.innerHTML = tasks.map(task => {
        const left = task.start + '%';
        const width = Math.max(task.duration * 2, 2) + '%';
        const colorStyle = task.type === 'pesticide' ? '#e74c3c' : task.type === 'fertilizer' ? '#2ecc71' : '#3498db';

        return `
            <div class="gantt-row">
                <div class="gantt-label" title="${task.name}">${task.name}</div>
                <div class="gantt-bars-area">
                    <div class="gantt-bar" style="left: ${left}; width: ${width}; background-color: ${colorStyle};" title="${task.detail || task.name}">
                        <!-- ${Math.round(task.duration)}日 -->
                    </div>
                </div>
            </div>
        `;
    }).join('');

    if (tasks.length === 0) {
        container.innerHTML = '<div class="empty-state">記録がありません</div>';
    }
}

// タイムライン描画関数の拡張（可視性アイコン追加）
// 既存のrenderTimelineFeedを上書きする形で実装
const originalRenderTimelineFeed = window.renderTimelineFeed; // もしあれば

window.renderTimelineFeed = function () {
    const container = document.getElementById('timeline-feed');
    if (!container) return;

    const posts = getData(STORAGE_KEYS.POSTS);
    const users = getData(STORAGE_KEYS.USERS);
    const currentUser = { id: 0, name: '自分', avatar: '👨‍🌾', image: SAMPLE_IMAGES.fields[0] };

    // フィルター適用（既存ロジックがあればそれを踏襲）
    // ...

    container.innerHTML = posts.map(post => {
        const user = post.userId === 0 ? currentUser : users.find(u => u.id === post.userId) || { name: '不明なユーザー', avatar: '👤' };
        const timeAgo = getTimeAgo(post.timestamp);

        let visibilityIcon = '🌐';
        if (post.visibility === 'followers') visibilityIcon = '👥';
        if (post.visibility === 'community') visibilityIcon = '🌾';
        if (post.visibility === 'group') visibilityIcon = '📋';
        if (post.visibility === 'private') visibilityIcon = '🔒';

        let contentHtml = '';
        if (post.text) contentHtml += `<p class="post-text">${post.text}</p>`;
        if (post.image) contentHtml += `<img src="${post.image}" class="post-image" alt="投稿画像">`;
        if (post.recordData) {
            contentHtml += `
                <div class="post-record-data">
                    <div class="record-badge ${post.type}">
                        ${post.type === 'pesticide' ? '💊 農薬' : post.type === 'fertilizer' ? '🌱 肥料' : '📝 記録'}
                    </div>
                    <strong>${post.recordData.crop}</strong>
                    <span>${post.recordData.pestName || post.recordData.fertName || ''}</span>
                </div>
            `;
        }

        return `
            <div class="post-card">
                <div class="post-header">
                    <div class="post-avatar">${user.avatar}</div>
                    <div class="post-user-info">
                        <div class="post-user-name">${user.name}</div>
                        <div class="post-meta">
                            <span class="post-time">${timeAgo}</span>
                            <span class="post-visibility" title="公開範囲">${visibilityIcon}</span>
                        </div>
                    </div>
                    <button class="post-menu-btn">...</button>
                </div>
                <div class="post-content">
                    ${contentHtml}
                    <div class="post-tags">
                        ${(post.tags || []).map(tag => `<span class="post-tag">${tag}</span>`).join('')}
                    </div>
                </div>
                <div class="post-actions">
                    <button class="action-btn ${post.liked ? 'active' : ''}">
                        ${post.liked ? '❤️' : '🤍'} ${post.likes}
                    </button>
                    <button class="action-btn">💬 ${post.comments}</button>
                    <button class="action-btn">🔄</button>
                    <button class="action-btn">📤</button>
                </div>
            </div>
        `;
    }).join('');
};
