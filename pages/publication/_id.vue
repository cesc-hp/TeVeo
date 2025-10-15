<template>
  <div style="height: 100%">
    <section class="section is-main-section publication-view backimg">
      <div class="columns is-multiline is-flex">
        <div class="column" :class="{ 'is-8': related === 0 }">
          <VideoPlayer
            class="video-player"
            :poster="getImageURL(publication.presentationImagePath)"
            :media="publication.mediaPatch"
            :locale="$i18n.locale"
            :mime-type="
              publication.mediaType === 0
                ? 'audio/ogg'
                : 'application/x-mpegURL'
            "
            :liveui="isLive"
            @pause="checkHeartbeat"
          />
          <div class="columns m-0">
            <div class="column p-0 mb-1 is-10">
              <span style="display: inline-flex; align-items: center">
                <span class="title has-text-light is-3 p-1 m-0 mr-1">
                  {{ publication.title }}
                </span>
                <span
                  v-show="isLive"
                  style="text-align: center; white-space: nowrap"
                >
                  <b-icon icon="broadcast" type="is-white" class="pt-3" />
                  <p class="has-text-light">{{ $t('live') }}</p>
                </span>
              </span>
              <p class="subtitle has-text-light is-5">
                {{ publication.description }}
              </p>
            </div>
          </div>
          <hr class="custom-white-bkg my-3" />
          <!-- Divider with actions and views -->
          <div class="columns is-mobile mb-0">
            <div class="column is-4" style="align-self: center">
              <b-icon
                type="is-white"
                :icon="
                  publication.visitsCount ? 'eye-outline' : 'eye-off-outline'
                "
                size="is-small"
                class="ml-3"
              >
              </b-icon>
              <b-tooltip
                v-if="!isLive"
                :label="publicatedAt"
                type="is-dark"
                class="is-text-white"
              >
                {{ viewInfo }} - {{ lastView }}
              </b-tooltip>
              <b-tooltip
                v-else
                :label="publicatedAt"
                type="is-dark"
                class="is-text-white"
              >
                {{ viewInfo }}
              </b-tooltip>
            </div>
            <!-- Actions about Publication -->
            <div
              class="column is-8"
              :style="isMobileOrTablet && 'display: contents'"
            >
              <div class="buttons is-pulled-right px-2">
                <b-tooltip :label="$t('likeLabel')" position="is-top">
                  <b-button
                    type="is-ghost"
                    :icon-left="activeLike ? 'thumb-up' : 'thumb-up-outline'"
                    :style="!loggedIn ? 'cursor: default' : ''"
                    @click="sendLike(true)"
                  >
                    {{ publication.likes || 0 }}
                  </b-button>
                </b-tooltip>
                <b-tooltip :label="$t('dislikeLabel')" position="is-top">
                  <b-button
                    type="is-ghost"
                    :icon-left="
                      activeDisLike ? 'thumb-down' : 'thumb-down-outline'
                    "
                    :style="!loggedIn ? 'cursor: default' : ''"
                    @click="sendLike(false)"
                  >
                    {{ publication.dislikes || 0 }}
                  </b-button>
                </b-tooltip>
                <b-button
                  v-show="!isShareActive"
                  type="is-ghost"
                  icon-left="share"
                  @click="isShareActive = true"
                >
                  {{ $t('share') }}
                </b-button>
                <!-- Share Modal -->
                <b-modal
                  :active="isShareActive"
                  has-modal-card
                  trap-focus
                  aria-role="dialog"
                  aria-modal
                >
                  <card-component
                    :title="publication.title"
                    :subtitle="$t('share')"
                    title-class="is-size-4"
                    :is-in-modal="true"
                    @modalClose="isShareActive = false"
                  >
                    <div class="columns is-multiline is-paddingless">
                      <share-component
                        :url="'https://teveo.premiumtesh.nat.cu' + $route.path"
                        :title="publication.title"
                        :description="publication.description"
                      />
                    </div>
                    <template #footer>
                      <b-field class="column p-0" grouped position="is-right">
                        <div class="control">
                          <b-button
                            type="is-light is-primary"
                            @click="isShareActive = false"
                          >
                            <b-icon icon="close" size="is-small" />
                            <span>{{ $t('closeButton') }}</span>
                          </b-button>
                        </div>
                      </b-field>
                    </template>
                  </card-component>
                </b-modal>
              </div>
            </div>
          </div>
          <hr class="custom-white-bkg mt-1 mb-0" />
          <section class="channel-view">
            <c-channel-portait
              :show-suscribe-button="loggedIn"
              :content-channel="cchannel"
              class="column is-paddingless"
            />
          </section>
        </div>
        <!-- Other Publications -->
        <div
          class="
            column
            is-4-fullhd is-4-desktop is-12-mobile is-12-tablet
            section-right-scrollable
          "
        >
          <infinite-loading-container
            v-if="related > 0"
            :component="Item"
            :wrapper="{
              class: {
                'columns is-multiline m-3': true
              }
            }"
            :to-load-size="5"
            :data-url="publicationsRelatedUrl"
            class="has-custom-scroll"
            :max-height="$mq === 'mobile' ? '30rem' : '50rem'"
            @items-available="(n) => (related = n)"
          />
          <infinite-loading-container
            v-if="!related"
            :component="Item"
            :wrapper="{
              class: {
                'columns is-multiline m-3': true
              }
            }"
            :to-load-size="5"
            :data-url="publicationsRecomendedUrl"
            class="has-custom-scroll"
            :max-height="$mq === 'mobile' ? '30rem' : '50rem'"
            @items-available="(n) => (recomended = n)"
          />
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { VideoPlayer } from 'premium-tesh-ui-lib'
import dayjs from 'dayjs'
import CardPublication from '~/components/Cards/CardPublication.vue'
import InfiniteLoadingContainer from '~/components/InfiniteLoadingContainer.vue'
import CChannelPortait from '~/components/ContentChannelTabs/CChannelPortait.vue'
import ShareComponent from '~/components/ShareComponent.vue'
import utilitiesMixin from '~/mixins/utilitiesMixin'

require('dayjs/locale/es')
const relativeTime = require('dayjs/plugin/relativeTime')
// const duration = require('dayjs/plugin/duration')
// dayjs.extend(duration)
dayjs.extend(relativeTime)

export default {
  auth: false,
  name: 'PublicationView',
  components: {
    VideoPlayer,
    CChannelPortait,
    InfiniteLoadingContainer,
    ShareComponent
  },
  mixins: [utilitiesMixin],
  // eslint-disable-next-line require-await
  async asyncData({ params, $axios, $router }) {
    let cchannel = null
    let publication = {}
    await $axios
      .get(`/Publication/` + params.id)
      .then(async (response) => {
        publication = response.data
        cchannel = await $axios.get(
          `/ContentChannelroot/` + response.data.contentChannelId
        )
      })
      .catch(() => {
        $router.go(-1)
      })
    return {
      publication,
      contentChannelId: params.contentChannelId,
      cchannel: cchannel.data
    }
  },
  data() {
    return {
      height: 0,
      currentCategories: [],
      isShareActive: false,
      activeDisLike: false,
      activeLike: false,
      valorationOff: false,
      related: 1,
      recomended: 1
    }
  },
  head() {
    return {
      title: this.isLive ? `TeVeo — ${this.$t('live')}` : 'TeVeo'
    }
  },
  computed: {
    publicationsRelatedUrl() {
      return `/Publication/?filters=categoryId==${this.getPublicationCategories().join(
        '|'
      )},id!=${this.publication.id}`
    },
    publicationsRecomendedUrl() {
      return `/RecomendationSystem`
    },
    Item() {
      return {
        type: CardPublication,
        props: {
          hasItemActions: false,
          // showTitlesOnSide: !this.isMobileOrTablet,
          itemPropNames: {
            image: 'presentationImagePath',
            subtitle: 'description'
          },
          class: this.customClass
        }
      }
    },
    customClass() {
      return {
        'column is-12 is-text-white': this.$mq === 'mobile',
        'column is-6 is-text-white': this.$mq === 'tablet',
        'column is-12 mb-0 is-text-white': this.isDesktop || this.isFullHD
      }
    },
    isLive() {
      return this.publication.streamType === 0
    },
    viewInfo() {
      return this.publication.areViewingCount > 0
        ? this.publication.areViewingCount > 1
          ? this.$tc('viewing', this.publication.areViewingCount, {
              n: this.publication.areViewingCount
            })
          : this.$tc('viewing', this.publication.areViewingCount)
        : this.publication.reproductionsCount > 1
        ? this.$tc('viewed', this.publication.reproductionsCount, {
            n: this.publication.reproductionsCount
          })
        : this.$tc('viewed', this.publication.reproductionsCount)
    },
    lastView() {
      return dayjs(this.publication.createdDate).fromNow()
    },
    publicatedAt() {
      return this.$t('publicated', {
        date: dayjs(this.publication.createdDate).format('D MMMM YYYY H:m:s a')
      })
    }
  },
  created() {
    this.customizeHomeStyles()
  },
  beforeDestroy() {
    document.documentElement.classList.remove('has-white-footer')
  },
  methods: {
    customizeHomeStyles() {
      document.documentElement.classList.add('has-white-footer')
    },
    sendLike(val) {
      if (!this.valorationOff && this.loggedIn) {
        this.valorationOff = true
        this.$axios
          .post('UserLike', {
            like: val,
            publicationId: this.publication.id
          })
          .then((response) => {
            // eslint-disable-next-line no-console
            console.log(response)
          })
          .catch((err) => {
            // eslint-disable-next-line no-console
            console.error(err.message)
          })
          .finally(() => {
            if (val) this.publication.likes = this.publication.likes || 0 + 1
            else this.publication.dislikes = this.publication.dislikes || 0 + 1
            this.activeLike = val
            this.activeDisLike = !val
          })
      }
    },
    goToChannel(id) {
      // this.$router.push('/contentChannel/' + id)
    },
    updatePublication() {
      this.$router.push(
        `/publication/` +
          this.publication.contentChannelId +
          `/new-edit/${this.publication.id || ''}`
      )
    },
    getPublicationCategories() {
      const list = []
      if (this.publication && this.publication.categories) {
        this.publication.categories.forEach((element) => {
          if (element.contentChannelCategoryId)
            list.push(element.contentChannelCategoryId)
        })
      }
      return list
    },
    checkHeartbeat(playerData) {
      // eslint-disable-next-line no-console
      console.log('Player Info: ', playerData.cache_)
    }
  }
}
</script>
<i18n>
{
  "en": {
    "visits": "Visits",
    "share": "Share",
    "comments": "Comments",
    "cancel": "Cancel",
    "comment": "Comment",
    "recentPosts": "Most Recent Posts",
    "data": "Data",
    "paramLabel": "Param",
    "addElement": "Add template",
    "editElement": "Edit template",
    "deleteElement": "Delete template",
    "colorLabel": "Element Color",
    "codeLabel": "Element Code",
    "viewsCount": "Views",
    "likeLabel": "Like",
    "dislikeLabel": "Dislike",
    "viewing": "Nobody es viewing | 1 is viewing | {n} are viewing",
    "viewed": "Not seen yet | 1 view | {n} views",
    "lastView": "a {t} ago | {n} {t} ago",
    "publicated": "Publicated at {date}"
  },
  "es": {
    "visits": "Visitas",
    "share": "Compartir",
    "comments": "Comentarios",
    "cancel": "Cancelar",
    "comment": "Comentar",
    "recentPosts": "Publicaciones Recientes",
    "data": "Datos",
    "paramLabel": "Parámetro",
    "addElement": "Insertar plantilla",
    "editElement": "Editar plantilla",
    "deleteElement": "Eliminar plantilla",
    "colorLabel": "Color del Elemento",
    "codeLabel": "Código del Elemento",
    "viewsCount": "Visto por",
    "likeLabel": "Me gusta",
    "dislikeLabel": "No me gusta",
    "viewing": "Nadie está viendo | 1 está viendo | {n} están viendo",
    "viewed": "Ninguna vista | 1 vista | {n} vistas",
    "lastView": "hace 1 {t} | hace {n} {t}",
    "publicated": "Publicado el {date}"
  }
}
</i18n>
