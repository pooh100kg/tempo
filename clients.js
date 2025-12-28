/* --- START OF FILE clients.js --- */

const clientImages = [
    "client1.jpg",  // 1
    "client1.jpg",  // 2
    "client1.jpg",  // 3
    "client1.jpg",  // 4
    "client1.jpg",  // 5
    "client1.jpg"   // 6
];

document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('.client-img img');
    
    images.forEach((img, index) => {
        // Если для этого номера есть картинка в списке, ставим её
        if (clientImages[index]) {
            img.src = clientImages[index];
            // Добавляем атрибут, чтобы убрать alt текст, если картинка загрузилась
            img.onload = () => { img.alt = "Partner Avatar"; }; 
        }
    });
});