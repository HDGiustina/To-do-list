<template>
    <form class="flex items-center px-4 bg-gray-900 h-15  rounded-sm border-l-2 border-green-400 mb-3" @submit.prevent="addNewToDo()">
        <input placeholder="Adicione um novo item ..." type="text" v-model="newTask"
            class="bg-gray-900 placeholder-gray-500 text-gray-500 font-light focus:outline-none block w-full appearance-none leading-normal py-3 pr-3">

        <button class="text-green-400 text-xs font-semibold focus:outline-none" type="submit">
            ADICIONAR
        </button>
    </form>
</template>

<script>
import { useToDoStore } from '@/stores/toDo.js'

export default {
    data() {
        return {
            state: useToDoStore(),
            newTask: '',
        }
    },
    methods: {
        addNewToDo(e) {
            let newToDo = {
                title: this.newTask,
                completed: false
            }
            this.state.addToDo(newToDo)
            this.newTask = ''
        }
    }
}
</script>

<style></style>