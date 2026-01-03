export class ItbDocument {
  projectName = '';

  init(data: { projectName: string }) {
    this.projectName = data.projectName;
    return this;
  }
}

