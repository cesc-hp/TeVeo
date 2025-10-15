<template>
  <div>
    <b-input
      v-if="edit"
      v-focus
      :size="size"
      type="text"
      :value="valueLocal"
      @blur="
        verInConsole
        valueLocal = $event.target.value
        edit = false
        $emit('input', valueLocal)
      "
      @keyup.enter.native="verInConsole($event.target.value)"
    />
    <p v-else @click="edit = true">
      {{ valueLocal }}
    </p>
  </div>
</template>

<script>
export default {
  directives: {
    focus: {
      inserted(el) {
        el.focus()
      }
    }
  },
  props: {
    value: {
      type: String,
      default: 'Escribe algo'
    },
    size: {
      type: String,
      default: ''
    }
  },

  data() {
    return {
      edit: false,
      valueLocal: this.value
    }
  },

  watch: {
    value() {
      this.valueLocal = this.value
    }
  },
  methods: {
    verInConsole(value) {
      this.valueLocal = value
      this.edit = false
      console.log('en local se guardo esto ' + this.valueLocal)
    }
  }
}
</script>
