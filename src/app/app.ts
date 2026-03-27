import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PwaService } from './services/pwa.service';
import { PwaInstallComponent } from './components/pwa/pwa-install.component';
import { ButtonComponent } from './components/button/button.component';
import { LucideAngularModule, Bell, MapPin, MessageCircle, Navigation, Share2 } from 'lucide-angular';
import { PwaUtils } from './utils/pwa.utils';

@Component({
  selector: 'app-root',
  imports: [ButtonComponent, RouterOutlet, LucideAngularModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  protected readonly title = signal('Romeirinho');

  readonly LucideBell = Bell;
  readonly LucideMapPin = MapPin;
  readonly LucideMessageCircle = MessageCircle;
  readonly LucideNavigation = Navigation;
  readonly LucideShare2 = Share2;

  constructor(private pwaService: PwaService) {}

  ngOnInit(): void {
    // O PwaService é inicializado automaticamente via constructor
    // mas podemos chamar métodos específicos aqui se necessário

    if (PwaUtils.isInstalledPwa()) {
      console.log('App está instalado como PWA!');
    }
  }
}

