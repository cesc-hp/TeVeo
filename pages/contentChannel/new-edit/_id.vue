<template>
  <div style="height: 100%">
    <section class="section is-main-section channel-view backimg">
      <div class="columns is-multiline">
        <div class="column is-12">
          <p class="title is-text-white is-3 pt-2">
            {{ $tc('contentChannelLabel', 1) }}
          </p>
          <p class="subtitle has-text-light is-5">
            {{
              $t(editionMode ? 'edit' : 'request', {
                element: $tc('channelLabel')
              })
            }}
          </p>
        </div>
        <hr class="custom-white-bkg my-3" />
        <div
          class="column"
          :class="{
            'is-7 is-aligned-center': !isMobileOrTablet,
            'is-10': !editionMode
          }"
        >
          <p class="title is-text-white is-3">{{ $t('channelInfo') }}</p>
          <dynamic-form
            :locale="$i18n.locale"
            :submit-url="editionMode ? baseUrl : '/RequestContentChannel'"
            :edition-mode="editionMode"
            :is-in-modal="false"
            :form="Form"
            :clear-on-close="false"
            :vbtn="formBtns"
            class="ghost-card is-text-white"
            @form-saved="channelBasicInfoUpdate"
            @form-close="$router.go(-1)"
          />
        </div>
        <!-- <div
          v-if="editionMode"
          class="column"
          :class="{
            'is-6 is-aligned-center': !isMobileOrTablet
          }"
        >
          <p class="title is-text-white is-3">
            {{ $tc('socialMediaAccount', 2) }}
          </p>
          <dynamic-form
            :locale="$i18n.locale"
            :prevent-submit="true"
            :edition-mode="editionMode"
            :is-in-modal="false"
            :form="SocialMediasForm"
            :vbtn="formBtns"
            :clear-on-close="false"
            class="ghost-card is-text-white"
            @onSubmit="channelSocialsUpdate"
          />
        </div> -->
      </div>
    </section>
  </div>
</template>

<script>
import contentChannelMixin from '@/mixins/contentChannelMixin'
import utilitiesMixin from '~/mixins/utilitiesMixin'

export default {
  name: 'ContentChannelEdition',
  components: {},
  mixins: [contentChannelMixin, utilitiesMixin],
  middleware: 'guest',
  async asyncData({ params, $axios, app }) {
    const contentChannel = params.id
      ? app.store.getters.cChannelOnEdition ||
        (await $axios.get(`/ContentChannelroot/` + params.id))
      : {}
    return { contentChannel: contentChannel.data || contentChannel }
  },
  data() {
    return {
      contentChannel: {},
      isLoading: false,
      saveChanges: false
    }
  },
  computed: {
    baseUrl() {
      return '/ContentChannelroot'
    },
    editionMode() {
      return (
        this.$route.params &&
        this.$route.params.id &&
        this.$route.params.id !== undefined &&
        this.$route.params.id !== null
      )
    }
  },
  mounted() {
    this.Form.ownerName['field-wrapper'].style = this.editionMode
      ? ''
      : 'display:none'
    this.loadFormData(this.Form, this.contentChannel)
  },
  beforeDestroy() {
    this.$store.commit('updateCChannelOnEdition', null)
  },
  methods: {
    channelBasicInfoUpdate(data) {
      this.$buefy.toast.open({
        message: this.$t(this.editionMode ? 'editSuccess' : 'createSuccess'),
        type: 'is-success'
      })
      if (!this.editionMode) {
        this.$router.push('/contentChannel/mine')
      }
    },
    channelSocialsUpdate(data) {
      if (this.editionMode) {
        const temp = Object.assign({}, this.contentChannel, data)
        this.saveChanges = true
        console.log(temp)
      }
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Content Channel",
    "logoLabel": "Logo",
    "rankingLabel": "Ranking",
    "channelExclusiveBandwidthLabel": "Exclusive Bandwidth",
    "ownerIdLabel": "Owner",
    "subscribeNotify": "subscribe notification | subscribe notifications"
  },
  "es": {
    "cardTitle": "Canal de Contenido",
    "logoLabel": "Logo",
    "rankingLabel": "Ranking",
    "channelExclusiveBandwidthLabel": "Ancho de Banda Exclusivo",
    "ownerIdLabel": "Propietario",
    "subscribeNotify": "notificacion de suscripción | notificaciones de suscripción"
  }
}
</i18n>
