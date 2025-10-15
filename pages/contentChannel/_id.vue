<template>
  <div style="height: 100%">
    <section class="section is-main-section channel-view backimg">
      <b-loading
        v-model="loading"
        :is-full-page="false"
        :can-cancel="false"
      ></b-loading>
      <div class="columns is-multiline">
        <c-channel-portait
          :show-suscribe-button="loggedIn && !isEditionMode"
          :content-channel="contentChannel"
          class="column"
        >
          <template #top-contents>
            <div class="channel-detail-shadowed">
              <b-image
                :src="
                  presentationImgErr
                    ? getFallbackImage(contentChannel.name)
                    : getImageURL(contentChannel.presentationImagePath)
                "
                class="image-overlay has-text-light"
                placeholder=".png"
                :lazy="true"
                ratio="37by6"
                @error="presentationImgErr = true"
              ></b-image>
              <!-- <p class="px-6 overflow-ellipsis-8">
              {{ contentChannel.description }}
            </p> -->
            </div>
          </template>
          <template #admin-extra-content>
            <!-- For channel admins with permissions -->
            <b-button
              v-if="loggedIn && isEditionMode"
              style="align-self: center; cursor: pointer"
              position="is-right"
              type="is-info is-light"
              icon-left="pencil"
              class="ml-1 icon-only"
              :class="{ 'expand-hover': !isMobileOrTablet }"
              @click.stop="updateChannel(contentChannel.id)"
              >{{ $t('edit', { element: $tc('channelLabel') }) }}</b-button
            >
            <b-button
              v-if="loggedIn && isEditionMode"
              style="align-self: center; cursor: pointer"
              position="is-right"
              type="is-danger is-light"
              icon-left="trash-can-outline"
              class="ml-1 icon-only"
              :class="{ 'expand-hover': !isMobileOrTablet }"
              @click.stop="deleteChannel(contentChannel.id)"
              >{{ $t('delete', { element: $tc('channelLabel') }) }}</b-button
            >
          </template>
        </c-channel-portait>
        <!-- CChannel contents Section -->
        <div class="column is-12 is-channel-section">
          <edition-tabs
            v-if="isEditionMode"
            :content-channel="contentChannel"
          />
          <b-tabs
            v-else
            class="block section-tabs"
            :size="isMobileOrTablet ? '' : 'is-large'"
          >
            <read-only-tabs :content-channel="contentChannel"></read-only-tabs>
          </b-tabs>
        </div>
      </div>
    </section>
    <custom-dialog ref="cdialog" />
  </div>
</template>

<script>
import ReadOnlyTabs from '~/components/ContentChannelTabs/ReadOnlyTabs.vue'
import EditionTabs from '~/components/ContentChannelTabs/EditionTabs.vue'
import CChannelPortait from '~/components/ContentChannelTabs/CChannelPortait.vue'
import utilitiesMixin from '~/mixins/utilitiesMixin'

export default {
  auth: false,
  name: 'ContentChannelView',
  components: {
    ReadOnlyTabs,
    EditionTabs,
    CChannelPortait
  },
  mixins: [utilitiesMixin],
  // eslint-disable-next-line require-await
  async asyncData({ params, $axios, from }) {
    const isEditionMode =
      from.fullPath === '/contentChannel/mine' ||
      from.fullPath === '/contentChannel' ||
      from.fullPath.includes('/contentChannel/new-edit/')
    const contentChannel = await $axios.get(`/ContentChannelroot/` + params.id)
    return { contentChannel: contentChannel.data, isEditionMode }
  },
  data() {
    return {
      isTextExpanded: true,
      contentChannel: {},
      numberSuscribers: 0,
      itemsRecent: [],
      isShareActive: false,
      currentCategories: [],
      showLiveTV: true,
      showLiveRadio: true,
      activeDisLike: false,
      activeLike: false,
      valorationOff: false,
      categoryLoading: false,
      publicationLoading: false,
      disableSubscription: false,
      hideSubscription: false,
      subscribed: false,
      loading: false,
      presentationImgErr: false,
      logoImgErr: false
    }
  },
  computed: {
    publicationUrl() {
      return `/contentchannel/${this.contentChannel.id}/Publication`
    },
    liveTvUrl() {
      return `${this.publicationUrl}?filters=mediaType==1,streamType==0`
    },
    liveRadioUrl() {
      return `${this.publicationUrl}?filters=mediaType==0,streamType==0`
    },
    recentsUrl() {
      return `/`
    },
    hasRecents() {
      return !this.categoryLoading ? this.itemsRecent.length : true
    }
  },
  created() {
    this.customizeHomeStyles()
    this.loadRecents()
  },
  beforeDestroy() {
    document.documentElement.classList.remove('has-white-footer')
  },
  methods: {
    loadRecents() {
      this.categoryLoading = true
      // this.$axios
      //   .get(this.recentsUrl)
      //   .then((response) => {
      //     this.itemsRecent = response.data.results
      //   })
      //   .catch((error) => {
      //     this.$buefy.toast.open({
      //       message: `Error: ${error.data.message}`,
      //       type: 'is-danger'
      //     })
      //   })
      //   .finally(() => (this.categoryLoading = false))
    },
    customizeHomeStyles() {
      document.documentElement.classList.add('has-white-footer')
    },
    sendLike(val) {
      if (!this.valorationOff) {
        if (val) this.contentChannel.likes = this.contentChannel.likes || 0 + 1
        else
          this.contentChannel.dislikes = this.contentChannel.dislikes || 0 + 1
        this.valorationOff = true
      }
    },
    updateChannel(id) {
      this.$store.commit('updateCChannelOnEdition', this.contentChannel)
      this.$router.push(`/contentChannel/new-edit/${id || ''}`)
    },
    deleteChannel(id) {
      this.$refs.cdialog.confirm({
        message: this.$t('confirmMssg'),
        cancelText: this.$t('cancelButton'),
        confirmText: this.$t('deleteButton'),
        type: 'is-danger',
        onConfirm: () => {
          this.$axios
            .delete(`ContentChannelroot/${id}`)
            .then((response) => {
              this.$buefy.toast.open({
                message: this.$t('deleteSuccess'),
                type: 'is-success'
              })
              this.$router.push('/contentChannel/mine')
            })
            .catch((error) => {
              this.$buefy.toast.open({
                message: error.data ? error.data.message : error.message,
                type: 'is-danger'
              })
            })
        }
      })
    },
    goToPublication(id) {
      this.$router.push(`/publication/` + id)
    },
    gotToAddPublication() {
      this.$router.push(`/publication/${this.contentChannel.id}/new-edit/`)
    }
    // getSuscribers() {
    //   this.$axios
    //     .get(`/contentchannel/${this.contentChannel.id}/SubscribedUser`)
    //     .then((response) => {
    //       this.numberSuscribers = response.data.results.length()
    //     })
    //     .catch((error) => {
    //       this.$buefy.toast.open({
    //         message: `Error: ${
    //           error.response.data.status === 404
    //             ? error.response.data.title
    //             : error.response.data.message
    //         }`,
    //         type: 'is-danger'
    //       })
    //     })
    // },
  }
}
</script>
<i18n>
{
  "en": {
    "subscribeNotify": "subscribe notification | subscribe notifications",
    "unsubscribeSuccess": "Subscription canceled",
    "subscribed": "Subscription completed",
    "confirmUnsuscribe": "Do you want to unsubscribe?",
    "subscribers": "No suscribers yet | 1 suscriber | {n} suscribers"
  },
  "es": {
    "subscribeNotify": "notificación de suscripción | notificaciones de suscripción",
    "unsubscribeSuccess": "Suscripción cancelada",
    "subscribed": "Suscripción completada",
    "confirmUnsuscribe": "¿Quiere cancelar su suscripción?",
    "subscribers": "Ningún suscriptor | 1 suscriptor | {n} suscriptores"
  }
}
</i18n>
