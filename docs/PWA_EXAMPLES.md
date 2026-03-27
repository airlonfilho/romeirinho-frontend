# Exemplos de Uso - PWA Mobile-Only

## 1. Usando o Serviço PWA

### No seu Componente Principal (app.ts)

```typescript
import { Component, OnInit } from '@angular/core';
import { PwaService } from './services/pwa.service';

@Component({
  selector: 'app-root',
  template: `...`
})
export class AppComponent implements OnInit {
  constructor(private pwaService: PwaService) {}

  ngOnInit(): void {
    // O serviço é inicializado automaticamente
  }
}
```

O `PwaService` é inicializado automaticamente ao ser injetado.

## 2. Usando o Componente de Instalação

Adicione o componente em qualquer template:

```html
<!-- app.html -->
<app-pwa-install></app-pwa-install>
<router-outlet></router-outlet>
```

Importe no seu componente:

```typescript
import { Component } from '@angular/core';
import { PwaInstallComponent } from './components/pwa-install.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PwaInstallComponent, RouterOutlet],
  template: `
    <app-pwa-install></app-pwa-install>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {}
```

## 3. Usando as Utilidades PWA

### Verificar se o app está instalado

```typescript
import { PwaUtils } from './utils/pwa.utils';

export class MyComponent implements OnInit {
  ngOnInit(): void {
    if (PwaUtils.isInstalledPwa()) {
      console.log('App está instalado como PWA!');
    }
  }
}
```

### Verificar se está online

```typescript
import { PwaUtils } from './utils/pwa.utils';

export class MyComponent {
  checkOnlineStatus(): void {
    if (PwaUtils.isOnline()) {
      console.log('Conectado à internet');
    } else {
      console.log('Modo offline');
    }
  }

  async waitForOnline(): Promise<void> {
    const isOnline = await PwaUtils.waitForOnline(30000);
    if (isOnline) {
      console.log('Voltou a ficar online');
    } else {
      console.log('Timeout esperando conexão');
    }
  }
}
```

### Obter informações do app

```typescript
import { PwaUtils } from './utils/pwa.utils';

export class DebugComponent implements OnInit {
  ngOnInit(): void {
    const info = PwaUtils.getAppInfo();
    console.log('Info:', info);
    // {
    //   isInstalled: true,
    //   isPwa: true,
    //   isIos: false,
    //   isAndroid: true
    // }
  }
}
```

### Limpar cache

```typescript
import { PwaUtils } from './utils/pwa.utils';

export class SettingsComponent {
  async clearCache(): Promise<void> {
    await PwaUtils.clearCache();
    console.log('Cache limpo!');
    window.location.reload();
  }
}
```

### Storage estimado

```typescript
import { PwaUtils } from './utils/pwa.utils';

export class StorageComponent implements OnInit {
  usage: number = 0;
  quota: number = 0;

  async ngOnInit(): Promise<void> {
    const storage = await PwaUtils.getStorageEstimate();
    if (storage) {
      this.usage = storage.usage;
      this.quota = storage.quota;
      const percentagem = (storage.percentage * 100).toFixed(2);
      console.log(`Usando ${percentagem}% do storage`);
    }
  }
}
```

### Solicitar storage persistente

```typescript
import { PwaUtils } from './utils/pwa.utils';

export class StorageComponent {
  async requestPersistent(): Promise<void> {
    const granted = await PwaUtils.requestPersistentStorage();
    if (granted) {
      console.log('Storage persistente concedido');
    } else {
      console.log('Storage persistente negado');
    }
  }
}
```

## 4. Exemplo Completo: Componente com Status PWA

```typescript
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PwaUtils } from './utils/pwa.utils';

@Component({
  selector: 'app-pwa-status',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="pwa-status">
      <h2>Status da PWA</h2>
      
      <div class="status-item">
        <span class="label">App Instalado:</span>
        <span [class.active]="isInstalled">{{ isInstalled ? '✓ Sim' : '✗ Não' }}</span>
      </div>

      <div class="status-item">
        <span class="label">Status Online:</span>
        <span [class.active]="isOnline">{{ isOnline ? '✓ Online' : '✗ Offline' }}</span>
      </div>

      <div class="status-item">
        <span class="label">Tipo de App:</span>
        <span>{{ appType }}</span>
      </div>

      <div class="status-item">
        <span class="label">Tipo de Dispositivo:</span>
        <span>{{ deviceType }}</span>
      </div>

      <div class="storage-info" *ngIf="storageInfo">
        <span class="label">Storage Usado:</span>
        <div class="progress-bar">
          <div class="progress" [style.width.%]="storagePercentage"></div>
        </div>
        <span class="text">{{ formatBytes(storageInfo.usage) }} / {{ formatBytes(storageInfo.quota) }}</span>
      </div>

      <button (click)="logFullDebugInfo()" class="debug-btn">
        Mostrar Debug Info
      </button>

      <button (click)="clearAppCache()" class="danger-btn">
        Limpar Cache
      </button>
    </div>
  `,
  styles: [`
    .pwa-status {
      padding: 20px;
      background: #f5f5f5;
      border-radius: 8px;
      margin-bottom: 20px;

      h2 {
        margin-top: 0;
        color: #333;
      }
    }

    .status-item {
      display: flex;
      justify-content: space-between;
      padding: 10px 0;
      border-bottom: 1px solid #ddd;

      .label {
        font-weight: 600;
        color: #666;
      }

      span:last-child {
        color: #888;

        &.active {
          color: #4caf50;
          font-weight: 600;
        }
      }
    }

    .storage-info {
      margin-top: 15px;
      padding-top: 15px;
      border-top: 1px solid #ddd;

      .progress-bar {
        background: #ddd;
        height: 8px;
        border-radius: 4px;
        margin: 8px 0;
        overflow: hidden;

        .progress {
          background: #1976d2;
          height: 100%;
          transition: width 0.3s;
        }
      }

      .text {
        font-size: 12px;
        color: #999;
      }
    }

    button {
      margin-top: 15px;
      margin-right: 10px;
      padding: 10px 20px;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      cursor: pointer;
      transition: all 0.2s;

      &.debug-btn {
        background: #1976d2;
        color: white;

        &:active {
          background: #1565c0;
        }
      }

      &.danger-btn {
        background: #f44336;
        color: white;

        &:active {
          background: #d32f2f;
        }
      }
    }
  `]
})
export class PwaStatusComponent implements OnInit {
  isInstalled = false;
  isOnline = true;
  appType = 'Web App';
  deviceType = 'Desconhecido';
  storageInfo: { usage: number; quota: number; percentage: number } | null = null;
  storagePercentage = 0;

  async ngOnInit(): Promise<void> {
    this.updateStatus();

    // Atualizar status quando mudar de online/offline
    window.addEventListener('online', () => this.updateStatus());
    window.addEventListener('offline', () => this.updateStatus());
  }

  private async updateStatus(): Promise<void> {
    const info = PwaUtils.getAppInfo();
    
    this.isInstalled = info.isInstalled;
    this.isOnline = PwaUtils.isOnline();
    this.appType = info.isPwa ? 'PWA' : 'Web App';
    this.deviceType = info.isIos ? 'iOS' : info.isAndroid ? 'Android' : 'Desktop';

    this.storageInfo = await PwaUtils.getStorageEstimate();
    if (this.storageInfo) {
      this.storagePercentage = this.storageInfo.percentage * 100;
    }
  }

  logFullDebugInfo(): void {
    PwaUtils.logDebugInfo();
    alert('Verifique o console (F12) para ver as informações de debug');
  }

  async clearAppCache(): Promise<void> {
    if (confirm('Deseja limpar o cache do app? Isso pode deixá-lo mais lento até reencarregar.')) {
      await PwaUtils.clearCache();
      alert('Cache limpo com sucesso!');
      window.location.reload();
    }
  }

  formatBytes(bytes: number): string {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}
```

## 5. Monitorar Estado Online

```typescript
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OnlineStatusService {
  private readonly onlineStatus$ = new BehaviorSubject<boolean>(
    navigator.onLine
  );

  constructor() {
    window.addEventListener('online', () =>
      this.onlineStatus$.next(true)
    );
    window.addEventListener('offline', () =>
      this.onlineStatus$.next(false)
    );
  }

  getOnlineStatus(): Observable<boolean> {
    return this.onlineStatus$.asObservable();
  }

  isOnline(): boolean {
    return this.onlineStatus$.value;
  }
}

// Uso:
@Component({
  template: `
    <div *ngIf="isOnline$ | async as online">
      {{ online ? 'Online ✓' : 'Offline ✗' }}
    </div>
  `
})
export class MyComponent {
  isOnline$ = this.onlineStatusService.getOnlineStatus();

  constructor(private onlineStatusService: OnlineStatusService) {}
}
```

## 6. Atualizar Notificação

```typescript
import { Component, OnInit } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';

@Component({
  selector: 'app-update-notification',
  template: `
    <div *ngIf="updateAvailable" class="update-banner">
      <p>Atualização disponível!</p>
      <button (click)="updateApp()">Atualizar Agora</button>
    </div>
  `,
  styles: [`
    .update-banner {
      position: fixed;
      bottom: 20px;
      left: 20px;
      right: 20px;
      background: #ffc107;
      padding: 15px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      z-index: 1000;

      p {
        margin: 0;
        flex: 1;
      }

      button {
        background: #ff9800;
        color: white;
        border: none;
        padding: 8px 16px;
        border-radius: 4px;
        cursor: pointer;
        margin-left: 10px;
      }
    }
  `]
})
export class UpdateNotificationComponent implements OnInit {
  updateAvailable = false;

  constructor(private swUpdate: SwUpdate) {}

  ngOnInit(): void {
    if (this.swUpdate.isEnabled) {
      this.swUpdate.versionUpdates.subscribe(event => {
        if (event.type === 'VERSION_READY') {
          this.updateAvailable = true;
        }
      });
    }
  }

  updateApp(): void {
    document.location.reload();
  }
}
```

## 7. Instalação Automática (Android)

```typescript
import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-auto-install',
  template: `...`
})
export class AutoInstallComponent {
  private deferredPrompt: any;

  @HostListener('window:beforeinstallprompt', ['$event'])
  onBeforeInstallPrompt(event: Event): void {
    event.preventDefault();
    this.deferredPrompt = event;

    // Mostrar botão de instalação
    // setTimeout(() => this.promptInstall(), 5000);
  }

  async promptInstall(): Promise<void> {
    if (!this.deferredPrompt) return;

    this.deferredPrompt.prompt();
    const { outcome } = await this.deferredPrompt.userChoice;
    console.log(`Usuário respondeu: ${outcome}`);
    this.deferredPrompt = null;
  }
}
```

## 8. Detectar Mudança de Conexão

```typescript
// Detectar mudança de conexão (se disponível)
if ('connection' in navigator) {
  const connection = (navigator as any).connection;
  
  connection.addEventListener('change', () => {
    const effectiveType = connection.effectiveType;
    console.log(`Velocidade: ${effectiveType}`); // 4g, 3g, 2g, slow-2g
  });
}
```

Estes são exemplos práticos de como usar os serviços e componentes PWA! Adapte conforme suas necessidades.
