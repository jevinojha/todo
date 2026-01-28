function Alert({ name, tasks }) {
  const completed = tasks.filter(t => t.completed).map(t => t.text);
  const notCompleted = tasks.filter(t => !t.completed).map(t => t.text);

  const showAlert = () => {
    alert(
      `${name}\n\n` +
      `Completed: ${completed.length ? completed.join(", ") : "None"}\n` +
      `Not Completed: ${notCompleted.length ? notCompleted.join(", ") : "None"}`
    );
  };

  return (
    <button className="submit_button" onClick={showAlert}>
      Submit
    </button>
  );
}

export default Alert;
