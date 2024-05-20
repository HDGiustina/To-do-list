import { defineStore } from 'pinia'
import axios from 'axios'

export const useToDoStore = defineStore('toDoStore', {
  state: () => {
    return {
      todos: []
    }
  },
  getters: {
  },
  actions: {
    getToDoList() {
      axios.get('http://localhost:3000/todos').then((response) => {
        this.todos = response.data 
      })
    },
    addToDo(data) {
      axios.post('http://localhost:3000/todos', data).then((response) => {
        this.getToDoList()
      })
    },
    removeToDo(id) {
      axios.delete(`http://localhost:3000/todos/${id}`).then((response) => {
        this.getToDoList()
      })
    },
    updateToDo(id, data) {
      axios.put(`http://localhost:3000/todos/${id}`, data).then((response) => {
        this.getToDoList()
      })
    }
  },
})
