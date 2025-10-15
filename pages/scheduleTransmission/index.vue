<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="scheduleTransmission"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="scheduleTransmissionDefs"
      >
        <template #right-extra-header-content>
          <b-tooltip type="is-primary" :label="$t('filter')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="scheduleTransmissionDefs.vbuttons.roundedButtons"
              :outlined="scheduleTransmissionDefs.vbuttons.outlinedButtons"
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
  SelectComponent,
  FullDateTimePickerComponent,
  DateTimeComponent
} from 'premium-tesh-ui-lib'
import DateFilterMixin from '@/mixins/dateFilterMixin'
import dayjs from '~/node_modules/dayjs'

export default {
  name: 'ScheduleTransmission',
  mixins: [DateFilterMixin],
  middleware: 'guest',
  data() {
    return {
      scheduleTransmissionDefs: {
        vtable: {
          draggable: false,
          headers: [
            {
              text: this.$t('transmissionDateTimeLabel'),
              value: 'transmissionDateTime',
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
              label: this.$t('editSchedule'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteSchedule'),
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
        headerIcon: 'pump',
        form: {
          id: {
            type: null,
            'field-wrapper': { style: 'display: none' },
            'field-input': {
              isRequired: false
            }
          },
          streamTargetId: {
            type: SelectComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              isRequired: true,
              label: this.$t('streamTargetLabel'),
              expanded: true,
              placeholder: this.$t('placeholderSelect', {
                key: this.$t('streamTargetLabel').toLowerCase()
              }),
              optionId: 'id',
              optionName: 'streamTargetName',
              optionItems: [],
              showClearIcon: true
            }
          },
          transmissionDateTime: {
            type: DateTimeComponent,
            default: null,
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('transmissionDateTimeLabel'),
              expanded: true,
              placeholder: this.$t('placeholder', {
                key: this.$t('transmissionDateTimeLabel').toLowerCase()
              }),
              appendToBody: true,
              format: 'DD/MM/YYYY HH:mm:ss A',
              showClearButton: true,
              showNowButton: true,
              locale: this.$i18n.locale
            },
            render: (v) => {
              return v ? new Date(v) : null
            },
            save: (v) => {
              const date = dayjs(v)
              const show = new Date(v).setUTCHours(date.get('hours'))
              return new Date(show)
            }
          }
        }
      },
      filterForm: {
        ScheduleFilter: {
          title: this.$t('cardTitle'),
          icon: 'television-classic',
          form: {
            TransmissionDateTime: {
              type: FullDateTimePickerComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('createDateTime'),
                showClearIcon: true,
                locale: this.$i18n.locale,
                position: 'is-top-left',
                activeOperator: 'date'
              },
              activeOperator: 'date',
              value: null,
              events: {
                operatorUpdated: (value) => {
                  this.filterForm.DatesFilter.form.CreatedDate.activeOperator =
                    value
                  this.filterForm.DatesFilter.form.CreatedDate[
                    'field-input'
                  ].activeOperator = value
                }
              }
            }
          }
        },
        DatesFilter: {
          title: this.$tc('date', 2),
          icon: 'calendar',
          form: {
            CreatedDate: {
              type: FullDateTimePickerComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('createDateTime'),
                showClearIcon: true,
                locale: this.$i18n.locale,
                position: 'is-top-left',
                activeOperator: 'date'
              },
              activeOperator: 'date',
              value: null,
              events: {
                operatorUpdated: (value) => {
                  this.filterForm.DatesFilter.form.CreatedDate.activeOperator =
                    value
                  this.filterForm.DatesFilter.form.CreatedDate[
                    'field-input'
                  ].activeOperator = value
                }
              }
            },
            ModifiedDate: {
              type: FullDateTimePickerComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('modifyDateTime'),
                showClearIcon: true,
                locale: this.$i18n.locale,
                position: 'is-top-left',
                activeOperator: 'date'
              },
              activeOperator: 'date',
              value: null,
              events: {
                operatorUpdated: (value) => {
                  this.filterForm.DatesFilter.form.ModifiedDate.activeOperator =
                    value
                  this.filterForm.DatesFilter.form.ModifiedDate[
                    'field-input'
                  ].activeOperator = value
                }
              }
            }
          }
        }
      },
      filters: '',
      filtersConstants: {
        TransmissionDateTime: 'transmissionDateTime',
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
        ? `/ScheduleTransmission?filters=${this.filters}`
        : `/ScheduleTransmission`
    },
    streamTargetUrl() {
      return `/StreamTargetLocal`
    }
  },
  created() {
    this.loadStreamTarget()
  },
  methods: {
    async loadStreamTarget() {
      await this.$axios
        .get(this.streamTargetUrl)
        .then((response) => {
          this.scheduleTransmissionDefs.form.streamTargetId[
            'field-input'
          ].optionItems = response.data.results
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: this.$t('genericError', { error }),
            type: 'is-danger'
          })
        })
    },
    showFilterForm() {
      this.$buefy.modal.open({
        parent: this,
        component: AdvancedFilterComponent,
        props: {
          form: this.filterForm,
          isInModal: true,
          filterType: 'schedule',
          stickyInside: true,
          locale: this.$i18n.locale,
          cardTitle: this.$t('cardTitle'),
          enableAdvancedSearch: false,
          modalWidth: 700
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

      if (this.queries.Name && this.queries.Name.value) {
        str =
          this.filtersConstants.Name +
          this.queries.Name.activeOperator +
          this.queries.Name.value
        array.push(str)
      }
      if (this.queries.FirstEmissionId && this.queries.FirstEmissionId.value) {
        str =
          this.filtersConstants.FirstEmissionId +
          this.queries.FirstEmissionId.activeOperator +
          this.queries.FirstEmissionId.value
        array.push(str)
      }
      if (this.queries.NewsId && this.queries.NewsId.value) {
        str =
          this.filtersConstants.NewsId +
          this.queries.NewsId.activeOperator +
          this.queries.NewsId.value
        array.push(str)
      }
      if (this.queries.NewsSource && this.queries.NewsSource.value) {
        str =
          this.filtersConstants.NewsSource +
          this.queries.NewsSource.activeOperator +
          this.queries.NewsSource.value
        array.push(str)
      }
      if (this.queries.CreatedBy && this.queries.CreatedBy.value) {
        str =
          this.filtersConstants.CreatedBy +
          this.queries.CreatedBy.activeOperator +
          this.queries.CreatedBy.value
        array.push(str)
      }
      if (this.queries.ModifiedBy && this.queries.ModifiedBy.value) {
        str =
          this.filtersConstants.ModifiedBy +
          this.queries.ModifiedBy.activeOperator +
          this.queries.ModifiedBy.value
        array.push(str)
      }

      Array.prototype.push.apply(
        array,
        this.specificDateFilter(
          'TransmissionDateTime',
          'TransmissionDateTime',
          this.queries,
          this.filtersConstants
        )
      )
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
    "cardTitle": "Schedule Transmission",
    "transmissionDateTimeLabel": "Transmission Date Time",
    "placeholderSelect": "Select a {key}...",
    "filter": "Filter Schedule",
    "dates": "Schedule Dates",
    "editSchedule": "Edit Schedule",
    "deleteSchedule": "Delete Schedule",
    "streamTargetLabel": "Stream Target",
    "transmissionDateTimeLabel": "Transmission Date Time"
  },
  "es": {
    "cardTitle": "Horario de Transmisión",
    "transmissionDateTimeLabel": "Fecha y Hora de Transmisión",
    "placeholderSelect": "Seleccione una {key}...",
    "filter": "Filtrar Horario",
    "dates": "Fechas de Horario",
    "editSchedule": "Editar Horario",
    "deleteSchedule": "Eliminar Horario",
    "streamTargetLabel": "Destino de Transmisión",
    "transmissionDateTimeLabel": "Fecha y Hora de Transmisión"
  }
}
</i18n>
