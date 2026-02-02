import { useState, useRef } from "react";

export default function ToastContainer() {
  const [toasts, setToasts] = useState([]);
  const timerRef = useRef({});

  console.log(timerRef);
  const handleRemove = (id) => {

    clearTimeout(timerRef.current[id]);

    delete timerRef.current[id];

    setToasts((prevToasts) => {
        const filteredArr = prevToasts.filter((toast) => {
            return toast.id !== id;
        });

        return filteredArr;
    })
  };

  const handleAdd = (message, type) => {
    const id = new Date().getTime();
    const newToast = [...toasts, { id, message, type }];
    setToasts(newToast);

    timerRef.current[id] = setTimeout(() => handleRemove(id), 5000); 
  };

  return (
    <div className="container">
      <div className="toast-container">
        {toasts.map(({id, message, type}) => {
          return (
            <div key={id} className={`toast ${type}`}>
              {message} <span onClick={() => handleRemove(id)}>x</span>
            </div>
          );
        })}
      </div>
      <div className="btnContainer">
        <button onClick={() => handleAdd("Success", "success")}>
          Success Toast
        </button>
        <button onClick={() => handleAdd("Info", "info")}>Info toast</button>
        <button onClick={() => handleAdd("Warning", "warning")}>Warning toast</button>
        <button onClick={() => handleAdd("Error", "error")}>Error toast</button>
      </div>
    </div>
  );
}
