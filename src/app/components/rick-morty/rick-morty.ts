import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; //Para que funcione ngfor
import { RickMorty } from '../../services/rick-morty';

@Component({
  selector: 'app-rick-morty',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rick-morty.html',
  styleUrls: ['./rick-morty.css']
})
export class RickMortyComponent implements OnInit {

  characters: any[] = [];

  constructor(private service: RickMorty) {}

  ngOnInit(): void {
    this.service.getCharacters().subscribe((res: any) => {
      this.characters = res.results; 
      console.log(this.characters); 
    });
  }

}


