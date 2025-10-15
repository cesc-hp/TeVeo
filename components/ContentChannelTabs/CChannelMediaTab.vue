<template>
  <div class="channel-media-tab">
    <publication-skeleton
      :active="loading"
      :publications-number="skeletonsNumber"
    />
    <div v-if="!editionMode && !loading" class="channel-media-tab-content">
      <infinite-loading-container
        :component="Item"
        :wrapper="{ class: 'columns is-flex is-multiline m-3' }"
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
        ref="cChannelMedia"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="multimediaDefs"
        @available-records="(n) => $emit('items-available', n)"
      >
        <template #extra-header-buttons>
          <b-tooltip
            type="is-info"
            :label="$t('add', { element: '' })"
            size="is-small"
          >
            <b-button
              class="table-buttons"
              :rounded="multimediaDefs.vbuttons.roundedButtons"
              :outlined="multimediaDefs.vbuttons.outlinedButtons"
              icon-left="plus"
              type="is-info"
              @click="showAddForm"
            />
          </b-tooltip>
        </template>
        <template #right-extra-header-content>
          <b-tooltip type="is-primary" :label="$t('filter')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="multimediaDefs.vbuttons.roundedButtons"
              :outlined="multimediaDefs.vbuttons.outlinedButtons"
              icon-left="filter"
              type="is-primary is-light"
              @click="showFilterForm"
            />
          </b-tooltip>
        </template>
        <template #extra-row-buttons="record">
          <b-tooltip
            type="is-white"
            :label="$t('associationLabel')"
            size="is-small"
          >
            <b-button
              class="table-buttons"
              :rounded="true"
              :outlined="false"
              icon-left="vector-combine"
              type="is-white"
              @click="$emit('associate', record.record)"
            />
          </b-tooltip>
          <b-tooltip type="is-info" :label="$t('share')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="true"
              :outlined="false"
              icon-left="share"
              type="is-info"
              @click="$emit('share', record.record)"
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
  GenericFiltersMixin,
  MediaVisualizerColumnComponent,
  TextComponent,
  TextAreaComponent,
  SwitchComponent,
  DynamicForm
} from 'premium-tesh-ui-lib'

import PublicationSkeleton from '@/components/PublicationSkeleton.vue'
import CardPublication from '~/components/Cards/CardPublication.vue'
import InfiniteLoadingContainer from '~/components/InfiniteLoadingContainer.vue'
import UppyFileUploader from '~/components/Inputs/UppyFileUploader.vue'
import multimediaMixin from '~/mixins/multimediaMixin'

export default {
  name: 'CChannelMediaTab',
  components: {
    PublicationSkeleton,
    InfiniteLoadingContainer
  },
  mixins: [multimediaMixin, GenericFiltersMixin],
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
    },
    myfilters: {
      type: String,
      default: ''
    },
    titleLabel: {
      type: String,
      default: ''
    },
    iconHeader: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      loading: false,
      Item: {
        type: CardPublication,
        props: {
          customClass: this.customClass,
          hasItemActions: this.editionMode && this.$auth.loggedIn,
          showTitlesOnSide: this.showTitlesOnSide,
          itemPropNames: {
            image: 'presentationImagePath',
            subtitle: 'description'
          },
          class: 'mb-3'
        },
        events: {
          edit: (item) => this.$emit('addOrEdit', item),
          delete: (item, index) => this.$emit('delete', item, index)
        }
      },
      multimediaDefs: {
        vtable: {
          draggable: false,
          headers: [
            {
              text: this.$t('tittleLabel'),
              value: 'mediaTitle',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('visualize'),
              value: 'mediaSourcePath',
              align: 'left',
              sortable: false,
              custom: true,
              render: {
                type: MediaVisualizerColumnComponent,
                props: {
                  showDisplayButton: true,
                  mediaMimeType: 'application/x-mpegurl',
                  locale: this.$i18n.locale,
                  basePath: this.$store.state.APP_BASE_URL
                },
                rendervalue: (v) => {
                  return v
                    ? {
                        title: v.mediaTitle,
                        media: v.mediaSourcePath,
                        preview: v.thumbnail || undefined
                      }
                    : ''
                }
              }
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
        vbtn: {
          create: {
            show: false
          }
        },
        vicon: {
          roundedButtons: true,
          size: 'is-small',
          class: 'table-buttons',
          edit: {
            show: false
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('delete', { element: '' }),
              type: 'is-danger',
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
        title: this.titleLabel,
        modalWidth: 600,
        headerIcon: this.iconHeader,
        form: {},
        deleteUrl: `contentchannel/${this.contentChannelId}/ContentChannelMedia`
      },
      StreamedMediaForm: {
        id: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        title: {
          type: TextComponent,
          value: '',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('nameLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('nameLabel').toLowerCase()
            })
          }
        },
        description: {
          type: TextAreaComponent,
          value: '',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('descriptionLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('descriptionLabel').toLowerCase()
            })
          }
        },
        sourcePath: {
          type: TextComponent,
          value: '',
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            label: this.$t('sourceLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('sourceLabel').toLowerCase()
            })
          }
        },
        aspectRatio: {
          default: 1,
          type: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        isActive: {
          type: SwitchComponent,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            isRequired: false,
            label: this.$t('isActiveLabel'),
            trueObject: {
              value: true,
              label: '',
              tooltip: this.$t('isActiveLabel')
            },
            falseObject: {
              value: false,
              tooltip: this.$t('isActiveLabel')
            }
          },
          save: (v) => {
            if (v === true) {
              return true
            } else {
              return false
            }
          }
        }
      }
    }
  },
  computed: {
    getBasePath() {
      return this.reload
        ? ''
        : this.filters !== ''
        ? `contentchannel/${this.contentChannelId}/ContentChannelMedia?filters=${this.myfilters},${this.filters}`
        : `contentchannel/${this.contentChannelId}/ContentChannelMedia?filters=${this.myfilters}`
    },
    currentMimeType() {
      return this.myfilters
        ? this.myfilters.includes('mediaType==0')
          ? 'audio/*'
          : this.myfilters.includes('mediaType==1')
          ? 'video/*'
          : 'image/*'
        : ''
    },
    isStreamedContent() {
      return this.myfilters && this.myfilters.includes('streamType==0')
    },
    MediaForm() {
      return {
        media: {
          type: UppyFileUploader,
          default: '',
          'field-wrapper': { class: 'is-12' },
          'field-input': {
            isRequired: true,
            label: this.$t('mediasLabel'),
            placeholder: this.$t('placeholder', {
              key: this.$t('mediasLabel').toLowerCase()
            }),
            showClearIcon: false,
            allowedFileTypes: [this.currentMimeType],
            tusEndpoint: '/files',
            metaFieldsForm: {
              Name: {
                type: TextComponent,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('nameLabel'),
                  showClearIcon: true
                },
                operators: ['==', '@=*'],
                activeOperator: '=='
              },
              Description: {
                type: TextComponent,
                'field-wrapper': { class: 'is-12' },
                'field-input': {
                  isRequired: false,
                  label: this.$t('descriptionLabel'),
                  showClearIcon: true
                },
                operators: ['==', '@=*'],
                activeOperator: '=='
              }
            },
            readonlyMode: false,
            tooltipSave: this.$t('tooltipSaveMedia'),
            maxNumberOfFiles: 1
          },
          save: (v) => {
            if (v) {
              this.MediaForm.aspectRatio.value = v.Ratio
              this.MediaForm.resolution.value = v.Resolution
              this.MediaForm.duration.value = v.Duration
              this.MediaForm.sourcePath.value = v.DisplayPath
              this.MediaForm.mediaType.value = v.MediaType
              this.MediaForm.mediaTitle.value = v.Name
              this.MediaForm.mediaDescription.value = v.Description
            }
            return v.Name || v
          }
        },
        mediaTitle: {
          type: null,
          'field-wrapper': { style: 'display: none' },
          value: ''
        },
        sourcePath: {
          type: null,
          value: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        duration: {
          type: null,
          value: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        aspectRatio: {
          type: null,
          value: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        resolution: {
          type: null,
          value: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        mediaType: {
          type: null,
          value: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        },
        mediaDescription: {
          type: null,
          value: null,
          'field-wrapper': { style: 'display: none' },
          'field-input': {
            isRequired: false
          }
        }
      }
    }
  },
  watch: {
    isLoading(newVal) {
      this.loading = newVal
    },
    customClass(newVal) {
      this.Item.props.customClass = newVal
    }
  },
  methods: {
    showAddForm() {
      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.isStreamedContent
            ? this.StreamedMediaForm
            : this.MediaForm,
          cardTitle: this.titleLabel,
          cardSubtitle: this.$t('add', { element: null }),
          submitUrl: this.isStreamedContent
            ? this.myfilters.includes('mediaType==0')
              ? 'Audiostream'
              : 'Videostream'
            : `contentchannel/${this.contentChannelId}/ContentChannelMedia`,
          preventSubmit: false,
          isInModal: true,
          cardWidth: 700,
          locale: this.$i18n.locale
          // vbtn: !this.isStreamedContent
          //   ? {
          //       save: {
          //         show: false
          //       }
          //     }
          //   : {}
        },
        events: {
          'form-saved': (values) => {}
        },
        hasModalCard: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    }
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
    "propertiesLabel": "Properties",
    "sourceLabel": "Source",
    "isActiveLabel": "Active"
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
    "propertiesLabel": "Propiedades",
    "sourceLabel": "Fuente",
    "isActiveLabel": "Activo"
  }
}
</i18n>
