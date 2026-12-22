export {};

interface VersionControl {
  commit(): void;
}

class Git implements VersionControl {
  commit() {
    console.log('Commit changes');
  }
}

class Developer {
  private versionControl: VersionControl;

  constructor(versionControl: VersionControl) {
    this.versionControl = versionControl;
  }

  makeCommit() {
    this.versionControl.commit();
  }
}

const git = new Git();
const developer = new Developer(git);
developer.makeCommit();
