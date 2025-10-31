class ProfileCard extends HTMLElement {
    constructor() {
        super();
        
        // Crear Shadow DOM
        const shadow = this.attachShadow({ mode: 'open' });
        
        // Crear elementos
        const card = document.createElement('div');
        card.className = 'profile-card';
        
        const profileImage = document.createElement('img');
        profileImage.className = 'profile-image';
        
        const userName = document.createElement('h2');
        userName.className = 'user-name';
        
        const followButton = document.createElement('button');
        followButton.className = 'follow-button';
        
        // Estilos
        const style = document.createElement('style');
        style.textContent = `
            .profile-card {
                border: 1px solid #ddd;
                border-radius: 8px;
                padding: 20px;
                text-align: center;
                max-width: 250px;
                box-shadow: 0 2px 5px rgba(0,0,0,0.1);
                font-family: Arial, sans-serif;
            }
            
            .profile-image {
                width: 100px;
                height: 100px;
                border-radius: 50%;
                object-fit: cover;
                margin-bottom: 15px;
            }
            
            .user-name {
                margin: 0 0 15px 0;
                color: #333;
            }
            
            .follow-button {
                background-color: #3498db;
                color: white;
                border: none;
                padding: 8px 16px;
                border-radius: 4px;
                cursor: pointer;
                transition: background-color 0.3s;
            }
            
            .follow-button:hover {
                background-color: #2980b9;
            }
            
            .follow-button.following {
                background-color: #2ecc71;
            }
            
            .follow-button.following:hover {
                background-color: #27ae60;
            }
        `;
        
        // Agregar elementos al Shadow DOM
        shadow.appendChild(style);
        shadow.appendChild(card);
        card.appendChild(profileImage);
        card.appendChild(userName);
        card.appendChild(followButton);
        
        // Estado de seguimiento
        this.isFollowing = false;
        
        // Configurar botón
        followButton.textContent = 'Seguir';
        followButton.addEventListener('click', () => {
            this.isFollowing = !this.isFollowing;
            followButton.textContent = this.isFollowing ? 'Dejar de seguir' : 'Seguir';
            followButton.classList.toggle('following', this.isFollowing);
            
            // Disparar evento personalizado
            this.dispatchEvent(new CustomEvent('follow-status-changed', {
                detail: {
                    username: this.getAttribute('username'),
                    isFollowing: this.isFollowing
                },
                bubbles: true
            }));
        });
        
        // Guardar referencias para uso posterior
        this.profileImage = profileImage;
        this.userName = userName;
        this.followButton = followButton;
    }
    
    // Observar cambios en atributos
    static get observedAttributes() {
        return ['username', 'image', 'initial-following'];
    }
    
    // Actualizar cuando cambien los atributos
    attributeChangedCallback(name, oldValue, newValue) {
        if (name === 'username') {
            this.userName.textContent = newValue || 'Usuario';
        } else if (name === 'image') {
            this.profileImage.src = newValue || 'https://via.placeholder.com/100';
            this.profileImage.alt = `Foto de perfil de ${this.getAttribute('username') || 'Usuario'}`;
        } else if (name === 'initial-following') {
            this.isFollowing = newValue === 'true';
            this.followButton.textContent = this.isFollowing ? 'Dejar de seguir' : 'Seguir';
            this.followButton.classList.toggle('following', this.isFollowing);
        }
    }
    
    // Inicializar cuando se añade al DOM
    connectedCallback() {
        // Configurar valores iniciales desde atributos
        this.userName.textContent = this.getAttribute('username') || 'Usuario';
        this.profileImage.src = this.getAttribute('image') || 'https://via.placeholder.com/100';
        this.profileImage.alt = `Foto de perfil de ${this.getAttribute('username') || 'Usuario'}`;
        
        const initialFollowing = this.getAttribute('initial-following');
        if (initialFollowing === 'true') {
            this.isFollowing = true;
            this.followButton.textContent = 'Dejar de seguir';
            this.followButton.classList.add('following');
        }
    }
}

// Registrar el componente personalizado
customElements.define('profile-card', ProfileCard);