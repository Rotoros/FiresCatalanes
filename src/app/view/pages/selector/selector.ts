import { Component } from '@angular/core';
import { ComarcaList } from '../../elements/comarca-list/comarca-list';
import { FairList } from '../../elements/fair-list/fair-list';
import { FAIRS } from '../../../model/fairs';

@Component({
  selector: 'selector-page',
  standalone: true,
  imports: [ComarcaList, FairList],
  templateUrl: './selector.html',
  styleUrls: ['./selector.css']
})
export class SelectorPage {
  public fairs = FAIRS;
  public selected: string | null = null;

  public get filteredFairs() {
    return this.fairs.filter(f => !this.selected || f.regionName === this.selected);
  }
}
