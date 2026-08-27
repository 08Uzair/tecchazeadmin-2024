import * as api from '../api'
import {
  FETCH_PROJECTS,
  CREATE_PROJECT,
  FETCH_PROJECT_ID,
  UPDATE_PROJECT,
  DELETE_PROJECT,
} from '../constants/actionTypes'

export const getProjects = () => async (dispatch) => {
  try {
    const { data } = await api.fetchProject()
    // console.log(data , "this are fetched Projects");
    dispatch({ type: FETCH_PROJECTS, payload: data })
  } catch (error) {
    console.log(error)
  }
}

export const createProject = (project) => async (dispatch) => {
  try {
    const { data } = await api.createProject(project)
    dispatch({ type: CREATE_PROJECT, payload: data.data })
} catch (error) {
    console.log(error)
  }
}

export const getProjectByID = (id) => async (dispatch) => {
  try {
    const { data } = await api.fetchProjectById(id)
    dispatch({ type: FETCH_PROJECT_ID, payload: data })
  } catch (error) {
    console.log(error)
  }
}

export const updateProject = (id, updatedProject) => async (dispatch) => {
  try {
    const { data } = await api.updateProject(id, updatedProject)
    dispatch({ type: UPDATE_PROJECT, payload: data })
  } catch (error) {
    console.log(error)
  }
}

export const deleteProject = (id) => async (dispatch) => {
  try {
    await api.deleteProject(id)
    dispatch({ type: DELETE_PROJECT, payload: id })
  } catch (error) {
    console.log(error)
  }
}
