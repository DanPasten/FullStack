//para el cambio de tema (modo oscuro/claro)

document.addEventListener('DOMContentLoaded', () => {

    const themeToggleButton = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme');

    // Función para aplicar el tema
    const applyTheme = (theme) => {
        if (theme === 'dark') {
            document.body.classList.add('dark-mode');
            themeToggleButton.textContent = '☀️'; 
        } else {
            document.body.classList.remove('dark-mode');
            themeToggleButton.textContent = '🌙'; 
        }
    };

    
    if (currentTheme) {
        applyTheme(currentTheme);
    }


    themeToggleButton.addEventListener('click', () => {
       
        let newTheme = document.body.classList.contains('dark-mode') ? 'light' : 'dark';
        
        
        applyTheme(newTheme);
        
    
        localStorage.setItem('theme', newTheme);
    });

});