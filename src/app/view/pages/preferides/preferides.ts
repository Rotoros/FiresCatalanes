import { Component } from '@angular/core';
import { FairList } from '../../elements/fair-list/fair-list';
import { FAIRS } from '../../../model/fairs';

@Component({
  selector: 'preferides-page',
  standalone: true,
  imports: [FairList],
  templateUrl: './preferides.html',
  styleUrls: ['./preferides.css']
})
export class PreferidesPage {
  public fairs = FAIRS;

  public get favorites() {
    const favIds = JSON.parse(localStorage.getItem('favorites') ?? '[]');
    return this.fairs.filter(f => favIds.includes(f.activityId));
  }
}
