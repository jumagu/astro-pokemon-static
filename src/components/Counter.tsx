import { createSignal, type Component } from 'solid-js';

interface Props {
  initialValue: number;
}

export const Counter: Component<Props> = (props) => {
  const [counter, setCounter] = createSignal(props.initialValue);

  return (
    <>
      <h2 class="text-2xl mb-2">Counter</h2>

      <div class="flex items-center gap-4">
        <button
          class="bg-blue-500 py-2 px-4 rounded select-none cursor-pointer transition-colors hover:bg-blue-700"
          onClick={() => setCounter((prev) => --prev)}
        >
          -1
        </button>
        <span class>{counter()}</span>
        <button
          class="bg-blue-500 py-2 px-4 rounded select-none cursor-pointer transition-colors hover:bg-blue-700"
          onClick={() => setCounter((prev) => ++prev)}
        >
          +1
        </button>
      </div>
    </>
  );
};
