import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BandeauAppli } from './ui/bandeau-appli/bandeau-appli';
import { DialogueInstallation } from './ui/dialogue-installation/dialogue-installation';
import { EnTete } from './ui/en-tete/en-tete';
import { PiedDePage } from './ui/pied-de-page/pied-de-page';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, EnTete, BandeauAppli, DialogueInstallation, PiedDePage],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
