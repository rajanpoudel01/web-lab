// =========================================
// Lab 6 - Todo App Frontend JavaScript
// =========================================

const API_BASE_URL = 'http://localhost:8000';
let currentUser = null;
let currentToken = null;

// ==========================================
// AUTHENTICATION HANDLERS
// ==========================================

function toggleAuthForms(event) {
    event.preventDefault();
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    loginForm.classList.toggle('hidden');
    registerForm.classList.toggle('hidden');
}

async function handleRegister(event) {
    event.preventDefault();
    
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    
    try {
        const response = await fetch(`${API_BASE_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        if (!response.ok) {
            const error = await response.json();
            alert('Registration failed: ' + (error.detail || 'Unknown error'));
            return;
        }

        const user = await response.json();
        alert('Registration successful! Please log in.');
        
        // Clear form and switch to login
        document.getElementById('registerForm').reset();
        document.getElementById('registerEmail').value = '';
        document.getElementById('registerPassword').value = '';
        toggleAuthForms(new Event('click'));
    } catch (error) {
        console.error('Register error:', error);
        alert('Registration failed: ' + error.message);
    }
}

async function handleLogin(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        // Use FormData for OAuth2PasswordRequestForm compatibility
        const formData = new FormData();
        formData.append('username', email);  // OAuth2 uses 'username' field
        formData.append('password', password);

        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            body: formData
        });

        if (!response.ok) {
            const error = await response.json();
            alert('Login failed: ' + (error.detail || 'Unknown error'));
            return;
        }

        const data = await response.json();
        
        // Store token and user info
        currentToken = data.access_token;
        currentUser = {
            id: data.user_id,
            email: email
        };
        
        // Save to localStorage for persistence
        localStorage.setItem('token', currentToken);
        localStorage.setItem('userId', currentUser.id);
        localStorage.setItem('userEmail', currentUser.email);
        
        // Update UI
        showTodoSection();
        loadTodos();
        
        // Clear login form
        document.getElementById('loginForm').reset();
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginPassword').value = '';
    } catch (error) {
        console.error('Login error:', error);
        alert('Login failed: ' + error.message);
    }
}

function handleLogout() {
    currentToken = null;
    currentUser = null;
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('userEmail');
    
    hideTodoSection();
    document.getElementById('loginForm').reset();
    document.getElementById('registerForm').reset();
}

// ==========================================
// UI VISIBILITY HANDLERS
// ==========================================

function showTodoSection() {
    document.getElementById('authSection').classList.add('hidden');
    document.getElementById('todoSection').classList.remove('hidden');
}

function hideTodoSection() {
    document.getElementById('todoSection').classList.add('hidden');
    document.getElementById('authSection').classList.remove('hidden');
}

// ==========================================
// TODO HANDLERS
// ==========================================

async function loadTodos() {
    if (!currentUser) return;
    
    try {
        const response = await fetch(`${API_BASE_URL}/todos/${currentUser.id}`);
        
        if (!response.ok) {
            console.error('Failed to load todos');
            return;
        }
        
        const todos = await response.json();
        renderTodos(todos);
    } catch (error) {
        console.error('Error loading todos:', error);
    }
}

function renderTodos(todos) {
    const todoList = document.getElementById('todoList');
    const emptyState = document.getElementById('emptyState');
    
    if (todos.length === 0) {
        todoList.innerHTML = '';
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    todoList.innerHTML = todos.map(todo => `
        <div class="todo-item ${todo.completed ? 'completed' : ''}">
            <input 
                type="checkbox" 
                class="todo-checkbox" 
                ${todo.completed ? 'checked' : ''}
                onchange="toggleTodo(${todo.id}, ${!todo.completed})"
            >
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            <div class="todo-actions">
                <button class="btn btn-delete" onclick="deleteTodo(${todo.id})">Delete</button>
            </div>
        </div>
    `).join('');
}

async function addTodo() {
    if (!currentUser) return;
    
    const todoInput = document.getElementById('todoInput');
    const text = todoInput.value.trim();
    
    if (!text) {
        alert('Please enter a todo text');
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/todos/${currentUser.id}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: text
            })
        });
        
        if (!response.ok) {
            const error = await response.json();
            alert('Failed to add todo: ' + (error.detail || 'Unknown error'));
            return;
        }
        
        todoInput.value = '';
        loadTodos();
    } catch (error) {
        console.error('Error adding todo:', error);
        alert('Failed to add todo: ' + error.message);
    }
}

async function toggleTodo(todoId, completed) {
    try {
        const response = await fetch(`${API_BASE_URL}/todos/${todoId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                completed: completed
            })
        });
        
        if (!response.ok) {
            const error = await response.json();
            alert('Failed to update todo: ' + (error.detail || 'Unknown error'));
            loadTodos(); // Reload to reset UI
            return;
        }
        
        loadTodos();
    } catch (error) {
        console.error('Error updating todo:', error);
        alert('Failed to update todo: ' + error.message);
    }
}

async function deleteTodo(todoId) {
    if (!confirm('Are you sure you want to delete this todo?')) {
        return;
    }
    
    try {
        const response = await fetch(`${API_BASE_URL}/todos/${todoId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            const error = await response.json();
            alert('Failed to delete todo: ' + (error.detail || 'Unknown error'));
            return;
        }
        
        loadTodos();
    } catch (error) {
        console.error('Error deleting todo:', error);
        alert('Failed to delete todo: ' + error.message);
    }
}

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// ==========================================
// INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    // Check if user was previously logged in
    const savedToken = localStorage.getItem('token');
    const savedUserId = localStorage.getItem('userId');
    const savedEmail = localStorage.getItem('userEmail');
    
    if (savedToken && savedUserId && savedEmail) {
        currentToken = savedToken;
        currentUser = {
            id: parseInt(savedUserId),
            email: savedEmail
        };
        showTodoSection();
        loadTodos();
    }
});

// Allow Enter key to submit todo
document.addEventListener('DOMContentLoaded', function() {
    const todoInput = document.getElementById('todoInput');
    if (todoInput) {
        todoInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                addTodo();
            }
        });
    }
});
