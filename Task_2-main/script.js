
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    let isValid = true;

    const name = document.getElementById('name').value.trim();
    if (name.length < 2) {
        showError('nameError');
        isValid = false;
    } else hideError('nameError');

    const email = document.getElementById('email').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('emailError');
        isValid = false;
    } else hideError('emailError');

    const phone = document.getElementById('phone').value.trim();
    if (phone && !/^[\d\s\-\+\(\)]+$/.test(phone)) {
        showError('phoneError');
        isValid = false;
    } else hideError('phoneError');

    const subject = document.getElementById('subject').value;
    if (!subject) {
        showError('subjectError');
        isValid = false;
    } else hideError('subjectError');

    const message = document.getElementById('message').value.trim();
    if (message.length < 10) {
        showError('messageError');
        isValid = false;
    } else hideError('messageError');

    if (isValid) {
        showSuccess('formSuccess');
        setTimeout(() => {
            document.getElementById('contactForm').reset();
            hideSuccess('formSuccess');
        }, 3000);
    }
});

function showError(id) { document.getElementById(id).style.display = 'block'; }
function hideError(id) { document.getElementById(id).style.display = 'none'; }
function showSuccess(id) { document.getElementById(id).style.display = 'block'; }
function hideSuccess(id) { document.getElementById(id).style.display = 'none'; }


let tasks = [];
let taskIdCounter = 0;

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if (!taskText) {
        alert('Please enter a task!');
        return;
    }

    tasks.push({ id: ++taskIdCounter, text: taskText, completed: false });
    taskInput.value = '';
    renderTasks();
    updateTaskCounts();
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) task.completed = !task.completed;
    renderTasks();
    updateTaskCounts();
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
    updateTaskCounts();
}

function renderTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';

    tasks.forEach(task => {
        const taskItem = document.createElement('div');
        taskItem.className = `task-item slide-in ${task.completed ? 'completed' : ''}`;
        taskItem.innerHTML = `
            <div class="task-text">${task.text}</div>
            <div class="task-actions">
                <button class="btn btn-small" onclick="toggleTask(${task.id})">${task.completed ? '↩️' : '✅'}</button>
                <button class="btn btn-small btn-danger" onclick="deleteTask(${task.id})">🗑️</button>
            </div>
        `;
        taskList.appendChild(taskItem);
    });
}

function updateTaskCounts() {
    document.getElementById('taskCount').textContent = tasks.length;
    document.getElementById('completedCount').textContent = tasks.filter(t => t.completed).length;
}

document.getElementById('taskInput').addEventListener('keypress', e => {
    if (e.key === 'Enter') addTask();
});


let galleryImages = [];

document.getElementById('imageInput').addEventListener('change', function(e) {
    Array.from(e.target.files).forEach(file => {
        if (file.type.startsWith('image/')) {
            const reader = new FileReader();
            reader.onload = ev => {
                galleryImages.push({ id: Date.now() + Math.random(), src: ev.target.result, name: file.name });
                renderGallery();
                updateGalleryCount();
            };
            reader.readAsDataURL(file);
        }
    });
});

function addSampleImages() {
    const samples = [
        'https://picsum.photos/300/300?random=1',
        'https://picsum.photos/300/300?random=2',
        'https://picsum.photos/300/300?random=3',
        'https://picsum.photos/300/300?random=4',
        'https://picsum.photos/300/300?random=5'
    ];
    samples.forEach((src, i) => {
        galleryImages.push({ id: Date.now() + i, src, name: `Sample Image ${i + 1}` });
    });
    renderGallery();
    updateGalleryCount();
}

function removeImage(id) {
    galleryImages = galleryImages.filter(img => img.id !== id);
    renderGallery();
    updateGalleryCount();
}

function clearGallery() {
    if (galleryImages.length && confirm('Are you sure you want to clear all images?')) {
        galleryImages = [];
        renderGallery();
        updateGalleryCount();
    }
}

function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    grid.innerHTML = '';
    galleryImages.forEach(img => {
        const item = document.createElement('div');
        item.className = 'gallery-item slide-in';
        item.innerHTML = `
            <img src="${img.src}" alt="${img.name}" title="${img.name}">
            <button class="remove-image" onclick="removeImage(${img.id})">×</button>
        `;
        grid.appendChild(item);
    });
}

function updateGalleryCount() {
    document.getElementById('galleryCount').textContent = galleryImages.length;
}


(function initializeApp() {
    ['Complete the contact form validation', 'Style the responsive layout', 'Add dynamic DOM manipulation features']
    .forEach(text => tasks.push({ id: ++taskIdCounter, text, completed: Math.random() > 0.7 }));
    renderTasks();
    updateTaskCounts();
})();
