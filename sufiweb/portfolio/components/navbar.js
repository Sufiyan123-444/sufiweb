
class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.3s ease;
        }
        
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem 2rem;
          background: rgba(15, 23, 42, 0.8);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .logo {
          font-size: 1.5rem;
          font-weight: 700;
          background: linear-gradient(to right, #3b82f6, #8b5cf6);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          text-decoration: none;
        }
        
        .nav-links {
          display: flex;
          gap: 2rem;
        }
        
        .nav-link {
          color: #94a3b8;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s ease;
          position: relative;
        }
        
        .nav-link:hover {
          color: white;
        }
        
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(to right, #3b82f6, #8b5cf6);
          transition: width 0.3s ease;
        }
        
        .nav-link:hover::after {
          width: 100%;
        }
        
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: white;
          cursor: pointer;
        }
        
        @media (max-width: 768px) {
          .nav-links {
            position: fixed;
            top: 80px;
            left: 0;
            right: 0;
            background: rgba(15, 23, 42, 0.95);
            flex-direction: column;
            align-items: center;
            padding: 2rem 0;
            gap: 1.5rem;
            clip-path: circle(0px at 90% -10%);
            transition: all 0.5s ease-out;
            pointer-events: none;
          }
          
          .nav-links.open {
            clip-path: circle(1000px at 90% -10%);
            pointer-events: all;
          }
          
          .mobile-menu-btn {
            display: block;
          }
        }
      </style>
      
      <nav class="navbar">
        <a href="#hero" class="logo">PixelPulse</a>
        
        <div class="nav-links">
          <a href="#about" class="nav-link">About</a>
          <a href="#skills" class="nav-link">Skills</a>
          <a href="#projects" class="nav-link">Projects</a>
          <a href="#experience" class="nav-link">Experience</a>
          <a href="#contact" class="nav-link">Contact</a>
        </div>
        
        <button class="mobile-menu-btn">
          <i data-feather="menu"></i>
        </button>
      </nav>
    `;
    
    // Initialize mobile menu toggle
    const mobileMenuBtn = this.shadowRoot.querySelector('.mobile-menu-btn');
    const navLinks = this.shadowRoot.querySelector('.nav-links');
    
    mobileMenuBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      feather.replace();
    });
    
    // Close mobile menu when clicking a link
    const navLinksAll = this.shadowRoot.querySelectorAll('.nav-link');
    navLinksAll.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
    
    // Change navbar style on scroll
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        this.shadowRoot.querySelector('.navbar').style.background = 'rgba(15, 23, 42, 0.95)';
        this.shadowRoot.querySelector('.navbar').style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
      } else {
        this.shadowRoot.querySelector('.navbar').style.background = 'rgba(15, 23, 42, 0.8)';
        this.shadowRoot.querySelector('.navbar').style.boxShadow = 'none';
      }
    });
    
    // Replace feather icons
    feather.replace();
  }
}

customElements.define('custom-navbar', CustomNavbar);