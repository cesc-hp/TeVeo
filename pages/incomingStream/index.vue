<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="incomingStream"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="incomingStreamDefs"
      >
        <template #right-extra-header-content>
          <b-tooltip type="is-primary" :label="$t('filter')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="incomingStreamDefs.vbuttons.roundedButtons"
              :outlined="incomingStreamDefs.vbuttons.outlinedButtons"
              icon-left="filter"
              type="is-primary is-light"
              @click="showFilterForm"
            />
          </b-tooltip>
        </template>
      </server-table-component>
    </section>
  </div>
</template>

<script>
import {
  DateColumnComponent,
  AdvancedFilterComponent,
  TextComponent,
  TYPE_FULLDATETIME,
  TYPE_TEXT,
  RadioPicker,
  SwitchComponent,
  BoolToTextColumnComponent,
  MediaVisualizerColumnComponent
} from 'premium-tesh-ui-lib'
import DateFilterMixin from '@/mixins/dateFilterMixin'

export default {
  name: 'IncomingStream',
  mixins: [DateFilterMixin],
  meta: { requiresAdmin: true },
  data() {
    return {
      incomingStreamDefs: {
        vtable: {
          draggable: false,
          headers: [
            {
              text: this.$t('nameLabel'),
              value: 'name',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('applicationInstanceLabel'),
              value: 'applicationInstance',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('visualize'),
              value: 'sourceIp',
              align: 'left',
              sortable: true,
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
                        title: v.name,
                        media: v.playBackUrl,
                        preview: null
                      }
                    : ''
                }
              }
            },
            {
              text: this.$t('isRecordingSetLabel'),
              value: 'isRecordingSet',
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
              text: this.$t('isManagerLabel'),
              value: 'isStreamManagerStream',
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
              text: this.$t('isPublishedLabel'),
              value: 'isPublishedToVOD',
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
              text: this.$t('isConnectedLabel'),
              value: 'isConnected',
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
              text: this.$t('isPTZEnableLabel'),
              value: 'isPTZEnable',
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
              text: this.$t('ptzPollingIntervalLabel'),
              value: 'ptzPollingInterval',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('ptzPollingIntervalMinLabel'),
              value: 'ptzPollingIntervalMinimum',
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
            show: false,
            name: 'pencil',
            type: 'is-primary',
            tooltip: {
              label: this.$t('editIncoming'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: false,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteIncoming'),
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
        title: this.$t('cardTitle'),
        modalTitle: this.$t('cardTitle'),
        editModalTitle: this.$t('cardTitle'),
        headerIcon: 'cast-audio-variant',
        form: {
          id: {
            type: null,
            'field-wrapper': { style: 'display: none' },
            'field-input': {
              isRequired: false
            }
          },
          name: {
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
          applicationInstance: {
            type: TextComponent,
            value: '',
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('applicationInstanceLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('applicationInstanceLabel').toLowerCase()
              })
            }
          },
          sourceIp: {
            type: TextComponent,
            value: '',
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('sourceIpLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('sourceIpLabel').toLowerCase()
              })
            }
          },
          isRecordingSet: {
            type: SwitchComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              isRequired: false,
              label: this.$t('isRecordingSetLabel'),
              trueObject: {
                value: true,
                label: '',
                tooltip: this.$t('isRecordingSetLabel')
              },
              falseObject: {
                value: false,
                tooltip: this.$t('isRecordingSetLabel')
              }
            },
            save: (v) => {
              if (v === true) {
                return true
              } else {
                return false
              }
            }
          },
          isStreamManagerStream: {
            type: SwitchComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              isRequired: false,
              label: this.$t('isManagerLabel'),
              trueObject: {
                value: true,
                label: '',
                tooltip: this.$t('isManagerLabel')
              },
              falseObject: {
                value: false,
                tooltip: this.$t('isManagerLabel')
              }
            },
            save: (v) => {
              if (v === true) {
                return true
              } else {
                return false
              }
            }
          },
          isPublishedToVOID: {
            type: SwitchComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              isRequired: false,
              label: this.$t('isPublishedLabel'),
              trueObject: {
                value: true,
                label: '',
                tooltip: this.$t('isPublishedLabel')
              },
              falseObject: {
                value: false,
                tooltip: this.$t('isPublishedLabel')
              }
            },
            save: (v) => {
              if (v === true) {
                return true
              } else {
                return false
              }
            }
          },
          isConnected: {
            type: SwitchComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              isRequired: false,
              label: this.$t('isConnectedLabel'),
              trueObject: {
                value: true,
                label: '',
                tooltip: this.$t('isConnectedLabel')
              },
              falseObject: {
                value: false,
                tooltip: this.$t('isConnectedLabel')
              }
            },
            save: (v) => {
              if (v === true) {
                return true
              } else {
                return false
              }
            }
          },
          isPTZEnable: {
            type: SwitchComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              isRequired: false,
              label: this.$t('isPTZEnableLabel'),
              trueObject: {
                value: true,
                label: '',
                tooltip: this.$t('isPTZEnableLabel')
              },
              falseObject: {
                value: false,
                tooltip: this.$t('isPTZEnableLabel')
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
      filterForm: {
        IncomingFilter: {
          title: this.$t('cardTitle'),
          icon: 'cast-audio-variant',
          form: {
            Name: {
              fieldType: TYPE_TEXT,
              label: this.$t('nameLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('nameLabel').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            ApplicationInstance: {
              fieldType: TYPE_TEXT,
              label: this.$t('applicationInstanceLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('applicationInstanceLabel').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            SourceIp: {
              fieldType: TYPE_TEXT,
              label: this.$t('sourceIpLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('sourceIpLabel').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            }
          }
        },
        PropertiesFilter: {
          title: this.$t('propertiesLabel'),
          icon: 'newspaper-variant-outline',
          form: {
            IsRecordingSet: {
              type: RadioPicker,
              default: null,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('isRecordingSetLabel'),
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
            },
            IsStreamManagerStream: {
              type: RadioPicker,
              default: null,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('isManagerLabel'),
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
            },
            IsPublishedToVOID: {
              type: RadioPicker,
              default: null,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('isPublishedLabel'),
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
            },
            IsConnected: {
              type: RadioPicker,
              default: null,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('isConnectedLabel'),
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
            },
            IsPTZEnable: {
              type: RadioPicker,
              default: null,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('isPTZEnableLabel'),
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
        Name: 'name',
        ApplicationInstance: 'applicationInstance',
        SourceIp: 'sourceIp',
        IsRecordingSet: 'isRecordingSet',
        IsStreamManagerStream: 'isStreamManagerStream',
        IsPublishedToVOID: 'isPublishedToVOID',
        IsConnected: 'isConnected',
        IsPTZEnable: 'isPTZEnable',
        CreatedBy: 'createdBy',
        CreatedDate: 'createdDate',
        ModifiedBy: 'modifiedBy',
        ModifiedDate: 'modifiedDate'
      }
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
        ? `/IncomingStream?filters=${this.filters}`
        : `/IncomingStream`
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
          cardTitle: this.$t('cardTitle'),
          enableAdvancedSearch: false,
          modalWidth: 850
        },
        events: {
          'filters-updated': this.updateFilters,
          'count-results': this.countResults,
          'clear-filters': this.resetForm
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
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Incoming Stream",
    "applicationInstanceLabel": "Application Instance",
    "sourceIpLabel": "Source Ip",
    "isRecordingSetLabel": "Recording Set",
    "isManagerLabel": "Stream Manager",
    "isPublishedLabel": "Published To VOD",
    "isConnectedLabel": "Connected",
    "isPTZEnableLabel": "PTZ Enable",
    "ptzPollingIntervalLabel": "PTZ Polling Interval",
    "ptzPollingIntervalMinLabel": "PTZ Polling Interval Min",
    "editIncoming": "Edit Incoming",
    "deleteIncoming": "Delete Incoming",
    "propertiesLabel": "Properties"
  },
  "es": {
    "cardTitle": "Flujo de Entrada",
    "applicationInstanceLabel": "Instancia de la Aplicación",
    "sourceIpLabel": "IP Fuente",
    "isRecordingSetLabel": "Set de Grabación",
    "isManagerLabel": "Flujo Administrativo",
    "isPublishedLabel": "Publicado en VOD",
    "isConnectedLabel": "Conectado",
    "isPTZEnableLabel": "Activar PTZ",
    "ptzPollingIntervalLabel": "Intervalo de Sondeo PTZ",
    "ptzPollingIntervalMinLabel": "Intervalo de Sondeo Mínimo PTZ",
    "editIncoming": "Editar Entrada",
    "deleteIncoming": "Eliminar Entrada",
    "propertiesLabel": "Propiedades"
  }
}
</i18n>
