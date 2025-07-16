document.addEventListener('DOMContentLoaded', function () {
    // Efecto de focus/blur en los inputs
    document.querySelectorAll('input').forEach(input => {
        input.addEventListener('focus', function () {
            this.parentElement.style.transform = 'translateY(-2px)';
        });
        input.addEventListener('blur', function () {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });

    // Efecto de click en el botón
    const loginButton = document.querySelector('.login-button');
    loginButton.addEventListener('click', function (e) {
        e.preventDefault();
        const originalText = this.textContent;
        this.textContent = 'Iniciando...';
        this.style.background = 'rgba(255, 255, 255, 0.3)';
        setTimeout(() => {
            this.textContent = originalText;
            this.style.background = 'rgba(255, 255, 255, 0.2)';
        }, 2000);
    });

    // Efecto parallax sutil en el mouse
    document.addEventListener('mousemove', function (e) {
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;
        document.querySelectorAll('.shape').forEach((shape, index) => {
            const speed = (index + 1) * 0.5;
            const x = (mouseX - 0.5) * speed;
            const y = (mouseY - 0.5) * speed;
            shape.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
});
