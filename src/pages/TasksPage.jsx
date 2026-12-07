import FocusFlowApp from "../projects/tasks/FocusFlowApp";

function TasksPage({ notify }) {
  return (
    <div className="page-enter">
      <FocusFlowApp notify={notify} />
    </div>
  );
}

export default TasksPage;
