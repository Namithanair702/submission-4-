import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar],  // ✅ MUST include Navbar here
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
}
