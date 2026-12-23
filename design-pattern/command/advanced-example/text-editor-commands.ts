export interface UndoableCommand {
  execute(): void;
  undo(): void;
}

export class TextDocument {
  content = "";
}

export class AppendTextCommand implements UndoableCommand {
  constructor(
    private readonly doc: TextDocument,
    private readonly text: string,
  ) {}

  execute(): void {
    this.doc.content += this.text;
  }

  undo(): void {
    this.doc.content = this.doc.content.slice(
      0,
      this.doc.content.length - this.text.length,
    );
  }
}

export class CommandHistory {
  private undoStack: UndoableCommand[] = [];
  private redoStack: UndoableCommand[] = [];

  run(command: UndoableCommand): void {
    command.execute();
    this.undoStack.push(command);
    this.redoStack = [];
  }

  undo(): boolean {
    const command = this.undoStack.pop();
    if (!command) {
      return false;
    }

    command.undo();
    this.redoStack.push(command);
    return true;
  }

  redo(): boolean {
    const command = this.redoStack.pop();
    if (!command) {
      return false;
    }

    command.execute();
    this.undoStack.push(command);
    return true;
  }
}
