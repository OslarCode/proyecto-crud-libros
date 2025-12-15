document.addEventListener('DOMContentLoaded', function() {
    const bookForm = document.getElementById('bookForm');
    const messageDiv = document.getElementById('message');
    const formTitle = document.getElementById('formTitle');
    const formHeader = document.getElementById('formHeader');
    const submitBtn = document.getElementById('submitBtn');
    
    const bookId = getBookIdFromUrl();
    
    checkAuth();
    
    if (bookId) {
        loadBookData(bookId);
        formTitle.textContent = 'Editar Libro - Gestión de Libros';
        formHeader.textContent = 'Editar Libro';
        submitBtn.textContent = 'Actualizar Libro';
    }
    
    if (bookForm) {
        bookForm.addEventListener('submit', handleSubmit);
    }

    async function checkAuth() {
        try {
            const response = await fetch('/auth/me');
            if (!response.ok) {
                window.location.href = '/login';
            }
        } catch (error) {
            window.location.href = '/login';
        }
    }

    function getBookIdFromUrl() {
        const path = window.location.pathname;
        const match = path.match(/\/books\/edit\/(\d+)/);
        return match ? parseInt(match[1]) : null;
    }

    async function loadBookData(bookId) {
        try {
            const response = await fetch(`/api/books/${bookId}`);
            if (response.ok) {
                const data = await response.json();
                populateForm(data.book);
            } else {
                showMessage('Libro no encontrado', 'danger');
                setTimeout(() => {
                    window.location.href = '/dashboard';
                }, 2000);
            }
        } catch (error) {
            showMessage('Error cargando el libro', 'danger');
        }
    }

    function populateForm(book) {
        document.getElementById('bookId').value = book.id;
        document.getElementById('title').value = book.title;
        document.getElementById('author').value = book.author;
        document.getElementById('year').value = book.year || '';
        document.getElementById('genre').value = book.genre || '';
        document.getElementById('isbn').value = book.isbn || '';
        document.getElementById('read_status').checked = Boolean(book.read_status);
    }

    async function handleSubmit(e) {
        e.preventDefault();
        
        if (!bookForm.checkValidity()) {
            e.stopPropagation();
            bookForm.classList.add('was-validated');
            return;
        }
        
        const bookData = {
            title: document.getElementById('title').value,
            author: document.getElementById('author').value,
            year: document.getElementById('year').value || null,
            genre: document.getElementById('genre').value || null,
            isbn: document.getElementById('isbn').value || null,
            read_status: document.getElementById('read_status').checked
        };
        
        const currentBookId = document.getElementById('bookId').value;
        const isEdit = currentBookId !== '';
        
        showMessage(isEdit ? 'Actualizando libro...' : 'Creando libro...', 'info');
        
        try {
            const url = isEdit ? `/api/books/${currentBookId}` : '/api/books';
            const method = isEdit ? 'PUT' : 'POST';
            
            const response = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(bookData)
            });
            
            const data = await response.json();
            
            if (response.ok) {
                showMessage(data.message, 'success');
                setTimeout(() => {
                    window.location.href = '/dashboard';
                }, 1500);
            } else {
                showMessage(data.error || 'Error guardando el libro', 'danger');
            }
        } catch (error) {
            showMessage('Error de conexión', 'danger');
        }
    }

    function showMessage(text, type) {
        messageDiv.innerHTML = `
            <div class="alert alert-${type} alert-dismissible fade show" role="alert">
                ${text}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
    }
});