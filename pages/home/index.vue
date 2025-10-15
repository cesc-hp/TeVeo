<template>
  <div style="height: 100%">
    <section class="section is-main-section home">
      <div class="columns is-mobile is-multiline">
        <h1 class="title is-3 has-text-light mt-4">
          {{ $t('liveTv') }}
        </h1>
        <reel-hooper
          :data-url="liveTvUrl"
          :has-custom-navigation="true"
          :custom-loading="true"
          :items-to-show="itemsToShow"
          :load-retries="3"
          buttons-size="is-large"
          class="column is-12 py-0 my-3"
          style="height: 50%"
        >
          <template #item="item">
            <card-publication
              :has-item-actions="false"
              :show-titles-on-side="false"
              :item="item"
              class="is-text-white is-in-carousel p-1"
            ></card-publication>
          </template>
        </reel-hooper>
        <h1 class="title is-3 has-text-light mt-4">
          {{ $t('liveRadio') }}
        </h1>
        <reel-hooper
          :data-url="liveRadioUrl"
          :has-custom-navigation="true"
          :custom-loading="true"
          :items-to-show="itemsToShow"
          :load-retries="3"
          buttons-size="is-large"
          class="column is-12 py-0 my-3"
          style="height: 50%"
        >
          <template #item="item">
            <card-publication
              :has-item-actions="false"
              :show-titles-on-side="false"
              :item="item"
              class="is-text-white is-in-carousel p-1"
            ></card-publication>
          </template>
        </reel-hooper>
      </div>
      <!-- <div class="has-text-centered is-size-3 my-4 has-text-light">
        {{ $t('aboutUs') }}
      </div>
      <AboutUs /> -->
    </section>
  </div>
</template>

<script>
import ReelHooper from '~/components/Reel.vue'
import CardPublication from '~/components/Cards/CardPublication.vue'
import utilitiesMixin from '~/mixins/utilitiesMixin'

export default {
  auth: false,
  name: 'Home',
  components: { ReelHooper, CardPublication },
  mixins: [utilitiesMixin],
  data() {
    return {
      pauseInfo: false,
      error: true,
      interval: 9000,
      indicatorPosition: 'is-top',
      itemsPublication: [],
      itemsRecomendations: [],
      itemsTV: [],
      itemsRadio: []
    }
  },
  head() {
    return {
      title: this.$config.appName
    }
  },
  computed: {
    publicationUrl() {
      return `/Publication`
    },
    searchCriteria() {
      return this.$store.state.searchCriteria
    },
    liveTvUrl() {
      return `${this.publicationUrl}?filters=mediaType==1,streamType==0${
        this.searchCriteria ? '&SearchText=' + this.searchCriteria : ''
      }`
    },
    liveRadioUrl() {
      return `${this.publicationUrl}?filters=mediaType==0,streamType==0${
        this.searchCriteria ? '&SearchText=' + this.searchCriteria : ''
      }`
    },
    recomendationsUrl() {
      return `/RecomendationSystem${
        this.searchCriteria ? '&SearchText=' + this.searchCriteria : ''
      }`
    },
    isMobile() {
      return this.$mq === 'mobile'
    },
    isTablet() {
      return this.$mq === 'tablet'
    },
    itemsToShow() {
      return this.isMobile ? 2 : this.isTablet ? 3 : 5
    }
  },
  created() {
    // this.loadPublications()
    // this.loadRecomendations()
    this.customizeHomeStyles()
  },
  beforeDestroy() {
    document.documentElement.classList.remove('has-white-footer')
  },
  methods: {
    loadRecomendations() {
      this.$axios
        .get(this.recomendationsUrl)
        .then((response) => {
          this.itemsRecomendations = response.data.results
          this.error = false
        })
        .catch((error) => {
          this.error = true
          this.$buefy.toast.open({
            message: `Error: ${
              error.response.data ? error.response.data.message : 'Error'
            }`,
            type: 'is-danger'
          })
        })
    },
    goToPublication(publicationId) {
      this.$router.push('/publication/' + publicationId)
    },
    goToContentsChannel(publication) {
      this.$router.push(`/contentChannel/${publication.contentChannelId}`)
    },
    customizeHomeStyles() {
      document.documentElement.classList.add('has-custom-scroll-right')
      document.documentElement.classList.add('has-white-footer')
    }
  }
}
</script>
<i18n>
{
  "en": {
    "publicationsRecommended": "The Most Recommended",
    "publicationsRecent": "The Most Recent",
    "tvLabel": "TV-Live",
    "radioLabel": "Radio-Live"
  },
  "es": {
    "publicationsRecommended": "Lo más Recomendado",
     "publicationsRecent": "Lo más Reciente",
    "tvLabel": "TV-En Vivo",
    "radioLabel": "Radio-En Vivo"
  }
}
</i18n>
