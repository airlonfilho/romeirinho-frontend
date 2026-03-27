import { Injectable } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';

@Injectable({
  providedIn: 'root'
})
export class PwaService {
  constructor(private swUpdate: SwUpdate) {
    this.initializeServiceWorker();
    this.checkForUpdates();
    this.enforceMobileOnly();
  }

  private initializeServiceWorker(): void {
    if (this.swUpdate.isEnabled) {
      console.log('Service Worker habilitado');
    }
  }

  private checkForUpdates(): void {
    if (!this.swUpdate.isEnabled) {
      return;
    }

    // Verificar atualizações a cada 1 hora
    setInterval(() => {
      this.swUpdate.checkForUpdate().catch(err => {
        console.error('Erro ao verificar atualizações do SW:', err);
      });
    }, 1000 * 60 * 60);

    // Notificar quando uma atualização estiver disponível
    this.swUpdate.versionUpdates.subscribe(event => {
      if (event.type === 'VERSION_READY') {
        console.log('Nova versão disponível:', event.latestVersion);
        // Automaticamente recarregar para a nova versão
        document.location.reload();
      }
    });
  }

  private enforceMobileOnly(): void {
    const userAgent = navigator.userAgent.toLowerCase();
    const isMobile =
      /android|webos|iphone|iPad|ipod|blackberry|iemobile|opera mini/i.test(
        userAgent
      ) ||
      window.innerWidth <= 768;

    // Verificar a cada mudança de orientação/resize
    window.addEventListener('resize', () => {
      if (window.innerWidth > 1200) {
        this.showDesktopWarning();
      }
    });

    // Se já estiver em desktop no carregamento
    if (window.innerWidth > 1200) {
      this.showDesktopWarning();
    }
  }

  private showDesktopWarning(): void {
    // Adicionar um aviso ao usuário tentando acessar de desktop
    const warning = document.getElementById('desktop-warning');
    if (!warning) {
      const div = document.createElement('div');
      div.id = 'desktop-warning';
      div.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        backdrop-filter: blur(5px);
      `;
      div.innerHTML = `
        <div style="
          background: white;
          padding: 30px;
          border-radius: 10px;
          text-align: center;
          max-width: 300px;
        ">
          <h2 style="margin: 0 0 15px 0; color: #1976d2;">
            📱 Aplicativo Mobile
          </h2>
          <p style="margin: 0; color: #666; font-size: 16px;">
            Este aplicativo foi otimizado exclusivamente para dispositivos móveis.
          </p>
          <p style="margin: 15px 0 0 0; color: #999; font-size: 14px;">
            Por favor, acesse em um smartphone ou tablet.
          </p>
        </div>
      `;
      document.body.appendChild(div);
    }
  }

  /**
   * Método para verificar e instalar o app como PWA (para iOS/Android)
   */
  async installApp(): Promise<void> {
    // Este método pode ser chamado ao clicar em um botão "Instalar"
    try {
      const deferredPrompt = (window as any).deferredPrompt;
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        console.log(`User response to the install prompt: ${outcome}`);
      }
    } catch (error) {
      console.error('Erro ao instalar PWA:', error);
    }
  }
}
