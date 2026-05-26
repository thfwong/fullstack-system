
import { Component, OnInit, signal, ChangeDetectorRef  } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App implements OnInit {

  title = signal('My Angular App'); 
  users: string[] = [];

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {

    this.http
      .get<string[]>('http://localhost:8080/api/users')
      .subscribe(data => {
        console.log(data);
        this.users = data;
        this.cdr.detectChanges(); // 2. FORCE Angular to redraw the screen on fresh refresh
      });
      
  }
}
