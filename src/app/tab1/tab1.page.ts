import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class Tab1Page {
  quetzales: number = 0;
  dolares: number | null = null;
  valorConvertido: number | null = null;

  convertir() {
    if (this.quetzales > 0) {
      this.valorConvertido = this.quetzales;
      this.dolares = this.quetzales / 8;
    } else {
      this.valorConvertido = null;
      this.dolares = null;
    }
  }
}