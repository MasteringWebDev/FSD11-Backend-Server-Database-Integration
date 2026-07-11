import { ObjectId } from "mongodb"
import { getDB } from "../config/db.js"

const taskCollection = () => getDB().collection('tasks')

export const getTasks = async (req, res) => {
  try {
    const tasks = await taskCollection().find().toArray()
    res.json({
      status: 'SUCCESS',
      data: tasks
    })
  } catch(error) {
    res.status(500).json({
      status: 'FAILED',
      message: 'Something went wrong'
    })
  }
}

export const getTask = async (req, res) => {
  try {
    const { id } = req.params

    const task = await taskCollection().findOne({
      _id: new ObjectId(id)
    })
    if(!task) {
      return res.status(404).json({
        status: 'FAILED',
        message: 'Task not found'
      })
    }

    res.json({
      status: 'SUCCESS',
      data: task
    })
  } catch (error) {
    if(error.message.includes('input must be a 24 character hex string')) {
      return res.status(400).json({
        status: 'FAILED',
        message: 'Task _id is invalid'
      })
    }
    res.status(500).json({
      status: 'FAILED',
      message: 'Something went wrong'
    })
  }
}

export const createTask = async (req, res) => {
  try {
    const { title, completed } = req.body

    const newTask = await taskCollection().insertOne({
      title,
      completed: completed == 'false' ? false : true
    })
    res.status(201).json({
      status: 'SUCCESS',
      message: 'Task created',
      data: newTask.insertedId
    })
  } catch (error) {
    res.status(500).json({
      status: 'FAILED',
      message: 'Something went wrong'
    })
  }
}

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params
    const { title, completed } = req.body

    const dataToUpdate = {}
    if(title) {
      dataToUpdate.title = title
    }
    if(completed) {
      dataToUpdate.completed = completed == 'false' ? false : true
    }

    await taskCollection().updateOne({
      _id: new ObjectId(id)
    }, {
      $set: dataToUpdate
    })

    res.json({
      status: 'SUCCESS',
      message: 'Task updated'
    })
  } catch (error) {
    res.status(500).json({
      status: 'FAILED',
      message: 'Something went wrong'
    })
  }
}

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params

    await taskCollection().deleteOne({
      _id: new ObjectId(id)
    })

    res.json({
      status: 'SUCCESS',
      message: 'Task deleted'
    })
  } catch (error) {
    res.status(500).json({
      status: 'FAILED',
      message: 'Something went wrong'
    })
  }
}