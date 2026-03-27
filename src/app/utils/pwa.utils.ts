/**
 * Utilitários para PWA
 * Funções auxiliares para trabalhar com PWA e Service Worker
 */

export class PwaUtils {
  /**
   * Verifica se o app é um PWA instalado
   */
  static isInstalledPwa(): boolean {
    return window.matchMedia('(display-mode: standalone)').matches ||
           (window.navigator as any).standalone === true ||
           document.referrer.includes('android-app://');
  }

  /**
   * Verifica se é um dispositivo mobile
   */
  static isMobile(): boolean {
    const userAgent = navigator.userAgent.toLowerCase();
    return /android|webos|iphone|iPad|ipod|blackberry|iemobile|opera mini/i.test(
      userAgent
    );
  }

  /**
   * Verifica suporte a PWA
   */
  static isPwaSupported(): boolean {
    return 'serviceWorker' in navigator && 'caches' in window;
  }

  /**
   * Obter informações do app instalado
   */
  static getAppInfo(): {
    isInstalled: boolean;
    isPwa: boolean;
    isIos: boolean;
    isAndroid: boolean;
  } {
    const userAgent = navigator.userAgent.toLowerCase();
    return {
      isInstalled: this.isInstalledPwa(),
      isPwa: this.isPwaSupported(),
      isIos: /iphone|ipad|ipod/.test(userAgent),
      isAndroid: /android/.test(userAgent),
    };
  }

  /**
   * Verificar se o navegador está online
   */
  static isOnline(): boolean {
    return navigator.onLine;
  }

  /**
   * Aguardar por conexão online
   */
  static async waitForOnline(timeout: number = 30000): Promise<boolean> {
    if (this.isOnline()) {
      return true;
    }

    return new Promise((resolve) => {
      const handleOnline = () => {
        window.removeEventListener('online', handleOnline);
        resolve(true);
      };

      const timer = setTimeout(() => {
        window.removeEventListener('online', handleOnline);
        resolve(false);
      }, timeout);

      window.addEventListener('online', handleOnline);

      // Verificar a cada 5 segundos
      const interval = setInterval(() => {
        if (navigator.onLine) {
          clearInterval(interval);
          clearTimeout(timer);
          handleOnline();
        }
      }, 5000);
    });
  }

  /**
   * Limpar cache do Service Worker
   */
  static async clearCache(): Promise<void> {
    if ('caches' in window) {
      const cacheNames = await caches.keys();
      return Promise.all(
        cacheNames.map(cacheName => caches.delete(cacheName))
      ).then(() => {});
    }
  }

  /**
   * Obter espaço de storage disponível
   */
  static async getStorageEstimate(): Promise<{
    usage: number;
    quota: number;
    percentage: number;
  } | null> {
    if ('storage' in navigator && 'estimate' in navigator.storage) {
      try {
        const estimate = await navigator.storage.estimate();
        return {
          usage: estimate.usage || 0,
          quota: estimate.quota || 0,
          percentage: estimate.quota
            ? (estimate.usage || 0) / estimate.quota
            : 0,
        };
      } catch (error) {
        console.error('Erro ao obter estimativa de storage:', error);
      }
    }
    return null;
  }

  /**
   * Solicitar permissão de storage persistente
   */
  static async requestPersistentStorage(): Promise<boolean> {
    if ('storage' in navigator && 'persist' in navigator.storage) {
      try {
        return await navigator.storage.persist();
      } catch (error) {
        console.error('Erro ao solicitar storage persistente:', error);
        return false;
      }
    }
    return false;
  }

  /**
   * Verificar se o app está em modo standalone (instalado)
   */
  static isStandalone(): boolean {
    return this.isInstalledPwa();
  }

  /**
   * Log de informações úteis para debug
   */
  static logDebugInfo(): void {
    console.log('=== PWA Debug Info ===');
    console.log('App Info:', this.getAppInfo());
    console.log('Está Online:', this.isOnline());
    console.log('Service Worker Suportado:', 'serviceWorker' in navigator);
    console.log('Cache API Suportado:', 'caches' in window);
    console.log('User Agent:', navigator.userAgent);
    console.log('Dimensões da Tela:', {
      width: window.innerWidth,
      height: window.innerHeight,
    });
  }
}
