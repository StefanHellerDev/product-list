import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './header.scss',
})
export class Header {
  path = '';
  btn_text = 'Neues Produkt';

  ngOnInit() {
    this.path = 'detail';
    if (this.path == 'detail') {
      this.btn_text = 'Zurück zur Liste';
    }
  }
}
