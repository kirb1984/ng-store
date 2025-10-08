import { FormControl } from '@angular/forms';

export class Product {
  public readonly isChecked;

  constructor(
    public readonly imageUrl: string,
    public readonly imageAlt: string,
    public readonly price: number,
    initialState: boolean = false,
  ) {
    this.isChecked = new FormControl(initialState);
  }
}
