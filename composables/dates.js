// import { reactive, computed } from '@nuxtjs/composition-api'
const dayjs = require('dayjs')

// const asDay = () => {
//   const day = new Date().getDate().toString()
//   return day.padStart(2, '0')
// }

// const asMonth = () => {
//   return (new Date().getMonth() + 1).toString()
// }

// const asYear = () => {
//   return new Date().getFullYear().toString()
// }

// const today = () => {
//   return `${asYear()}-${asMonth()}-${asDay()}`
// }

const today = () => {
  return dayjs().format('YYYY-MM-DD')
}

const yesterday = () => {
  return dayjs().subtract(1, 'day').format('YYYY-MM-DD')
}

export { today, yesterday }
