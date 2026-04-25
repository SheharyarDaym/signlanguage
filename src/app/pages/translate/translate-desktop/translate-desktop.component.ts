import {Component, inject, OnInit} from '@angular/core';
import {Store} from '@ngxs/store';
import {takeUntil, tap} from 'rxjs/operators';
import {BaseComponent} from '../../../components/base/base.component';
import {IonContent} from '@ionic/angular/standalone';
import {LanguageSelectorsComponent} from '../language-selectors/language-selectors.component';
import {SpokenToSignedComponent} from '../spoken-to-signed/spoken-to-signed.component';
import {DropPoseFileComponent} from '../drop-pose-file/drop-pose-file.component';
import {addIcons} from 'ionicons';
import {cloudUpload, videocam} from 'ionicons/icons';

@Component({
  selector: 'app-translate-desktop',
  templateUrl: './translate-desktop.component.html',
  styleUrls: ['./translate-desktop.component.scss'],
  imports: [
    IonContent,
    LanguageSelectorsComponent,
    SpokenToSignedComponent,
    DropPoseFileComponent,
  ],
})
export class TranslateDesktopComponent extends BaseComponent implements OnInit {
  private store = inject(Store);
  spokenToSigned$ = this.store.select<boolean>(state => state.translate.spokenToSigned);
  spokenToSigned: boolean;
  translatorVisible = false;
  finished = false;

  constructor() {
    super();
    addIcons({videocam, cloudUpload});
  }

  ngOnInit(): void {
    this.spokenToSigned$
      .pipe(
        tap(v => (this.spokenToSigned = v)),
        takeUntil(this.ngUnsubscribe)
      )
      .subscribe();
  }

  startTranslating(): void {
    this.translatorVisible = true;
  }

  goBack(): void {
    this.translatorVisible = false;
  }

  finish(): void {
    this.finished = true;
  }

  startAgain(): void {
    this.finished = false;
    this.translatorVisible = false;
  }
}
