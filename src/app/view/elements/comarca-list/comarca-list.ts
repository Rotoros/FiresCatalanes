import { Component, input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'comarca-list',
  templateUrl: './comarca-list.html',
  styleUrls: ['./comarca-list.css']
})
export class ComarcaList {
  public fairs = input<any[]>();

  @Output() comarcaSelected = new EventEmitter<string>();

  public comarques() {
    const list = this.fairs() ?? [];
    const set = new Set(list.map((f: any) => f.regionName));
    return Array.from(set);
  }

  public selectComarca(event: any) {
    const value = event.target.value;
    this.comarcaSelected.emit(value);
  }
}
