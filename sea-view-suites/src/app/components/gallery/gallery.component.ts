import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.css'],
  standalone: true,
  imports: [CommonModule], // common,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class GalleryComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  selectedImage: string | null = null;

  open(id: number) {

    this.selectedImage = "assets/gallery" + id + ".jpg";

  }

  close() {

    this.selectedImage = null;

  }

}
