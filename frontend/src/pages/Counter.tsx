import { useReducer, useState } from "react";

export default function Counter() {
  interface CountState {
    count: number;
  }

  type CountAction =
    | { type: "increment" }
    | { type: "decrement" }
    | { type: "reset" };

  // const [count, setCount] = useState(0);
  function reducer(state: CountState, action: CountAction): CountState {
    switch (action.type) {
      case "increment":
        return {count: state.count + 1};
      case "decrement":
        return {count: state.count - 1};
      case "reset":
        return {count: 0};
      default:
        return state;
    }
  }

  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <>
      <h2>Counter</h2>
      <hr />
      <h2>Count : {state.count}</h2>
      <div>
        <button
          className="btn btn-primary"
          onClick={() => dispatch({ type: "increment" })}
        >
          +
        </button>{" "}
        <button
          className="btn btn-danger"
          onClick={() => dispatch({ type: "decrement" })}
        >
          -
        </button>{" "}
        <button
          className="btn btn-primary"
          onClick={() => dispatch({ type: "reset" })}
        >
          Reset
        </button>
      </div>
    </>
  );
}
