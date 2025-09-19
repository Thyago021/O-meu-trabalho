import { Component } from '@angular/core';
import { HeaderComponent } from './header/header';
import { ListaComponent } from './lista/lista';  

@Component({
  selector: 'app-root',
  imports: [HeaderComponent, ListaComponent], 
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent { }
