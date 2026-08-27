import client from '../../api/client'
import { Dispatch, SetStateAction, useState } from 'react'
// import {
//   Button,
//   Fieldset,
//   Input,
//   Label,
//   Paragraph,
//   RadioGroup,
//   ScrollView,
//   Text,
//   TextArea,
//   TooltipSimple,
//   View,
//   YStack,
// } from 'tamagui'
// import { DialogInstance } from '.'
import { Pressable, Text, View } from 'react-native'

type TaskDialogProps = {
  children?: React.ReactNode
}

type DataProps = {
  _type: string
  title: string
  description: string
  status: string
  createdBy: string
  assignedTo: string
}

export function TaskDialog({ children }: TaskDialogProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [data, setData] = useState({
    _type: 'task',
    title: '',
    description: '',
    status: '',
    createdBy: '',
    assignedTo: '',
  })

  const [status, setStatus] = useState('')

  const AddTask = () => {
    client
      .create(data)
      .then((response) => {
        if (response) {
          setStatus('SUCCESS')
        }
      })
      .catch((error) => {
        setStatus('ERROR')

        console.error('Error creating task:', error)
      })
  }

  const resetStatus = () => {
    setStatus('')
  }

  const closeDialog = () => {
    setIsDialogOpen(false)
    setStatus('')
  }

  const SuccessCustomActions = (
    <>
      <Pressable aria-label="Close" onPress={closeDialog}>
        Cancel
      </Pressable>
      <Pressable aria-label="AddMore" onPress={resetStatus}>
        Add More Task
      </Pressable>
    </>
  )
  const ErrorCustomActions = (
    <>
      <Pressable aria-label="Close" onPress={closeDialog}>
        Cancel
      </Pressable>
      <Pressable aria-label="TryAgain" onPress={resetStatus}>
        Try Again
      </Pressable>
    </>
  )

  return (
    <>
      {/* <TouchableOpacity onPress={() => setIsDialogOpen(true)}>
        {children ? children : <Text>Add New Task</Text>}
      </TouchableOpacity> */}

      {/* <DialogInstance
        title="Add Task"
        onOpen={isDialogOpen}
        onClose={closeDialog}
        onSubmit={AddTask}
        content={
          <DialogContent status={status} setData={setData} data={data} />
        }
        customActions={
          status === 'SUCCESS'
            ? SuccessCustomActions
            : status === 'ERROR'
              ? ErrorCustomActions
              : null
        }
      /> */}
    </>
  )
}

type DialogContentProps = {
  status: string
  setData: Dispatch<
    SetStateAction<{
      _type: string
      title: string
      description: string
      status: string
      createdBy: string
      assignedTo: string
    }>
  >
  data: DataProps
}

export function DialogContent({ status, setData, data }: DialogContentProps) {
  return (
    <View>
      <Text>Task Dialbog</Text>
    </View>
    // <ScrollView>
    //   <TouchableWithoutFeedback
    //     onPress={Platform.OS === 'web' ? () => {} : Keyboard.dismiss}
    //   >
    //     {status === 'SUCCESS' ? (
    //       <View className="mt-[47%] flex flex-col items-center justify-center ">
    //         <Text className="text-center text-4xl text-green-500">
    //           Task Added Successfully
    //         </Text>
    //       </View>
    //     ) : status === 'ERROR' ? (
    //       <View className="flex min-h-[70%]   flex-col items-center justify-center">
    //         <Paragraph className="text-center text-4xl text-red-500">
    //           Error while creating task
    //         </Paragraph>
    //       </View>
    //     ) : (
    //       <View className="flex min-h-[70%] flex-col gap-6 py-4">
    //         <Fieldset gap="$4" horizontal>
    //           <Label width={160} justifyContent="flex-start" htmlFor="title">
    //             Title
    //           </Label>

    //           <Input
    //             id="title"
    //             placeholder="Title"
    //             width={'50%'}
    //             size="$4"
    //             onChange={(e) =>
    //               setData({ ...data, title: e.nativeEvent.text })
    //             }
    //           />
    //         </Fieldset>

    //         <Fieldset gap="$4" horizontal>
    //           <Label
    //             width={160}
    //             justifyContent="flex-start"
    //             htmlFor="description"
    //           >
    //             <TooltipSimple
    //               label="Pick your favorite"
    //               placement="bottom-start"
    //             >
    //               <Paragraph>Description</Paragraph>
    //             </TooltipSimple>
    //           </Label>

    //           <TextArea
    //             id="description"
    //             placeholder="Description"
    //             width={'50%'}
    //             size="$4"
    //             onChange={(e) =>
    //               setData({ ...data, description: e.nativeEvent.text })
    //             }
    //           />
    //         </Fieldset>

    //         <Fieldset gap="$4" horizontal>
    //           <Label width={160} justifyContent="flex-start" htmlFor="status">
    //             Task Status
    //           </Label>
    //           <RadioGroup
    //             aria-labelledby="Select one item"
    //             // defaultValue="todo"
    //             name="status"
    //             id="status"
    //             onValueChange={(value) => setData({ ...data, status: value })}
    //           >
    //             <YStack width={300} alignItems="center">
    //               <RadioGroupItemWithLabel
    //                 size="$4"
    //                 value="todo"
    //                 label="Todo"
    //               />
    //               <RadioGroupItemWithLabel
    //                 size="$4"
    //                 value="inprogress"
    //                 label="In Progress"
    //               />
    //               <RadioGroupItemWithLabel
    //                 size="$4"
    //                 value="completed"
    //                 label="Completed"
    //               />
    //             </YStack>
    //           </RadioGroup>
    //         </Fieldset>

    //         <Fieldset gap="$4" horizontal>
    //           <Label
    //             width={160}
    //             justifyContent="flex-start"
    //             htmlFor="createdBy"
    //           >
    //             Created By
    //           </Label>

    //           <UserSelect
    //             id="createdBy"
    //             size="$4"
    //             onValueChange={(val) => setData({ ...data, createdBy: val })}
    //           />
    //         </Fieldset>

    //         <Fieldset gap="$4" horizontal>
    //           <Label
    //             width={160}
    //             justifyContent="flex-start"
    //             htmlFor="assignedTo"
    //           >
    //             Assigned To
    //           </Label>

    //           <UserSelect
    //             id="assignedTo"
    //             size="$4"
    //             onValueChange={(val) => setData({ ...data, assignedTo: val })}
    //           />
    //         </Fieldset>
    //       </View>
    //     )}
    //   </TouchableWithoutFeedback>
    // </ScrollView>
  )
}
