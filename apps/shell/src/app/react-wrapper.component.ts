import {
  Component,
  OnInit,
  OnDestroy,
  CUSTOM_ELEMENTS_SCHEMA,
  ViewChild,
  ElementRef,
} from '@angular/core';

declare const __webpack_init_sharing__: (scope: string) => Promise<void>;
declare const __webpack_share_scopes__: { default: any };

@Component({
  selector: 'app-react-wrapper',
  standalone: true,
  template: `
    <div class="react-container">
      <div #reactRoot class="react-mount"></div>
    </div>
  `,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  styles: [`
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }
    .react-container {
      width: 100%;
      height: 100%;
      padding: 20px;
    }
    .react-mount {
      width: 100%;
      height: 100%;
    }
  `]
})
export class ReactWrapperComponent implements OnInit, OnDestroy {
  @ViewChild('reactRoot', { static: true }) reactRoot!: ElementRef;

  async ngOnInit() {
    try {
      console.log('🔄 Carregando React Remote via Module Federation...');
      
      // Carrega o container remoto
      const container = await this.loadRemoteContainer('http://localhost:4202/remoteEntry.js');
      
      console.log('📦 Container carregado:', container);
      
      // Inicializa o sharing scope
      await __webpack_init_sharing__('default');
      await container.init(__webpack_share_scopes__.default);
      
      console.log('🔗 Sharing scope inicializado');
      
      // Carrega o web component
      const factory = await container.get('./web-component');
      const WebComponent = factory();
      
      console.log('✅ Web Component carregado:', WebComponent);
      
      // Cria e adiciona o web component
      const webComponent = document.createElement('react-mfe-app');
      this.reactRoot.nativeElement.appendChild(webComponent);
      
      console.log('🎉 React Remote renderizado com sucesso!');
    } catch (error) {
      console.error('❌ Erro ao carregar React Remote:', error);
      this.reactRoot.nativeElement.innerHTML = `
        <div style="padding: 20px; background: #fee; border: 2px solid #c33; border-radius: 8px;">
          <h3 style="color: #c33; margin-top: 0;">Erro ao carregar React Remote</h3>
          <p>Verifique se o remotereact está a correr na porta 4202</p>
          <pre style="background: #f5f5f5; padding: 10px; border-radius: 4px; overflow: auto;">
${error}
          </pre>
        </div>
      `;
    }
  }

  ngOnDestroy() {
    // Limpa o conteúdo
    if (this.reactRoot?.nativeElement) {
      this.reactRoot.nativeElement.innerHTML = '';
    }
  }

  private loadRemoteContainer(url: string): Promise<any> {
    return new Promise((resolve, reject) => {
      // Verifica se o container já existe
      if ((window as any).remotereact) {
        console.log('Container remotereact já está disponível');
        const proxy = {
          get: (request: string) => (window as any).remotereact.get(request),
          init: (arg: any) => {
            try {
              return (window as any).remotereact.init(arg);
            } catch (e) {
              console.log('Remote container já foi inicializado');
            }
          }
        };
        resolve(proxy);
        return;
      }

      const script = document.createElement('script');
      script.src = url;
      script.type = 'text/javascript';
      script.crossOrigin = 'anonymous';
      
      script.onload = () => {
        console.log('✅ Script remoteEntry.js carregado');
        
        // Aguarda o container estar disponível
        const checkContainer = (attempts = 0): void => {
          if ((window as any).remotereact) {
            console.log('✅ Container remotereact disponível');
            const proxy = {
              get: (request: string) => (window as any).remotereact.get(request),
              init: (arg: any) => {
                try {
                  return (window as any).remotereact.init(arg);
                } catch (e) {
                  console.log('Remote container já foi inicializado');
                }
              }
            };
            resolve(proxy);
          } else if (attempts < 50) {
            setTimeout(() => checkContainer(attempts + 1), 100);
          } else {
            reject(new Error('Container remotereact não foi encontrado após carregar o script'));
          }
        };
        
        checkContainer();
      };
      
      script.onerror = (error) => {
        console.error('❌ Erro ao carregar remoteEntry.js:', error);
        console.log('Tentando URL:', url);
        console.log('Verifique se o remotereact está sendo servido corretamente');
        reject(new Error(`Não foi possível carregar o script: ${url}`));
      };
      
      document.head.appendChild(script);
    });
  }
}
