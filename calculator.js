
document.addEventListener('DOMContentLoaded', function () {
    console.log('🧙 Магический калькулятор инициализируется...');

    const ranges = document.querySelectorAll('.magic-range');

    ranges.forEach(range => {
        const valueId = range.id + 'Value';
        const valueElement = document.getElementById(valueId);

        if (valueElement) {
            valueElement.textContent = range.value;

            range.addEventListener('input', function () {
                valueElement.textContent = this.value;

                valueElement.style.transform = 'scale(1.3)';
                valueElement.style.color = '#ffd700';

                setTimeout(() => {
                    valueElement.style.transform = 'scale(1)';
                    valueElement.style.color = '#d4af37';
                }, 200);

                this.style.boxShadow = '0 0 15px rgba(212, 175, 55, 0.8)';
                setTimeout(() => {
                    this.style.boxShadow = 'none';
                }, 500);
            });
        }
    });

    const selects = document.querySelectorAll('.magic-select');
    selects.forEach(select => {
        select.addEventListener('change', function () {
            this.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 0 15px rgba(212, 175, 55, 0.7)';
            this.style.borderColor = '#ffd700';

            setTimeout(() => {
                this.style.transform = 'scale(1)';
                this.style.boxShadow = 'none';
                this.style.borderColor = '#d4af37';
            }, 300);

            const selectedOption = this.options[this.selectedIndex];
            console.log(`Выбрано: ${selectedOption.text}`);
        });

        select.addEventListener('focus', function () {
            this.style.boxShadow = '0 0 0 3px rgba(212, 175, 55, 0.3), 0 0 20px rgba(212, 175, 55, 0.7)';
            this.style.borderColor = '#ffd700';
        });

        select.addEventListener('blur', function () {
            this.style.boxShadow = 'none';
            this.style.borderColor = '#d4af37';
        });
    });

    const calculateBtn = document.getElementById('calculateBtn');
    const resultsContainer = document.getElementById('resultsContainer');
    const resetBtn = document.getElementById('resetBtn');
    const shareBtn = document.getElementById('shareBtn');

    if (calculateBtn) {
        calculateBtn.addEventListener('click', function () {
            if (!validateForm()) {
                return;
            }

            this.disabled = true;
            this.style.transform = 'scale(0.95)';
            this.style.opacity = '0.8';
            this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Вычисляю магию...';

            setTimeout(() => {
                calculateMagic();
                this.innerHTML = '<i class="fas fa-calculator"></i> Рассчитать магический потенциал';
                this.style.transform = 'scale(1)';
                this.style.opacity = '1';
                this.disabled = false;

                resultsContainer.style.display = 'block';
                setTimeout(() => {
                    resultsContainer.classList.add('show');
                }, 10);
            }, 1500);
        });
    }

    function validateForm() {
        let isValid = true;
        const inputs = document.querySelectorAll('.magic-range, .magic-select');

        inputs.forEach(input => {
            if (!input.value) {
                isValid = false;
                input.style.borderColor = '#ff0000';
                input.style.boxShadow = '0 0 10px rgba(255, 0, 0, 0.5)';

                setTimeout(() => {
                    input.style.borderColor = '#d4af37';
                    input.style.boxShadow = 'none';
                }, 2000);
            }
        });

        return isValid;
    }

    function calculateMagic() {
        const books = parseInt(document.getElementById('books').value);
        const movies = parseInt(document.getElementById('movies').value);
        const bravery = parseInt(document.getElementById('bravery').value);
        const intelligence = parseInt(document.getElementById('intelligence').value);
        const loyalty = parseInt(document.getElementById('loyalty').value);
        const ambition = parseInt(document.getElementById('ambition').value);
        const favoriteHouse = document.getElementById('favoriteHouse').value;
        const magicSubject = document.getElementById('magicSubject').value;

        const knowledgeScore = (books * 7) + (movies * 4);

        const qualitiesScore = (bravery * 2.5) + (intelligence * 2.5) + (loyalty * 2) + (ambition * 2);

        let preferenceBonus = 0;

        const houseBonuses = {
            'gryffindor': bravery * 0.7,
            'slytherin': ambition * 0.7,
            'ravenclaw': intelligence * 0.7,
            'hufflepuff': loyalty * 0.7
        };
        preferenceBonus += houseBonuses[favoriteHouse] || 0;

        const subjectBonuses = {
            'defense': bravery * 0.4,
            'potions': intelligence * 0.4,
            'transfiguration': (intelligence + bravery) * 0.3,
            'herbology': loyalty * 0.4,
            'charms': (intelligence + ambition) * 0.3,
            'divination': (intelligence * 0.3) + 7
        };
        preferenceBonus += subjectBonuses[magicSubject] || 0;

        let magicScore = knowledgeScore + qualitiesScore + preferenceBonus;
        magicScore = Math.min(Math.max(Math.round(magicScore), 0), 100);

        const houseScores = {
            'Гриффиндор': bravery * 3.5 + loyalty * 2,
            'Слизерин': ambition * 3.5 + intelligence * 2,
            'Когтевран': intelligence * 3.5 + bravery * 2,
            'Пуффендуй': loyalty * 3.5 + bravery * 2
        };

        let recommendedHouse = 'Гриффиндор';
        let maxScore = 0;

        for (const [house, score] of Object.entries(houseScores)) {
            if (score > maxScore) {
                maxScore = score;
                recommendedHouse = house;
            }
        }

        const userPreference = {
            'gryffindor': 'Гриффиндор',
            'slytherin': 'Слизерин',
            'ravenclaw': 'Когтевран',
            'hufflepuff': 'Пуффендуй'
        };

        const userHouse = userPreference[favoriteHouse];
        if (userHouse && houseScores[userHouse] >= maxScore * 0.7) {
            recommendedHouse = userHouse;
        }

        let powerLevel, powerText, powerColor;

        if (magicScore >= 90) {
            powerLevel = 100;
            powerText = 'Магистр магии (легендарный уровень)';
            powerColor = '#ff00ff';
        } else if (magicScore >= 75) {
            powerLevel = 85;
            powerText = 'Опытный волшебник (элитный уровень)';
            powerColor = '#ff4500';
        } else if (magicScore >= 60) {
            powerLevel = 70;
            powerText = 'Способный волшебник (продвинутый уровень)';
            powerColor = '#ffa500';
        } else if (magicScore >= 40) {
            powerLevel = 50;
            powerText = 'Обычный волшебник (средний уровень)';
            powerColor = '#ffff00';
        } else if (magicScore >= 20) {
            powerLevel = 30;
            powerText = 'Начинающий волшебник (ученический уровень)';
            powerColor = '#00ff00';
        } else {
            powerLevel = 15;
            powerText = 'Магл (отсутствие магических способностей)';
            powerColor = '#808080';
        }

        let profession, professionDescription;
        const professions = [
            {
                name: 'Аврор',
                desc: 'Элитный охотник на тёмных волшебников. Требует исключительной храбрости и навыков защиты.',
                minScore: 85,
                houses: ['Гриффиндор', 'Слизерин'],
                icon: 'fas fa-shield-alt'
            },
            {
                name: 'Профессор Хогвартса',
                desc: 'Преподаватель магических дисциплин. Требует глубоких знаний и педагогических способностей.',
                minScore: 75,
                houses: ['Гриффиндор', 'Когтевран', 'Пуффендуй'],
                icon: 'fas fa-user-graduate'
            },
            {
                name: 'Целитель',
                desc: 'Врач в больнице Св. Мунго. Специалист по лечению магических заболеваний и травм.',
                minScore: 70,
                houses: ['Пуффендуй', 'Когтевран'],
                icon: 'fas fa-heartbeat'
            },
            {
                name: 'Зельевар',
                desc: 'Мастер приготовления волшебных зелий. Работает в аптеках или на производстве.',
                minScore: 65,
                houses: ['Слизерин', 'Когтевран'],
                icon: 'fas fa-flask'
            },
            {
                name: 'Сотрудник Министерства магии',
                desc: 'Госслужащий в различных департаментах Министерства магии.',
                minScore: 50,
                houses: ['Все факультеты'],
                icon: 'fas fa-landmark'
            },
            {
                name: 'Магл-отношенец',
                desc: 'Специалист по отношениям с магловским миром. Требует знаний обеих культур.',
                minScore: 40,
                houses: ['Все факультеты'],
                icon: 'fas fa-handshake'
            }
        ];

        let selectedProfession = professions[professions.length - 1];

        for (const prof of professions) {
            if (magicScore >= prof.minScore &&
                (prof.houses.includes('Все факультеты') || prof.houses.includes(recommendedHouse))) {
                selectedProfession = prof;
                break;
            }
        }

        const abilities = [];

        if (bravery >= 8) abilities.push('Исключительная храбрость в бою');
        if (intelligence >= 8) abilities.push('Быстрое изучение заклинаний');
        if (loyalty >= 8) abilities.push('Создание мощного Патронуса');
        if (ambition >= 8) abilities.push('Лидерские качества');
        if (books >= 5) abilities.push('Глубокие знания магической теории');
        if (movies >= 6) abilities.push('Практическое понимание магического мира');
        if (magicScore >= 80) abilities.push('Потенциал для невербальной магии');
        if (magicSubject === 'potions') abilities.push('Талант к зельеварению');
        if (magicSubject === 'defense') abilities.push('Навыки защиты от тёмных искусств');
        if (magicSubject === 'transfiguration') abilities.push('Способности к трансфигурации');

        if (abilities.length === 0) {
            abilities.push('Стандартные магические способности');
            abilities.push('Базовое владение волшебной палочкой');
        }

        const scoreElement = document.getElementById('magicScore');
        animateValue(scoreElement, 0, magicScore, 1500);

        document.getElementById('houseName').textContent = recommendedHouse;

        const houseBadge = document.getElementById('houseBadge');
        const badgeIcon = houseBadge.querySelector('.badge-icon');

        const houseIcons = {
            'Гриффиндор': '🦁',
            'Слизерин': '🐍',
            'Когтевран': '🦅',
            'Пуффендуй': '🦡'
        };

        badgeIcon.textContent = houseIcons[recommendedHouse] || '?';

        const houseColors = {
            'Гриффиндор': '#740001',
            'Слизерин': '#1a472a',
            'Когтевран': '#0e1a40',
            'Пуффендуй': '#ecb939'
        };

        houseBadge.style.borderColor = houseColors[recommendedHouse] || '#d4af37';
        badgeIcon.style.color = houseColors[recommendedHouse] || '#d4af37';

        const powerBar = document.getElementById('powerBar');
        const powerTextElement = document.getElementById('powerText');

        setTimeout(() => {
            powerBar.style.width = powerLevel + '%';
            powerBar.style.background = `linear-gradient(90deg, ${powerColor}, #d4af37)`;
            powerTextElement.textContent = powerText;
            powerTextElement.style.color = powerColor;
        }, 500);

        document.getElementById('professionTitle').textContent = selectedProfession.name;
        document.getElementById('professionDescription').textContent = selectedProfession.desc;

        const professionIcon = document.querySelector('.profession-icon i');
        professionIcon.className = selectedProfession.icon;

        const abilitiesList = document.getElementById('abilitiesList');
        abilitiesList.innerHTML = '';

        abilities.forEach(ability => {
            const li = document.createElement('li');
            li.textContent = ability;
            abilitiesList.appendChild(li);
        });

        setTimeout(() => {
            resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 1000);

        window.lastResults = {
            score: magicScore,
            house: recommendedHouse,
            profession: selectedProfession.name,
            power: powerText,
            abilities: abilities
        };

        localStorage.setItem('lastMagicTest', JSON.stringify({
            score: magicScore,
            house: recommendedHouse,
            profession: selectedProfession.name,
            timestamp: new Date().toISOString()
        }));

        console.log('🎯 Результаты теста:', window.lastResults);
    }

    function animateValue(element, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const value = Math.floor(progress * (end - start) + start);
            element.textContent = value;

            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.style.transform = 'scale(1.3)';
                element.style.color = '#ffd700';
                element.style.textShadow = '0 0 10px rgba(255, 215, 0, 0.7)';

                setTimeout(() => {
                    element.style.transform = 'scale(1)';
                    element.style.color = '#d4af37';
                    element.style.textShadow = 'none';
                }, 500);
            }
        };
        window.requestAnimationFrame(step);
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', function () {
            document.getElementById('books').value = 3;
            document.getElementById('booksValue').textContent = 3;

            document.getElementById('movies').value = 4;
            document.getElementById('moviesValue').textContent = 4;

            document.getElementById('bravery').value = 5;
            document.getElementById('braveryValue').textContent = 5;

            document.getElementById('intelligence').value = 5;
            document.getElementById('intelligenceValue').textContent = 5;

            document.getElementById('loyalty').value = 5;
            document.getElementById('loyaltyValue').textContent = 5;

            document.getElementById('ambition').value = 5;
            document.getElementById('ambitionValue').textContent = 5;

            document.getElementById('favoriteHouse').value = 'hufflepuff';
            document.getElementById('magicSubject').value = 'transfiguration';

            resultsContainer.classList.remove('show');
            setTimeout(() => {
                resultsContainer.style.display = 'none';
            }, 500);

            document.getElementById('calculatorForm').scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            this.innerHTML = '<i class="fas fa-check"></i> Сброшено!';
            this.style.background = 'linear-gradient(45deg, #1a472a, #0e1a40)';
            this.style.borderColor = '#1a472a';

            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-redo"></i> Пройти тест снова';
                this.style.background = '';
                this.style.borderColor = '';
            }, 1500);

            console.log('🔄 Тест сброшен');
        });
    }

    if (shareBtn) {
        shareBtn.addEventListener('click', function () {
            if (!window.lastResults) {
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Сначала пройдите тест!';
                this.style.background = 'linear-gradient(45deg, #740001, #0e1a40)';

                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.style.background = '';
                }, 2000);
                return;
            }

            const { score, house, profession, power } = window.lastResults;

            const shareText = `✨ Мои результаты магического теста:\n` +
                `⚡ Магический потенциал: ${score}/100\n` +
                `🏰 Факультет: ${house}\n` +
                `🎓 Профессия: ${profession}\n` +
                `🔥 Уровень силы: ${power}\n\n` +
                `Пройти тест: ${window.location.href}`;

            if (navigator.share) {
                navigator.share({
                    title: 'Мои результаты магического теста',
                    text: shareText,
                    url: window.location.href
                })
                    .then(() => {
                        console.log('✅ Успешный шеринг');
                        this.innerHTML = '<i class="fas fa-check"></i> Успешно!';
                        this.style.background = 'linear-gradient(45deg, #1a472a, #0e1a40)';

                        setTimeout(() => {
                            this.innerHTML = '<i class="fas fa-share-alt"></i> Поделиться результатом';
                            this.style.background = '';
                        }, 2000);
                    })
                    .catch(error => {
                        console.log('❌ Шеринг отменен:', error);
                        copyToClipboard(shareText);
                    });
            } else {
                copyToClipboard(shareText);
            }
        });
    }

    function copyToClipboard(text) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();

        try {
            const successful = document.execCommand('copy');
            if (successful) {
                if (shareBtn) {
                    shareBtn.innerHTML = '<i class="fas fa-check"></i> Скопировано!';
                    shareBtn.style.background = 'linear-gradient(45deg, #1a472a, #0e1a40)';

                    setTimeout(() => {
                        shareBtn.innerHTML = '<i class="fas fa-share-alt"></i> Поделиться результатом';
                        shareBtn.style.background = '';
                    }, 2000);
                }

                showNotification('Результаты скопированы в буфер обмена!', 'success');
            }
        } catch (err) {
            console.error('Ошибка копирования:', err);
            showNotification('Скопируйте текст вручную:\n\n' + text, 'error');
        }

        document.body.removeChild(textarea);
    }

    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;

        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.background = type === 'success' ? '#1a472a' : '#740001';
        notification.style.color = '#f0e6d2';
        notification.style.padding = '15px 20px';
        notification.style.borderRadius = '10px';
        notification.style.border = '2px solid #d4af37';
        notification.style.zIndex = '9999';
        notification.style.display = 'flex';
        notification.style.alignItems = 'center';
        notification.style.gap = '10px';
        notification.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.3)';
        notification.style.animation = 'slideInRight 0.3s ease';

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 5000);

        const animationStyles = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes slideOutRight {
                from { transform: translateX(0); opacity: 1; }
                to { transform: translateX(100%); opacity: 0; }
            }
        `;

        if (!document.querySelector('#notificationStyles')) {
            const style = document.createElement('style');
            style.id = 'notificationStyles';
            style.textContent = animationStyles;
            document.head.appendChild(style);
        }
    }

    const lastTest = localStorage.getItem('lastMagicTest');
    if (lastTest) {
        try {
            const testData = JSON.parse(lastTest);
            const now = new Date();
            const testDate = new Date(testData.timestamp);
            const daysDiff = Math.floor((now - testDate) / (1000 * 60 * 60 * 24));

            if (daysDiff < 7) {
                console.log('📊 Найден предыдущий тест:', testData);
            }
        } catch (e) {
            console.log('❌ Ошибка загрузки предыдущих результатов:', e);
        }
    }

    const formElements = document.querySelectorAll('.form-group');
    formElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';

        setTimeout(() => {
            element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    console.log('🧙 Магический калькулятор готов к работе!');
});