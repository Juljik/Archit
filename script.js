// Простой скрипт для навигации, фильтров и управления звуком
document.addEventListener('DOMContentLoaded', function() {
    // Элементы управления звуком
    const backgroundVideo = document.getElementById('backgroundVideo');
    const soundControl = document.getElementById('soundControl');
    const soundIcon = document.getElementById('soundIcon');
    const soundText = document.getElementById('soundText');
    
    // Инициализация видео с выключенным звуком (по умолчанию)
    if (backgroundVideo) {
        backgroundVideo.muted = true;
        backgroundVideo.volume = 0; // Полностью выключаем звук
    }
    
    // Управление звуком видео
    if (soundControl && backgroundVideo) {
        soundControl.addEventListener('click', function() {
            if (backgroundVideo.muted) {
                // Включаем звук
                backgroundVideo.muted = false;
                backgroundVideo.volume = 0.5; // Устанавливаем комфортную громкость
                soundIcon.classList.remove('fa-volume-mute');
                soundIcon.classList.add('fa-volume-up');
                soundText.textContent = 'Выкл. звук';
                soundControl.classList.remove('muted');
                
                // Попытка воспроизведения после включения звука (для автоплей)
                const playPromise = backgroundVideo.play();
                if (playPromise !== undefined) {
                    playPromise.then(_ => {
                        // Автовоспроизведение началось
                    }).catch(error => {
                        console.log('Автовоспроизведение не удалось:', error);
                    });
                }
            } else {
                // Выключаем звук
                backgroundVideo.muted = true;
                backgroundVideo.volume = 0;
                soundIcon.classList.remove('fa-volume-up');
                soundIcon.classList.add('fa-volume-mute');
                soundText.textContent = 'Вкл. звук';
                soundControl.classList.add('muted');
            }
            
            // Сохраняем состояние звука в localStorage
            localStorage.setItem('videoSoundEnabled', !backgroundVideo.muted);
        });
        
        // Восстанавливаем состояние звука из localStorage
        const savedSoundState = localStorage.getItem('videoSoundEnabled');
        if (savedSoundState === 'true') {
            backgroundVideo.muted = false;
            backgroundVideo.volume = 0.5;
            soundIcon.classList.remove('fa-volume-mute');
            soundIcon.classList.add('fa-volume-up');
            soundText.textContent = 'Выкл. звук';
            soundControl.classList.remove('muted');
        }
    }
    
    // Автозапуск видео (без звука)
    if (backgroundVideo) {
        // Ждем, пока пользователь взаимодействует со страницей для автовоспроизведения
        document.addEventListener('click', function initVideoAutoplay() {
            const playPromise = backgroundVideo.play();
            
            if (playPromise !== undefined) {
                playPromise.then(_ => {
                    // Автовоспроизведение началось успешно
                }).catch(error => {
                    console.log('Автовоспроизведение видео заблокировано браузером:', error);
                    // Показываем подсказку пользователю
                    soundControl.style.backgroundColor = 'rgba(231, 76, 60, 0.8)';
                    soundControl.innerHTML = '<i class="fas fa-play-circle"></i> Нажмите для воспроизведения';
                });
            }
            
            // Удаляем обработчик после первой попытки
            document.removeEventListener('click', initVideoAutoplay);
        }, { once: true });
        
        // Обработка паузы при скролле (опционально)
        let isPausedByScroll = false;
        
        window.addEventListener('scroll', function() {
            const videoSection = document.querySelector('.video-section');
            const videoRect = videoSection.getBoundingClientRect();
            
            // Если видео ушло из видимой области больше чем на 50%
            if (videoRect.bottom < 0 || videoRect.top > window.innerHeight / 2) {
                if (!backgroundVideo.paused) {
                    backgroundVideo.pause();
                    isPausedByScroll = true;
                }
            } else {
                if (isPausedByScroll && backgroundVideo.paused) {
                    backgroundVideo.play();
                    isPausedByScroll = false;
                }
            }
        });
    }
    
    // Плавная прокрутка для навигации
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Обновляем активный пункт меню
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
    
    // Обработка фильтров в портфолио
    const filterOptions = document.querySelectorAll('.filter-option');
    filterOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Убираем активный класс у всех опций
            filterOptions.forEach(opt => opt.classList.remove('active'));
            // Добавляем активный класс к выбранной опции
            this.classList.add('active');
            
            // Здесь можно добавить логику фильтрации проектов
            console.log('Выбран год: ' + this.textContent);
            
            // В реальном проекте здесь будет AJAX-запрос или фильтрация DOM
            // Например:
            // filterPortfolioByYear(this.textContent);
        });
    });
    
    // Функция для фильтрации портфолио (заглушка для реальной реализации)
    function filterPortfolioByYear(year) {
        // Реальная логика фильтрации будет зависеть от структуры данных
        console.log('Фильтрация проектов за ' + year + ' год');
        // Здесь можно добавить AJAX-запрос или фильтрацию DOM-элементов
    }
    
    // Обновление активного пункта меню при скролле
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-links a');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 100)) {
                currentSection = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('active');
            }
        });
    });
});