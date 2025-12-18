export class TodoMVCPage {
    constructor(page) {
      this.page = page;
      this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    }
  
    async goto() {
      await this.page.goto('https://demo.playwright.dev/todomvc/');
    }
  
    async addTodo(name) {
      await this.newTodoInput.fill(name);
      await this.newTodoInput.press('Enter');
    }
  
    async completeTodo(name) {
      await this.page.locator('.todo-list li', { hasText: name })
                  .locator('input[type="checkbox"]')
                  .check();
    }
  
    async deleteTodo(name) {
      const todo = this.page.locator('.todo-list li', { hasText: name });
      await todo.hover();
      await todo.locator('button.destroy').click();
    }
  }
  