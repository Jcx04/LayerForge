import { Component } from '@angular/core';
import { Product } from '../model/product';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  products: Product[] = [
    { id: 1, imagePath: "../../assets/photo-1.avif", title: "Dragon Figurine",        material: "PLA",   price: 350 },
    { id: 2, imagePath: "../../assets/photo-2.avif", title: "Geometric Desk Vase",    material: "PETG",  price: 280 },
    { id: 3, imagePath: "../../assets/photo-3.avif", title: "Cable Organizer Set",    material: "PLA",   price: 120 },
    { id: 4, imagePath: "../../assets/photo-4.avif", title: "Phone Stand",            material: "PETG",  price: 180 },
    { id: 5, imagePath: "../../assets/photo-5.avif", title: "Articulated Octopus",    material: "PLA+",  price: 220 },
    { id: 6, imagePath: "../../assets/photo-6.avif", title: "Replacement Gear Kit",   material: "Nylon", price: 250 },
    { id: 7, imagePath: "../../assets/photo-7.avif", title: "Miniature Fantasy Bust", material: "Resin", price: 650 },
    { id: 8, imagePath: "../../assets/photo-8.avif", title: "Headphone Hook",         material: "PETG",  price: 150 }
  ];
}
