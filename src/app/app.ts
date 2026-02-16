import { Component, signal } from '@angular/core';
import { RickMortyComponent } from './components/rick-morty/rick-morty';
import { PostComponent } from './components/post/post';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RickMortyComponent, PostComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Q10-RafaelHoyoGarcia');
}
