function addTask() {
    // 1. Прочитати введене значення з поля вводу та отримати список
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim(); // .trim() видаляє пробіли на початку та в кінці
    const taskList = document.getElementById('taskList');

    // 2. Перевірити його (поле не повинно бути порожнім).
    if (taskText === "") {
        alert("Будь ласка, введіть завдання.");
        return;
    }

    // 3. Створити новий елемент списку (<li>)
    const listItem = document.createElement('li');
    
    // Створення елементу для тексту завдання
    const textSpan = document.createElement('span');
    textSpan.className = 'task-text';
    textSpan.textContent = taskText;
    
    listItem.appendChild(textSpan);

    // Створення контейнера для кнопок (для кращого стилю)
    const actionsDiv = document.createElement('div');
    actionsDiv.className = 'task-actions';

    // 4. Додати кнопки: Complete та Remove.

    // Кнопка Complete
    const completeButton = document.createElement('button');
    completeButton.textContent = 'Complete';
    completeButton.className = 'complete-btn';
    completeButton.onclick = function() {
        // Toggle 'completed' class: відмічає завдання як виконане/невиконане
        listItem.classList.toggle('completed');
        
        // Оновлення тексту кнопки (для кращого UX)
        if (listItem.classList.contains('completed')) {
            completeButton.textContent = 'Uncomplete';
        } else {
            completeButton.textContent = 'Complete';
        }
    };

    // Кнопка Remove
    const removeButton = document.createElement('button');
    removeButton.textContent = 'Remove';
    removeButton.className = 'remove-btn';
    removeButton.onclick = function() {
        // 5. Видаляє завдання зі списку.
        taskList.removeChild(listItem);
    };

    // Додавання кнопок до контейнера дій
    actionsDiv.appendChild(completeButton);
    actionsDiv.appendChild(removeButton);
    
    // Додавання контейнера дій до елемента списку
    listItem.appendChild(actionsDiv);

    // 6. Додати новий елемент до списку завдань.
    taskList.appendChild(listItem);

    // 7. Очистити поле вводу.
    taskInput.value = '';
}