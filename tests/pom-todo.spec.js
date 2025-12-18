import { test, expect } from '@playwright/test';
import { TodoMVCPage } from '../pages/TodoMVCPage';

test('POM: complete and delete todo', async ({ page }) => {
  const todo = new TodoMVCPage(page);

  await todo.goto();
  await todo.addTodo('Write Code');

  await todo.completeTodo('Write Code');
  await todo.deleteTodo('Write Code');

  await expect(page.locator('.todo-list li', { hasText: 'Write Code' })).toHaveCount(0);
});
