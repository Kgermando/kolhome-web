import { Component, input } from '@angular/core';
import { Icone } from '../icone/icone';

@Component({
  selector: 'app-badge',
  imports: [Icone],
  templateUrl: './badge.html',
  styleUrl: './badge.scss',
  host: { '[class]': 'type()' },
})
export class Badge {
  readonly type = input.required<'verifie' | 'nouveau' | 'complet' | 'exemple'>();
}
