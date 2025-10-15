<template>
  <div class="columns">
    <div class="column"></div>
    <div class="column mx-2">
      <div
        class="card"
        :class="{ active: hoverTermen }"
        @mouseover="hoverTermen = true"
        @mouseleave="hoverTermen = false"
        @click="goToTerms"
      >
        <div class="card-header-title is-size-5">Términos y Condiciones</div>
        <b-image
          class="card-image"
          :class="{ img_opacity: hoverTermen }"
          placeholder=".png"
          :src="require('@/static/privacy.png')"
        ></b-image>
      </div>
    </div>
    <div class="column mx-2">
      <div
        class="card card_about"
        :class="{ active: hoverPolitic }"
        @mouseover="hoverPolitic = true"
        @mouseleave="hoverPolitic = false"
        @click="goToPolicy"
      >
        <div class="card">
          <div class="card-header-title is-size-5">Política de Privacidad</div>
          <b-image
            class="card-image"
            :class="{ img_opacity: hoverPolitic }"
            placeholder=".png"
            :src="require('@/static/privacy.png')"
          ></b-image>
        </div>
      </div>
    </div>
    <div class="column"></div>
  </div>
</template>

<script>
export default {
  name: 'AboutUs',
  data() {
    return {
      hoverTermen: false,
      hoverPolitic: false
    }
  },
  methods: {
    goToPolicy() {
      this.$router.push('/privacyPolicy')
    },
    goToTerms() {
      this.$router.push('/terms')
    }
  }
}
</script>
