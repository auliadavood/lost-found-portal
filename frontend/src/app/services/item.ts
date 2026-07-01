import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ItemService {

  private api = 'http://localhost:5000/api/items';

  constructor(private http: HttpClient) {}

  getItems() {
    return this.http.get(this.api);
  }

  getItem(id: string) {
    return this.http.get(`${this.api}/${id}`);
  }

  addItem(data: any) {
    return this.http.post(this.api, data);
  }

  updateItem(id: string, data: any) {
    return this.http.put(`${this.api}/${id}`, data);
  }

  deleteItem(id: string) {
    return this.http.delete(`${this.api}/${id}`);
  }
}