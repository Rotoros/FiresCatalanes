import { Component, input } from '@angular/core';
import { FairCard } from '../fair-card/fair-card';

@Component({
  selector: 'fair-list',
  standalone: true,
  imports: [FairCard],
  templateUrl: './fair-list.html',
  styleUrls: ['./fair-list.css']
})
export class FairList {
  public fairs = input<any[]>();
}
