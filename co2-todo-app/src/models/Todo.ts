export class Todo {
    title: string;
    completed: boolean;
    createdAt: Date;

    constructor(title: string) {
        this.title = title;
        this.completed = false;
        this.createdAt = new Date();
    }

    toggleCompletion() {
        this.completed = !this.completed;
    }
}