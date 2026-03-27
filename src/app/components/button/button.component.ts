import { CommonModule } from '@angular/common';
import { Component, Input, Type } from '@angular/core';
import { LucideAngularModule } from 'lucide-angular';

type ButtonVariant = 'primary' | 'secondary' | 'whatsapp' | 'ghost' | 'verde';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss'
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;
  @Input() fullWidth = true;
  @Input() iconOnly = false;
  
  // Opcional: passa o componente de ícone do Lucide (type do componente Angular)
  @Input() icon?: any;
}
