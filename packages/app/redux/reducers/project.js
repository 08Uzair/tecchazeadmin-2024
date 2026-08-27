import {
  FETCH_PROJECTS,
  CREATE_PROJECT,
  FETCH_PROJECT_ID,
  UPDATE_PROJECT,
  DELETE_PROJECT,
} from '../constants/actionTypes'
const projectReducer = (projects = [], action) => {
  switch (action.type) {
    case FETCH_PROJECTS:
      return action.payload

    case CREATE_PROJECT:
      console.log(action.payload)
      console.log(projects)
      projects.push(action.payload)
      return projects

    case FETCH_PROJECT_ID:
      return [action.payload]

    case DELETE_PROJECT:
      return projects.filter(
        (project) => project.documentId !== action.payload.documentId,
      )

    case UPDATE_PROJECT:
      projects.map((project) =>
        project.documentId === action.payload.documentId
          ? action.payload
          : project,
      )
      break
    default:
      return projects
  }
}

export default projectReducer
