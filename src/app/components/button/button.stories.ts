import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { ButtonComponent } from './button.component';
import { LucideAngularModule, Bell, MessageCircle, Navigation, Share2 } from 'lucide-angular';

const meta: Meta<ButtonComponent> = {
  title: 'Components/Button',
  component: ButtonComponent,
  decorators: [
    moduleMetadata({
      imports: [LucideAngularModule],
    }),
  ],
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'whatsapp', 'ghost'],
      description: 'The visual variant of the button',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Whether the button should take up the full width of its container',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables the button',
    },
    iconOnly: {
      control: 'boolean',
      description: 'Changes the button shape to a circle for icon-only usage',
    },
  },
  args: {
    variant: 'primary',
    fullWidth: false,
    disabled: false,
    iconOnly: false,
  },
};

export default meta;
type Story = StoryObj<ButtonComponent>;

export const Primary: Story = {
  args: {
    variant: 'primary',
  },
  render: (args) => ({
    props: args,
    template: `<app-button [variant]="variant" [fullWidth]="fullWidth" [disabled]="disabled" [iconOnly]="iconOnly">Botão Principal</app-button>`,
  }),
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
  },
  render: (args) => ({
    props: args,
    template: `<app-button [variant]="variant" [fullWidth]="fullWidth" [disabled]="disabled" [iconOnly]="iconOnly">Botão Secundário</app-button>`,
  }),
};

export const WhatsApp: Story = {
  args: {
    variant: 'whatsapp',
    icon: MessageCircle,
  },
  render: (args) => ({
    props: { ...args, iconComponent: MessageCircle },
    template: `<app-button [variant]="variant" [icon]="iconComponent" [fullWidth]="fullWidth" [disabled]="disabled" [iconOnly]="iconOnly">WhatsApp</app-button>`,
  }),
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
  },
  render: (args) => ({
    props: args,
    template: `<app-button [variant]="variant" [fullWidth]="fullWidth" [disabled]="disabled" [iconOnly]="iconOnly">Botão Fantasma</app-button>`,
  }),
};

export const WithIcon: Story = {
  args: {
    variant: 'primary',
    icon: Bell,
  },
  render: (args) => ({
    props: { ...args, iconComponent: Bell },
    template: `<app-button [variant]="variant" [icon]="iconComponent" [fullWidth]="fullWidth" [disabled]="disabled" [iconOnly]="iconOnly">Ativar Lembrete</app-button>`,
  }),
};

export const IconOnly: Story = {
  args: {
    variant: 'primary',
    iconOnly: true,
    icon: Share2,
  },
  render: (args) => ({
    props: { ...args, iconComponent: Share2 },
    template: `<app-button [variant]="variant" [icon]="iconComponent" [fullWidth]="fullWidth" [disabled]="disabled" [iconOnly]="iconOnly"></app-button>`,
  }),
};

export const IconOnlyGhost: Story = {
  args: {
    variant: 'ghost',
    iconOnly: true,
    icon: Share2,
  },
  render: (args) => ({
    props: { ...args, iconComponent: Share2 },
    template: `<app-button [variant]="variant" [icon]="iconComponent" [fullWidth]="fullWidth" [disabled]="disabled" [iconOnly]="iconOnly"></app-button>`,
  }),
};
