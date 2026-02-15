import { VirtualList } from '../src/VirtualList';

const app = document.querySelector<HTMLDivElement>('#app')!;

interface Todo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

async function loadTodos(): Promise<Todo[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos');
  if (!response.ok) {
    throw new Error('Failed to load data');
  }
  return (await response.json()) as Todo[];
}

async function main(): Promise<void> {
  const todos = await loadTodos();

  new VirtualList<Todo>({
    root: app,
    itemHeight: 60,
    data: todos,
    renderItem: (item) => `
      <div style="height: 60px; border-bottom: 1px solid #ddd; display: flex; align-items: center; padding: 0 16px;">
        <strong>#${item.id}</strong>&nbsp;${item.title}
      </div>
    `
  });
}

main().catch((err) => {
  app.textContent = String(err);
});
