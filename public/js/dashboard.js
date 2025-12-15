document.addEventListener('DOMContentLoaded', function() {
    const logoutBtn = document.getElementById('logoutBtn');
    const userEmailSpan = document.getElementById('userEmail');
    const booksTableBody = document.getElementById('booksTableBody');
    const noBooksMessage = document.getElementById('noBooksMessage');
    const messageDiv = document.getElementById('message');
    
    checkAuth();
    loadUserData();
    loadBooks();
    
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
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

    async function loadUserData() {
        try {
            const response = await fetch('/auth/me');
            if (response.ok) {
                const data = await response.json();
                if (userEmailSpan) {
                    userEmailSpan.textContent = data.user.email;
                }
            }
        } catch (error) {
            console.error('Error cargando datos del usuario:', error);
        }
    }

    async function loadBooks() {
        try {
            const response = await fetch('/api/books');
            const data = await response.json();
            
            if (response.ok && data.books.length > 0) {
                renderBooksTable(data.books);
                booksTableBody.parentElement.parentElement.style.display = 'table';
                noBooksMessage.style.display = 'none';
            } else {
                booksTableBody.parentElement.parentElement.style.display = 'none';
                noBooksMessage.style.display = 'block';
            }
        } catch (error) {
            showMessage('Error cargando los libros', 'danger');
        }
    }

    function renderBooksTable(books) {
        booksTableBody.innerHTML = '';
        
        books.forEach(book => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${escapeHtml(book.title)}</td>
                <td>${escapeHtml(book.author)}</td>
                <td>${book.year || '-'}</td>
                <td>${escapeHtml(book.genre) || '-'}</td>
                <td>${book.isbn || '-'}</td>
                <td>
                    <span class="status-badge ${book.read_status ? 'status-read' : 'status-unread'}">
                        ${book.read_status ? 'Leído' : 'No leído'}
                    </span>
                </td>
                <td>
                    <a href="/books/edit/${book.id}" class="btn btn-sm btn-primary me-1">Editar</a>
                    <button class="btn btn-sm btn-danger" onclick="deleteBook(${book.id})">Eliminar</button>
                </td>
            `;
            booksTableBody.appendChild(row);
        });
    }

    async function handleLogout() {
        try {
            const response = await fetch('/auth/logout', {
                method: 'POST'
            });
            
            if (response.ok) {
                window.location.href = '/login';
            }
        } catch (error) {
            console.error('Error al cerrar sesión:', error);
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

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    window.deleteBook = async function(bookId) {
        if (!confirm('¿Estás seguro de eliminar este libro?')) {
            return;
        }
        
        try {
            const response = await fetch(`/api/books/${bookId}`, {
                method: 'DELETE'
            });
            
            if (response.ok) {
                showMessage('Libro eliminado exitosamente', 'success');
                loadBooks();
            } else {
                const data = await response.json();
                showMessage(data.error || 'Error eliminando el libro', 'danger');
            }
        } catch (error) {
            showMessage('Error de conexión', 'danger');
        }
    };
});