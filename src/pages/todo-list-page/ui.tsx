import { Space, Result, Spin } from "antd";
import { taskModel, TaskRow } from '../../entities/task'
import { useEffect } from "react";

export const TodoListPage = () => {
  const {
    store: { getTaskList, isLoading, taskListError, taskList },
  } = taskModel;

  useEffect(() => {
    getTaskList({})
  }, [])

  if (taskListError) {
    return <Result title={taskListError} />
  }

  return <Space>
    <p>filter</p>
    {isLoading ? (
      <Spin/>
    ) : (
      taskList.map((task) => (
        <TaskRow key={task.id} title={task.title} id={task.id}/>
      ))
    )}
  </Space>;
};
