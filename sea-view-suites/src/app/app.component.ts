import { Component } from '@angular/core';
import { HelpBox } from './components/help-box/help-box';
import { HeaderComponent } from './components/header/header.component';
import { WeatherComponent } from './components/weather/weather.component';
import { ReviewsComponent } from './components/reviews/reviews.component';
import { ContactComponent } from './components/contact/contact.component';
import { GalleryComponent } from './components/gallery/gallery.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { ApartmentCardComponent } from './components/apartment-card/apartment-card.component';
import { ApartmentsComponent } from './components/apartments/apartments.component';
import { AvailabilityComponent } from './components/availability/availability.component';
import { LocationComponent } from './components/location/location.component'
import { FooterComponent } from './components/footer/footer.component';
import { HeroComponent } from './components/hero/hero.component';

@Component({
  selector: 'app-roott',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  imports: [HeroComponent, HelpBox, HeaderComponent, WeatherComponent, ReviewsComponent, ContactComponent, GalleryComponent, NavbarComponent, ApartmentCardComponent, ApartmentCardComponent, AvailabilityComponent, ApartmentsComponent, LocationComponent, FooterComponent]
})
export class AppComponent {
  title = 'seaview-suites';
}
