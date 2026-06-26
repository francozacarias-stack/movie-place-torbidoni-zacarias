import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

const app = createApp(App)

const vuetify = createVuetify({
  components,
  directives,

  theme: {
    defaultTheme: 'movieplace',

    themes: {
      movieplace: {
        dark: true,

        colors: {
          background: '#121212',
          surface: '#1E1E1E',
          primary: '#D4AF37',
          secondary: '#F39C12',
          error: '#B00020',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FB8C00',
        },
      },
    },
  },
})

app.use(router)
app.use(vuetify)

app.mount('#app')
