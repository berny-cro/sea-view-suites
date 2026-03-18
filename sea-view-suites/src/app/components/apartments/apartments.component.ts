import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
    selector: 'app-apartments',
    templateUrl: './apartments.component.html',
    styleUrls: ['./apartments.component.css'],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ApartmentsComponent {

    apartments = [

        {
            name: "Apartment A1",
            description: "Beautiful sea view apartment with terrace.",
            features: ["WiFi", "Air Conditioning", "Kitchen", "Free Parking"],
            images: [
                "assets/apartments/a1-1.jpg",
                "assets/apartments/a1-2.jpg",
                "assets/apartments/a1-3.jpg",
                "assets/apartments/a1-4.jpg"
            ]
        },

        {
            name: "Apartment A2",
            description: "Modern apartment near the beach.",
            features: ["WiFi", "Air Conditioning", "Balcony", "Smart TV"],
            images: [
                "assets/apartments/a2-1.jpg",
                "assets/apartments/a2-2.jpg",
                "assets/apartments/a2-3.jpg"
            ]
        },

        {
            name: "Apartment A3",
            description: "Large family apartment with sea view.",
            features: ["WiFi", "2 Bedrooms", "Kitchen", "Parking"],
            images: [
                "assets/apartments/a3-1.jpg",
                "assets/apartments/a3-2.jpg",
                "assets/apartments/a3-3.jpg"
            ]
        },

        {
            name: "Apartment A4",
            description: "Cozy studio perfect for couples.",
            features: ["WiFi", "Kitchenette", "Balcony"],
            images: [
                "assets/apartments/a4-1.jpg",
                "assets/apartments/a4-2.jpg"
            ]
        }

    ];

}