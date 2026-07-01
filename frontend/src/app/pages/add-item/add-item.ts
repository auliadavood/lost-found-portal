import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ItemService } from '../../services/item';

@Component({
  selector: 'app-add-item',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-item.html',
  styleUrl: './add-item.css'
})
export class AddItemComponent {

  item = {
    itemName: '',
    description: '',
    status: 'Lost',
    reporterName: '',
    contactInfo: '',
    itemId: ''
  };

  constructor(
    private service: ItemService,
    private router: Router
  ) { }

  addItem() {
    this.service.addItem(this.item).subscribe({
      next: () => {
        alert('Item Added Successfully');
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.log(err);
        alert('Error while adding item');
      }
    });
  }

}