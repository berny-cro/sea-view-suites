import { Component, Input } from '@angular/core';
import { Apartment } from '../../models/apartment';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-apartment-card',
  templateUrl: './apartment-card.component.html',
  imports: [CommonModule]
})
export class ApartmentCardComponent {
  @Input() apartment!: Apartment;
}