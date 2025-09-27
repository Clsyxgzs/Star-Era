// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 获取页面元素
    const navbar = document.querySelector('.navbar');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-nav-links a');
    const navLinks = document.querySelectorAll('.nav-links a');
    const scrollLinks = document.querySelectorAll('a[href^="#"]');
    
    // 导航栏链接点击事件
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // 阻止默认行为
            e.preventDefault();
            
            // 移除所有活动状态
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            
            // 添加当前链接的活动状态
            e.target.classList.add('active');
            
            // 滚动到目标部分
            const targetId = e.target.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
            
            // 关闭移动菜单（如果打开）
            if (mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // 完整的音乐播放器功能
    const musicPlayer = document.querySelector('.music-player');
    const audioElement = document.querySelector('#audio-player');
    const playPauseBtn = document.querySelector('#play-pause-btn');
    const progressBar = document.querySelector('#progress-bar');
    const progress = document.querySelector('#progress');
    const songTitle = document.querySelector('#song-title');
    const artistName = document.querySelector('#artist-name');
    
    let isPlaying = false;
    let isUserInteracted = false;
    
    // 单个音乐文件
    const currentSong = {
        title: 'Fierce battle',
        artist: '游戏背景音乐',
        src: 'Music1A.mp3',
        coverColor: '#00ffff'
    };
    
    // 初始化播放器
    function initPlayer() {
        if (audioElement) {
            // 设置初始音量
            audioElement.volume = 0.5;
            
            // 设置初始歌曲
            loadSong(currentSong);
            
            // 添加页面交互事件监听器，以符合浏览器自动播放策略
            document.addEventListener('click', handleFirstInteraction);
            document.addEventListener('keydown', handleFirstInteraction);
        }
    }
    
    // 处理用户第一次交互
    function handleFirstInteraction() {
        if (!isUserInteracted) {
            isUserInteracted = true;
            // 可以在这里添加欢迎消息或自动开始播放（如果需要）
            // 移除事件监听器，避免重复调用
            document.removeEventListener('click', handleFirstInteraction);
            document.removeEventListener('keydown', handleFirstInteraction);
        }
    }
    
    // 加载歌曲
    function loadSong(song) {
        if (audioElement) {
            // 添加加载动画
            musicPlayer.classList.add('loading');
            
            songTitle.textContent = song.title;
            artistName.textContent = song.artist;
            
            // 更改封面颜色
            const coverImg = document.querySelector('.cover-img');
            if (coverImg && song.coverColor) {
                coverImg.style.background = `linear-gradient(135deg, ${song.coverColor}, ${adjustBrightness(song.coverColor, -30)})`;
            }
            
            // 尝试设置音频源
            audioElement.src = song.src;
            
            // 当音频可以播放时自动开始播放
            audioElement.oncanplaythrough = function() {
                musicPlayer.classList.remove('loading');
                
                if (isPlaying) {
                    audioElement.play().catch(error => {
                        console.log('播放错误:', error);
                        showNotification('无法播放音乐，请检查文件是否存在');
                        isPlaying = false;
                        updatePlayPauseButton();
                    });
                }
            };
            

            
            // 处理音频加载错误
            audioElement.onerror = function() {
                musicPlayer.classList.remove('loading');
                showNotification('无法加载音乐文件');
                isPlaying = false;
                updatePlayPauseButton();
            };
        }
    }
    
    // 调整颜色亮度
    function adjustBrightness(color, amount) {
        // 简单的颜色亮度调整函数
        let usePound = false;
        
        if (color[0] === '#') {
            color = color.slice(1);
            usePound = true;
        }
        
        const num = parseInt(color, 16);
        let r = (num >> 16) + amount;
        let b = ((num >> 8) & 0x00FF) + amount;
        let g = (num & 0x0000FF) + amount;
        
        r = (r < 0) ? 0 : (r > 255) ? 255 : r;
        b = (b < 0) ? 0 : (b > 255) ? 255 : b;
        g = (g < 0) ? 0 : (g > 255) ? 255 : g;
        
        return (usePound ? '#' : '') + (g | (b << 8) | (r << 16)).toString(16).padStart(6, '0');
    }
    
    // 页面加载完成后执行
    // 播放/暂停切换
    function togglePlayPause() {
        if (audioElement) {
            if (isPlaying) {
                audioElement.pause();
                // 添加暂停动画效果
                musicPlayer.classList.add('paused');
                setTimeout(() => {
                    musicPlayer.classList.remove('paused');
                }, 300);
            } else {
                // 确保用户已经交互过页面
                if (!isUserInteracted) {
                    handleFirstInteraction();
                }
                
                audioElement.play().catch(error => {
                    console.log('播放错误:', error);
                    showNotification('无法播放音乐，请检查文件是否存在');
                });
                
                // 添加播放动画效果
                musicPlayer.classList.add('playing-animation');
                setTimeout(() => {
                    musicPlayer.classList.remove('playing-animation');
                }, 300);
            }
            
            isPlaying = !isPlaying;
            updatePlayPauseButton();
            
            // 更新音乐封面的动画状态
            updateCoverAnimation();
        }
    }
    
    // 更新播放/暂停按钮状态
    function updatePlayPauseButton() {
        if (isPlaying) {
            playPauseBtn.classList.add('playing');
        } else {
            playPauseBtn.classList.remove('playing');
        }
    }
    
    // 更新音乐封面的动画状态
    function updateCoverAnimation() {
        const coverImg = document.querySelector('.cover-img');
        if (coverImg) {
            if (isPlaying) {
                coverImg.style.animation = 'coverRotate 20s linear infinite';
            } else {
                coverImg.style.animation = 'none';
            }
        }
    }
    
    // 移除歌曲切换功能
    
    // 更新进度条
    function updateProgress() {
        if (audioElement && !isNaN(audioElement.duration)) {
            const { duration, currentTime } = audioElement;
            const progressPercent = (currentTime / duration) * 100;
            progress.style.width = `${progressPercent}%`;
        } else {
            // 当音频加载中或无法获取时长时
            progress.style.width = '0%';
        }
    }
    
    // 进度条拖动控制
    let isDragging = false;
    
    // 设置进度条位置
    function setProgress(e) {
        if (audioElement && !isNaN(audioElement.duration) && !isDragging) {
            const width = progressBar.clientWidth;
            const clickX = e.offsetX;
            const duration = audioElement.duration;
            
            audioElement.currentTime = (clickX / width) * duration;
        }
    }
    
    // 开始拖动进度条
    function startDragging() {
        isDragging = true;
        // 添加拖动状态样式
        progressBar.classList.add('dragging');
    }
    
    // 拖动进度条
    function dragProgress(e) {
        if (audioElement && !isNaN(audioElement.duration) && isDragging) {
            const rect = progressBar.getBoundingClientRect();
            // 处理鼠标和触摸事件
            const clientX = e.type.startsWith('touch') ? e.touches[0].clientX : e.clientX;
            const clickX = clientX - rect.left;
            const width = rect.width;
            
            // 限制拖动范围
            const clampedX = Math.max(0, Math.min(width, clickX));
            const progressPercent = (clampedX / width) * 100;
            
            // 仅更新视觉效果，不更新音频位置
            progress.style.width = `${progressPercent}%`;
        }
    }
    
    // 结束拖动进度条
    function endDragging() {
        if (audioElement && !isNaN(audioElement.duration) && isDragging) {
            // 计算最终位置并更新音频
            const width = progressBar.clientWidth;
            const progressPercent = parseFloat(progress.style.width) || 0;
            
            audioElement.currentTime = (progressPercent / 100) * audioElement.duration;
            
            // 移除拖动状态
            isDragging = false;
            progressBar.classList.remove('dragging');
        }
    }
    

    
    // 添加事件监听器
    function addEventListeners() {
        // 播放/暂停按钮点击事件
        if (playPauseBtn) {
            playPauseBtn.addEventListener('click', togglePlayPause);
        }
        

        
        // 音频事件
        if (audioElement) {
            // 更新进度条
            audioElement.addEventListener('timeupdate', updateProgress);
            
            // 播放结束时重新开始播放当前歌曲
            audioElement.addEventListener('ended', function() {
                audioElement.currentTime = 0;
                audioElement.play().catch(error => {
                    console.log('播放错误:', error);
                    showNotification('无法播放音乐，请检查文件是否存在');
                });
            });
        }
        
        // 进度条点击事件
        if (progressBar) {
            progressBar.addEventListener('click', setProgress);
            progressBar.addEventListener('mousedown', startDragging);
            // 添加触摸事件支持
            progressBar.addEventListener('touchstart', function(e) {
                e.preventDefault();
                startDragging();
                dragProgress(e);
            });
        }
        
        // 全局鼠标事件用于拖动进度条
        document.addEventListener('mousemove', dragProgress);
        document.addEventListener('mouseup', endDragging);
        // 添加触摸事件支持
        document.addEventListener('touchmove', dragProgress);
        document.addEventListener('touchend', endDragging);
    }

    // 初始化播放器
    if (musicPlayer && audioElement) {
        initPlayer();
        addEventListeners();
    }
    
    // 导航栏滚动效果
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // 移动端菜单切换
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        
        // 动画汉堡按钮
        const bars = document.querySelectorAll('.bar');
        bars[0].classList.toggle('rotate-top');
        bars[1].classList.toggle('fade');
        bars[2].classList.toggle('rotate-bottom');
    });
    
    // 为移动端菜单中的链接添加点击事件
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // 截图查看器功能已删除
    
    // 平滑滚动到锚点
    scrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // 减去导航栏高度
                    behavior: 'smooth'
                });
                
                // 更新活动链接样式
                navLinks.forEach(navLink => navLink.classList.remove('active'));
                mobileLinks.forEach(mobileLink => mobileLink.classList.remove('active'));
                
                const correspondingNavLink = document.querySelector(`.nav-links a[href="${targetId}"]`);
                const correspondingMobileLink = document.querySelector(`.mobile-nav-links a[href="${targetId}"]`);
                
                if (correspondingNavLink) {
                    correspondingNavLink.classList.add('active');
                }
                
                if (correspondingMobileLink) {
                    correspondingMobileLink.classList.add('active');
                }
            }
        });
    });
    
    // 监听滚动更新活动链接
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        
        // 获取所有锚点部分
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100; // 减去一点偏移量
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                // 更新桌面端导航
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
                
                // 更新移动端导航
                mobileLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    // 为按钮添加悬停效果
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
            this.style.boxShadow = '0 6px 16px rgba(255, 51, 51, 0.6)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
    });
    
    // 为卡片添加鼠标悬停效果
    const cards = document.querySelectorAll('.feature-card, .mode-card, .news-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.5)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
    });
    

    
    // 显示通知函数
    function showNotification(message) {
        // 检查是否已有通知
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            document.body.removeChild(existingNotification);
        }
        
        // 创建通知元素
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // 添加通知样式
        const style = document.createElement('style');
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: rgba(0, 0, 0, 0.9);
                color: white;
                padding: 15px 25px;
                border-radius: 8px;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.5);
                z-index: 9999;
                animation: slideIn 0.3s ease forwards, slideOut 0.3s ease forwards 3s;
                font-family: 'Noto Sans SC', sans-serif;
            }
            
            @keyframes slideIn {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            
            @keyframes slideOut {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;
        
        document.head.appendChild(style);
        
        // 设置定时器移除通知和样式
        setTimeout(function() {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
                document.head.removeChild(style);
            }
        }, 3300);
    }
    
    // 添加汉堡按钮动画样式
    const style = document.createElement('style');
    style.textContent = `
        .bar.rotate-top {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .bar.fade {
            opacity: 0;
        }
        
        .bar.rotate-bottom {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    `;
    document.head.appendChild(style);
    
    // 新闻标签页 - 单标签无需交互逻辑
    
    // 公告列表项点击效果
    const announcementItems = document.querySelectorAll('.announcement-item');
    announcementItems.forEach(item => {
        item.addEventListener('click', function() {
            // 这里可以添加点击公告项的处理逻辑
            console.log('点击了公告：', this.querySelector('.announcement-title').textContent);
        });
    });
    
    // 页面加载动画
    window.addEventListener('load', function() {
        console.log('The Finals 官网加载完成');
        
        // 初始化可见元素的动画
        animateOnScroll();
        // 添加滚动事件监听器
        window.addEventListener('scroll', throttle(animateOnScroll, 100));
    });
    
    // 节流函数，限制滚动事件的触发频率
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    
    // 滚动动画函数
    function animateOnScroll() {
        const animatedElements = document.querySelectorAll('.feature-card, .mode-card, .news-card, .community-link, .social-btn');
        
        animatedElements.forEach((element, index) => {
            // 如果元素已经有动画类，跳过
            if (element.classList.contains('animate')) return;
            
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            // 当元素进入视口时添加动画类
            if (elementPosition < screenPosition) {
                // 添加延迟以创建更自然的动画序列
                setTimeout(() => {
                    element.classList.add('animate');
                }, index * 100);
            }
        });
    }
});