<template>
  <server-table-component
    ref="socialMediaAccount"
    :data-url="url || getBasePath"
    :locale="$i18n.locale"
    v-bind="socialMediaDefs"
    @before-form-open="checkIfEditing"
  >
    <template #right-extra-header-content>
      <b-tooltip type="is-primary" :label="$t('filter')" size="is-small">
        <b-button
          class="table-buttons"
          :rounded="socialMediaDefs.vbuttons.roundedButtons"
          :outlined="socialMediaDefs.vbuttons.outlinedButtons"
          icon-left="filter"
          type="is-primary is-light"
          @click="showFilterForm"
        />
      </b-tooltip>
    </template>
    <template #extra-row-buttons="record">
      <b-tooltip
        type="is-white"
        :label="$t('associatedTransmitions')"
        position="is-left"
      >
        <b-button
          class="table-buttons"
          :rounded="true"
          :outlined="false"
          icon-left="vector-combine"
          type="is-white"
          size="is-small"
          @click="showAccountAssociations(record.record)"
        />
      </b-tooltip>
    </template>
  </server-table-component>
</template>

<script>
import {
  DateColumnComponent,
  AdvancedFilterComponent,
  TYPE_NUMBER,
  TYPE_FULLDATETIME,
  TYPE_TEXT,
  RadioPicker,
  LargeTextColumnComponent,
  BoolToTextColumnComponent
} from 'premium-tesh-ui-lib'
import StreamTargets from '~/components/StreamTargets.vue'
import streamedContentsMixin from '~/mixins/streamedContentsMixin'

export default {
  name: 'SocialMediaRTMPAccounts',
  mixins: [streamedContentsMixin],
  middleware: 'guest',
  props: {
    contentChannelId: {
      type: String,
      default: undefined
    },
    url: {
      type: String,
      default: undefined
    },
    reload: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      socialMediaDefs: {
        vtable: {
          draggable: false,
          headers: [
            {
              text: this.$t('socialMediaNameLabel'),
              value: 'socialMediaName',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('destinationAppLabel'),
              value: 'destinationApplicationName',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('hostLabel'),
              value: 'destinationHost',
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
              text: this.$t('portLabel'),
              value: 'destinationPort',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('destinationStreamLabel'),
              value: 'destinationStreamName',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('useSSLLabel'),
              value: 'useSSL',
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
              text: this.$t('rankingLabel'),
              value: 'socialMediaRanking',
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
              label: this.$t('editButton'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteButton'),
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
        title: this.$tc('rtmpAccount', 2),
        modalTitle: this.$tc('rtmpAccount', 2),
        headerIcon: 'account-group-outline',
        form: {}
      },
      filterForm: {
        SocialMediaFilter: {
          title: this.$t('cardTitle'),
          icon: 'account-group-outline',
          form: {
            SocialMediaName: {
              fieldType: TYPE_TEXT,
              label: this.$t('socialMediaNameLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('socialMediaNameLabel').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            DestinationApplicationName: {
              fieldType: TYPE_TEXT,
              label: this.$t('destinationAppLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('destinationAppLabel').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            DestinationStreamName: {
              fieldType: TYPE_TEXT,
              label: this.$t('destinationStreamLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('destinationStreamLabel').toLowerCase()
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
            DestinationHost: {
              fieldType: TYPE_TEXT,
              label: this.$t('hostLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('hostLabel').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            DestinationPort: {
              fieldType: TYPE_NUMBER,
              label: this.$t('portLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('portLabel').toLowerCase()
              }),
              activeOperator: '=='
            },
            SocialMediaRanking: {
              fieldType: TYPE_NUMBER,
              label: this.$t('rankingLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('rankingLabel').toLowerCase()
              }),
              activeOperator: '=='
            },
            UseSSL: {
              type: RadioPicker,
              default: null,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('useSSLLabel'),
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
        SocialMediaName: 'socialMediaName',
        DestinationApplicationName: 'destinationApplicationName',
        DestinationHost: 'destinationHost',
        DestinationPort: 'destinationPort',
        DestinationStreamName: 'destinationStreamName',
        UseSSL: 'useSSL',
        CreatedDate: 'createdDate',
        ModifiedDate: 'modifiedDate',
        SocialMediaRanking: 'socialMediaRanking'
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
      return this.reload
        ? ''
        : this.filters !== ''
        ? `contentChannel/${this.contentChannelId}/SocialMediaAccountForRtmp?filters=${this.filters}`
        : `contentChannel/${this.contentChannelId}/SocialMediaAccountForRtmp`
    }
  },
  created() {
    this.socialMediaDefs.form = this.rtmpAccountsForm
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
          cardTitle: this.$tc('rtmpAccount', 2),
          cardSubtitle: this.$t('filter'),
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
    },
    checkIfEditing(form, rowId) {
      if (rowId && form) {
        form.socialMediaRanking['field-wrapper'].style = 'display: initial'
      } else if (form) {
        form.socialMediaRanking['field-wrapper'].style = 'display: none'
      }
    },
    showAccountAssociations(account) {
      if (account)
        this.$buefy.modal.open({
          parent: this,
          component: StreamTargets,
          props: {
            isInModal: true,
            isReadonly: true,
            contentChannelId: this.contentChannelId || account.contentChannelId,
            accountId: account.id
          },
          hasModalCard: true,
          destroyOnHide: true,
          trapFocus: true
        })
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Social Media Account",
    "socialMediaNameLabel": "Name",
    "destinationAppLabel": "Destination Application",
    "hostLabel": "Host",
    "portLabel": "Port",
    "destinationStreamLabel": "Destination Stream",
    "placeholderSelect": "Select a {key}...",
    "useSSLLabel": "SSL",
    "propertiesLabel": "Properties",
    "rankingLabel": "Ranking",
    "associatedTransmitions": "Associated Transmitions"
  },
  "es": {
    "cardTitle": "Cuenta de Redes Sociales",
    "socialMediaNameLabel": "Nombre",
    "destinationAppLabel": "Aplicación de Destino",
    "hostLabel": "Host",
    "portLabel": "Puerto",
    "destinationStreamLabel": "Nombre del Destino del Flujo",
    "placeholderSelect": "Seleccione una {key}...",
    "useSSLLabel": "SSL",
    "propertiesLabel": "Propiedades",
    "rankingLabel": "Ranking",
    "associatedTransmitions": "Transmisiones Asociadas"
  }
}
</i18n>
