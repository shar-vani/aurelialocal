import { Aurelia, Registration } from 'aurelia';
import { MyApp } from './my-app';
import { ItbDocument } from './itb-document';

Aurelia
  .register(
    Registration.transient('ItbDocument', ItbDocument)
  )
  .app(MyApp)
  .start();





