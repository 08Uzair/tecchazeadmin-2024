import {
  LOGOUT,
  AUTH,
  FETCH_USER_ID,
  FETCH_USER,
} from '../constants/actionTypes'

const authReducer = (state = { authData: null }, action) => {
  switch (action.type) {
    case AUTH:
      const { data, status } = action.payload
      console.log(status, ' this is payload')
      localStorage.setItem('profile', JSON.stringify(data))
      localStorage.setItem('authStatus', JSON.stringify(status))

      // console.log(action.payload);
      return {
        ...state,
        authData: action.payload,
        loading: false,
        errors: null,
      }
    case LOGOUT:
      return { ...state, authData: null, loading: false, errors: null }

    case FETCH_USER:
      return action.payload

    case FETCH_USER_ID:
      return [action.payload]
    default:
      return state
  }
}
export default authReducer
