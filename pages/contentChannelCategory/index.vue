<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="contentChannelCategory"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="contentChannelCategoryDefs"
      >
        <template #right-extra-header-content>
          <b-tooltip type="is-primary" :label="$t('filter')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="contentChannelCategoryDefs.vbuttons.roundedButtons"
              :outlined="contentChannelCategoryDefs.vbuttons.outlinedButtons"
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
  FullDateTimePickerComponent,
  SelectComponent
} from 'premium-tesh-ui-lib'
import DateFilterMixin from '@/mixins/dateFilterMixin'

export default {
  name: 'ContentChannelCategory',
  mixins: [DateFilterMixin],
  middleware: 'guest',
  data() {
    return {
      contentChannelCategoryDefs: {
        vtable: {
          draggable: false,
          headers: [
            {
              text: this.$tc('contentChannelLabel', 1),
              value: 'contentChannel',
              align: 'left',
              sortable: true,
              rendervalue: (v) => {
                return v.name
              }
            },
            {
              text: this.$t('nameLabel'),
              value: 'name',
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
          contentChannelId: {
            type: SelectComponent,
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              isRequired: false,
              label: this.$t('contentChannelIdLabel'),
              expanded: true,
              placeholder: this.$t('placeholderSelect', {
                key: this.$t('contentChannelIdLabel').toLowerCase()
              }),
              optionId: 'id',
              optionName: 'name',
              optionItems: [],
              showClearIcon: true
            }
          }
        }
      },
      filterForm: {
        ContentChannelCategoryFilter: {
          title: this.$t('cardTitle'),
          icon: 'television-classic',
          form: {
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
        Name: 'name',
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
        ? `/ContentChannelCategory?filters=${this.filters}`
        : `/ContentChannelCategory`
    },
    contentChannelUrl() {
      return `/ContentChannel`
    }
  },
  created() {
    this.loadContentChannel()
  },
  methods: {
    async loadContentChannel() {
      await this.$axios
        .get(this.contentChannelUrl)
        .then((response) => {
          this.contentChannelCategoryDefs.form.contentChannelId[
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

      if (this.queries.Name && this.queries.Name.value) {
        str =
          this.filtersConstants.Name +
          this.queries.Name.activeOperator +
          this.queries.Name.value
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
    "cardTitle": "Content Channel Category",
    "nameLabel": "Category",
    "contentChannelIdLabel": "Content Channel",
    "placeholderSelect": "Select a {key}...",
    "filter": "Filter Category",
    "dates": "Content Channel Category Dates",
    "editAudio": "Edit Category",
    "deleteAudio": "Delete Category"
  },
  "es": {
    "cardTitle": "Categoría de Canal de Contenido",
    "nameLabel": "Categoría",
    "contentChannelIdLabel": "Canal de Contenido",
    "placeholderSelect": "Seleccione una {key}...",
    "filter": "Filtrar Categoría",
    "dates": "Fechas de Categoría",
    "editAudio": "Editar Categoría",
    "deleteAudio": "Eliminar Categoría"
  }
}
</i18n>
