class Git {
  commit() {
    console.log('Commit changes');
  }
}

class Developer {
  makeCommit() {
    // this one violate dependency inversion principle because Developer class is dependent on Git class
    const git = new Git();
    git.commit();
  }
}

const developer = new Developer();
developer.makeCommit();
