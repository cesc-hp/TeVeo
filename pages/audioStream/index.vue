<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="audioStream"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="audioStreamDefs"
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
                  icon-left="share"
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
              :rounded="audioStreamDefs.vbuttons.roundedButtons"
              :outlined="audioStreamDefs.vbuttons.outlinedButtons"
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
          @channels-to-share="shareAudioStream"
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
  TextAreaComponent,
  SwitchComponent,
  LargeTextColumnComponent,
  MediaVisualizerColumnComponent,
  BoolToTextColumnComponent,
  GenericFiltersMixin,
  TYPE_TEXT,
  TYPE_FULLDATETIME,
  RadioPicker
} from 'premium-tesh-ui-lib'
import ContentChannel from '~/pages/contentChannel/index.vue'

export default {
  name: 'AudioStream',
  components: { ContentChannel },
  mixins: [GenericFiltersMixin],
  middleware: 'guest',
  meta: {
    requiresAdmin: true
  },
  data() {
    return {
      isModalActive: false,
      audioStreamDefs: {
        vtable: {
          draggable: false,
          headers: [
            {
              text: this.$t('titleLabel'),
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
                  textLenght: 30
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
                  mediaMimeType: 'audio/ogg',
                  locale: this.$i18n.locale
                },
                rendervalue: (v) => {
                  return v
                    ? {
                        title: v.title,
                        media: v.sourcePath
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
              label: this.$t('editAudio'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteAudio'),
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
        title: this.$t('cardTitle'),
        modalTitle: this.$t('cardTitle'),
        editModalTitle: this.$t('cardTitle'),
        headerIcon: 'music-box-outline',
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
              label: this.$t('titleLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('titleLabel').toLowerCase()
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
            tooltip: {
              label: this.$t('share'),
              type: 'is-info',
              position: 'is-top'
            },
            action: (record) => {
              this.audioSelect = record
              this.isModalActive = true
            }
          }
        ]
      },
      filterForm: {
        AudioStreamFilter: {
          title: this.$t('cardTitle'),
          icon: 'television-classic',
          fields: {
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
        // PropertiesFilter: {
        //   title: this.$t('propertiesLabel'),
        //   icon: 'newspaper-variant-outline',
        //   form: {
        //     AspectRatio: {
        //       fieldType: TYPE_NUMBER,
        //       default: 0,
        //       label: this.$t('aspectRatioLabel'),
        //       operators: ['==', '>', '<'],
        //       activeOperator: '=='
        //     }
        //   }
        // },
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
        Description: 'description',
        Source: 'source',
        Twitter: 'twitter',
        Facebook: 'facebook',
        IsActive: 'isActive',
        CreatedDate: 'createdDate',
        ModifiedDate: 'modifiedDate'
      },
      cChannelSelected: null,
      audioSelect: false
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
        ? `/Audiostream?filters=${this.filters}`
        : `/Audiostream`
    }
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
    shareAudioStream(channelList) {
      this.isModalActive = false
      const channelsId = channelList.map(function (channel) {
        return channel.id
      })
      // const channelsName = channelList.map(function (channel) {
      //   return ' ' + channel.name
      // })
      this.$axios
        .post('ContentChannelMedia/ContentChannelsToMedia', {
          contentChannelId: channelsId,
          mediaEntityId: this.audioSelect.record.id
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
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Audio Stream",
    "titleLabel": "Title",
    "descriptionLabel": "Description",
    "posterSdLabel": "Poster Sd",
    "posterHdLabel": "Poster Hd",
    "sourceLabel": "Source",
    "isActiveLabel": "Active",
    "twitterLabel": "Twitter",
    "facebookLabel": "Facebook",
    "userLabel": "User",
    "posterSdLabel": "Poster Sd",
    "posterHdLabel": "Poster Hd",
    "placeholderSelect": "Select a {key}...",
    "filter": "Filter Audio",
    "dates": "Audio Dates",
    "editAudio": "Edit Audio",
    "deleteAudio": "Delete Audio",
    "propertiesLabel": "Properties",
    "sendSahre": "You want to share this audio with ",
    "thechannel": "the channel: | the channels: ",
    "aspectRatioLabel": "Aspect Ratio"
  },
  "es": {
    "cardTitle": "Flujo de Audio",
    "titleLabel": "Título",
    "descriptionLabel": "Descripción",
    "posterSdLabel": "Poster Sd",
    "posterHdLabel": "Poster Hd",
    "sourceLabel": "Fuente",
    "isActiveLabel": "Activo",
    "twitterLabel": "Twitter",
    "facebookLabel": "Facebook",
    "userLabel": "Usuario",
    "posterSdLabel": "Poster Sd",
    "posterHdLabel": "Poster Hd",
    "placeholderSelect": "Seleccione una {key}...",
    "filter": "Filtrar Audio",
    "dates": "Fechas de Audio",
    "editAudio": "Editar Audio",
    "deleteAudio": "Eliminar Audio",
    "propertiesLabel": "Propiedades",
    "sendSahre": "Seguro quiere compartir el audio {key} con ",
    "thechannel": "el canal: | los canales: ",
    "aspectRatioLabel": "Relación de Aspecto"
  }
}
</i18n>
