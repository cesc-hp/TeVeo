<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="videoStream"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="videoStreamDefs"
      >
        <template #extra-row-buttons="record">
          <div
            class="columns is-gapless is-mobile"
            style="display: inline-flex"
          >
            <div
              v-for="(button, key) in vrowButtons.buttons"
              :key="key"
              class="column"
            >
              <b-tooltip
                :type="button.tooltip.type"
                :label="button.tooltip.label"
                :position="button.tooltip.position"
              >
                <b-button
                  v-bind="button.props"
                  :class="vrowButtons.class"
                  :rounded="vrowButtons.roundedButtons"
                  :outlined="vrowButtons.outlinedButtons"
                  :icon-left="button.icon"
                  :type="button.type"
                  :size="vrowButtons.size"
                  @click="button.action(record)"
                />
              </b-tooltip>
            </div>
          </div>
        </template>
        <template #right-extra-header-content>
          <b-tooltip type="is-primary" :label="$t('filter')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="true"
              :outlined="true"
              icon-left="filter"
              type="is-primary is-light"
              @click="showFilterForm"
            />
          </b-tooltip>
        </template>
      </server-table-component>
      <b-modal v-model="isModalActive">
        <content-channel
          :is-readonly="true"
          :checkable="true"
          :is-in-modal="true"
          :checked-rows="cChannelsChacked"
          @channels-to-share="shareVideoStream"
        />
      </b-modal>
    </section>
  </div>
</template>

<script>
import {
  DateColumnComponent,
  AdvancedFilterComponent,
  TextComponent,
  SwitchComponent,
  TextAreaComponent,
  LargeTextColumnComponent,
  MediaVisualizerColumnComponent,
  BoolToTextColumnComponent,
  // MultipleButtonsColumnComponent,
  DynamicForm,
  GenericFiltersMixin,
  TYPE_TEXT,
  TYPE_FULLDATETIME,
  TYPE_NUMBER,
  RadioPicker
} from 'premium-tesh-ui-lib'

import DateFilterMixin from '@/mixins/dateFilterMixin'
import ContentChannel from '~/pages/contentChannel/index.vue'
import contentChannelMixin from '~/mixins/contentChannelMixin'
import streamedContentsMixin from '~/mixins/streamedContentsMixin'

export default {
  name: 'VideoStream',
  components: { ContentChannel },
  mixins: [
    DateFilterMixin,
    contentChannelMixin,
    GenericFiltersMixin,
    streamedContentsMixin
  ],
  middleware: 'guest',
  meta: { requiresAdmin: true },
  data() {
    return {
      isModalActive: false,
      filtersDefsCChannel: {
        title: this.$tc('contentChannelLabel', 1),
        form: {}
      },
      resultsDefs: {
        title: this.$tc('contentChannelLabel', 1),
        headerIcon: 'television-classic',
        vtable: {
          headers: []
        }
      },
      videoStreamDefs: {
        vtable: {
          draggable: false,
          headers: [
            {
              text: this.$t('nameLabel'),
              value: 'title',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('descriptionLabel'),
              value: 'description',
              align: 'left',
              sortable: true,
              render: {
                type: LargeTextColumnComponent,
                props: {
                  showDisplayButton: true,
                  content: this.$t('descriptionLabel'),
                  locale: this.$i18n.locale,
                  textLenght: 30,
                  tooltipPosition: 'is-top'
                }
              }
            },
            {
              text: this.$t('visualize'),
              value: 'sourcePath',
              align: 'left',
              sortable: false,
              custom: true,
              render: {
                type: MediaVisualizerColumnComponent,
                props: {
                  showDisplayButton: true,
                  mediaMimeType: 'application/x-mpegurl',
                  locale: this.$i18n.locale
                },
                rendervalue: (v) => {
                  return v
                    ? {
                        title: v.title,
                        media: v.sourcePath,
                        preview: v.thumbnail || undefined
                      }
                    : ''
                }
              }
            },
            {
              text: this.$t('isActiveLabel'),
              value: 'isActive',
              align: 'left',
              sortable: true,
              render: {
                type: BoolToTextColumnComponent,
                props: {
                  trueText: this.$t('trueText'),
                  falseText: this.$t('falseText')
                }
              }
            },
            {
              text: this.$t('incomingStream'),
              value: 'incomingStreamName',
              align: 'left',
              sortable: true,
              rendervalue: (v) => {
                return v || '---'
              }
            },
            {
              text: this.$t('aspectRatioLabel'),
              value: 'aspectRatio',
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
              text: this.$t('actions'),
              value: '',
              fixed: true,
              sortable: false,
              cellClass: this.$mq === 'mobile' ? 'is-flex' : 'is-inline-flex',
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
              label: this.$t('edit', { element: this.$tc('videoStreamLabel') }),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('delete', {
                element: this.$tc('videoStreamLabel')
              }),
              type: 'is-danger',
              position: 'is-top'
            }
          }
        },
        title: this.$t('cardTitle'),
        modalTitle: this.$t('cardTitle'),
        editModalTitle: this.$t('cardTitle'),
        headerIcon: 'video-box',
        form: {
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
      },
      vrowButtons: {
        roundedButtons: true,
        outlinedButtons: false,
        size: 'is-small',
        class: 'table-buttons',
        buttons: [
          {
            show: true,
            type: 'is-info',
            icon: 'share',
            tooltip: {
              label: this.$t('share'),
              type: 'is-info',
              position: 'is-top'
            },
            action: (record) => {
              this.videoSelected = record.record
              this.prepareToShare(this.videoSelected)
            }
          },
          {
            show: true,
            icon: 'vector-combine',
            type: 'is-white',
            tooltip: {
              label: this.$t('associate', {
                element: this.$tc('incomingStreamLabel')
              }),
              type: 'is-white',
              position: 'is-left'
            },
            action: (record) => {
              this.associatetoIncomingStream(record.record)
            }
          }
        ]
      },
      filterForm: {
        VideotreamFilter: {
          title: this.$t('cardTitle'),
          icon: 'television-classic',
          form: {
            Title: {
              fieldType: TYPE_TEXT,
              label: this.$t('titleLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('tittleLabel').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            Description: {
              fieldType: TYPE_TEXT,
              label: this.$t('descriptionLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('descriptionLabel').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            IsActive: {
              type: RadioPicker,
              default: null,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('isActiveLabel'),
                options: {
                  true: this.$t('trueText'),
                  false: this.$t('falseText'),
                  null: this.$t('anyLabel')
                },
                customClass: 'group-is-block'
              },
              save: (v) => {
                return v !== 'null' ? v : null
              }
            }
          }
        },
        PropertiesFilter: {
          title: this.$t('propertiesLabel'),
          icon: 'newspaper-variant-outline',
          form: {
            AspectRatio: {
              fieldType: TYPE_NUMBER,
              default: 0,
              label: this.$t('aspectRatioLabel'),
              operators: ['==', '<', '>'],
              activeOperator: '=='
            }
          }
        },
        UsersFilter: {
          title: this.$t('users'),
          icon: 'account-group',
          form: {
            CreatedBy: {
              fieldType: TYPE_TEXT,
              label: this.$t('createdBy'),
              placeholder: this.$t('placeholder', {
                key: this.$t('createdBy').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            ModifiedBy: {
              fieldType: TYPE_TEXT,
              label: this.$t('modifiedBy'),
              placeholder: this.$t('placeholder', {
                key: this.$t('modifiedBy').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            }
          }
        },
        DatesFilter: {
          title: this.$tc('date', 2),
          icon: 'calendar',
          form: {
            CreatedDate: {
              fieldType: TYPE_FULLDATETIME,
              label: this.$t('createDateTime'),
              placeholder: this.$t('placeholder', {
                key: this.$t('createDateTime').toLowerCase()
              }),
              value: null
            },
            ModifiedDate: {
              fieldType: TYPE_FULLDATETIME,
              label: this.$t('modifyDateTime'),
              placeholder: this.$t('placeholder', {
                key: this.$t('modifyDateTime').toLowerCase()
              }),
              value: null
            }
          }
        }
      },
      filters: '',
      filtersConstants: {
        Title: 'title',
        Source: 'source',
        Twitter: 'twitter',
        Facebook: 'facebook',
        AspectRatio: 'aspectRatio',
        IsActive: 'isActive',
        CreatedDate: 'createdDate',
        ModifiedDate: 'modifiedDate'
      },
      cChannelsChacked: [],
      videoSelected: null
    }
  },
  head() {
    return {
      title: this.$config.appName
    }
  },
  computed: {
    titleStack() {
      return ['Admin', 'Tables']
    },
    getBasePath() {
      return this.filters !== ''
        ? `/Videostream?filters=${this.filters}`
        : `/Videostream`
    }
  },
  created() {
    this.filtersDefsCChannel.form = Object.assign({}, this.FilterFormCChannel)
    this.resultsDefs.vtable.headers = Object.assign({}, this.HeadersCChannel)
  },
  methods: {
    showFilterForm() {
      this.$buefy.modal.open({
        parent: this,
        component: AdvancedFilterComponent,
        props: {
          form: this.filterForm,
          isInModal: true,
          filterType: 'events',
          stickyInside: true,
          locale: this.$i18n.locale,
          cardTitle: this.$t('filter'),
          enableAdvancedSearch: false,
          modalWidth: 900
        },
        events: {
          'filters-updated': this.updateFilters,
          'count-results': (q) => this.countResults(q, this.getBasePath),
          'clear-filters': this.resetForm,
          'filters-count': (v) => (this.filtersCount = v)
        },
        hasModalCard: true,
        destroyOnHide: true,
        trapFocus: true
      })
    },
    updateFilters(queries) {
      this.queries = { ...this.queries, ...queries }
      this.filters = this.generateUrlFilters()
    },
    async countResults(queries, filterType) {
      this.queries = { ...this.queries, ...queries }
      this.filters = this.generateUrlFilters()
      try {
        const url = `${this.getBasePath}`
        const response = await this.$axios.get(url)
        if (response.data) this.$nuxt.$emit('results-count')
      } catch (error) {
        this.$nuxt.$emit('results-count', null)
        this.$buefy.snackbar.open({
          message: 'Error: ' + error,
          queue: false
        })
      }
    },
    generateUrlFilters() {
      const array = []
      let str = ''

      // Spread date filters from normal ones
      const dateQueries = {}
      dateQueries.CreatedDate = { ...this.queries.CreatedDate }
      dateQueries.ModifiedDate = { ...this.queries.ModifiedDate }
      delete this.queries.CreatedDate
      delete this.queries.ModifiedDate

      // Generate standar filters
      str = this.urlFilters(this.queries, this.filtersConstants, 'text')
      array.push(str)

      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'CreatedDate',
          'CreatedDate',
          dateQueries,
          this.filtersConstants
        )
      )

      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'ModifiedDate',
          'ModifiedDate',
          dateQueries,
          this.filtersConstants
        )
      )
      return array.join(',')
    },
    resetForm() {
      this.filters = ''
    },
    prepareToShare(videoStream) {
      this.$axios
        .get(`ContentChannelMedia?Filters=mediaId==${videoStream.id}`)
        .then((response) => {
          if (response.data.results && response.data.results.length)
            this.cChannelsChacked = response.data.results.map(function (
              channel
            ) {
              return channel.contentChannelId
            })
          this.isModalActive = true
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: this.$t('genericError', { error }),
            type: 'is-danger'
          })
        })
    },
    shareVideoStream(channelList) {
      this.isModalActive = false
      const channelsId = channelList.map(function (channel) {
        return channel.id
      })

      this.$axios
        .post('ContentChannelMedia/ContentChannelsToMedia', {
          contentChannelId: channelsId,
          mediaEntityId: this.videoSelected.id
        })
        .then((response) => {
          this.$buefy.toast.open({
            message: this.$t('shareSuccess'),
            type: 'is-success'
          })
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: this.$t('genericError', { error }),
            type: 'is-danger'
          })
        })
    },
    associatetoIncomingStream(data = null) {
      this.incomingStreamAssociationForm.videoStreamId.value = data.id || ''

      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: this.incomingStreamAssociationForm,
          cardTitle: this.$tc('videoStreamLabel', 1),
          cardSubtitle: this.$t('associate', {
            element: this.$tc('incomingStreamLabel')
          }),
          preventSubmit: false,
          submitUrl: 'Videostream/IncomingStream',
          editionMode: false,
          isInModal: true,
          locale: this.$i18n.locale
        },
        events: {
          'form-saved': (values) => {
            this.$buefy.toast.open({
              message: this.$t('associateSuccess'),
              type: 'is-success'
            })
          }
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
    "cardTitle": "Video Stream",
    "titleLabel": "Title",
    "descriptionLabel": "Description",
    "posterSdLabel": "Poster Sd",
    "posterHdLabel": "Poster Hd",
    "routeLabel": "Ruta",
    "sourceLabel": "Source",
    "aspectRatioLabel": "Aspect Ratio",
    "isActiveLabel": "Active",
    "twitterLabel": "Twitter",
    "facebookLabel": "Facebook",
    "userLabel": "User",
    "propertiesLabel": "Properties",
    "sendSahre": "You want to share this video with ",
    "thechannel": "the channel: | the channels: ",
    "associateSuccess": "Associated OK",
    "incomingStream": "Associated Incoming Stream"
  },
  "es": {
    "cardTitle": "Flujo de Video",
    "titleLabel": "Título",
    "descriptionLabel": "Descripción",
    "posterSdLabel": "Poster Sd",
    "posterHdLabel": "Poster Hd",
    "routeLabel": "Ruta",
    "sourceLabel": "Fuente",
    "aspectRatioLabel": "Relación de Aspecto",
    "isActiveLabel": "Activo",
    "twitterLabel": "Twitter",
    "facebookLabel": "Facebook",
    "userLabel": "Usuario",
    "propertiesLabel": "Propiedades",
    "sendSahre": "Seguro quiere compartir el video {key} con ",
    "thechannel": "el canal: | los canales: ",
    "associateSuccess": "Asociado OK",
    "incomingStream": "Flujo de Entrada Asociado"
  }
}
</i18n>
