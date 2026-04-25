import {Component, inject, OnInit} from '@angular/core';
import {SetSignedLanguage, SetSpokenLanguage} from '../../../modules/translate/translate.actions';
import {Store} from '@ngxs/store';

@Component({
  selector: 'app-language-selectors',
  templateUrl: './language-selectors.component.html',
  styleUrls: ['./language-selectors.component.scss'],
  imports: [],
})
export class LanguageSelectorsComponent implements OnInit {
  private store = inject(Store);

  ngOnInit() {
    this.store.dispatch(new SetSpokenLanguage('ur'));
    this.store.dispatch(new SetSignedLanguage('pks'));
  }
}
