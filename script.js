document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('clickMe');
    const output = document.getElementById('output');
    let clickCount = 0;

    button.addEventListener('click', () => {
        clickCount++;
        output.textContent = `Button clicked ${clickCount} time${clickCount !== 1 ? 's' : ''}!`;
    });
});
