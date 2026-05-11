import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FairList } from '../../elements/fair-list/fair-list';
import { FAIRS } from '../../../model/fairs';

@Component({
  selector: 'comarca-detail',
  standalone: true,
  imports: [FairList],
  templateUrl: './comarca-detail.html',
  styleUrls: ['./comarca-detail.css']
})
export class ComarcaDetail {
  public name = '';
  public fairs = FAIRS;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.name = this.route.snapshot.params['name'];
  }

  public get filtered() {
    return this.fairs.filter(f => f.regionName === this.name);
  }
}
