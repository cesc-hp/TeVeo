<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="streamTargetReplic"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        :row-class="
          (row) => {
            return row.isExternal ? 'is-info' : 'is-success'
          }
        "
        v-bind="streamTargetDefs"
      >
        <template #right-extra-header-content>
          <b-tooltip type="is-primary" :label="$t('filter')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="streamTargetDefs.vbuttons.roundedButtons"
              :outlined="streamTargetDefs.vbuttons.outlinedButtons"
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
  NumberComponent,
  RadioPicker,
  BoolToTextColumnComponent,
  TYPE_FULLDATETIME,
  TYPE_TEXT
} from 'premium-tesh-ui-lib'
import DateFilterMixin from '@/mixins/dateFilterMixin'

export default {
  name: 'StreamTargetReplic',
  mixins: [DateFilterMixin],
  middleware: 'guest',
  meta: { requiresAdmin: true },
  data() {
    return {
      streamTargetDefs: {
        vtable: {
          draggable: false,
          headers: [
            {
              text: this.$t('nameLabel'),
              value: 'streamTargetName',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('sourceLabel'),
              value: 'sourceStreamName',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('enabledLabel'),
              value: 'enabled',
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
              text: this.$t('destinationApplicationLabel'),
              value: 'destinationApplicationName',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('destinationHostLabel'),
              value: 'destinationHost',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('destinationPortLabel'),
              value: 'destinationPort',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('destinationStreamNameLabel'),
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
              text: this.$t('isExternalLabel'),
              value: 'isExternal',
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
            show: false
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
        headerIcon: 'cast-connected',
        form: {}
      },
      reload: false,
      filterForm: {
        StreamTargetReplFilter: {
          title: this.$t('cardTitle'),
          icon: 'cast-connected',
          form: {
            StreamTargetName: {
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
            SourceStreamName: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('sourceLabel'),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            DestinationApplicationName: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('destinationApplicationLabel'),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            DestinationStreamName: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('destinationStreamNameLabel'),
                showClearIcon: true
              },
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
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('destinationHostLabel'),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            DestinationPort: {
              type: NumberComponent,
              default: 0,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('destinationPortLabel'),
                showClearIcon: true
              }
            },
            Enabled: {
              type: RadioPicker,
              default: null,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('enabledLabel'),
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
            },
            IsExternal: {
              type: RadioPicker,
              default: null,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                label: this.$t('isExternalLabel'),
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
        StreamTargetName: 'streamTargetName',
        SourceStreamName: 'sourceStreamName',
        DestinationApplicationName: 'destinationApplicationName',
        DestinationHost: 'destinationHost',
        DestinationStreamName: 'destinationStreamName',
        Enabled: 'enabled',
        UseSSL: 'useSSL',
        IsExternal: 'isExternal',
        DestinationPort: 'destinationPort',
        CreatedDate: 'createdDate',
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
      return this.reload
        ? ''
        : this.filters !== ''
        ? `/StreamTargetRepl?filters=${this.filters}`
        : `/StreamTargetRepl`
    }
  },
  created() {},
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

      if (
        this.queries.StreamTargetName &&
        this.queries.StreamTargetName.value
      ) {
        str =
          this.filtersConstants.StreamTargetName +
          this.queries.StreamTargetName.activeOperator +
          this.queries.StreamTargetName.value
        array.push(str)
      }
      if (
        this.queries.SourceStreamName &&
        this.queries.SourceStreamName.value
      ) {
        str =
          this.filtersConstants.SourceStreamName +
          this.queries.SourceStreamName.activeOperator +
          this.queries.SourceStreamName.value
        array.push(str)
      }
      if (
        this.queries.DestinationApplicationName &&
        this.queries.DestinationApplicationName.value
      ) {
        str =
          this.filtersConstants.DestinationApplicationName +
          this.queries.DestinationApplicationName.activeOperator +
          this.queries.DestinationApplicationName.value
        array.push(str)
      }
      if (this.queries.DestinationHost && this.queries.DestinationHost.value) {
        str =
          this.filtersConstants.DestinationHost +
          this.queries.DestinationHost.activeOperator +
          this.queries.DestinationHost.value
        array.push(str)
      }
      if (
        this.queries.DestinationStreamName &&
        this.queries.DestinationStreamName.value
      ) {
        str =
          this.filtersConstants.DestinationStreamName +
          this.queries.DestinationStreamName.activeOperator +
          this.queries.DestinationStreamName.value
        array.push(str)
      }
      if (this.queries.Enabled && this.queries.Enabled.value) {
        str =
          this.filtersConstants.Enabled +
          this.queries.Enabled.activeOperator +
          this.queries.Enabled.value
        array.push(str)
      }
      if (this.queries.UseSSL && this.queries.UseSSL.value) {
        str =
          this.filtersConstants.UseSSL +
          this.queries.UseSSL.activeOperator +
          this.queries.UseSSL.value
        array.push(str)
      }
      if (this.queries.IsExternal && this.queries.IsExternal.value) {
        str =
          this.filtersConstants.IsExternal +
          this.queries.IsExternal.activeOperator +
          this.queries.IsExternal.value
        array.push(str)
      }
      if (this.queries.DestinationPort && this.queries.DestinationPort.value) {
        str =
          this.filtersConstants.DestinationPort +
          this.queries.DestinationPort.activeOperator +
          this.queries.DestinationPort.value
        array.push(str)
      }

      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'CreatedDate',
          'CreatedDate',
          this.queries,
          this.filtersConstants
        )
      )
      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'ModifiedDate',
          'ModifiedDate',
          this.queries,
          this.filtersConstants
        )
      )
      if (this.queries.MaxResults) {
        if (this.$refs.infevents)
          this.$refs.infevents.pagination.itemsPerPage = this.queries.MaxResults
      }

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
    "cardTitle": "Stream Target Replicas",
    "nameLabel": "Name",
   "sourceLabel": "Stream Source",
    "enabledLabel": "Enabled",
    "disabledLabel": "Disabled",
    "destinationApplicationLabel": "Destination Application",
    "destinationHostLabel": "Destination Host",
    "destinationPortLabel": "Port",
    "destinationStreamNameLabel": "Destination Stream",
    "useSSLLabel": "Use SSL",
    "isExternalLabel": "Is External",
    "propertiesLabel": "Properties"
  },
  "es": {
    "cardTitle": "Réplicas de Destino de Transmisión",
    "nameLabel": "Nombre",
    "sourceLabel": "Flujo de Entrada",
    "enabledLabel": "Activo",
    "disabledLabel": "Desactivada",
    "destinationApplicationLabel": "Aplicación de Destino",
    "destinationHostLabel": "Host",
    "destinationPortLabel": "Puerto",
    "destinationStreamNameLabel": "Destino del Flujo",
    "useSSLLabel": "Usa SSL",
    "isExternalLabel": "Es Externa",
    "propertiesLabel": "Propiedades"
  }
}
</i18n>
