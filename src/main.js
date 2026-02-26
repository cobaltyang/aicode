import { createApp, computed, ref } from 'https://unpkg.com/vue@3/dist/vue.esm-browser.js'

createApp({
  setup() {
    const title = ref('Vue 3 示例项目')
    const newTask = ref('')
    const tasks = ref([
      { id: 1, text: '学习 Vue 组合式 API', done: false },
      { id: 2, text: '实现一个待办列表示例', done: true },
      { id: 3, text: '尝试拆分组件', done: false }
    ])

    const doneCount = computed(() => tasks.value.filter((item) => item.done).length)
    const progressText = computed(() => `${doneCount.value}/${tasks.value.length} 已完成`)

    const addTask = () => {
      const text = newTask.value.trim()
      if (!text) return

      tasks.value.push({
        id: Date.now(),
        text,
        done: false
      })
      newTask.value = ''
    }

    const removeTask = (id) => {
      tasks.value = tasks.value.filter((item) => item.id !== id)
    }

    return {
      title,
      newTask,
      tasks,
      progressText,
      addTask,
      removeTask
    }
  },
  template: `
    <main class="container">
      <header>
        <h1>{{ title }}</h1>
        <p>一个无需构建工具即可运行的 Vue Demo。</p>
      </header>

      <section class="card">
        <h2>待办事项</h2>
        <p class="progress">{{ progressText }}</p>

        <form class="task-form" @submit.prevent="addTask">
          <input v-model="newTask" placeholder="输入新的任务" />
          <button type="submit">添加</button>
        </form>

        <ul>
          <li v-for="task in tasks" :key="task.id">
            <label>
              <input type="checkbox" v-model="task.done" />
              <span :class="{ done: task.done }">{{ task.text }}</span>
            </label>
            <button class="danger" @click="removeTask(task.id)">删除</button>
          </li>
        </ul>
      </section>
    </main>
  `
}).mount('#app')
