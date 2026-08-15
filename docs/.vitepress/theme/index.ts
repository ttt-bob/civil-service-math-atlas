import DefaultTheme from 'vitepress/theme'
import DataCalculator from './DataCalculator.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('DataCalculator', DataCalculator)
  },
}
