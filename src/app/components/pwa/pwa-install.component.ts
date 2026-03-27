import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PwaUtils } from '../../utils/pwa.utils';
import { ButtonComponent } from '../button/button.component';

/**
 * Componente exemplo de instalação de PWA
 * Use este componente como referência para criar seus próprios
 * 
 * Exemplo de uso:
 * <app-pwa-install></app-pwa-install>
 */
@Component({
  selector: 'app-pwa-install',
  standalone: true,
  imports: [CommonModule, ButtonComponent],
  template: `
    <div class="pwa-overlay" *ngIf="showInstallPrompt" (click)="dismissPrompt()"></div>
    <div class="pwa-install-container" *ngIf="showInstallPrompt">
      <div class="pwa-install-card">
        <button class="close-btn" (click)="dismissPrompt()">✕</button>
        <div class="pwa-content">
          <h3>Instalar nosso app</h3>
          <p class="pwa-install-description">
            Instale nosso app diretamente na sua
            tela inicial para melhor experiência
          </p>
          <div class="pwa-install-actions">
            <app-button variant="primary" (click)="installApp()">
              <span>Instalar app</span>
            </app-button>
            <app-button variant="secondary" (click)="dismissPrompt()">
              <span>Cancelar</span>
            </app-button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .pwa-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.6);
      z-index: 999;
      animation: fadeIn 0.3s ease-out;
    }

    .pwa-install-container {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 1000;
      animation: slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes slideUp {
      from { transform: translateY(100%); }
      to { transform: translateY(0); }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .pwa-install-card {
      background-image: url('/images/Container.png');
      background-size: cover;
      background-position: top center;
      background-color: #2F170D; /* Cor de fundo caso a imagem seja menor */
      border-radius: 24px 24px 0 0;
      box-shadow: 0 -8px 24px rgba(0, 0, 0, 0.12);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      position: relative;
      /* Ajuste inteligente para tamanhos de tela menores ou maiores. */
      height: 90svh; /* Ocupa 90% da altura exata e disponível na tela pequena */
      max-height: 700px; /* Mas nunca fica gigantesco em telas abertas verticalmente */
      justify-content: flex-end;
    }

    .close-btn {
      position: absolute;
      top: 16px;
      right: 16px;
      background: rgba(255, 255, 255, 0.2);
      border: none;
      font-size: 16px;
      font-weight: bold;
      cursor: pointer;
      color: white;
      padding: 0;
      width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      backdrop-filter: blur(4px);
      transition: background 0.2s;
      z-index: 2;
    }
    
    .close-btn:active {
      background: rgba(255, 255, 255, 0.4);
    }

    .pwa-content {
      padding: 24px;
      text-align: left;
      /* Gradiente escuro para garantir que os textos brancos fiquem legíveis em cima da arte */
      background: linear-gradient(to top, rgba(47, 23, 13, 0.95) 40%, rgba(47, 23, 13, 0.8) 70%, transparent);
      margin-top: auto;
      padding-top: 50px; /* Espaço para o gradiente suavizar */
    }

    .pwa-content h3 {
      margin: 0 0 12px 0;
      font-size: 22px;
      font-weight: 700;
      color: #ffffff;
    }

    .pwa-install-description {
      margin: 0 0 24px 0;
      font-size: 15px;
      color: rgba(255, 255, 255, 0.9);
      line-height: 1.5;
    }

    .pwa-install-actions {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    @media (min-width: 768px) {
      .pwa-install-container {
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%);
        right: auto;
        width: 100%;
        max-width: 400px;
        animation: slideUpDesktop 0.4s cubic-bezier(0.16, 1, 0.3, 1);
      }

      .pwa-install-card {
        border-radius: 20px;
      }

      @keyframes slideUpDesktop {
        from { transform: translate(-50%, 100%); opacity: 0; }
        to { transform: translate(-50%, 0); opacity: 1; }
      }
    }
  `]
})
export class PwaInstallComponent implements OnInit {
  showInstallPrompt = false;
  isIos = false;
  isDevMode = false;
  private deferredPrompt: any;

  ngOnInit(): void {
    this.setupInstallPrompt();
  }

  private setupInstallPrompt(): void {
    const appInfo = PwaUtils.getAppInfo();
    this.isIos = appInfo.isIos;

    // Se já está instalado, não fazemos nada
    if (appInfo.isInstalled) {
      return;
    }

    // Escutar evento beforeinstallprompt (Android / Chrome Desktop)
    window.addEventListener('beforeinstallprompt', (event) => {
      event.preventDefault();
      this.deferredPrompt = event;
      this.showInstallPrompt = true;
    });

    // Como no desenvolvimento (ng serve) o Service Worker normalmente não roda,
    // o beforeinstallprompt não será disparado.
    // Vamos mostrar o modal de forma forçada no modo de desenvolvimento ou no iOS
    // para que você possa visualizar o design e as instruções.
    setTimeout(() => {
      if (!this.deferredPrompt && !appInfo.isInstalled) {
        this.isDevMode = true; // Flag indicando que não temos o prompt nativo pronto
        this.showInstallPrompt = true;
      }
    }, 2000); // Aguarda 2 segundos e exibe

    // Ocultar quando o app for instalado
    window.addEventListener('appinstalled', () => {
      this.showInstallPrompt = false;
      console.log('App instalado com sucesso!');
    });
  }

  async installApp(): Promise<void> {
    if (this.isIos) {
      alert('No iOS: Toque no botão Compartilhar e depois em "Adicionar à Tela de Início".');
      return;
    }

    if (!this.deferredPrompt) {
      alert('A instalação nativa só funciona em ambiente de Produção (com HTTPS e Service Worker ativo). Esta é uma visualização de desenvolvimento.');
      this.dismissPrompt();
      return;
    }

    try {
      this.deferredPrompt.prompt();
      const { outcome } = await this.deferredPrompt.userChoice;
      console.log(`Resposta do usuário: ${outcome}`);

      this.deferredPrompt = null;
      this.showInstallPrompt = false;
    } catch (error) {
      console.error('Erro ao instalar app:', error);
    }
  }

  dismissPrompt(): void {
    this.showInstallPrompt = false;
  }
}
