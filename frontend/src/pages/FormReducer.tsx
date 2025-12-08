import { useReducer, type ReactEventHandler } from "react";

export default function FormReducer() {
  interface FormState {
    username: string;
    password: string;
  }

  interface FormAction {
    name: string;
    value: string;
  }

  function reducer(state: FormState, action: FormAction): FormState {
    return {
      ...state,
      [action.name]: action.value,
    };
  }

  const [formData, dispatch] = useReducer(reducer, {
    username: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({
        name: e.target.name,
        value: e.target.value
    })
  }

  return (
    <>
      <h2>FormReducer</h2>
      <hr />
      <form action="">
        <input
          type="text"
          name="username"
          value={formData.username}
            onChange={handleChange}
          className="form-control"
          placeholder="username"
        />
        <br />
        <input
          type="text"
          name="password"
          value={formData.password}
            onChange={handleChange}
          className="form-control"
          placeholder="password"
        />
      </form>

        <p>{formData.username} - {formData.password}</p>
    </>
  );
}
