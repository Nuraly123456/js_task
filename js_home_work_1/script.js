(function () {
    function initCounter() {
        let count = 0;
        const counterBtn = document.getElementById('counterBtn');
        if (!counterBtn) return console.error('Counter button not found');
        counterBtn.addEventListener('click', () => {
            count++;
            counterBtn.textContent = `Нажми меня (${count})`;
            counterBtn.style.transform = `scale(${1 + count * 0.01})`;
        });
    }

    function initToggleText() {
        const toggleBtn = document.getElementById('toggleBtn');
        const toggleText = document.getElementById('toggleText');
        if (!toggleBtn || !toggleText) return console.error('Toggle elements not found');
        toggleBtn.addEventListener('click', () => {
            toggleText.classList.toggle('hidden');
            toggleBtn.textContent = toggleText.classList.contains('hidden') ? 'Показать' : 'Скрыть';
        });
    }

    function initColorPalette() {
        document.querySelectorAll('.square[data-color]').forEach(square => {
            square.style.backgroundColor = square.dataset.color;
            square.addEventListener('mouseover', () => {
                document.body.style.backgroundColor = square.dataset.color;
            });
            square.addEventListener('mouseout', () => {
                document.body.style.backgroundColor = '#f0f0f0';
            });
        });
    }

    function initImageHover() {
        const hoverImg = document.getElementById('hoverImg');
        if (!hoverImg) return console.error('Hover image not found');
        hoverImg.addEventListener('mouseover', () => {
            hoverImg.style.opacity = 0.5;
            hoverImg.style.transform = 'scale(1.05)';
        });
        hoverImg.addEventListener('mouseout', () => {
            hoverImg.style.opacity = 1;
            hoverImg.style.transform = 'scale(1)';
        });
    }

    function initListHighlight() {
        document.querySelectorAll('#list li').forEach(item => {
            item.addEventListener('mouseover', () => {
                item.style.backgroundColor = 'lightblue';
                item.style.transform = 'translateX(10px)';
            });
            item.addEventListener('mouseout', () => {
                item.style.backgroundColor = '';
                item.style.transform = 'translateX(0)';
            });
        });
    }

    function initTextCycle() {
        const texts = ['Сәлем', 'Қалың қалай?', 'Сау бол'];
        let textIndex = 0;
        const cycleText = document.getElementById('cycleText');
        if (!cycleText) return console.error('Cycle text not found');
        cycleText.addEventListener('click', () => {
            textIndex = (textIndex + 1) % texts.length;
            cycleText.textContent = texts[textIndex];
            cycleText.style.color = ['#ff0000', '#00ff00', '#0000ff'][textIndex];
        });
    }


    function initGuessButton() {
        const result = document.getElementById('guessResult');
        if (!result) return console.error('Guess result not found');
        document.querySelectorAll('button[data-right]').forEach(btn => {
            btn.addEventListener('click', () => {
                result.textContent = btn.dataset.right === 'true' ? 'Молодец!' : 'Попробуй ещё';
                result.style.color = btn.dataset.right === 'true' ? 'green' : 'red';
            });
        });
    }

    function initImageSwap() {
        const swapImg = document.getElementById('swapImg');
        if (!swapImg) return console.error('Swap image not found');
        const originalSrc = swapImg.src;
        swapImg.addEventListener('mouseover', () => {
            swapImg.src = 'https://dknews.kz/storage/news/2025-01/H4OZQYSS3xrkaYHbMANFx61Km5AeQWE7kDYgVrGP.jpg';
            swapImg.style.transform = 'rotate(5deg)';
        });
        swapImg.addEventListener('mouseout', () => {
            swapImg.src = originalSrc;
            swapImg.style.transform = 'rotate(0deg)';
        });
    }

    function initAddParagraph() {
        let pCount = 0;
        const addBtn = document.getElementById('addBtn');
        const paragraphs = document.getElementById('paragraphs');
        if (!addBtn || !paragraphs) return console.error('Add paragraph elements not found');
        addBtn.addEventListener('click', () => {
            const p = document.createElement('p');
            p.textContent = `Жаңа абзац ${++pCount}`;
            p.style.opacity = 0;
            paragraphs.appendChild(p);
            setTimeout(() => {
                p.style.transition = 'opacity 0.5s';
                p.style.opacity = 1;
            }, 10);
        });
    }

    function initActiveSquare() {
        let activeSquare = null;
        document.querySelectorAll('.square:not([data-color="red"]):not([data-color="blue"]):not([data-color="green"]):not([data-color="yellow"]):not([data-color="purple"])').forEach(square => {
            square.style.backgroundColor = square.dataset.color;
            square.addEventListener('click', () => {
                if (activeSquare) activeSquare.classList.remove('active');
                square.classList.add('active');
                activeSquare = square;
            });
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        initCounter();
        initToggleText();
        initColorPalette();
        initImageHover();
        initListHighlight();
        initTextCycle();
        initGuessButton();
        initImageSwap();
        initAddParagraph();
        initActiveSquare();
    });
})();