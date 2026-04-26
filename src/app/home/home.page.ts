import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule, AlertController } from '@ionic/angular';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  standalone: true,
  imports: [CommonModule, IonicModule],
})
export class HomePage {

  letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  constructor(private alertController: AlertController) {}

  selectLetter(letter: string) {
    const audio = new Audio(`assets/${letter}.mp3`);
    audio.play();
  }

  async showAbout() {
    const alert = await this.alertController.create({
      header: 'عن التطبيق',
      message:
        'إيمان عبدالرحمن الشنبه\n\n' +
        'معلمة صفوف أولية، مهتمة بتطوير أساليب التعليم المبكر\n' +
        'وتقديم محتوى تعليمي تفاعلي يساعد الأطفال على تعلم الحروف\n' +
        'العربية والمهارات الأساسية بطريقة ممتعة وجاذبة',
      buttons: ['OK']
    });

    await alert.present();
  }

}