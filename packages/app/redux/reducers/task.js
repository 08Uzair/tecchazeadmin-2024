import {
  FETCH_TASKS,
  CREATE_TASK,
  FETCH_TASK_ID,
  UPDATE_TASK,
  DELETE_TASK,
} from '../constants/actionTypes'
const taskReducer = (task = [], action) => {
  switch (action.type) {
    case FETCH_TASKS:
      return action.payload

    case CREATE_TASK:
      return [...task, action.payload]

    case FETCH_TASK_ID:
      return [action.payload]

    case DELETE_TASK:
      return task.filter(
        (tasks) => tasks.documentId !== action.payload.documentId,
      )

    case UPDATE_TASK:
      TASKs.map((task) =>
        task.documentId === action.payload.documentId ? action.payload : task,
      )
      break
    default:
      return task
  }
}

export default taskReducer
