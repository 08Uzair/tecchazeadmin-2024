import * as api from '../api'
import {
  AUTH,
  FETCH_USER_ID,
  FETCH_USER,
  UPDATE_USER,
} from '../constants/actionTypes'
import { toast } from 'react-toastify'

export const authSignIn = (newUser) => async (dispatch) => {
  try {
    const { data, status } = await api.signIn(newUser)

    dispatch({ type: AUTH, payload: { data, status } })
    if (typeof window !== 'undefined' && window.localStorage) {
      window.location.reload()
    }
  } catch (error) {
    return handleErrors(error.response.status)
  }
}

export const authSignUp = (newUser) => async (dispatch) => {
  try {
    const { data } = await api.signUp(newUser)
    dispatch({ type: AUTH, payload: data })
  } catch (error) {
    console.log(error)
  }
}

export const getUsers = () => async (dispatch) => {
  try {
    const { data } = await api.fetchUser()
    dispatch({ type: FETCH_USER, payload: data })
  } catch (error) {
    console.log(error)
  }
}

export const getUserByID = (id) => async (dispatch) => {
  try {
    const { data } = await api.fetchUserById(id)
    dispatch({ type: FETCH_USER_ID, payload: data })
  } catch (error) {
    console.log(error)
  }
}

export const deleteUser = (id) => async (dispatch) => {
  try {
    await api.deleteUser(id)
    dispatch({ type: DELETE_BLOGS, payload: id })
  } catch (error) {
    console.log(error)
  }
}


export const updateUser = (id, updateProfile) => async (dispatch) => {
  try {
    const { data } = await api.updateUser(id, updateProfile);
    dispatch({ type: UPDATE_USER, payload: data });
  } catch (error) {
    console.log(error);
  }
};