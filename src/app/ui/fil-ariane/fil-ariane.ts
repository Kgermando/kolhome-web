import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EtapeAriane } from '../../core/seo/schemas';

@Component({
  selector: 'app-fil-ariane',
  imports: [RouterLink],
  templateUrl: './fil-ariane.html',
  styleUrl: './fil-ariane.scss',
})
export class FilAriane {
  readonly etapes = input.required<readonly EtapeAriane[]>();
}
