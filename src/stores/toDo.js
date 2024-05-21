import { defineStore } from 'pinia'
import axios from 'axios'
import { toast} from 'vue3-toastify';

export const useToDoStore = defineStore('toDoStore', {
  state: () => {
    return {
      todos: [],
    }
  },
  getters: {
  },
  actions: {
    getToDoList() {
      axios.get('http://localhost:3000/todos').then((response) => {
        this.todos = response.data 
      }).catch((error) => {
        toast.error("Erro ao carregar tarefas!", {
          autoClose: 1000,
          position: toast.POSITION.TOP_CENTER,
          theme: "dark",
        });
      })
    },
    addToDo(data) {
      axios.post('http://localhost:3000/todos', data).then((response) => {
        this.getToDoList()
      }).catch((error) => {
        toast.error("Erro ao adicionar tarefa!", {
          autoClose: 1000,
          position: toast.POSITION.TOP_CENTER,
          theme: "dark",
        });
      })
    },
    removeToDo(id) {
      axios.delete(`http://localhost:3000/todos/${id}`).then((response) => {
        this.getToDoList()
      }).catch((error) => {
        toast.error("Erro ao remover tarefa!", {
          autoClose: 1000,
          position: toast.POSITION.TOP_CENTER,
          theme: "dark",
        });
      })
    },
    updateToDo(id, data) {
      axios.put(`http://localhost:3000/todos/${id}`, data).then((response) => {
        this.getToDoList()
      }).catch((error) => {
        toast.error("Erro ao atualizar tarefa!", {
          autoClose: 1000,
          position: toast.POSITION.TOP_CENTER,
          theme: "dark",
        });
      })
    }
  },
})
