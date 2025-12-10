class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background: linear-gradient(to right, #0f172a, #1e293b);
          color: white;
          padding: 3rem 0;
          position: relative;
        }
        
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }
        
        .footer-section {
          margin-bottom: 2rem;
        }
        
        .footer-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          background: linear-gradient(to right, #3b82f6, #8b5cf6);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }
        
        .footer-links {
          list-style: none;
        }
        
        .footer-link {
          margin-bottom: 0.75rem;
        }
        
        .footer-link a {
          color: #94a3b8;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        
        .footer-link a:hover {
          color: white;
          padding-left: 5px;
        }
        
        .footer-social {
          display: flex;
          gap: 1rem;
          margin-top: 1.5rem;
        }
        
        .social-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(255, 255, 255, 0.1);
          transition: all 0.3s ease;
        }
        
        .social-icon:hover {
          background: linear-gradient(to right, #3b82f6, #8b5cf6);
          transform: translateY(-3px);
        }
        
        .footer-bottom {
          text-align: center;
          padding-top: 2rem;
          margin-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          color: #64748b;
          font-size: 0.875rem;
        }
        
        .heart {
          color: #ef4444;
        }
      </style>
      
      <div class="footer-content">
        <div class="footer-section">
          <h3 class="footer-title">PixelPulse</h3>
          <p class="text-gray-400">
            Crafting immersive digital experiences with cutting-edge animations and pixel-perfect interfaces.
          </p>
          <div class="footer-social">
            <a href="#" class="social-icon">
              <i data-feather="github"></i>
            </a>
            <a href="#" class="social-icon">
              <i data-feather="twitter"></i>
            </a>
            <a href="#" class="social-icon">
              <i data-feather="linkedin"></i>
            </a>
            <a href="#" class="social-icon">
              <i data-feather="instagram"></i>
            </a>
          </div>
        </div>
        
        <div class="footer-section">
          <h3 class="footer-title">Quick Links</h3>
          <ul class="footer-links">
            <li class="footer-link"><a href="#about">About Me</a></li>
            <li class="footer-link"><a href="#skills">My Skills</a></li>
            <li class="footer-link"><a href="#projects">Projects</a></li>
            <li class="footer-link"><a href="#experience">Experience</a></li>
            <li class="footer-link"><a href="#contact">Contact</a></li>
          </ul>
        </div>
        
        <div class="footer-section">
          <h3 class="footer-title">Contact Info</h3>
          <ul class="footer-links">
            <li class="footer-link">
              <a href="mailto:hello@alexdev.com">
                <i data-feather="mail" class="inline mr-2"></i> hello@alexdev.com
              </a>
            </li>
            <li class="footer-link">
              <a href="tel:+1234567890">
                <i data-feather="phone" class="inline mr-2"></i> +1 (234) 567-890
              </a>
            </li>
            <li class="footer-link">
              <a href="#">
                <i data-feather="map-pin" class="inline mr-2"></i> San Francisco, CA
              </a>
            </li>
          </ul>
        </div>
      </div>
      
      <div class="footer-bottom">
        <p>&copy; 2023 PixelPulse Portfolio. Made with <span class="heart">❤</span> by Alex Developer</p>
      </div>
    `;
    
    // Replace feather icons
    feather.replace();
  }
}

customElements.define('custom-footer', CustomFooter);