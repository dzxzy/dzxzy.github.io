let isSeasonExpanded = false;
let seasonFilter = '';

const allSeasons = [
    { title: "S1-怪奇工厂", desc: "蛋仔岛的建立离不开它们", fileName: "S01-怪奇工厂.mp4" },
    { title: "S2-惊奇游乐园", desc: "欢迎来到怪象丛生的游乐园", fileName: "S02-惊奇游乐园.mp4" },
    { title: "S3-疯狂马戏团", desc: "这里的表演一定会让你流连忘返", fileName: "S03-疯狂马戏团.mp4" },
    { title: "S4-汪汪向前冲", desc: "勇敢汪汪向前冲", fileName: "S04-汪汪向前冲.mp4" },
    { title: "S5-糖果甜心", desc: "尽情享受糖果的甜蜜吧", fileName: "S05-糖果甜心.mp4" },
    { title: "S6-蛋糕蜜语", desc: "聆听蛋糕们的奇幻蜜语", fileName: "S06-蛋糕蜜语.mp4" },
    { title: "S7-音乐星企划", desc: "这首歌，带来爱与勇气的力量", fileName: "S07-音乐星企划.mp4" },
    { title: "S8-精灵之声", desc: "传说中的精灵，拥有振奋人心的力量", fileName: "S08-精灵之声.mp4" },
    { title: "S9-勇闯龙蛋岛", desc: "来自远古丛林的神秘客人", fileName: "S09-勇闯龙蛋岛.mp4" },
    { title: "S10-太空奇遇", desc: "和太空小队一起穿越浪漫星河", fileName: "S10-太空奇遇.mp4" },
    { title: "S11-梦幻星遇", desc: "美梦守护联盟，点亮你的每个梦境", fileName: "S11-梦幻星遇.mp4" },
    { title: "S12-寻秘狂欢", desc: "探寻隐秘故事，徜徉童话世界", fileName: "S12-寻秘狂欢.mp4" },
    { title: "S13-午夜魅影", desc: "穿越午夜迷雾，点亮幽暗的梦之舞台", fileName: "S13-午夜魅影.mp4" },
    { title: "S14-寻光冰雪", desc: "踏上未知的旅程，追寻自然的微光", fileName: "S14-寻光冰雪.mp4" },
    { title: "S15-玩具历险", desc: "穿过奇妙玩具世界，寻找神秘心愿瀑布", fileName: "S15-玩具历险.mp4" },
    { title: "S16-潮玩大作战", desc: "误入惊叫之旅，开启极限逃生", fileName: "S16-潮玩大作战.mp4" },
    { title: "S17-宝船拍卖夜", desc: "载满珍宝的游船，现已为你靠岸", fileName: "S17-宝船拍卖夜.mp4" },
    { title: "S18-深海逐金宴", desc: "深海的罪恶，皆因黄金的引诱", fileName: "S18-深海逐金宴.mp4" },
    { title: "S19-圆月哥特", desc: "神秘的古堡中流传着怎样的传说", fileName: "S19-圆月哥特.mp4" },
    { title: "S20-龙与剑之诗", desc: "我们的诗歌将流传后世", fileName: "S20-龙与剑之诗.mp4" },
    { title: "S21-时之回响", desc: "时针指向二十一，一切都会推倒重来", fileName: "S21-时之回响.mp4" },
    { title: "S22-金字塔传奇", desc: "探秘金字塔，书写新的传奇", fileName: "S22-金字塔传奇.mp4" },
    { title: "S23-绘梦校园", desc: "体验奇异的校园冒险", fileName: "S23-绘梦校园.mp4" },
    { title: "S24-蜜糖海迷踪", desc: "遨游神秘的蜜糖之海", fileName: "S24-蜜糖海迷踪.mp4" },
    { title: "S25-博物馆狂想", desc: "在博物馆度过奇妙之夜", fileName: "S25-博物馆狂想.mp4" },
    { title: "S26-国宝归乡", desc: "带国宝回家", fileName: "S26-国宝归乡.mp4" },
    { title: "S27-织梦寻星", desc: "点亮通往幸福的星图", fileName: "S27-织梦寻星.mp4" },
    { title: "S28-奇迹大马戏", desc: "爱是最伟大的奇迹", fileName: "S28-奇迹大马戏.mp4" },
    { title: "S29-心动魔法", desc: "泪与魔法，华丽变身", fileName: "S29-心动魔法.mp4" },
    { title: "S30-元气零食", desc: "一口零食，元气满满", fileName: "S30-元气零食.mp4" },
    { title: "S31-西湖寻缘", desc: "寻缘断桥上，相逢烟雨中", fileName: "S31-西湖寻缘.mp4" },
    { title: "S32-惊魂盛典", desc: "欢迎参加惊魂明星云集的晚宴", fileName: "S32-惊魂盛典.mp4" },
    { title: "S33-森林童话", desc: "童话故事，在此上演", fileName: "S33-森林童话.mp4" },
    { title: "S34-异界大冒险", desc: "异界共赴，相伴如故", fileName: "S34-异界大冒险.mp4" }
];

function getSeasonBtnLabel(expanded) {
    const lang = window.currentLang || 'zh-CN';
    const moreMap = { 'zh-CN': '查看更多', 'zh-TW': '查看更多', 'en': 'VIEW MORE', 'ja': 'もっと見る', 'ko': '더 보기' };
    const lessMap = { 'zh-CN': '收起', 'zh-TW': '收起', 'en': 'COLLAPSE', 'ja': '閉じる', 'ko': '접기' };
    return expanded ? (lessMap[lang] || '收起') : (moreMap[lang] || '查看更多');
}

function renderSeasons() {
    const grid = document.getElementById('seasonGrid');
    if (!grid) return;
    const btnMore = document.getElementById('btnSeasonMore');
    const btnClear = document.getElementById('btnClearSeasonFilter');
    const searchEl = document.getElementById('seasonSearchInput');

    let filtered = allSeasons;
    if (seasonFilter) {
        const kw = seasonFilter.toLowerCase();
        filtered = allSeasons.filter(v =>
            v.title.toLowerCase().includes(kw) ||
            v.desc.toLowerCase().includes(kw) ||
            v.fileName.toLowerCase().includes(kw)
        );
    }

    const total = filtered.length;
    let limit = 8;
    if (window.innerWidth < 768) limit = 1;
    else if (window.innerWidth < 1200) limit = 6;

    let display = filtered;
    if (!seasonFilter && !isSeasonExpanded && total > limit) {
        display = filtered.slice(0, limit);
    }

    if (btnClear) btnClear.style.display = seasonFilter ? 'inline-flex' : 'none';
    if (btnMore) {
        if (seasonFilter) {
            btnMore.style.display = 'none';
        } else if (total > limit || isSeasonExpanded) {
            btnMore.style.display = 'inline-flex';
            btnMore.innerText = getSeasonBtnLabel(isSeasonExpanded);
        } else {
            btnMore.style.display = 'none';
        }
    }

    if (!total) {
        grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:30px;color:var(--text-muted);">没有找到与“${seasonFilter}”相关的赛季视频</div>`;
        return;
    }

    grid.innerHTML = display.map((item, index) => {
        const img = `assets/banner${(index % 4) + 1}.jpg`;
        return `
            <div class="game-card" onclick="playVideo('${item.fileName}', '${item.title}', '${item.desc}')">
                <div class="card-img-wrap">
                    <img src="${img}" onerror="this.src='https://placehold.co/600x400/111/333?text=PV'">
                    <i class="fas fa-play" style="position:absolute; top:50%; left:50%; transform:translate(-50%, -50%); font-size:3rem; color:rgba(255,255,255,0.8); text-shadow:0 0 20px rgba(0,0,0,0.5); pointer-events:none;"></i>
                </div>
                <div class="card-info">
                    <h4 class="card-title" style="color:var(--primary);">${item.title}</h4>
                    <p style="font-size:0.85rem; color:var(--text-muted);">${item.desc}</p>
                </div>
            </div>
        `;
    }).join('');
}

function toggleSeasonExpand() {
    isSeasonExpanded = !isSeasonExpanded;
    renderSeasons();
}

function clearSeasonFilter() {
    seasonFilter = '';
    const searchEl = document.getElementById('seasonSearchInput');
    if (searchEl) searchEl.value = '';
    renderSeasons();
}

function hasSeasonMatch(keyword) {
    if (!keyword) return false;
    const kw = keyword.toLowerCase();
    return allSeasons.some(v =>
        v.title.toLowerCase().includes(kw) ||
        v.desc.toLowerCase().includes(kw) ||
        v.fileName.toLowerCase().includes(kw)
    );
}

function applySeasonFilter(keyword) {
    seasonFilter = keyword.trim();
    const searchEl = document.getElementById('seasonSearchInput');
    if (searchEl) searchEl.value = seasonFilter;
    isSeasonExpanded = true;
    renderSeasons();
}

const seasonSearchInputEl = document.getElementById('seasonSearchInput');
if (seasonSearchInputEl) {
    seasonSearchInputEl.addEventListener('input', (e) => {
        seasonFilter = e.target.value.trim();
        isSeasonExpanded = true;
        renderSeasons();
    });
    seasonSearchInputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            seasonFilter = e.target.value.trim();
            isSeasonExpanded = true;
            renderSeasons();
        }
    });
}

window.renderSeasons = renderSeasons;
window.toggleSeasonExpand = toggleSeasonExpand;
window.clearSeasonFilter = clearSeasonFilter;
window.hasSeasonMatch = hasSeasonMatch;
window.applySeasonFilter = applySeasonFilter;
window.getAllSeasons = () => allSeasons;
