import { Component } from '@angular/core';
import { FAIRS } from '../../../model/fairs';
import { ComarcaList } from '../../elements/comarca-list/comarca-list';
import { FairList } from '../../elements/fair-list/fair-list';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ComarcaList, FairList],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
  public fairs = FAIRS;
  public selected: string | null = null;

  public get favorites() {
    const favIds = JSON.parse(localStorage.getItem('favorites') ?? '[]');
    return this.fairs.filter(f => favIds.includes(f.activityId));
  }
}
