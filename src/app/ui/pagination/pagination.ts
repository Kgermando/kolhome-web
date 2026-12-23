import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Bouton } from '../bouton/bouton';

@Component({
  selector: 'app-pagination',
  imports: [RouterLink, Bouton],
  templateUrl: './pagination.html',
  styleUrl: './pagination.scss',
})
export class Pagination {
  readonly page = input.required<number>();
  readonly pages = input.required<number>();
}
