<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="concurrenceTransmission"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="concurrenceTransmissionDefs"
      >
        <template #right-extra-header-content>
          <b-tooltip type="is-primary" :label="$t('filter')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="concurrenceTransmissionDefs.vbuttons.roundedButtons"
              :outlined="concurrenceTransmissionDefs.vbuttons.outlinedButtons"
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
  SelectComponent,
  FullDateTimePickerComponent,
  NumberComponent
} from 'premium-tesh-ui-lib'

export default {
  name: 'ConcurrenceTransmission',
  middleware: 'guest',
  data() {
    return {
      concurrenceTransmissionDefs: {
        vtable: {
          draggable: false,
          headers: [
            {
              text: this.$t('channelRankingLabel'),
              value: 'channelRanking',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('channelBandwidthLabel'),
              value: 'channelBandwidth',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('channelExclusiveBandwidthLabel'),
              value: 'channelExclusiveBandwidth',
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
              label: this.$t('editConcurrence'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteConcurrence'),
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
          contentChannelId: {
            type: SelectComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              isRequired: true,
              label: this.$tc('contentChannelLabel', 1),
              expanded: true,
              placeholder: this.$t('placeholderSelect', {
                key: this.$tc('contentChannelLabel', 1).toLowerCase()
              }),
              optionId: 'id',
              optionName: 'name',
              optionItems: [],
              showClearIcon: true
            }
          },
          channelRanking: {
            type: NumberComponent,
            default: 0,
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('channelRankingLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('channelRankingLabel').toLowerCase()
              })
            }
          },
          channelBandwidth: {
            type: NumberComponent,
            default: 0,
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('channelBandwidthLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('channelBandwidthLabel').toLowerCase()
              })
            }
          },
          channelExclusiveBandwidth: {
            type: NumberComponent,
            default: 0,
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('channelExclusiveBandwidthLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('channelExclusiveBandwidthLabel').toLowerCase()
              })
            }
          }
        }
      },
      filterForm: {
        ConcurrenceFilter: {
          title: this.$t('cardTitle'),
          icon: 'television-classic',
          form: {
            ChannelRanking: {
              type: NumberComponent,
              default: 0,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('channelRankingLabel'),
                showClearIcon: true
              }
            },
            ChannelBandwidth: {
              type: NumberComponent,
              default: 0,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('channelBandwidthLabel'),
                showClearIcon: true
              }
            },
            ChannelExclusiveBandwidth: {
              type: NumberComponent,
              default: 0,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('channelExclusiveBandwidthLabel'),
                showClearIcon: true
              }
            },
            CreatedBy: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('createdBy'),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            ModifiedBy: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('modifiedBy'),
                showClearIcon: true
              },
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
        ChannelRanking: 'channelRanking',
        ChannelBandwidth: 'channelBandwidth',
        ChannelExclusiveBandwidth: 'ChannelExclusiveBandwidth',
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
        ? `/ConcurrenceTransmission?filters=${this.filters}`
        : `/ConcurrenceTransmission`
    },
    streamTargetUrl() {
      return `/StreamTargetLocal`
    },
    channelUrl() {
      return `/ContentChannel`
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

      if (this.queries.ChannelRanking && this.queries.ChannelRanking.value) {
        str =
          this.filtersConstants.ChannelRanking +
          '==' +
          this.queries.ChannelRanking.value
        array.push(str)
      }
      if (
        this.queries.ChannelBandwidth &&
        this.queries.ChannelBandwidth.value
      ) {
        str =
          this.filtersConstants.ChannelBandwidth +
          '==' +
          this.queries.ChannelBandwidth.value
        array.push(str)
      }
      if (
        this.queries.ChannelExclusiveBandwidth &&
        this.queries.ChannelExclusiveBandwidth.value
      ) {
        str =
          this.filtersConstants.ChannelExclusiveBandwidth +
          '==' +
          this.queries.ChannelExclusiveBandwidth.value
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
    "cardTitle": "Concurrence Transmission",
    "channelRankingLabel": "Channel Ranking",
    "channelBandwidthLabel": "Channel Band Width",
    "channelExclusiveBandwidthLabel": "Channel Exclusive Band Width",
    "placeholderSelect": "Select a {key}...",
    "filter": "Filter Concurrence",
    "dates": "Concurrence Dates",
    "editConcurrence": "Edit Concurrence",
    "deleteConcurrence": "Delete Concurrence",
    "streamTargetLabel": "Stream Target"
  },
  "es": {
    "cardTitle": "Transmisión Concurrente",
    "channelRankingLabel": "Ranking del Canal",
    "channelBandwidthLabel": "Canal de Banda Ancha",
    "channelExclusiveBandwidthLabel": "Canal Exclusivo de Banda Ancha",
    "placeholderSelect": "Seleccione una {key}...",
    "filter": "Filtrar Concurrencia",
    "dates": "Fechas de Concurrencia",
    "editConcurrence": "Editar Concurrencia",
    "deleteConcurrence": "Eliminar Concurrencia",
    "streamTargetLabel": "Destino de Transmisión"
  }
}
</i18n>
