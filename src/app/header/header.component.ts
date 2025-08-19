import { Component } from '@angular/core';   // ✅ must be here

@Component({
  selector: 'app-header',
  standalone: true,   // ✅ ensure standalone is true
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {}


