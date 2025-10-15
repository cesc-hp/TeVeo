<template>
  <footer class="is-text-white">
    <div class="footer-copyright p-3" style="text-align: center">
      <b>&copy; {{ year }}, PremiumTesh.com</b> &mdash; {{ appName }}
      <span class="tag">{{ appVersion }}</span>
      <span>
        {{ $t('readAboutLabel') }}
        <nuxt-link to="/privacyPolicy"
          ><b> {{ $t('privacyLabel') }} </b></nuxt-link
        >
        {{ $t('andThelabel') }}
        <nuxt-link to="/terms"
          ><b> {{ $t('termsLabel') }} </b></nuxt-link
        >
        {{ $t('followLabel') }}
        <a href="https://twitter.com/teveoCUBA"><b>Twitter</b></a
        >, {{ $t('inLabel') }}
        <a href="https://www.facebook.com/teveoCUBA/"><b>Facebook</b></a
        >, {{ $t('orinLabel') }}
        <a href="https://t.me/teveoCUBA"><b>Telegram</b></a
        >.</span
      >
    </div>
  </footer>
</template>

<script>
import dayjs from 'dayjs'
import { mapState } from 'vuex'

export default {
  name: 'FooterBar',
  props: {},
  data() {
    return {
      appName: this.$config.appName,
      appVersion: this.$config.appName
    }
  },
  computed: {
    year() {
      return dayjs().year()
    },
    ...mapState(['isFooterBarVisible'])
  }
}
</script>
<i18n>
{
  "en": {
    "readAboutLabel": "Read about our",
    "privacyLabel": "Privacy Policy",
    "andThelabel": "and the",
    "termsLabel": "Terms and conditions of use",
    "followLabel": "of this service. Follow us in",
    "inLabel": "in",
    "orinLabel": "or in"
  },
  "es": {
    "readAboutLabel": "Lea sobre nuestra",
    "privacyLabel": "Política de Privacidad",
    "andThelabel": "y los",
    "termsLabel": "Términos y Condiciones de Uso",
    "followLabel": "de este servicio. Síguenos en",
    "inLabel": "en",
    "orinLabel": "o en"
  }
}
</i18n>
