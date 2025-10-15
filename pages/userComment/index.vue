<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="userComment"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="userCommentDefs"
      >
        <template #right-extra-header-content>
          <b-tooltip type="is-primary" :label="$t('filter')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="userCommentDefs.vbuttons.roundedButtons"
              :outlined="userCommentDefs.vbuttons.outlinedButtons"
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
  SelectComponent,
  TextAreaComponent
} from 'premium-tesh-ui-lib'
import DateFilterMixin from '@/mixins/dateFilterMixin'

export default {
  name: 'UserComment',
  mixins: [DateFilterMixin],
  middleware: 'guest',
  data() {
    return {
      userCommentDefs: {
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
              text: this.$t('userLabel'),
              value: 'userId',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('commentLabel'),
              value: 'comment',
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
          userId: {
            type: TextComponent,
            value: '',
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('userLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('userLabel').toLowerCase()
              })
            }
          },
          comment: {
            type: TextAreaComponent,
            value: '',
            default: '',
            'field-wrapper': { class: 'is-12' },
            'field-input': {
              label: this.$t('commentLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('commentLabel').toLowerCase()
              })
            }
          }
        }
      },
      filterForm: {
        ContentChannelCategoryFilter: {
          title: this.$t('cardTitle'),
          icon: 'television-classic',
          form: {
            UserId: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('userLabel'),
                showClearIcon: true
              },
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            Comment: {
              type: TextComponent,
              'field-wrapper': { class: 'is-12' },
              'field-input': {
                isRequired: false,
                label: this.$t('commentLabel'),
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
        UserId: 'userId',
        Comment: 'comment',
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
        ? `/UserComment?filters=${this.filters}`
        : `/UserComment`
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
          this.userCommentDefs.form.publicationId['field-input'].optionItems =
            response.data.results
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

      if (this.queries.UserId && this.queries.UserId.value) {
        str =
          this.filtersConstants.UserId +
          this.queries.UserId.activeOperator +
          this.queries.UserId.value
        array.push(str)
      }
      if (this.queries.Comment && this.queries.Comment.value) {
        str =
          this.filtersConstants.Comment +
          this.queries.Comment.activeOperator +
          this.queries.Comment.value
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
    "cardTitle": "User Comment",
    "userLabel": "User",
    "commentLabel": "Comment",
    "contentChannelIdLabel": "Content Channel",
    "placeholderSelect": "Select a {key}...",
    "filter": "Filter Comment",
    "dates": "Comment Dates",
    "editAudio": "Edit Comment",
    "deleteAudio": "Delete Comment",
    "publicationLabel": "Publication"
  },
  "es": {
    "cardTitle": "Comentario de Usuario",
    "userLabel": "Usuario",
    "commentLabel": "Comentario",
    "contentChannelIdLabel": "Canal de Contenido",
    "placeholderSelect": "Seleccione una {key}...",
    "filter": "Filtrar Comentario",
    "dates": "Fechas de Comentario",
    "editAudio": "Editar Comentario",
    "deleteAudio": "Eliminar Comentario",
    "publicationLabel": "Publicación"
  }
}
</i18n>
