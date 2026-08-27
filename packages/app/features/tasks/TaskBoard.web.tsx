'use client'
import React, { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { formatDate, getRelativeTime } from 'app/utils/formatTime'
import { SolitoImage } from 'solito/image'
import members from '../../assets/members.png'
import { StyleSheet } from 'react-native'
import { Link } from 'solito/link'
import { getProjectByID } from 'app/redux/actions/project'
import { useDispatch, useSelector } from 'react-redux'
import { useToast } from '../../design/Toast'
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask,
} from 'app/redux/actions/task'
interface TaskItem {
  id: number
  label: string
  date: string
}

interface Box {
  boxName: string
  items: TaskItem[]
}

interface Task {
  title: string
  assignees: string[]
  statusBar: string
  expectedTime: string
  startDate: string | undefined
  projectId?: any
  documentId?: string | undefined
}

interface Props {
  id?: number
}
const WebTaskBoard: React.FC<Props> = () => {
  const [isFormVisible, setFormVisible] = useState<boolean>(false)
  const [taskTitle, setTaskTitle] = useState<string>('')
  const [dateData, setDateData] = useState<string>('')
  const [boxes, setBoxes] = useState<Box[]>([]) // Start with an empty array
  const [isOpen, setIsOpen] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState('Todo')
  const statuses = ['Todo', 'In Progress', 'Review', 'Completed']
  const [note, setNote] = useState('')
  const params = useParams()
  const id = params?.id || ''
  const { showToast } = useToast()
  const dispatch: any = useDispatch()
  const project = useSelector((state: any) => state?.projectReducer?.[0]?.data)
  const taskData = useSelector((state: any) => state?.taskReducer?.data)
  const [tasks, setTasks] = useState<Task[]>([])
  console.log(taskData, 'This is task Data')
  console.log(tasks, 'This are tasks')
  useEffect(() => {
    if (taskData) {
      setTasks(taskData)
    }
  }, [taskData])
  useEffect(() => {
    dispatch(getTasks())
  }, [dispatch])

  const [formData, setFormData] = useState({
    projectId: id,
    title: taskTitle,
    startDate: new Date().toISOString().split('T')[0],
    expectedTime: dateData,
    statusBar: selectedStatus,
    note: note,
  })

  useEffect(() => {
    setFormData({
      projectId: id,
      title: taskTitle,
      startDate: new Date().toISOString().split('T')[0],
      expectedTime: dateData,
      statusBar: selectedStatus,
      note: note,
    })
  }, [id, taskTitle, dateData, selectedStatus, note])

  useEffect(() => {
    try {
      const savedBoxes = localStorage.getItem('boxes')
      if (savedBoxes) {
        setBoxes(JSON.parse(savedBoxes) as Box[])
      } else {
        setBoxes([
          { boxName: 'To Do', items: [] },
          { boxName: 'In Progress', items: [] },
          { boxName: 'Review', items: [] },
          { boxName: 'Completed', items: [] },
        ])
      }
    } catch (error) {
      console.error('Error reading from localStorage:', error)
      setBoxes([])
    }
  }, [])
  useEffect(() => {
    dispatch(getProjectByID(id))
  }, [dispatch, id])

  const handleCreateTask = async () => {
    try {
      await dispatch(createTask(formData))
      showToast('Task Created Sucessfully', 'success', 'bottom-left')
      // if (typeof window !== 'undefined' && window.localStorage) {
      //   window.location.reload()
      // }
    } catch (error) {
      console.log(error)
    }
  }
  const handleUpdateTask = async (id: any, data: any) => {
    try {
      await dispatch(updateTask(id, data))
      showToast('Task Updated Sucessfully', 'success', 'bottom-left')
    } catch (error) {
      console.log(error)
    }
  }
  const handleDeleteTask = async (id: any) => {
    try {
      await dispatch(deleteTask(id))
      setTasks((prevTasks) =>
        prevTasks.filter((task) => task.documentId !== id),
      )
      showToast('Task Deleted Sucessfully', 'success', 'bottom-left')
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    try {
      localStorage.setItem('boxes', JSON.stringify(boxes))
    } catch (error) {
      console.error('Error saving to localStorage:', error)
    }
  }, [boxes])

  const toggleForm = (): void => {
    setFormVisible(!isFormVisible)
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault()
    if (taskTitle.trim() === '') return

    const newTask: Task = {
      projectId: id,
      title: taskTitle,
      assignees: [], // You can add logic to handle assignees
      statusBar: selectedStatus,
      expectedTime: dateData,
      startDate: new Date().toISOString().split('T')[0],
    }

    setTasks((prevTasks) => [...prevTasks, newTask])

    setTaskTitle('')
    setDateData('')
    setSelectedStatus('Todo')
    setFormVisible(false)
  }

  const handleDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    taskId: string | undefined,
  ) => {
    if (taskId) {
      e.dataTransfer.setData('taskId', taskId.toString())
    }
  }

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>,
    newStatus: string,
  ) => {
    e.preventDefault()
    const taskId = e.dataTransfer.getData('taskId')
    handleUpdateTask(taskId, { statusBar: newStatus })
    if (!taskId) return // Prevent errors if no data is retrieved

    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.documentId === taskId ? { ...task, statusBar: newStatus } : task,
      ),
    )
  }

  const statusHeaders = ['Todo', 'In Progress', 'Review', 'Completed']
  return (
    <>
      <div className="flex h-full w-full flex-col items-center justify-center">
        {/* {/ Header Section /} */}
        <div className="my-[2rem] flex w-[90%] flex-col items-center justify-between gap-4 rounded-[20px] bg-[#262626] p-[20px] md:flex-row ">
          <div className="flex items-center">
            <div className="mr-[1.5rem] h-[66px] w-[66px] rounded-[50%] bg-[#fff]"></div>
            <div className="flex flex-col text-start text-[#fff]">
              <h1 className="font-manrope text-[20px] font-semibold leading-normal">
                {project ? project.title : <>"Title"</>}
              </h1>
              <h1 className="font-inter text-[14px] font-semibold leading-normal text-white">
                Started on : {project ? project.startDate : <>"yyy-mm-dd"</>}
              </h1>
              <h1 className="font-inter text-[14px] font-semibold leading-normal text-white">
                Expected on :{' '}
                {project ? project.expectedTime : <>"yyy-mm-dd"</>}
              </h1>
            </div>
          </div>
          <div className="flex items-center justify-center gap-5">
            <div className="font-manrope  gap-[7.5px] rounded-[37.5px] bg-white px-[14px] py-[7.5px] text-[15px] font-semibold leading-normal text-[#111]">
              Project Detail
            </div>
            <Link
              href="/"
              // onClick={onClose}
            >
              <div className="font-manrope flex  flex-row items-center gap-[7.5px] rounded-[37.5px] bg-white px-[15px] py-[7.5px] text-[15px] font-semibold leading-normal text-[#111]">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="12"
                  height="10"
                  viewBox="0 0 12 10"
                  fill="none"
                >
                  <path
                    d="M5.375 0.625L1 5M1 5L5.375 9.375M1 5H11"
                    stroke="#111111"
                    stroke-width="1.25"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                Dashboard
              </div>
            </Link>
          </div>
        </div>

        {/* {/ Task Boards /} */}
        <div className="flex h-full w-full flex-1 items-start justify-start gap-4 overflow-scroll px-10">
          {statusHeaders.map((status) => {
            const filteredTasks =
              tasks.length > 0
                ? tasks.filter(
                    (task) =>
                      task.projectId === id && task.statusBar === status,
                  )
                : []

            return (
              <div
                key={status}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDrop(e, status)}
                className="min-w-[305.7px] flex-1 rounded-[16px] bg-white p-[14px] text-[#333333] shadow-md"
              >
                {/* Status Header */}
                <div className="mb-[30px] flex items-center justify-between">
                  <div className="flex items-center justify-center gap-3">
                    <div className="font-poppins text-[14px] font-medium leading-normal text-[#6E6E73]">
                      {status}
                    </div>
                    <div className="font-poppins flex h-[24px] w-[24px] items-center justify-center rounded-full border border-[#E5E5E5] p-[3.5px_7.5px] text-[14px] font-medium leading-normal text-[#333]">
                      {filteredTasks.length}
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-3">
                    <div onClick={toggleForm}>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 20 20"
                        fill="none"
                      >
                        <rect
                          x="0.75"
                          y="0.75"
                          width="18.5"
                          height="18.5"
                          rx="9.25"
                          fill="white"
                        />
                        <rect
                          x="0.75"
                          y="0.75"
                          width="18.5"
                          height="18.5"
                          rx="9.25"
                          stroke="#AAAAAA"
                          stroke-width="1.5"
                        />
                        <path
                          d="M13.5 10.5H10.5V13.5H9.5V10.5H6.5V9.5H9.5V6.5H10.5V9.5H13.5V10.5Z"
                          fill="#AAAAAA"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Task List */}
                {filteredTasks.map((task) => (
                  <div
                    key={task.documentId}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.documentId)}
                    className="m-2 flex flex-col justify-start self-stretch rounded-[8px] border border-[#E7EBEB] bg-white px-[16px] py-[12px] shadow-sm"
                  >
                    <div className="font-poppins mb-5 text-[16px] font-semibold leading-[20px] text-[#333]">
                      {task.title}
                    </div>
                    <div className="flex gap-2">
                      <div className="font-poppins gap-[10px] self-stretch rounded-[4px] bg-[#F2F4F5] px-[10px] py-[8px] text-[10px] font-normal leading-normal text-[#6E6E73]">
                        Due: {task.expectedTime}
                      </div>
                      <div className="font-poppins flex items-center justify-center gap-[10px] self-stretch rounded-[4px] bg-[#F2F4F5] px-[10px] py-[8px] text-[10px] font-normal leading-normal text-[#6E6E73]">
                        Start: {task.startDate}
                      </div>
                    </div>
                    <div className="mt-4 flex w-full items-start justify-between">
                      <div className=" h-[34px] w-[94px] ">
                        <SolitoImage src={members} alt="Member" />
                      </div>
                      <div
                        onClick={() => handleDeleteTask(task.documentId)}
                        className="font-poppins flex cursor-pointer items-center justify-center gap-[10px] self-stretch rounded-[4px] bg-[#F2F4F5] px-[10px] py-[8px] text-[11px] font-normal leading-normal text-[#6E6E73]"
                      >
                        Remove
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )
          })}
        </div>
      </div>

      {/* {/ Popup Form /} */}
      {isFormVisible && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="relative h-[680px] w-[560px] rounded-[20px] bg-[#F4F4F4] p-[20px]">
            <div className="mb-[29px] flex flex-row-reverse">
              <button onClick={toggleForm}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                >
                  <path
                    d="M13.6899 0.320713C13.5917 0.222272 13.475 0.144172 13.3465 0.090885C13.2181 0.0375978 13.0803 0.010169 12.9413 0.010169C12.8022 0.010169 12.6645 0.0375978 12.536 0.090885C12.4076 0.144172 12.2909 0.222272 12.1926 0.320713L7 5.50274L1.80736 0.310093C1.70905 0.211782 1.59233 0.133796 1.46388 0.0805904C1.33543 0.0273845 1.19776 1.03588e-09 1.05873 0C0.919692 -1.03588e-09 0.78202 0.0273845 0.653569 0.0805904C0.525118 0.133796 0.408405 0.211782 0.310093 0.310093C0.211782 0.408405 0.133796 0.525118 0.0805904 0.653569C0.0273845 0.78202 -1.03588e-09 0.919692 0 1.05873C1.03588e-09 1.19776 0.0273845 1.33543 0.0805904 1.46388C0.133796 1.59233 0.211782 1.70905 0.310093 1.80736L5.50274 7L0.310093 12.1926C0.211782 12.291 0.133796 12.4077 0.0805904 12.5361C0.0273845 12.6646 0 12.8022 0 12.9413C0 13.0803 0.0273845 13.218 0.0805904 13.3464C0.133796 13.4749 0.211782 13.5916 0.310093 13.6899C0.408405 13.7882 0.525118 13.8662 0.653569 13.9194C0.78202 13.9726 0.919692 14 1.05873 14C1.19776 14 1.33543 13.9726 1.46388 13.9194C1.59233 13.8662 1.70905 13.7882 1.80736 13.6899L7 8.49726L12.1926 13.6899C12.291 13.7882 12.4077 13.8662 12.5361 13.9194C12.6646 13.9726 12.8022 14 12.9413 14C13.0803 14 13.218 13.9726 13.3464 13.9194C13.4749 13.8662 13.5916 13.7882 13.6899 13.6899C13.7882 13.5916 13.8662 13.4749 13.9194 13.3464C13.9726 13.218 14 13.0803 14 12.9413C14 12.8022 13.9726 12.6646 13.9194 12.5361C13.8662 12.4077 13.7882 12.291 13.6899 12.1926L8.49726 7L13.6899 1.80736C14.0934 1.40384 14.0934 0.724231 13.6899 0.320713Z"
                    fill="#6E6E73"
                  />
                </svg>
              </button>

              <h2 className="font-poppins w-full self-center text-center text-[16px] font-medium leading-normal text-[#333]">
                Add a new task
              </h2>
            </div>

            <form onSubmit={handleSubmit}>
              {/* {/ Task Title /} */}
              <div className="mb-4">
                <input
                  type="text"
                  value={taskTitle}
                  onChange={(e) => setTaskTitle(e.target.value)}
                  className="font-poppins flex w-[504px] items-center gap-[10px] bg-[#F4F4F4] py-[10px] text-[32px] font-semibold leading-normal text-[#D8D8D8]"
                  placeholder="Task title"
                />
              </div>

              {/* {/ Priority /} */}
              <div className="mb-4 flex items-center justify-between">
                <label className="font-poppins text-[16px] font-normal leading-normal text-[#777]">
                  Priority:
                </label>
                <button className="flex h-[31px] w-[31px] flex-shrink-0 items-center justify-between rounded-full border border-[#E1E5E5] bg-[#F8FAFB] p-[6px]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 15 15"
                    fill="none"
                  >
                    <path
                      d="M13.5 8.5H8.5V13.5C8.5 13.7652 8.39464 14.0196 8.20711 14.2071C8.01957 14.3946 7.76522 14.5 7.5 14.5C7.23478 14.5 6.98043 14.3946 6.79289 14.2071C6.60536 14.0196 6.5 13.7652 6.5 13.5V8.5H1.5C1.23478 8.5 0.98043 8.39464 0.792893 8.20711C0.605357 8.01957 0.5 7.76522 0.5 7.5C0.5 7.23478 0.605357 6.98043 0.792893 6.79289C0.98043 6.60536 1.23478 6.5 1.5 6.5H6.5V1.5C6.5 1.23478 6.60536 0.980429 6.79289 0.792893C6.98043 0.605357 7.23478 0.5 7.5 0.5C7.76522 0.5 8.01957 0.605357 8.20711 0.792893C8.39464 0.980429 8.5 1.23478 8.5 1.5V6.5H13.5C13.7652 6.5 14.0196 6.60536 14.2071 6.79289C14.3946 6.98043 14.5 7.23478 14.5 7.5C14.5 7.76522 14.3946 8.01957 14.2071 8.20711C14.0196 8.39464 13.7652 8.5 13.5 8.5Z"
                      fill="#333333"
                    />
                  </svg>
                </button>
              </div>

              <div className="mb-5 flex h-[171px] w-[204px] flex-col gap-[10px] p-[10px]">
                {/* {/ Assignees /} */}
                <div className=" flex items-center justify-between">
                  <label className="font-poppins text-[16px] font-normal leading-normal text-[#777]">
                    Assignees:
                  </label>
                  <button className="flex h-[31px] w-[31px] flex-shrink-0 items-center justify-between rounded-full border border-[#E1E5E5] bg-[#F8FAFB] p-[6px]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="15"
                      height="15"
                      viewBox="0 0 15 15"
                      fill="none"
                    >
                      <path
                        d="M13.5 8.5H8.5V13.5C8.5 13.7652 8.39464 14.0196 8.20711 14.2071C8.01957 14.3946 7.76522 14.5 7.5 14.5C7.23478 14.5 6.98043 14.3946 6.79289 14.2071C6.60536 14.0196 6.5 13.7652 6.5 13.5V8.5H1.5C1.23478 8.5 0.98043 8.39464 0.792893 8.20711C0.605357 8.01957 0.5 7.76522 0.5 7.5C0.5 7.23478 0.605357 6.98043 0.792893 6.79289C0.98043 6.60536 1.23478 6.5 1.5 6.5H6.5V1.5C6.5 1.23478 6.60536 0.980429 6.79289 0.792893C6.98043 0.605357 7.23478 0.5 7.5 0.5C7.76522 0.5 8.01957 0.605357 8.20711 0.792893C8.39464 0.980429 8.5 1.23478 8.5 1.5V6.5H13.5C13.7652 6.5 14.0196 6.60536 14.2071 6.79289C14.3946 6.98043 14.5 7.23478 14.5 7.5C14.5 7.76522 14.3946 8.01957 14.2071 8.20711C14.0196 8.39464 13.7652 8.5 13.5 8.5Z"
                        fill="#333333"
                      />
                    </svg>
                  </button>
                </div>

                {/* {/ Expected Timeline /} */}
                <div className=" flex items-center justify-between">
                  <label className="font-poppins text-[16px] font-normal leading-normal text-[#777]">
                    Expected timeline
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      onChange={(e) => setDateData(e.target.value)}
                      className="absolute left-0 top-0 h-[31px] w-[31px] cursor-pointer opacity-0"
                    />
                    <div className="flex h-[31px] w-[31px] items-center justify-center rounded-[100px] border border-[#E7EBEB] bg-[#F8FAFB] p-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="15"
                        height="15"
                        viewBox="0 0 15 15"
                        fill="none"
                      >
                        <path
                          d="M12.4 1.9H11V1.2C11 1.01435 10.9263 0.836301 10.795 0.705025C10.6637 0.57375 10.4857 0.5 10.3 0.5C10.1143 0.5 9.9363 0.57375 9.80503 0.705025C9.67375 0.836301 9.6 1.01435 9.6 1.2V1.9H5.4V1.2C5.4 1.01435 5.32625 0.836301 5.19497 0.705025C5.0637 0.57375 4.88565 0.5 4.7 0.5C4.51435 0.5 4.3363 0.57375 4.20503 0.705025C4.07375 0.836301 4 1.01435 4 1.2V1.9H2.6C2.04305 1.9 1.5089 2.12125 1.11508 2.51508C0.721249 2.9089 0.5 3.44305 0.5 4V12.4C0.5 12.957 0.721249 13.4911 1.11508 13.8849C1.5089 14.2788 2.04305 14.5 2.6 14.5H12.4C12.957 14.5 13.4911 14.2788 13.8849 13.8849C14.2788 13.4911 14.5 12.957 14.5 12.4V4C14.5 3.44305 14.2788 2.9089 13.8849 2.51508C13.4911 2.12125 12.957 1.9 12.4 1.9ZM13.1 12.4C13.1 12.5857 13.0263 12.7637 12.895 12.895C12.7637 13.0263 12.5857 13.1 12.4 13.1H2.6C2.41435 13.1 2.2363 13.0263 2.10503 12.895C1.97375 12.7637 1.9 12.5857 1.9 12.4V7.5H13.1V12.4ZM13.1 6.1H1.9V4C1.9 3.81435 1.97375 3.6363 2.10503 3.50503C2.2363 3.37375 2.41435 3.3 2.6 3.3H4V4C4 4.18565 4.07375 4.3637 4.20503 4.49497C4.3363 4.62625 4.51435 4.7 4.7 4.7C4.88565 4.7 5.0637 4.62625 5.19497 4.49497C5.32625 4.3637 5.4 4.18565 5.4 4V3.3H9.6V4C9.6 4.18565 9.67375 4.3637 9.80503 4.49497C9.9363 4.62625 10.1143 4.7 10.3 4.7C10.4857 4.7 10.6637 4.62625 10.795 4.49497C10.9263 4.3637 11 4.18565 11 4V3.3H12.4C12.5857 3.3 12.7637 3.37375 12.895 3.50503C13.0263 3.6363 13.1 3.81435 13.1 4V6.1Z"
                          fill="#333333"
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* {/ Status /} */}
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <label className="font-poppins text-[16px] font-normal leading-normal text-[#777]">
                      Status:
                    </label>
                    <div className="relative">
                      {/* Input Field */}
                      <input
                        type="text"
                        readOnly
                        value={selectedStatus}
                        className="w-32 cursor-pointer rounded-md border border-[#E1E5E5] bg-[#F8FAFB] p-2"
                        onClick={() => setIsOpen((prev) => !prev)}
                      />
                      {/* Dropdown Button */}
                      <button
                        onClick={() => setIsOpen((prev) => !prev)}
                        className="absolute right-1 top-1/2 flex h-[31px] w-[31px] -translate-y-1/2 transform items-center justify-center rounded-full border border-[#E1E5E5] bg-[#F8FAFB] p-[6px]"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="15"
                          height="15"
                          viewBox="0 0 15 15"
                          fill="none"
                        >
                          <path
                            d="M13.5 8.5H8.5V13.5C8.5 13.7652 8.39464 14.0196 8.20711 14.2071C8.01957 14.3946 7.76522 14.5 7.5 14.5C7.23478 14.5 6.98043 14.3946 6.79289 14.2071C6.60536 14.0196 6.5 13.7652 6.5 13.5V8.5H1.5C1.23478 8.5 0.98043 8.39464 0.792893 8.20711C0.605357 8.01957 0.5 7.76522 0.5 7.5C0.5 7.23478 0.605357 6.98043 0.792893 6.79289C0.98043 6.60536 1.23478 6.5 1.5 6.5H6.5V1.5C6.5 1.23478 6.60536 0.980429 6.79289 0.792893C6.98043 0.605357 7.23478 0.5 7.5 0.5C7.76522 0.5 8.01957 0.605357 8.20711 0.792893C8.39464 0.980429 8.5 1.23478 8.5 1.5V6.5H13.5C13.7652 6.5 14.0196 6.60536 14.2071 6.79289C14.3946 6.98043 14.5 7.23478 14.5 7.5C14.5 7.76522 14.3946 8.01957 14.2071 8.20711C14.0196 8.39464 13.7652 8.5 13.5 8.5Z"
                            fill="#333333"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Dropdown Menu */}
                  {isOpen && (
                    <div className="absolute right-0 mt-2 w-32 rounded-lg border border-gray-200 bg-white shadow-md">
                      {statuses.map((status) => (
                        <div
                          key={status}
                          onClick={() => {
                            setSelectedStatus(status)
                            setIsOpen(false)
                          }}
                          className="cursor-pointer px-4 py-2 text-gray-700 hover:bg-gray-100"
                        >
                          {status}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* {/ Tags /} */}
                <div className=" flex flex-row justify-between">
                  <label className="font-poppins text-[16px] font-normal leading-normal text-[#777]">
                    Tags
                  </label>
                  <input
                    type="text"
                    className="mr-1 flex h-5 w-[25px] items-center justify-center border-b border-[#AAA] bg-transparent  px-1 text-[12px] "
                    placeholder="Add"
                  />
                </div>
              </div>

              {/* {/ Description and Attachments /} */}
              <div className="mb-4">
                <div className="flex items-start gap-[28px]">
                  <button className="font-poppins border-b-[1.5px] border-[#333] text-base font-normal leading-normal text-[#333]">
                    Description
                  </button>
                  <button className="font-poppins text-base font-normal leading-normal text-[#6E6E73]">
                    Attachments
                  </button>
                </div>
                {/* Format */}
                <div className="mb-[12px] mt-[18px] flex flex-row gap-4">
                  <div className="px-[6px]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="17"
                      viewBox="0 0 12 17"
                      fill="none"
                    >
                      <path
                        d="M0 0.5V16.5H5.58769C7.27385 16.5 8.61538 16.0938 9.6 15.2692C10.5846 14.4569 11.0769 13.3246 11.0769 11.86C11.0769 10.8262 10.8677 10.0015 10.4492 9.38615C10.0308 8.77077 9.34154 8.34 8.39385 8.11846V8.00769C9.09538 7.88462 9.64923 7.51538 10.0677 6.9C10.4862 6.28462 10.6954 5.50923 10.6954 4.54923C10.6954 3.14615 10.2154 2.11231 9.25538 1.47231C8.30769 0.82 6.76923 0.5 4.65231 0.5H0ZM3.16308 6.83846V3.28154H4.83692C5.73538 3.28154 6.4 3.41692 6.81846 3.67538C7.23692 3.94615 7.44615 4.38923 7.44615 4.99231C7.44615 5.65692 7.24923 6.12462 6.86769 6.40769C6.48615 6.69077 5.85846 6.83846 5.00923 6.83846H3.16308ZM3.16308 9.53385H5.13231C6.90461 9.53385 7.79077 10.1862 7.79077 11.5154C7.79077 12.2538 7.58154 12.8077 7.16308 13.1646C6.74461 13.5215 6.10462 13.6938 5.23077 13.6938H3.16308V9.53385Z"
                        fill="#6E6E73"
                      />
                    </svg>
                  </div>
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="12"
                      height="17"
                      viewBox="0 0 12 17"
                      fill="none"
                    >
                      <path
                        d="M11.1538 0H8.69229V7.02769C8.69229 9.47692 7.31383 10.6954 5.6769 10.6954C4.05229 10.6954 2.53844 9.46461 2.53844 7.05231V0H0.0769043V7.22462C0.0769043 9.57539 1.30767 12.8123 5.59075 12.8123C9.88614 12.8123 11.1538 9.63692 11.1538 7.27385V0ZM11.1538 17V14.5385H0.0769043V17H11.1538Z"
                        fill="#6E6E73"
                      />
                    </svg>
                  </div>
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="17"
                      viewBox="0 0 14 17"
                      fill="none"
                    >
                      <path
                        d="M12.683 2.96154H10.0615L6.61535 14.0385H9.22458L8.4615 16.5H0.153809L0.916885 14.0385H3.55073L6.99689 2.96154H4.37535L5.13842 0.5H13.4461L12.683 2.96154Z"
                        fill="#6E6E73"
                      />
                    </svg>
                  </div>
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="17"
                      height="17"
                      viewBox="0 0 17 17"
                      fill="none"
                    >
                      <path
                        d="M2.2922 4.19231C1.27066 4.19231 0.446045 3.36769 0.446045 2.34615C0.446045 1.33692 1.27066 0.5 2.2922 0.5C3.30143 0.5 4.13835 1.33692 4.13835 2.34615C4.13835 3.36769 3.30143 4.19231 2.2922 4.19231ZM5.36912 1.73077H16.446V2.96154H5.36912V1.73077ZM2.2922 10.3462C1.27066 10.3462 0.446045 9.52154 0.446045 8.5C0.446045 7.49077 1.27066 6.65385 2.2922 6.65385C3.30143 6.65385 4.13835 7.49077 4.13835 8.5C4.13835 9.52154 3.30143 10.3462 2.2922 10.3462ZM5.36912 7.88462H16.446V9.11539H5.36912V7.88462ZM2.2922 16.5C1.27066 16.5 0.446045 15.6754 0.446045 14.6538C0.446045 13.6446 1.27066 12.8077 2.2922 12.8077C3.30143 12.8077 4.13835 13.6446 4.13835 14.6538C4.13835 15.6754 3.30143 16.5 2.2922 16.5ZM5.36912 14.0385H16.446V15.2692H5.36912V14.0385Z"
                        fill="#6E6E73"
                      />
                    </svg>
                  </div>
                  <div>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="17"
                      height="17"
                      viewBox="0 0 17 17"
                      fill="none"
                    >
                      <path
                        d="M2.2922 4.19231C1.27066 4.19231 0.446045 3.36769 0.446045 2.34615C0.446045 1.33692 1.27066 0.5 2.2922 0.5C3.30143 0.5 4.13835 1.33692 4.13835 2.34615C4.13835 3.36769 3.30143 4.19231 2.2922 4.19231ZM5.36912 1.73077H16.446V2.96154H5.36912V1.73077ZM2.2922 10.3462C1.27066 10.3462 0.446045 9.52154 0.446045 8.5C0.446045 7.49077 1.27066 6.65385 2.2922 6.65385C3.30143 6.65385 4.13835 7.49077 4.13835 8.5C4.13835 9.52154 3.30143 10.3462 2.2922 10.3462ZM5.36912 7.88462H16.446V9.11539H5.36912V7.88462ZM2.2922 16.5C1.27066 16.5 0.446045 15.6754 0.446045 14.6538C0.446045 13.6446 1.27066 12.8077 2.2922 12.8077C3.30143 12.8077 4.13835 13.6446 4.13835 14.6538C4.13835 15.6754 3.30143 16.5 2.2922 16.5ZM5.36912 14.0385H16.446V15.2692H5.36912V14.0385Z"
                        fill="#6E6E73"
                      />
                    </svg>
                  </div>
                </div>

                <textarea
                  onChange={(e) => setNote(e.target.value)}
                  className="w-full rounded-[10px] border border-gray-300 p-2 "
                ></textarea>
              </div>

              {/* {/ Buttons /} */}
              <div className="mt-[70px] flex justify-end gap-10">
                <button
                  type="button"
                  className="font-poppins flex items-start gap-2 rounded-[20px] bg-white p-[10px_24px] text-base font-semibold leading-normal text-[#6E6E73]"
                  onClick={toggleForm}
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateTask}
                  className="font-poppins flex items-start gap-2 rounded-[20px] bg-[#262626] p-[10px_24px] text-base font-semibold leading-normal text-[#fff]"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}

export default WebTaskBoard
