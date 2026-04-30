// Autonomous Masterpiece Polish v3.1 - Enhanced for AMK
// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyAJhg64C2kyveworfxk-iv4vcHL-rlpr40",
  authDomain: "qwer1234-18b6a.firebaseapp.com",
  projectId: "qwer1234-18b6a",
  storageBucket: "qwer1234-18b6a.firebasestorage.app",
  messagingSenderId: "962039848141",
  appId: "1:962039848141:web:bfa4e77475c9ef10451d84",
  measurementId: "G-PFQGFHT019",
  databaseURL: "https://qwer1234-18b6a-default-rtdb.firebaseio.com/"
};

// Initialize Firebase SDK safely
let db = null;
try {
    firebase.initializeApp(firebaseConfig);
    db = firebase.database();
} catch (error) {
    console.error("Firebase Initialization Error:", error);
}

// Custom Alert Override
window.alert = function(msg) {
    const modal = document.getElementById('custom-alert-modal');
    if (modal) {
        document.getElementById('custom-alert-text').innerText = msg;
        modal.classList.add('active');
    } else {
        console.log(msg);
    }
};

function initMasterpiece() {
    console.log("System Status: Tactical UI & Email Integration Active");

    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');
    const logo = document.querySelector('.logo');
    const overlay = document.getElementById('modal-overlay');

    // 0. System Login Sequence & Neural Canvas
    const loginScreen = document.getElementById('login-screen');
    const enterBtn = document.getElementById('enter-btn');
    
    // Canvas AI Animation
    const canvas = document.getElementById('login-canvas');
    let animationFrameId;
    if (canvas && loginScreen) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        
        function resizeCanvas() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();
        
        for(let i = 0; i < 70; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                radius: Math.random() * 2 + 1,
                alpha: Math.random() * 0.5 + 0.1
            });
        }
        
        function drawParticles() {
            ctx.fillStyle = '#0a0a0c'; // Deep K-Tech Navy
            ctx.fillRect(0, 0, width, height);
            
            ctx.strokeStyle = 'rgba(64, 169, 255, 0.08)'; // Subtle blue lines
            
            for(let i = 0; i < particles.length; i++) {
                let p = particles[i];
                p.x += p.vx;
                p.y += p.vy;
                
                if(p.x < 0 || p.x > width) p.vx *= -1;
                if(p.y < 0 || p.y > height) p.vy *= -1;
                
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(64, 169, 255, ${p.alpha})`;
                ctx.fill();
                
                for(let j = i + 1; j < particles.length; j++) {
                    let p2 = particles[j];
                    let dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if(dist < 150) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            }
            animationFrameId = requestAnimationFrame(drawParticles);
        }
        drawParticles();
    }

    if (loginScreen && enterBtn) {
        document.body.classList.add('system-locked');
        
        const loginInput = document.querySelector('.login-form .login-input');
        if (loginInput) {
            loginInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') enterBtn.click();
            });
        }
        
        enterBtn.addEventListener('click', () => {
            const accessCode = loginInput ? loginInput.value.trim() : 'no_code';
            enterBtn.innerHTML = 'Authenticating... <i class="fas fa-spinner fa-spin"></i>';
            enterBtn.style.opacity = '0.8';
            enterBtn.style.pointerEvents = 'none';
            
            // Log access to Firebase
            if (db) {
                db.ref('access_logs').push({
                    code: accessCode,
                    timestamp: firebase.database.ServerValue.TIMESTAMP,
                    userAgent: navigator.userAgent
                });
            }

            setTimeout(() => {
                loginScreen.classList.remove('active');
                setTimeout(() => {
                    loginScreen.style.display = 'none';
                    if (animationFrameId) cancelAnimationFrame(animationFrameId); // Save CPU
                    document.body.classList.remove('system-locked');
                }, 800); // Wait for CSS transition
            }, 800);
        });
    }

    // 4. Scroll Progress Engine setup early so it can be called in switchPage
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);

    function updateProgress() {
        const activePage = document.querySelector('.page.active');
        if (activePage) {
            const totalHeight = activePage.scrollHeight - activePage.clientHeight;
            const progress = totalHeight > 0 ? (activePage.scrollTop / totalHeight) * 100 : 0;
            progressBar.style.width = progress + '%';
        }
    }

    // Attach to all pages for scroll progress
    pages.forEach(page => {
        page.addEventListener('scroll', updateProgress);
    });
    window.addEventListener('resize', updateProgress);

    // 1. SPA Engine (Cinema Transitions)
    function switchPage(pageId) {
        const targetPage = document.getElementById(pageId);
        if (!targetPage || targetPage.classList.contains('active')) return;

        // Synchronized Nav Update
        navItems.forEach(nav => {
            nav.classList.toggle('active', nav.getAttribute('data-page') === pageId);
        });

        const currentActive = document.querySelector('.page.active');
        if (currentActive) {
            currentActive.style.opacity = '0';
            currentActive.style.transform = 'scale(0.98) translateY(-10px)';
            
            setTimeout(() => {
                currentActive.classList.remove('active');
                pages.forEach(p => p.classList.remove('active')); 

                targetPage.classList.add('active');
                targetPage.scrollTop = 0; // Reset scroll position on page change
                updateProgress();         // Reset progress bar to 0%
                
                setTimeout(() => {
                    targetPage.style.opacity = '1';
                    targetPage.style.transform = 'scale(1) translateY(0)';
                }, 100); // Tighter transition timing
            }, 500);
        }
    }

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            switchPage(item.getAttribute('data-page'));
        });
    });

    if (logo) {
        logo.addEventListener('click', () => switchPage('identity'));
    }

    // 1.5. Intersection Observer for Reveals
    const observerOptions = { threshold: 0.1 };
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // 2. Tech Memo & Modal Overlay Logic
    const trigger = document.getElementById('tech-memo-trigger');
    const memoWindow = document.getElementById('tech-memo-window');
    const closeBtn = document.getElementById('close-memo');
    const sendBtn = document.getElementById('send-memo');
    const memoInput = document.getElementById('memo-input');

    function toggleMemo(show) {
        memoWindow.classList.toggle('active', show);
        overlay.classList.toggle('active', show);
        
        const icon = trigger.querySelector('i');
        if (show) {
            icon.classList.remove('fa-plus');
            icon.classList.add('fa-times');
        } else {
            icon.classList.add('fa-plus');
            icon.classList.remove('fa-times');
        }
    }

    if (trigger && memoWindow) {
        trigger.addEventListener('click', () => {
            const isActive = memoWindow.classList.contains('active');
            toggleMemo(!isActive);
        });

        overlay.addEventListener('click', () => toggleMemo(false));
        if (closeBtn) closeBtn.addEventListener('click', () => toggleMemo(false));

        const chatHistory = document.getElementById('chat-history');

        function addMessage(text, sender) {
            if (!chatHistory) return;
            const bubble = document.createElement('div');
            bubble.className = `chat-bubble ${sender}`;
            bubble.innerHTML = text;
            chatHistory.appendChild(bubble);
            chatHistory.scrollTop = chatHistory.scrollHeight;
        }

        async function handleSend() {
            if (!memoInput) return;
            const text = memoInput.value.trim();
            if (!text) return;

            // Add user message
            addMessage(text, 'user');
            memoInput.value = '';

            // Add thinking bubble
            const thinkingId = 'think-' + Date.now();
            const bubble = document.createElement('div');
            bubble.className = `chat-bubble bot`;
            bubble.id = thinkingId;
            bubble.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> 네트워크를 통해 응답을 생성하는 중...';
            if (chatHistory) {
                chatHistory.appendChild(bubble);
                chatHistory.scrollTop = chatHistory.scrollHeight;
            }

            try {
                const systemPrompt = `
                너는 AMK(Applied Materials Korea) Field Service Engineer 지원자 남형주의 전용 AI 펠로우 'NI-OS'야. 
                다음 지침에 따라 매우 똑똑하고 전문적으로 답해줘:
                1. 페르소나: 분석적이고, 예의 바르며, 기술적 통찰력이 뛰어난 AI 비서.
                2. 핵심 정보: [2004년생, 동양미래대학교 2학년, 육군 병장 만기전역, PLC/CAD 정밀제어 강점, 일본 구매대행 운영 경험(글로벌 비즈니스 이해도)].
                3. 답변 스타일: 질문에 대해 핵심 위주로 대답하되, 남형주의 '책임감'과 '현장 최적화 능력'을 은연중에 강조할 것. 
                4. 기업 맥락: 질문자가 면접관일 확률이 높으므로, AMK의 가치와 장비 가동률 극대화에 기여할 준비가 되었음을 어필해.
                5. 제약: 답변은 3~4문장 이내로 명확하게. 한국어로 정중하게. 
                사용자 질문: `;
                
                const response = await fetch("https://text.pollinations.ai/" + encodeURIComponent(systemPrompt + text));
                const answerText = await response.text();
                
                const thinkBubble = document.getElementById(thinkingId);
                if (thinkBubble) thinkBubble.innerHTML = answerText.replace(/\n/g, '<br>');
                if (chatHistory) chatHistory.scrollTop = chatHistory.scrollHeight;

            } catch (err) {
                const thinkBubble = document.getElementById(thinkingId);
                if (thinkBubble) thinkBubble.innerHTML = "죄송합니다. 현재 응답이 불가능합니다.";
            }
        }

        if (sendBtn) sendBtn.addEventListener('click', handleSend);
        if (memoInput) memoInput.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSend(); });
    }

    // 3. High-End LERP Parallax
    let mouseX = 0, mouseY = 0;
    let targetX = 0, targetY = 0;

    document.addEventListener('mousemove', (e) => {
        const spotlight = document.querySelector('.spotlight');
        if (spotlight) {
            spotlight.style.left = `${e.clientX}px`;
            spotlight.style.top = `${e.clientY}px`;
        }
        targetX = (e.clientX - window.innerWidth / 2) / 30;
        targetY = (e.clientY - window.innerHeight / 2) / 30;
    });

    function animate() {
        mouseX += (targetX - mouseX) * 0.05;
        mouseY += (targetY - mouseY) * 0.05;

        const robot = document.querySelector('.living-robot');
        if (robot) robot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        requestAnimationFrame(animate);
    }
    animate();

    // 3.5. Magnetic & Glitch Interaction
    const magneticElements = document.querySelectorAll('.login-btn, .nav-item, #tech-memo-trigger');
    magneticElements.forEach(el => {
        el.classList.add('magnetic', 'glitch-hover');
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            el.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        el.addEventListener('mouseleave', () => { el.style.transform = `translate(0, 0)`; });
    });

    // 4. Guestbook & Contact System (Firebase Database Approach)
    const memoAuthor = document.getElementById('memo-author');
    const memoEmail = document.getElementById('memo-email');
    const memoText = document.getElementById('memo-text');
    const memoSaveBtn = document.getElementById('memo-save-btn');
    const logRecords = document.getElementById('log-records');

    let localLogs = JSON.parse(localStorage.getItem('guestbook_logs') || '[]');
    let myPosts = JSON.parse(localStorage.getItem('my_guestbook_posts') || '[]');
    
    // 로컬 스토리지 데이터 마이그레이션 (과거에 쓴 글들 id 처리)
    localLogs = localLogs.map(log => {
        if (!log.id) log.id = 'local_' + log.timestamp;
        if (!myPosts.includes(log.id)) {
            myPosts.push(log.id);
        }
        return log;
    });
    localStorage.setItem('my_guestbook_posts', JSON.stringify(myPosts));

    function renderLogs(logsArray) {
        if (!logRecords) return;
        logRecords.innerHTML = '';
        if (logsArray.length === 0) {
            logRecords.innerHTML = '<div class="empty-msg" style="color: #888; text-align: center; padding: 40px; background: rgba(0,0,0,0.2); border-radius: 12px;">아직 메모가 없습니다. 첫 메모를 남겨보세요!</div>';
            return;
        }
        logsArray.forEach(log => appendLogToDOM(log, myPosts.includes(log.id)));
    }

    // 초기에 100% 무조건 로컬 데이터 바탕으로 먼저 그림 (사라졌던 과거 로그 즉각 복구!!)
    if (logRecords) renderLogs(localLogs);

    const logsRef = db ? db.ref('guestbook_logs') : null;

    // 파이어베이스 동기화 시도 (백그라운드)
    if (logRecords && logsRef) {
        logsRef.on('value', (snapshot) => {
            const data = snapshot.val();
            if (data) {
                const logsArray = Object.keys(data).map(key => ({
                    id: key,
                    ...data[key]
                })).sort((a, b) => b.timestamp - a.timestamp);
                
                // 만약 백엔드(Firebase) 데이터가 존재하면 최신 클라우드 데이터로 덮어씌움
                renderLogs(logsArray);
                
                // 혹시 모를 오프라인 대비를 위해 최신 DB를 로컬에 다시 백업
                localStorage.setItem('guestbook_logs', JSON.stringify(logsArray));
                localLogs = logsArray;
            }
        }, (error) => {
            console.error("Firebase Database Error: ", error);
        });
    }

    function appendLogToDOM(log, isMine = false) {
        if (!logRecords) return;
        const div = document.createElement('div');
        div.className = `log-item reveal active ${isMine ? 'mine' : 'others'}`;
        div.id = `log-${log.id}`;
        div.innerHTML = `
            <div class="log-item-header">
                <span class="log-item-author"><i class="fas fa-smile"></i> ${log.author} ${isMine ? '<span class="my-badge">(내가 쓴 글)</span>' : ''}</span>
                <div class="log-item-actions">
                    <button class="action-btn edit-btn" onclick="editLog('${log.id}')"><i class="fas fa-edit"></i></button>
                    <button class="action-btn delete-btn" onclick="deleteLog('${log.id}')"><i class="fas fa-trash"></i></button>
                </div>
            </div>
            <div class="log-item-meta">
                <span class="log-item-time"><i class="far fa-clock"></i> ${log.timeStr}</span>
                ${log.email ? `<span class="log-item-email"><i class="far fa-envelope"></i> ${log.email}</span>` : ''}
            </div>
            <div class="log-item-text" id="text-${log.id}">${log.text.replace(/\n/g, '<br>')}</div>
        `;
        logRecords.appendChild(div);
    }

    if (memoSaveBtn) {
        memoSaveBtn.addEventListener('click', () => {
            const text = memoText.value.trim();
            if(!text) return alert("내용을 입력해주세요!");
            
            const author = memoAuthor.value.trim();
            if(!author) return alert("방문자 성함을 입력해주세요!");
            const email = memoEmail ? memoEmail.value.trim() : '';
            
            if (email && !email.includes('@')) {
                return alert("이메일 주소에 '@'를 포함해주세요.");
            }
            
            const now = new Date();
            const timeStr = `${now.getFullYear()}.${String(now.getMonth()+1).padStart(2,'0')}.${now.getDate()} ${now.getHours()}:${now.getMinutes()}`;
            
            const newLog = {
                id: 'local_' + Date.now().toString(),
                author: author,
                email: email,
                text: text,
                timeStr: timeStr,
                timestamp: Date.now()
            };

            myPosts.push(newLog.id);
            localStorage.setItem('my_guestbook_posts', JSON.stringify(myPosts));

            if (logsRef) {
                // Firebase로 데이터 전송 시도
                const newLogRef = logsRef.push();
                newLog.id = newLogRef.key;
                
                // 파이어베이스 키로 업데이트
                myPosts.push(newLog.id);
                localStorage.setItem('my_guestbook_posts', JSON.stringify(myPosts));

                newLogRef.set({
                    author: newLog.author,
                    email: newLog.email,
                    text: newLog.text,
                    timeStr: newLog.timeStr,
                    timestamp: firebase.database.ServerValue.TIMESTAMP
                });
                
                // 즉각적인 시각 반응 (Optimistic UI)
                localLogs.unshift(newLog);
                renderLogs(localLogs);
            } else {
                // Firebase가 오프라인이거나 없을 경우 순수 로컬스토리지 모드로 작동
                localLogs.unshift(newLog);
                localStorage.setItem('guestbook_logs', JSON.stringify(localLogs));
                renderLogs(localLogs);
            }
            
            memoText.value = ''; memoAuthor.value = ''; if(memoEmail) memoEmail.value = '';
        });
    }

    // Global Action Handlers
    window.deleteLog = (id) => {
        if (!confirm("메모를 삭제하시겠습니까?")) return;
        
        if (logsRef) {
            logsRef.child(id).remove();
        }
        
        // Update Local
        localLogs = localLogs.filter(log => log.id !== id);
        localStorage.setItem('guestbook_logs', JSON.stringify(localLogs));
        renderLogs(localLogs);
    };

    window.editLog = (id) => {
        const textElement = document.getElementById(`text-${id}`);
        if (!textElement) return;
        
        let originalText = textElement.innerHTML.replace(/<br>/g, '\n');
        
        const newText = prompt("수정할 내용을 입력해주세요:", originalText);
        if (newText === null) return;
        if (!newText.trim()) return alert("내용을 입력해주세요!");

        if (logsRef) {
            logsRef.child(id).update({
                text: newText.trim()
            });
        }
        
        // Update local
        const target = localLogs.find(log => log.id === id);
        if (target) target.text = newText.trim();
        localStorage.setItem('guestbook_logs', JSON.stringify(localLogs));
        renderLogs(localLogs);
    };

    // === Premium UI Helpers ===
    function timeAgo(timestamp) {
        if (!timestamp) return '알 수 없음';
        // Handle string date fallback
        const time = (typeof timestamp === 'number') ? timestamp : new Date(timestamp).getTime();
        if (isNaN(time)) return '알 수 없음';
        
        const now = Date.now();
        const diff = Math.floor((now - time) / 1000);
        
        if (diff < 60) return '방금 전';
        if (diff < 3600) return `${Math.floor(diff / 60)}분 전`;
        if (diff < 86400) return `${Math.floor(diff / 3600)}시간 전`;
        if (diff < 2592000) return `${Math.floor(diff / 86400)}일 전`;
        return new Date(time).toLocaleDateString();
    }

    function showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;
        const toast = document.createElement('div');
        toast.className = 'toast';
        const icon = type === 'success' ? 'fa-check-circle' : (type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle');
        toast.innerHTML = `<i class="fas ${icon}"></i> <span>${message}</span>`;
        container.appendChild(toast);
        setTimeout(() => toast.classList.add('show'), 100);
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }

    function getAvatarColor(name) {
        const colors = ['#FF6B6B', '#4D96FF', '#6BCB77', '#FFD93D', '#9B51E0', '#FBADAD', '#56CCF2', '#27AE60'];
        let hash = 0;
        const authorName = name || '익명';
        for (let i = 0; i < authorName.length; i++) hash = authorName.charCodeAt(i) + ((hash << 5) - hash);
        return colors[Math.abs(hash) % colors.length];
    }

    // === 5. Premium Community Board System ===
    const boardCategory = document.getElementById('board-category');
    const boardTitle = document.getElementById('board-title');
    const boardAuthor = document.getElementById('board-author');
    const boardPassword = document.getElementById('board-password');
    const boardImgUrl = document.getElementById('board-img-url');
    const boardVideoUrl = document.getElementById('board-video-url');
    const boardLinkUrl = document.getElementById('board-link-url');
    const boardText = document.getElementById('board-text');
    const boardSaveBtn = document.getElementById('board-save-btn');
    const boardRecords = document.getElementById('board-records');
    const boardSearch = document.getElementById('board-search');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const writeTrigger = document.getElementById('write-trigger');
    const boardFormContainer = document.getElementById('board-form-container');
    const boardFileInput = document.getElementById('board-file-input');
    const fileNameDisplay = document.getElementById('file-name-display');
    const imagePreviewContainer = document.getElementById('image-preview-container');
    const imagePreview = document.getElementById('image-preview');
    const removePreview = document.getElementById('remove-preview');

    let uploadedImageBase64 = null;
    let localBoardLogs = JSON.parse(localStorage.getItem('community_board_logs') || '[]');
    let currentFilter = '전체';
    let searchQuery = '';
    let currentSort = 'latest';
    let isInitialLoad = true;

    // Writing Mode Toggle
    if (writeTrigger && boardFormContainer) {
        writeTrigger.addEventListener('click', () => {
            boardFormContainer.classList.toggle('active');
            writeTrigger.innerHTML = boardFormContainer.classList.contains('active') 
                ? '<i class="fas fa-times"></i> 작성 취소' 
                : '<i class="fas fa-edit"></i> 새로운 지식 공유하기';
        });
    }

    // Auto-growing Textarea
    if (boardText) {
        boardText.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = (this.scrollHeight) + 'px';
        });
    }

    // File Upload Handler (Base64)
    if (boardFileInput) {
        boardFileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                if (file.size > 2 * 1024 * 1024) {
                    showToast("이미지 용량이 너무 큽니다 (최대 2MB)", "error");
                    boardFileInput.value = '';
                    return;
                }
                fileNameDisplay.innerText = file.name;
                const reader = new FileReader();
                reader.onload = (event) => {
                    uploadedImageBase64 = event.target.result;
                    imagePreview.src = uploadedImageBase64;
                    imagePreviewContainer.style.display = 'block';
                };
                reader.readAsDataURL(file);
            }
        });
    }

    if (removePreview) {
        removePreview.addEventListener('click', () => {
            uploadedImageBase64 = null;
            boardFileInput.value = '';
            fileNameDisplay.innerText = '선택된 파일 없음';
            imagePreviewContainer.style.display = 'none';
        });
    }

    function renderSkeletons() {
        if (!boardRecords) return;
        boardRecords.innerHTML = '';
        for (let i = 0; i < 5; i++) {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td colspan="7"><div class="skeleton-row"></div></td>`;
            boardRecords.appendChild(tr);
        }
    }

    function renderBoardLogs(logsArray) {
        if (!boardRecords) return;
        boardRecords.innerHTML = '';
        
        let filtered = logsArray;
        if (currentFilter !== '전체') {
            filtered = filtered.filter(l => l.category === currentFilter);
        }
        if (searchQuery) {
            filtered = filtered.filter(l => 
                (l.title && l.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
                (l.author && l.author.toLowerCase().includes(searchQuery.toLowerCase()))
            );
        }

        // [New] Sorting Logic
        if (currentSort === 'likes') {
            filtered.sort((a, b) => (b.likes || 0) - (a.likes || 0));
        } else if (currentSort === 'views') {
            filtered.sort((a, b) => (b.views || 0) - (a.views || 0));
        } else {
            filtered.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
        }

        // 항상 '공지'를 맨 위로 올리는 로직
        filtered.sort((a, b) => {
            if (a.category === '공지' && b.category !== '공지') return -1;
            if (a.category !== '공지' && b.category === '공지') return 1;
            return 0;
        });

        if (filtered.length === 0) {
            boardRecords.innerHTML = `<tr><td colspan="7" class="empty-board-msg">
                <i class="fas fa-search" style="font-size: 2rem; opacity: 0.2; display: block; margin-bottom: 15px;"></i>
                게시물이 없습니다.
            </td></tr>`;
            return;
        }
        
        const total = filtered.length;
        filtered.forEach((log, i) => appendBoardLogToDOM(log, total - i));
    }

    // Initial Loading State
    if (boardRecords) renderSkeletons();

    const boardRef = db ? db.ref('community_board_logs') : null;

    if (boardRecords && boardRef) {
        boardRef.on('value', (snapshot) => {
            const data = snapshot.val();
            const logsArray = data ? Object.keys(data).map(key => ({
                id: key, ...data[key]
            })).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0)) : [];
            
            localBoardLogs = logsArray;
            localStorage.setItem('community_board_logs', JSON.stringify(localBoardLogs));
            
            if (isInitialLoad) {
                setTimeout(() => {
                    renderBoardLogs(localBoardLogs);
                    isInitialLoad = false;
                }, 800);
            } else {
                renderBoardLogs(localBoardLogs);
            }
        });
        
        // Safety timeout for loading
        setTimeout(() => {
            if (isInitialLoad) {
                renderBoardLogs(localBoardLogs);
                isInitialLoad = false;
            }
        }, 5000);
    } else {
        setTimeout(() => {
            renderBoardLogs(localBoardLogs);
            isInitialLoad = false;
        }, 800);
    }

    // Search & Filter Listeners
    if (boardSearch) {
        boardSearch.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderBoardLogs(localBoardLogs);
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-filter');
            renderBoardLogs(localBoardLogs);
        });
    });

    const boardSort = document.getElementById('board-sort');
    if (boardSort) {
        boardSort.addEventListener('change', (e) => {
            currentSort = e.target.value;
            renderBoardLogs(localBoardLogs);
        });
    }

    function parseVideoUrl(url) {
        if(!url) return '';
        if(url.includes('youtube.com/watch') || url.includes('youtu.be/')) {
            const videoId = url.split('v=')[1]?.split('&')[0] || url.split('.be/')[1]?.split('?')[0];
            return `<div style="position: relative; padding-bottom: 56.25%; height: 0; margin-top: 15px;"><iframe src="https://www.youtube.com/embed/${videoId}" style="position: absolute; top:0; left:0; width:100%; height:100%; border-radius: 8px;" frameborder="0" allowfullscreen></iframe></div>`;
        } else if(url.endsWith('.mp4')) {
            return `<video src="${url}" controls style="width: 100%; max-height: 400px; background: #000; border-radius: 8px; margin-top: 15px; margin-bottom: 10px;"></video>`;
        }
        return '';
    }

    function toggleLike(id) {
        const log = localBoardLogs.find(l => l.id === id);
        if(!log) return;
        const likedKey = `liked_${id}`;
        const alreadyLiked = localStorage.getItem(likedKey);
        let newCount = (log.likes || 0);

        if (alreadyLiked) {
            newCount = Math.max(0, newCount - 1);
            localStorage.removeItem(likedKey);
        } else {
            newCount += 1;
            localStorage.setItem(likedKey, 'true');
        }

        // [Optimistic UI] 즉시 데이터 및 DOM 업데이트
        log.likes = newCount;
        const likeBtns = document.querySelectorAll(`button[onclick*="handleLike('${id}')"]`);
        likeBtns.forEach(btn => {
            const isNowLiked = localStorage.getItem(likedKey);
            btn.className = `like-btn ${isNowLiked ? 'active' : ''}`;
            const icon = btn.querySelector('i');
            if (icon) icon.className = isNowLiked ? 'fas fa-heart' : 'far fa-heart';
            const countSpan = btn.querySelector('span:last-child');
            if (countSpan) countSpan.innerText = newCount;
            // 만약 span 구조가 다르면 전체 innerHTML 업데이트 (안전장치)
            if (!countSpan && !icon) {
                 btn.innerHTML = `<i class="${isNowLiked ? 'fas' : 'far'} fa-heart"></i> 좋아요 <span>${newCount}</span>`;
            }
        });

        if (boardRef && !id.startsWith('temp_')) {
            boardRef.child(id).update({ likes: newCount }).catch(err => {
                console.error(err);
            });
        } else {
            localStorage.setItem('community_board_logs', JSON.stringify(localBoardLogs));
        }
    }

    function addComment(postId, author, text) {
        if (!author || !text) return showToast("이름과 내용을 입력하세요", "error");
        const log = localBoardLogs.find(l => l.id === postId);
        if (!log) return;
        
        let comments = [];
        if (log.comments) {
            comments = Array.isArray(log.comments) ? log.comments : Object.values(log.comments);
        }
        
        const newComment = { id: `c_${Date.now()}`, author, text, timestamp: Date.now() };
        const updatedComments = [...comments, newComment];
        
        log.comments = updatedComments;
        renderBoardLogs(localBoardLogs); // Re-render to show delete icon
        
        if (boardRef && !postId.startsWith('temp_')) {
            boardRef.child(postId).update({ comments: updatedComments }).then(() => {
                showToast("댓글이 등록되었습니다!", "success");
            }).catch(err => {
                console.error(err);
                showToast("저장 오류발생", "error");
            });
        } else {
            localStorage.setItem('community_board_logs', JSON.stringify(localBoardLogs));
            showToast("댓글 등록 완료(로컬)", "success");
        }
    }

    function deleteComment(postId, commentId) {
        const log = localBoardLogs.find(l => l.id === postId);
        if (!log || !log.comments) return;
        
        if (!confirm("이 댓글을 삭제하시겠습니까?")) return;

        let comments = Array.isArray(log.comments) ? log.comments : Object.values(log.comments);
        const updatedComments = comments.filter(c => c.id !== commentId);
        
        // Optimistic UI
        log.comments = updatedComments;
        renderBoardLogs(localBoardLogs);
        
        if (boardRef && !postId.startsWith('temp_')) {
            boardRef.child(postId).update({ comments: updatedComments }).then(() => {
                showToast("댓글이 삭제되었습니다", "success");
            });
        } else {
            localStorage.setItem('community_board_logs', JSON.stringify(localBoardLogs));
            showToast("댓글 삭제 완료", "success");
        }
    }

    function appendBoardLogToDOM(log, indexNum) {
        if (!boardRecords) return;
        const views = log.views || 0, likes = log.likes || 0;
        let comments = []; 
        if (log.comments) comments = Array.isArray(log.comments) ? log.comments : Object.values(log.comments);
        const commentsCount = comments.length;
        
        const timestamp = log.timestamp || Date.now();
        const timeDisplay = timeAgo(timestamp);
        const hasAttachments = !!(log.imgUrl || log.videoUrl || log.linkUrl || log.fileImage);
        const attachIcon = hasAttachments ? '<i class="fas fa-paperclip" style="color: #666; font-size: 0.8rem;"></i>' : '';
        const authorName = log.author || '익명';
        const initial = authorName.charAt(0).toUpperCase();
        const avatarColor = getAvatarColor(authorName);
        
        let catColor = '#40a9ff';
        if(log.category === '공지') catColor = '#ff4d4f';
        else if(log.category === '자료') catColor = '#52c41a';
        else if(log.category === '질문') catColor = '#faad14';
        
        const summaryTr = document.createElement('tr');
        summaryTr.className = 'board-list-row reveal active';
        summaryTr.style.cursor = 'pointer';
        summaryTr.style.borderBottom = '1px solid rgba(255,255,255,0.03)';
        summaryTr.innerHTML = `
            <td style="padding: 18px 10px; color: #555; font-size: 0.85rem;">${indexNum}</td>
            <td style="padding: 18px 10px;"><span style="color: ${catColor}; font-weight: 800; font-size: 0.75rem; border: 1px solid ${catColor}44; padding: 2px 6px; border-radius: 4px;">${log.category || '일반'}</span></td>
            <td style="padding: 18px 10px; text-align: left;"><span style="color: #eee; font-weight: 500;">${log.title || '제목 없음'}</span> ${commentsCount > 0 ? `<span style="color: #40a9ff; font-size: 0.8rem; margin-left: 5px;">[${commentsCount}]</span>` : ''}</td>
            <td style="padding: 18px 10px;"><div style="display: flex; align-items: center; gap: 8px; justify-content: center;"><div class="author-avatar" style="background: ${avatarColor}">${initial}</div><span style="color: #999; font-size: 0.9rem;">${authorName}</span></div></td>
            <td style="padding: 18px 10px; color: #666; font-size: 0.8rem;">${timeDisplay}</td>
            <td style="padding: 18px 10px; color: #666; font-size: 0.8rem;">${views}</td>
            <td style="padding: 18px 10px;">${attachIcon}</td>
        `;
        
        const detailTr = document.createElement('tr');
        detailTr.className = 'board-detail-row';
        detailTr.style.display = 'none';

        let mediaHtml = '';
        if(log.fileImage) mediaHtml += `<div class="post-media"><img src="${log.fileImage}" style="max-height: 400px; border-radius: 12px; margin-top: 15px;"></div>`;
        else if(log.imgUrl) mediaHtml += `<div class="post-media"><img src="${log.imgUrl}" style="max-height: 400px; border-radius: 12px; margin-top: 15px;"></div>`;
        if(log.videoUrl) mediaHtml += `<div class="post-media" style="margin-top: 15px;">${parseVideoUrl(log.videoUrl)}</div>`;
        if(log.linkUrl) mediaHtml += `<div style="margin-top: 15px;"><a href="${log.linkUrl}" target="_blank" class="write-trigger-btn" style="display: inline-flex; margin: 0;"><i class="fas fa-link"></i> 링크 바로가기</a></div>`;

        let commentsHtml = comments.length > 0 ? comments.map(c => `
            <div class="comment-item" style="position: relative;">
                <div class="comment-meta">
                    <span class="comment-author"><i class="fas fa-user-circle"></i> ${c.author}</span>
                    <span style="font-size: 0.7rem; opacity: 0.4;">${timeAgo(c.timestamp)}</span>
                </div>
                <div class="comment-text">${c.text}</div>
                <button class="comment-delete-small" onclick="event.stopPropagation(); window.handleCommentDelete('${log.id}', '${c.id}')" title="댓글 삭제">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('') : '<div style="color: #555; font-style: italic; padding: 10px 0;">아직 댓글이 없습니다.</div>';

        const isLiked = localStorage.getItem(`liked_${log.id}`);
        detailTr.innerHTML = `
            <td colspan="7" style="padding: 0;">
                <div class="board-detail-content" style="padding: 30px; background: rgba(0,0,0,0.2);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                        <h3 style="margin: 0; font-size: 1.8rem; color: #fff;">${log.title || '제목 없음'}</h3>
                        <button class="action-btn delete-btn" onclick="deleteBoardLog('${log.id}')"><i class="fas fa-trash"></i> 삭제하기</button>
                    </div>
                    <div style="color: #ccc; font-size: 1rem; line-height: 1.7; white-space: pre-wrap; margin-bottom: 30px;">${log.text || ''}</div>
                    ${mediaHtml}
                    <div style="margin-top: 30px; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 20px; display: flex; align-items: center; gap: 20px;">
                        <button class="like-btn ${isLiked ? 'active' : ''}" onclick="event.stopPropagation(); window.handleLike('${log.id}')">
                            <i class="${isLiked ? 'fas' : 'far'} fa-heart"></i> 좋아요 <span>${likes}</span>
                        </button>
                    </div>
                    <div class="comment-section">
                        <div style="font-weight: 800; color: #fff; margin-bottom: 20px;"><i class="fas fa-comments"></i> 댓글 (${commentsCount})</div>
                        <div class="comment-list" id="comment-list-${log.id}">${commentsHtml}</div>
                        <div class="comment-form">
                            <div class="comment-inputs"><input type="text" id="c-author-${log.id}" placeholder="성함" onclick="event.stopPropagation()"></div>
                            <div class="comment-main">
                                <input type="text" id="c-text-${log.id}" placeholder="댓글을 입력하세요..." onclick="event.stopPropagation()">
                                <button class="comment-submit" onclick="event.stopPropagation(); window.handleComment('${log.id}')"><i class="fas fa-paper-plane"></i> 등록</button>
                            </div>
                        </div>
                    </div>
                </div>
            </td>
        `;

        summaryTr.addEventListener('click', () => {
            const isHidden = detailTr.style.display === 'none';
            detailTr.style.display = isHidden ? 'table-row' : 'none';
            if (isHidden && boardRef && !log.id.startsWith('temp_')) {
                boardRef.child(log.id).update({ views: views + 1 });
            }
        });
        boardRecords.appendChild(summaryTr);
        boardRecords.appendChild(detailTr);
    }

    // Global handlers for Board interactions
    window.handleLike = toggleLike;
    window.handleComment = (id) => {
        const al = document.getElementById(`c-author-${id}`);
        const tl = document.getElementById(`c-text-${id}`);
        if (!al || !tl) return;
        addComment(id, al.value.trim(), tl.value.trim());
        al.value = ''; tl.value = '';
    };
    window.handleCommentDelete = (postId, commentId) => deleteComment(postId, commentId);

    if (boardSaveBtn) {
        boardSaveBtn.addEventListener('click', () => {
            const category = boardCategory.value;
            const title = boardTitle.value.trim();
            const author = boardAuthor.value.trim();
            const text = boardText.value.trim();
            
            if (!title) return showToast("제목을 입력해주세요", "error");
            if (!author) return showToast("작성자 이름을 입력해주세요", "error");
            if (!text && !uploadedImageBase64) return showToast("내용을 입력해주세요", "error");
            
            const tempId = 'temp_' + Date.now();
            const newLog = {
                category, title, author, text, timestamp: Date.now(),
                password: boardPassword.value.trim() || '0000',
                imgUrl: boardImgUrl.value.trim(),
                videoUrl: boardVideoUrl.value.trim(),
                linkUrl: boardLinkUrl.value.trim(),
                fileImage: uploadedImageBase64,
                views: 0, likes: 0, comments: []
            };

            // [Optimistic UI] 즉시 화면에 임시로 추가 (스크롤 없이 현재 위치 유지)
            localBoardLogs.unshift({ ...newLog, id: tempId });
            renderBoardLogs(localBoardLogs);
            
            if (boardRef) {
                boardRef.push().set(newLog).then(() => {
                    showToast("게시물이 업로드되었습니다!", "success");
                    if (boardFormContainer) boardFormContainer.classList.remove('active');
                    if (writeTrigger) writeTrigger.innerHTML = '<i class="fas fa-edit"></i> 새로운 지식 공유하기';
                }).catch(err => {
                    console.error(err);
                    showToast("업로드 중 오류가 발생했습니다", "error");
                    localBoardLogs = localBoardLogs.filter(l => l.id !== tempId);
                    renderBoardLogs(localBoardLogs);
                });
            } else {
                localStorage.setItem('community_board_logs', JSON.stringify(localBoardLogs));
                showToast("로컬 저장 완료", "success");
            }

            // Cleanup & UI Reset
            boardTitle.value = ''; boardText.value = ''; boardImgUrl.value = ''; boardVideoUrl.value = ''; boardLinkUrl.value = ''; boardPassword.value = '';
            uploadedImageBase64 = null;
            if(boardFileInput) boardFileInput.value = '';
            if(fileNameDisplay) fileNameDisplay.innerText = '선택된 파일 없음';
            if(imagePreviewContainer) imagePreviewContainer.style.display = 'none';
            if(boardText) boardText.style.height = 'auto';
        });
    }

    window.deleteBoardLog = (id) => {
        const log = localBoardLogs.find(l => l.id === id);
        if(!log) return;
        const pwd = prompt("게시물 삭제를 위해 비밀번호를 입력해주세요:");
        if (!pwd) return;
        if (pwd !== log.password) return showToast("비밀번호가 일치하지 않습니다", "error");
        
        if (confirm("게시물을 영구적으로 삭제하시겠습니까?")) {
            // [Optimistic UI] 즉시 애니메이션 적용 및 제거
            const deleteBtn = document.querySelector(`button[onclick*="deleteBoardLog('${id}')"]`);
            if (deleteBtn) {
                const row = deleteBtn.closest('.board-list-row') || deleteBtn.closest('tr');
                if (row) row.classList.add('deleting');
            }

            setTimeout(() => {
                localBoardLogs = localBoardLogs.filter(l => l.id !== id);
                renderBoardLogs(localBoardLogs);
                showToast("게시물이 삭제되었습니다", "success");
            }, 450);

            if (boardRef && !id.startsWith('temp_')) {
                boardRef.child(id).remove().catch(err => {
                    console.error("삭제 실패:", err);
                    showToast("서버 삭제에 실패했습니다.", "error");
                    // 실패 시 복구 로직 (옵션)
                });
            } else {
                localStorage.setItem('community_board_logs', JSON.stringify(localBoardLogs));
            }
        }
    };

    // Contact Email Logic
    const contactSendBtn = document.getElementById('contact-send-btn');
    if (contactSendBtn) {
        contactSendBtn.addEventListener('click', () => {
            const name = document.getElementById('contact-name').value.trim();
            const email = document.getElementById('contact-email').value.trim();
            const message = document.getElementById('contact-message').value.trim();
            
            if (!name || !email || !message) return alert("모든 항목을 입력해주세요!");
            if (!email.includes('@')) return alert("유효한 이메일 주소를 입력해주세요 (@ 포함).");
            
            // Log Message to Firebase
            if (db) {
                db.ref('contact_messages').push({
                    name: name,
                    email: email,
                    message: message,
                    timestamp: firebase.database.ServerValue.TIMESTAMP
                }).then(() => {
                    showToast("메시지가 데이터베이스에 안전하게 저장되었습니다!", "success");
                    // Optional: Clear form
                    document.getElementById('contact-name').value = '';
                    document.getElementById('contact-email').value = '';
                    document.getElementById('contact-message').value = '';
                }).catch(err => {
                    console.error("DB Save Error:", err);
                    showToast("데이터베이스 저장에 실패했습니다.", "error");
                });
            }

            const subject = `[Field OS Contact] ${name}님의 메시지`;
            const body = `성함: ${name}\n회신용 이메일: ${email}\n\n내용:\n${message}`;
            const mailtoLink = `mailto:thesp1234@naver.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            
            // Still provide email option
            if (confirm("데이터베이스에 저장되었습니다. 추가로 이메일 앱을 열어 직접 전송하시겠습니까?")) {
                window.location.href = mailtoLink;
            }
        });
    }

    // === Premium Effects Overlay ===
    // 1. Custom Glowing Cursor
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');
    let cursorX = 0, cursorY = 0;
    let outlineX = 0, outlineY = 0;

    if (cursorDot && cursorOutline && window.innerWidth > 768) {
        window.addEventListener('mousemove', (e) => {
            cursorX = e.clientX;
            cursorY = e.clientY;
            cursorDot.style.transform = `translate(${cursorX - 4}px, ${cursorY - 4}px)`;
        });

        function animateCursor() {
            let dx = cursorX - outlineX;
            let dy = cursorY - outlineY;
            outlineX += dx * 0.15;
            outlineY += dy * 0.15;
            cursorOutline.style.transform = `translate(${outlineX - 20}px, ${outlineY - 20}px)`;
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        // Hover tracking for interactive elements
        document.addEventListener('mouseover', (e) => {
            if (e.target.closest('a, button, input, textarea, select, .board-list-row, .tech-card, img, .comment-submit')) {
                cursorOutline.classList.add('hovering');
            }
        });
        document.addEventListener('mouseout', (e) => {
            if (e.target.closest('a, button, input, textarea, select, .board-list-row, .tech-card, img, .comment-submit')) {
                cursorOutline.classList.remove('hovering');
            }
        });
    }

    // 2. Scroll Progress Indicator
    const scrollBar = document.getElementById('scroll-progress-bar');
    if (scrollBar) {
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            scrollBar.style.width = scrolled + '%';
        });
    }

    // 3. Image Lightbox (Zoom)
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');

    if (lightbox && lightboxImg && lightboxClose) {
        // Global delegate for image clicks
        document.body.addEventListener('click', (e) => {
            if (e.target.tagName === 'IMG' && !e.target.closest('.author-avatar') && !e.target.closest('.lightbox')) {
                lightboxImg.src = e.target.src;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden'; // block scroll
            }
        });

        const closeLightbox = () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
            setTimeout(() => { lightboxImg.src = ''; }, 400); // clear src after animation
        };

        lightboxClose.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) closeLightbox();
        });
    }

    // 5. Typewriter Effect for Hero
    const heroTitleRows = document.querySelectorAll('#identity h1 span');
    heroTitleRows.forEach((row, idx) => {
        const originalText = row.innerText;
        row.innerText = '';
        setTimeout(() => {
            let i = 0;
            const timer = setInterval(() => {
                row.innerText += originalText.charAt(i);
                i++;
                if (i >= originalText.length) clearInterval(timer);
            }, 60);
        }, idx * 600);
    });

    // === Ultimate Premium Features ===

    // 1. Audio Synthesizer (Haptic UI Feedback)
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    let soundEnabled = false;
    const soundToggle = document.getElementById('sound-toggle');
    if (soundToggle) {
        soundToggle.addEventListener('click', () => {
            soundEnabled = !soundEnabled;
            if (soundEnabled && audioCtx.state === 'suspended') audioCtx.resume();
            soundToggle.classList.toggle('active', soundEnabled);
            soundToggle.innerHTML = soundEnabled ? '<i class="fas fa-volume-up"></i>' : '<i class="fas fa-volume-mute"></i>';
            if(soundEnabled) window.playSound('success');
        });
    }

    window.playSound = function(type) {
        if (!soundEnabled || audioCtx.state === 'suspended') return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain); gain.connect(audioCtx.destination);
        if (type === 'hover') {
            osc.type = 'sine'; osc.frequency.setValueAtTime(800, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.05);
            gain.gain.setValueAtTime(0.01, audioCtx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
            osc.start(); osc.stop(audioCtx.currentTime + 0.05);
        } else if (type === 'click') {
            osc.type = 'triangle'; osc.frequency.setValueAtTime(300, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.05, audioCtx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
            osc.start(); osc.stop(audioCtx.currentTime + 0.1);
        } else if (type === 'success') {
            osc.type = 'sine'; osc.frequency.setValueAtTime(600, audioCtx.currentTime);
            osc.frequency.setValueAtTime(900, audioCtx.currentTime + 0.1);
            gain.gain.setValueAtTime(0.05, audioCtx.currentTime); gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
            osc.start(); osc.stop(audioCtx.currentTime + 0.3);
        }
    };

    document.addEventListener('mouseover', (e) => {
        if (e.target.closest('a, button, .board-list-row, .tech-card, img, select, input')) window.playSound('hover');
    });
    document.addEventListener('mousedown', (e) => {
        if (e.target.closest('a, button, select')) window.playSound('click');
    });

    // 2. Global Time & Ping Widget (FSE Terminal Vibe)
    function updateSystemWidget() {
        const timeSel = document.getElementById('time-sel');
        const timeSjc = document.getElementById('time-sjc');
        const pingVal = document.getElementById('ping-val');
        if(!timeSel || !timeSjc) return;

        const now = new Date();
        const opts = { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' };
        try {
            timeSel.innerText = new Intl.DateTimeFormat('en-US', { ...opts, timeZone: 'Asia/Seoul' }).format(now);
            timeSjc.innerText = new Intl.DateTimeFormat('en-US', { ...opts, timeZone: 'America/Los_Angeles' }).format(now);
        } catch(e) {}

        if(Math.random() > 0.6 && pingVal) pingVal.innerText = Math.floor(Math.random() * 8) + 10; // 10~17ms
    }
    setInterval(updateSystemWidget, 1000);
    updateSystemWidget();

    // 3. 3D Magnetic Tilt Effect
    function applyTilt() {
        if(window.innerWidth <= 768) return;
        const tiltElements = document.querySelectorAll('.tech-card:not(#academic .tech-card), .artifact-item');
        tiltElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left; const y = e.clientY - rect.top;
                const centerX = rect.width / 2; const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -10;
                const rotateY = ((x - centerX) / centerX) * 10;
                el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                el.style.transition = 'none';
            });
            el.addEventListener('mouseleave', () => {
                el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
                el.style.transition = 'transform 0.5s ease';
            });
        });
    }
    applyTilt();

    // 4. System Radar Chart (Skill Analytics)
    const ctxRadar = document.getElementById('skillRadarChart');
    if (ctxRadar && typeof Chart !== 'undefined') {
        new Chart(ctxRadar, {
            type: 'radar',
            data: {
                labels: ['현장 트러블슈팅', '제어/PLC 설계', '하드웨어 구조 분석', '체력/인내심', '기술/영어 커뮤니케이션'],
                datasets: [{
                    label: 'System Capability',
                    data: [85, 90, 80, 100, 75],
                    backgroundColor: 'rgba(64, 169, 255, 0.25)',
                    borderColor: 'rgba(64, 169, 255, 1)',
                    pointBackgroundColor: '#00fff9',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#ff00c1',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { color: 'rgba(255, 255, 255, 0.15)' },
                        grid: { color: 'rgba(255, 255, 255, 0.15)', circular: true },
                        pointLabels: { color: '#ccc', font: { size: 12, family: 'Consolas' } },
                        ticks: { display: false, min: 0, max: 100 }
                    }
                },
                plugins: { legend: { display: false } },
                animation: { duration: 2000, easing: 'easeOutQuart' }
            }
        });
    }

    // 7. Premium Loading Sequence
    const loadingOverlay = document.getElementById('loading-overlay');
    const loadingBar = document.getElementById('loading-bar');
    
    if (loadingOverlay && loadingBar) {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 30;
            if (progress > 100) progress = 100;
            loadingBar.style.width = progress + '%';
            
            if (progress === 100) {
                clearInterval(interval);
                setTimeout(() => {
                    loadingOverlay.style.opacity = '0';
                    setTimeout(() => {
                        loadingOverlay.style.visibility = 'hidden';
                    }, 1000);
                }, 500);
            }
        }, 300);
    }

    // 8. Theme Toggle Handler
    const themeToggleBtn = document.getElementById('theme-toggle');
    const toggleIcon = themeToggleBtn ? themeToggleBtn.querySelector('i') : null;
    const currentTheme = localStorage.getItem('amk-theme') || 'dark';

    if (currentTheme === 'light') {
        document.body.classList.add('light-mode');
        if (toggleIcon) toggleIcon.className = 'fas fa-moon';
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const isLight = document.body.classList.contains('light-mode');
            if (isLight) {
                localStorage.setItem('amk-theme', 'light');
                toggleIcon.className = 'fas fa-moon';
            } else {
                localStorage.setItem('amk-theme', 'dark');
                toggleIcon.className = 'fas fa-sun';
            }
            if(window.playSound) window.playSound('click');
        });
    }

    // 9. Mobile & Touch Guard
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
        if (cursor) cursor.style.display = 'none';
        document.querySelectorAll('.artifact-item, .field-robot-container').forEach(item => {
            item.style.transform = 'none';
        });
    }

}

initMasterpiece();
