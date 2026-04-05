import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-apartments',
    templateUrl: './apartments.component.html',
    styleUrls: ['./apartments.component.css'],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    imports: [CommonModule]
})
export class ApartmentsComponent {

    apartments = [

        {
            name: "Apartment A1",
            description: "Beautiful sea view apartment with terrace.",
            features: ["WiFi", "Air Conditioning", "Kitchen", "Free Parking"],
            images: [
                "../../../assets/veci.jpg",
                "../../../assets/veci2.jpg",
                "../../../assets/veci3.jpg",
                "../../../assets/veci4.jpg"
            ]
        },

        {
            name: "Apartment A2",
            description: "Modern apartment near the beach.",
            features: ["WiFi", "Air Conditioning", "Balcony", "Smart TV"],
            images: [
                "../../../assets/manji1.jpg",
                "../../../assets/manji2.jpg",
                "../../../assets/manji3.jpg",
                "../../../assets/manji4.jpg",
            ]
        },



    ];

}