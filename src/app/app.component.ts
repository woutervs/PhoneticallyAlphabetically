import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div class="container">
    <div class="row justify-content-center">
    <h1 class="display-1">Phonetically Alphabetically</h1>
    </div>
      <div class="form-group row">
          <input type="text" class="form-control" placeholder="Enter text to spell..." #txt="ngModel" [(ngModel)]="input">
      </div>
      <div class="row">
      {{output}}
      </div>
    </div>
  `,
  styles: [
    'container { background-color: #333; }'
  ]
})
export class AppComponent {
  public input: string;

  private alphabet: string[] = [
    "Alpha",
    "Bravo",
    "Charlie",
    "Delta",
    "Echo",
    "Foxtrot",
    "Golf",
    "Hotel",
    "India",
    "Juliet",
    "Kilo",
    "Lima",
    "Mike",
    "November",
    "Oscar",
    "Papa",
    "Quebec",
    "Romeo",
    "Sierra",
    "Tango",
    "Uniform",
    "Victor",
    "Whiskey",
    "X-ray",
    "Yankee",
    "Zulu"
  ]

  private convertCharToPhonetic(c:string):string {
    return ` ${this.alphabet[c.toLowerCase().charCodeAt(0)-97]} `;
  }

  get output(): string {
    if (this.input) {
      return this.input.replace(/[a-zA-Z]/gm, c=>this.convertCharToPhonetic(c))
    }
    return "";
  }
}
