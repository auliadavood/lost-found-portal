import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ItemService } from '../../services/item';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit {

  items: any[] = [];

  constructor(
    private service: ItemService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadItems();
  }

  loadItems() {
    this.service.getItems().subscribe({
      next: (res: any) => {
        console.log("API Response:", res);

        this.items = res;

        console.log("Items Length:", this.items.length);

        this.cd.detectChanges();
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  deleteItem(id: string) {
    this.service.deleteItem(id).subscribe(() => {
      this.loadItems();
    });
  }
}