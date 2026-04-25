// 导航菜单切换
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        // 关闭移动菜单
        navLinks.classList.remove('active');
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// 滚动时导航栏效果
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 1)';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});

// 卡片动画效果
const levelCards = document.querySelectorAll('.level-card');

function checkCardVisibility() {
    levelCards.forEach(card => {
        const cardTop = card.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (cardTop < windowHeight * 0.8) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
}

// 初始设置
levelCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

// 检查可见性
window.addEventListener('scroll', checkCardVisibility);
window.addEventListener('load', checkCardVisibility);

// 策略部分动画
const strategies = document.querySelectorAll('.level-strategy');

function checkStrategyVisibility() {
    strategies.forEach(strategy => {
        const strategyTop = strategy.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (strategyTop < windowHeight * 0.8) {
            strategy.style.opacity = '1';
            strategy.style.transform = 'translateX(0)';
        }
    });
}

// 初始设置
strategies.forEach(strategy => {
    strategy.style.opacity = '0';
    strategy.style.transform = 'translateX(-30px)';
    strategy.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

// 检查可见性
window.addEventListener('scroll', checkStrategyVisibility);
window.addEventListener('load', checkStrategyVisibility);