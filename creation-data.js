// creation-data.js
// 以后所有的视频数据都放在这里，修改后刷新页面即可生效！

const creationData = [
    { 
        platform: "BiliBili", lang: ["zh-CN", "zh-TW"], icon: "fa-brands fa-bilibili", class: "tag-bili", 
        title: "蛋仔派对×琵琶曲", 
        cover: "covers/bilibili2026-9-19.jpg", 
        url: "https://www.bilibili.com/video/BV1Q5eS61EHX/?spm_id_from=333.1387.0.0&vd_source=520250f3acd33cb4746959104b908adb",
        views: "2.2万",
        date: "2026-09-19"
    },
    { 
        platform: "Douyin", lang: ["zh-CN", "zh-TW"], icon: "fa-brands fa-tiktok", class: "tag-douyin", 
        title: "素 我来给你伴奏啦", 
        cover: "covers/doyin2026-7-6.webp", 
        url: "https://v.douyin.com/F-CZ8tlkhUE/",
        views: "2000+",
        date: "2026-07-06"
    },
    { 
        platform: "YouTube", lang: ["en", "ja", "ko"], icon: "fa-brands fa-youtube", class: "tag-yt", 
        title: "Eggy Party: Otherworld Adventure Review", 
        cover: "covers/youtube_cover.jpg", 
        url: "https://youtube.com/@蛋仔小鄒呀",
        views: "5.4万",
        date: "2026-11-25"
    },
    { 
        platform: "X (Twitter)", lang: ["en", "ja"], icon: "", class: "tag-x", 
        title: "New Skin showcase! #EggyParty", 
        cover: "covers/x_cover.jpg", 
        url: "https://x.com/dzpddzxzy",
        views: "1.2万",
        date: "2026-11-24"
    }
];

// 渲染逻辑
const xSvgIcon = `<svg viewBox="0 0 24 24" style="width: 24px; height: 24px; fill: currentColor;"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;

function renderCreationGrid() {
    const grid = document.getElementById('globalContentGrid');
    if (!grid) return;

    // 使用全局变量 currentLang
    grid.innerHTML = creationData.filter(c => c.lang.includes(window.currentLang || 'zh-CN')).map(item => {
        const iconHtml = item.icon === 'svg' ? xSvgIcon : `<i class="${item.icon}"></i>`;
        return `
        <div class="game-card" onclick="window.open('${item.url}', '_blank')">
            <div class="card-img-wrap">
                <img src="${item.cover}" onerror="this.src='https://placehold.co/600x400/111/333?text=Cover'">
                <span class="tag ${item.class}">${iconHtml} ${item.platform}</span>
            </div>
            <div class="card-info">
                <h4 class="card-title">${item.title}</h4>
                <div class="video-meta">
                    <span class="video-views"><i class="fa-solid fa-circle-play"></i> ${item.views}</span>
                    <span>${item.date}</span>
                </div>
            </div>
        </div>
        `;
    }).join('');
}
