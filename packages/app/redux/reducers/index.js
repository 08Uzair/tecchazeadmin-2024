import { combineReducers } from 'redux'
import profile from './profile'
import authReducer from './auth'
import projectReducer from './project'
import taskReducer from './task'
const rootReducer = combineReducers({
  profile,
  authReducer,
  projectReducer,
  taskReducer,
})

export default rootReducer