import React from 'react';
import { createRoot, Root } from 'react-dom/client';
import App from './app/app';

class ReactWebComponent extends HTMLElement {
  private root: Root | null = null;
  private mountPoint: HTMLDivElement | null = null;

  connectedCallback() {
    console.log('🔗 React Web Component conectado!');
    
    // Cria o mount point diretamente no elemento (sem Shadow DOM)
    this.mountPoint = document.createElement('div');
    this.mountPoint.style.width = '100%';
    this.mountPoint.style.height = '100%';
    this.appendChild(this.mountPoint);
    
    // Renderiza o app React
    this.root = createRoot(this.mountPoint);
    this.root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
    
    console.log('✅ React App renderizado no Web Component!');
  }

  disconnectedCallback() {
    console.log('🔌 React Web Component desconectado!');
    if (this.root) {
      this.root.unmount();
      this.root = null;
    }
    if (this.mountPoint) {
      this.mountPoint.remove();
      this.mountPoint = null;
    }
  }
}

// Define o custom element apenas uma vez
if (!customElements.get('react-mfe-app')) {
  customElements.define('react-mfe-app', ReactWebComponent);
  console.log('📦 Web Component "react-mfe-app" registrado!');
}

// Export para que o Module Federation possa carregar
export default ReactWebComponent;
