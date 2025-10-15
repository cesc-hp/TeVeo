<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="recomendationSystem"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="recomendationSystemDefs"
      >
        <template #right-extra-header-content>
          <b-tooltip type="is-primary" :label="$t('filter')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="recomendationSystemDefs.vbuttons.roundedButtons"
              :outlined="recomendationSystemDefs.vbuttons.outlinedButtons"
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
  FullDateTimePickerComponent,
  SwitchComponent,
  SelectComponent,
  NumberComponent
} from 'premium-tesh-ui-lib'
import DateFilterMixin from '@/mixins/dateFilterMixin'

export default {
  name: 'RecomendationSystem',
  mixins: [DateFilterMixin],
  middleware: 'guest',
  data() {
    return {
      recomendationSystemDefs: {
        vtable: {
          draggable: false,
          headers: [
            {
              text: this.$t('publicationLabel'),
              value: 'publication',
              align: 'left',
              sortable: true,
              rendervalue: (v) => {
                return v.tittle
              }
            },
            {
              text: this.$t('publicationViewsLabel'),
              value: 'publicationViews',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('areViewingLabel'),
              value: 'areViewing',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('viewingTimeLabel'),
              value: 'viewingTime',
              align: 'left',
              sortable: true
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
              label: this.$t('editAccount'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: true,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('deleteAccount'),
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
          publicationId: {
            type: SelectComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              isRequired: false,
              label: this.$t('publicationLabel'),
              expanded: true,
              placeholder: this.$t('placeholderSelect', {
                key: this.$t('publicationLabel').toLowerCase()
              }),
              optionId: 'id',
              optionName: 'tittle',
              optionItems: [],
              showClearIcon: true
            }
          },
          publicationViews: {
            type: NumberComponent,
            default: 0,
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('publicationViewsLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('publicationViewsLabel').toLowerCase()
              })
            }
          },
          viewingTime: {
            type: NumberComponent,
            default: 0,
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('viewingTimeLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('viewingTimeLabel').toLowerCase()
              })
            }
          },
          areViewing: {
            type: SwitchComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              isRequired: false,
              label: this.$t('areViewingLabel'),
              trueObject: {
                value: true,
                label: '',
                tooltip: this.$t('areViewingLabel')
              },
              falseObject: {
                value: false,
                tooltip: this.$t('areViewingLabel')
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
        RecomendationFilter: {
          title: this.$t('cardTitle'),
          icon: 'television-classic',
          form: {
            PublicationViews: {
              type: NumberComponent,
              default: 0,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('publicationViewsLabel'),
                showClearIcon: true
              }
            },
            ViewingTime: {
              type: NumberComponent,
              default: 0,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('viewingTimeLabel'),
                showClearIcon: true
              }
            },
            AreViewing: {
              type: SwitchComponent,
              default: '',
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('areViewingLabel'),
                showClearIcon: true,
                trueObject: {
                  value: true,
                  label: '',
                  tooltip: this.$t('areViewingLabel')
                },
                falseObject: {
                  value: false,
                  tooltip: this.$t('areViewingLabel')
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
        PublicationViews: 'publicationViews',
        AreViewing: 'areViewing',
        ViewingTime: 'ViewingTime',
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
      return this.filters !== ''
        ? `/RecomendationSystem?filters=${this.filters}`
        : `/RecomendationSystem`
    },
    publicationUrl() {
      return `/Publication`
    }
  },
  created() {
    this.loadPublication()
  },
  methods: {
    async loadPublication() {
      await this.$axios
        .get(this.publicationUrl)
        .then((response) => {
          this.recomendationSystemDefs.form.publicationId[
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

      if (
        this.queries.PublicationViews &&
        this.queries.PublicationViews.value
      ) {
        str =
          this.filtersConstants.PublicationViews +
          this.queries.PublicationViews.activeOperator +
          this.queries.PublicationViews.value
        array.push(str)
      }
      if (this.queries.AreViewing && this.queries.AreViewing.value) {
        str =
          this.filtersConstants.AreViewing +
          this.queries.AreViewing.activeOperator +
          this.queries.AreViewing.value
        array.push(str)
      }
      if (this.queries.ViewingTime && this.queries.ViewingTime.value) {
        str =
          this.filtersConstants.ViewingTime +
          this.queries.ViewingTime.activeOperator +
          this.queries.ViewingTime.value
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
    "cardTitle": "Recomendation System",
    "publicationViewsLabel": "Publication Views",
    "areViewingLabel": "Are Viewing",
    "viewingTimeLabel": "Viewing Time",
    "placeholderSelect": "Select a {key}...",
    "filter": "Filter Recomendation",
    "dates": "Recomendation Dates",
    "editAccount": "Edit Recomendation",
    "deleteAccount": "Delete Recomendation",
    "propertiesLabel": "Properties"
  },
  "es": {
    "cardTitle": "Sistema de Recomendación",
    "publicationViewsLabel": "Vistas de Publicación",
    "areViewingLabel": "Están Viendo",
    "viewingTimeLabel": "Cantidad de Visualización",
    "placeholderSelect": "Seleccione una {key}...",
    "filter": "Filtrar Recomendación",
    "dates": "Fechas de Recomendación",
    "editAccount": "Editar Recomendación",
    "deleteAccount": "Eliminar Recomendación",
    "propertiesLabel": "Propiedades"
  }
}
</i18n>
