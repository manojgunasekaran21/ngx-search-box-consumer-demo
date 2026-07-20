import { Component } from '@angular/core';
import { NgxSearchBoxComponent } from 'ngx-search-box';

@Component({
  selector: 'app-root',
  imports: [NgxSearchBoxComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  query = '';
  lastSearch = '';

  search(query: string): void {
    this.lastSearch = query;
  }
}
