import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'fair-card',
  standalone: true,
  templateUrl: './fair-card.html',
  styleUrls: ['./fair-card.css']
})
export class FairCard {
  public fair = input<any>();
  public isFavorite = signal(false);

  ngOnInit() {
    const favs = JSON.parse(localStorage.getItem('favorites') ?? '[]');
    this.isFavorite.set(favs.includes(this.fair().activityId));
  }

  toggleFavorite() {
    const favs = JSON.parse(localStorage.getItem('favorites') ?? '[]');

    if (this.isFavorite()) {
      const updated = favs.filter((id: string) => id !== this.fair().activityId);
      localStorage.setItem('favorites', JSON.stringify(updated));
      this.isFavorite.set(false);
    } else {
      favs.push(this.fair().activityId);
      localStorage.setItem('favorites', JSON.stringify(favs));
      this.isFavorite.set(true);
    }
  }
}
