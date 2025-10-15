<template>
  <div class="publications-tab">
    <publication-skeleton
      :active="loading"
      :publications-number="skeletonsNumber"
    />
    <div v-if="!editionMode && !loading" class="publications-tab-content">
      <infinite-loading-container
        :component="Item"
        :wrapper="{ class: 'columns is-multiline m-3' }"
        :to-load-size="itemsToLoad"
        :data-url="url"
        :items="items"
        class="has-custom-scroll"
        :max-height="maxHeight"
        :max-width="maxWidth"
        @items-available="(n) => $emit('items-available', n)"
      >
      </infinite-loading-container>
    </div>
    <div v-else-if="!loading">
      <server-table-component
        ref="publication"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="publicationDefs"
      >
        <template #right-extra-header-content>
          <b-tooltip type="is-primary" :label="$t('filter')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="publicationDefs.vbuttons.roundedButtons"
              :outlined="publicationDefs.vbuttons.outlinedButtons"
              icon-left="filter"
              type="is-primary is-light"
              @click="showFilterForm"
            />
          </b-tooltip>
        </template>
        <template #extra-row-buttons="record">
          <b-tooltip type="is-white" :label="$t('goTo')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="true"
              :outlined="false"
              icon-left="arrow-right-top"
              type="is-white"
              @click="goToPublication(record.record.id)"
            />
          </b-tooltip>
        </template>
      </server-table-component>
    </div>
  </div>
</template>

<script>
import {
  DateColumnComponent,
  // ImageColumnComponent,
  MediaVisualizerColumnComponent,
  GenericFiltersMixin
} from 'premium-tesh-ui-lib'

import PublicationSkeleton from '@/components/PublicationSkeleton.vue'
import CardPublication from '~/components/Cards/CardPublication.vue'
import InfiniteLoadingContainer from '~/components/InfiniteLoadingContainer.vue'
import publicationMixin from '~/mixins/publicationMixin'

export default {
  name: 'PublicationsTab',
  components: {
    PublicationSkeleton,
    InfiniteLoadingContainer
  },
  mixins: [publicationMixin, GenericFiltersMixin],
  props: {
    items: {
      type: Array,
      default: () => []
    },
    itemsToLoad: {
      type: Number,
      default: 10
    },
    showTitlesOnSide: {
      type: Boolean,
      default: false
    },
    isLoading: {
      type: Boolean,
      default: false
    },
    customClass: {
      type: [String, Object],
      default: ''
    },
    skeletonsNumber: {
      type: Number,
      default: 6
    },
    editionMode: {
      type: Boolean,
      default: false
    },
    maxHeight: {
      type: String,
      default: undefined
    },
    maxWidth: {
      type: String,
      default: undefined
    },
    url: {
      type: String,
      default: undefined
    },
    contentChannelId: {
      type: String,
      default: undefined
    }
  },
  data() {
    return {
      loading: false,
      publicationDefs: {
        vtable: {
          draggable: false,
          headers: [
            {
              text: this.$t('visualize'),
              value: '',
              align: 'left',
              sortable: false,
              custom: true,
              render: {
                type: MediaVisualizerColumnComponent,
                props: {
                  showDisplayButton: true,
                  fallbackMimeType: 'audio/ogg',
                  locale: this.$i18n.locale,
                  basePath: this.$store.state.APP_BASE_URL
                },
                rendervalue: (v) => {
                  return v
                    ? {
                        title: v.title,
                        media: v.mediaPatch,
                        preview: v.presentationImagePath || undefined
                      }
                    : ''
                }
              }
            },
            {
              text: this.$t('tittleLabel'),
              value: 'title',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('descriptionLabel'),
              value: 'description',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('likesLabel'),
              value: 'likes',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('dislikesLabel'),
              value: 'dislikes',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('visitsLabel'),
              value: 'visitsCount',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('areViewingLabel'),
              value: 'areViewingCount',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('createdBy'),
              value: 'createdBy',
              align: 'left',
              sortable: true,
              custom: true,
              rendervalue: (value) => {
                return value || '---'
              }
            },
            {
              text: this.$t('createDateTime'),
              value: 'createdDate',
              align: 'left',
              sortable: true,
              render: {
                type: DateColumnComponent,
                props: { serverFormat: this.$store.state.SERVER_DATE_FORMAT },
                rendervalue: (value) => {
                  return value || '---'
                }
              }
            },
            {
              text: this.$t('modifiedBy'),
              value: 'modifiedBy',
              align: 'left',
              sortable: true,
              custom: true,
              rendervalue: (value) => {
                return value || '---'
              }
            },
            {
              text: this.$t('modifyDateTime'),
              value: 'modifiedDate',
              align: 'left',
              sortable: true,
              render: {
                type: DateColumnComponent,
                props: { serverFormat: this.$store.state.SERVER_DATE_FORMAT },
                rendervalue: (value) => {
                  return value || '---'
                }
              }
            },
            {
              text: '',
              value: '',
              fixed: true,
              sortable: false,
              cellClass: 'pa-1 is-inline-flex',
              action: true
            }
          ]
        },
        vicon: {
          roundedButtons: true,
          size: 'is-small',
          class: 'table-buttons',
          edit: {
            show: true,
            name: 'pencil',
            type: 'is-primary',
            tooltip: {
              label: this.$t('edit', { element: null }),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('delete', { element: null }),
              type: 'is-primary',
              position: 'is-top'
            }
          }
        },
        vbuttons: {
          roundedButtons: true,
          outlinedButtons: true,
          size: 'is-small',
          class: 'table-buttons',
          buttons: []
        },
        title: this.$tc('publication', 2),
        modalWidth: 600,
        modalTitle: this.$tc('publication'),
        editModalTitle: this.$tc('publication'),
        headerIcon: 'postage-stamp',
        form: {},
        findOneUrl: `/Publication`
      }
    }
  },
  computed: {
    getBasePath() {
      return this.reload
        ? ''
        : this.filters !== ''
        ? `contentchannel/${this.contentChannelId}/Publication?filters=${this.filters}`
        : `contentchannel/${this.contentChannelId}/Publication`
    },
    Item() {
      return {
        type: CardPublication,
        props: {
          class: this.customClass,
          hasItemActions: this.editionMode && this.$auth.loggedIn,
          showTitlesOnSide: this.showTitlesOnSide
        },
        events: {
          edit: (item) => this.$emit('addOrEdit', item),
          delete: (item, index) => this.$emit('delete', item, index)
        }
      }
    }
  },
  watch: {
    isLoading(newVal) {
      this.loading = newVal
    }
  },
  created() {
    this.publicationDefs.form = Object.assign({}, this.PublicationForm)
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Publication",
    "tittleLabel": "Tittle",
    "descriptionLabel": "Description",
    "likesLabel": "Likes",
    "dislikesLabel": "Dislikes",
    "visitsLabel": "Visits",
    "areViewingLabel": "Are Viewing",
    "presentationImageLabel": "Imagen",
    "mediaLabel": "Media",
    "propertiesLabel": "Properties"
  },
  "es": {
    "cardTitle": "Publicación",
    "tittleLabel": "Título",
    "descriptionLabel": "Descripción",
    "likesLabel": "Likes",
    "dislikesLabel": "No le Gusta",
    "visitsLabel": "Visitas",
    "areViewingLabel": "Están Viendo",
    "presentationImageLabel": "Póster",
    "mediaLabel": "Media",
    "propertiesLabel": "Propiedades"
  }
}
</i18n>
