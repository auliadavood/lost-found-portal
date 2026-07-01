import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ItemService } from '../../services/item';

@Component({
  selector: 'app-edit-item',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './edit-item.html',
  styleUrl: './edit-item.css'
})
export class EditItemComponent implements OnInit {

  id = '';

  item = {
    itemName: '',
    description: '',
    status: '',
    reporterName: '',
    contactInfo: '',
    itemId: ''
  };

  constructor(
    private route: ActivatedRoute,
    private service: ItemService,
    private router: Router
  ) { }

  ngOnInit(): void {

    this.id = this.route.snapshot.params['id'];

    this.service.getItem(this.id).subscribe((res: any) => {
      this.item = res;
    });

  }

  updateItem() {

    this.service.updateItem(this.id, this.item).subscribe(() => {

      alert("Item Updated Successfully");

      this.router.navigate(['/']);

    });

  }

}