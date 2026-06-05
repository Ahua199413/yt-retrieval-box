// ==UserScript==
// @name         YouTube 一鍵轉存 Retrieval Practice Markdown (Docker Box)
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  點擊 YouTube 影片時發送網址至本地 Docker 服務，擷取字幕並於 24 小時後銷毀
// @author       Antigravity
// @match        https://www.youtube.com/watch*
// @grant        GM_xmlhttpRequest
// ==/UserScript==

(function() {
    'use strict';

    function addButton() {
        if (document.getElementById('yt-retrieval-btn')) return;

        const container = document.querySelector('#above-the-fold') || document.querySelector('#primary-inner');
        if (!container) return;

        const btn = document.createElement('button');
        btn.id = 'yt-retrieval-btn';
        btn.innerText = '🧠 轉存 24h 記憶筆記';
        btn.style.cssText = `
            margin: 10px 0;
            padding: 8px 16px;
            background: linear-gradient(135deg, #6e8efb, #a777e3);
            color: white;
            border: none;
            border-radius: 20px;
            font-weight: bold;
            cursor: pointer;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            transition: all 0.3s ease;
            font-size: 14px;
        `;

        btn.onmouseover = () => btn.style.transform = 'scale(1.05)';
        btn.onmouseout = () => btn.style.transform = 'scale(1)';

        btn.onclick = () => {
            btn.innerText = '⏳ 擷取字幕中...';
            const url = window.location.href;
            
            GM_xmlhttpRequest({
                method: "POST",
                url: "http://localhost:8000/fetch",
                headers: {
                    "Content-Type": "application/json"
                },
                data: JSON.stringify({ url: url }),
                onload: function(response) {
                    try {
                        const res = JSON.parse(response.responseText);
                        if (res.status === 'success') {
                            btn.innerText = '✅ 已存入筆記 (24h銷毀)';
                            btn.style.background = '#4CAF50';
                        } else {
                            btn.innerText = '❌ 失敗: ' + (res.detail || '未知錯誤');
                            btn.style.background = '#f44336';
                        }
                    } catch(e) {
                        btn.innerText = '❌ 伺服器無回應';
                    }
                    setTimeout(() => {
                        btn.innerText = '🧠 轉存 24h 記憶筆記';
                        btn.style.background = 'linear-gradient(135deg, #6e8efb, #a777e3)';
                    }, 4000);
                }
            });
        };

        container.insertBefore(btn, container.firstChild);
    }

    // 監聽網址與頁面變化 (SPA)
    setInterval(addButton, 2000);
})();
