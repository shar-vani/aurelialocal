import { IContainer } from 'aurelia';

export class MyApp {
  constructor(private container: IContainer) {}

  addDocument() {
    const doc = this.container.get('ItbDocument') as any;

    doc.init({
      projectName: 'Project #' + Math.floor(Math.random() * 100)
    });

    console.log('Created document:', doc);
  }
}


