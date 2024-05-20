<template>
  <main>
    <div class="px-3 py-10 md:px-10">
      <div class="w-full sm:w-1/2 lg:w-1/3 mx-auto">

        <Loading v-if="loading" />

        <ToDoFormVue />

        <ToDoComponent v-for="todo in state.todos" :key="todo.id" :title="todo.title" :completed="todo.completed" 
          @removeToDo="removeToDo(todo.id)" @updateToDo="updateToDo(todo.id, $event)" 
        />

        <EmptyAlert v-if="state.todos.length == 0" />
      </div>
    </div>
  </main>
</template>

<script>
import Loading from '@/components/Loading.vue'
import ToDoFormVue from '@/components/ToDoForm.vue'
import ToDoComponent from '@/components/ToDoComponent.vue'
import EmptyAlert from '@/components/EmptyAlert.vue'
import { useToDoStore } from '@/stores/toDo.js'

export default {
  components: {
    Loading,
    ToDoFormVue,
    ToDoComponent,
    EmptyAlert
  },
  data() {
    return {
      state: useToDoStore(),
      loading: false,
    }
  },
  mounted() {
    this.state.getToDoList()
  },
  methods: {
    removeToDo(id) {
      this.state.removeToDo(id)
    },
    updateToDo(id, update) {
      let updateTask = {
        id: id, 
        title: update[0],
        completed: update[1],
      }
      this.state.updateToDo(id, updateTask)
    }
  }
}
</script>
