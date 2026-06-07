let youtubeChannels = [
    "MrBeast", 
    "PewDiePie", 
    "T-Series", 
    "Set India", 
    "Vlad and Niki", 
    "Like Nastya", 
    "Dude Perfect", 
    "Eminem", 
    "Marshmello", 
    "Ed Sheeran"
];

console.log("Початковий список каналів:", youtubeChannels);

let accountForDeletion = prompt("Введіть назву YouTube-каналу, який ви хочете видалити:");

let index = youtubeChannels.indexOf(accountForDeletion);

// Перевіряємо, чи існує такий канал у масиві
if (index === -1) {
    alert("Такий аккаунт відсутній у списку.");
} else {
    youtubeChannels.splice(index, 1);
    
    alert(`Канал "accountForDeletion" успішно видалено!`);
    console.log("Оновлений список каналів:", youtubeChannels);
}