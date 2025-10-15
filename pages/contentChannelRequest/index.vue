<template>
  <div>
    <section class="section is-main-section">
      <server-table-component
        ref="table"
        :row-class="setRowStateStyle"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        :selectable="true"
        v-bind="contentChannelRequestDefs"
        @checkedRows="checkedRows"
        @item-selected="updateSelection"
      >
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
    </section>
  </div>
</template>

<script>
import {
  AdvancedFilterComponent,
  GenericFiltersMixin,
  DateColumnComponent,
  LargeTextColumnComponent,
  ImageColumnComponent,
  SelectComponent,
  ContentSelectColumnComponent
} from 'premium-tesh-ui-lib'
import contentChannelMixin from '~/mixins/contentChannelMixin'
import utilitiesMixin from '~/mixins/utilitiesMixin'

export default {
  name: 'ContentChannelRquest',
  mixins: [contentChannelMixin, GenericFiltersMixin, utilitiesMixin],
  middleware: 'guest',
  // eslint-disable-next-line require-await
  async asyncData({ $axios, app }) {
    const result = await $axios.get(`/RequestContentChannel/GetStates`)
    const arr = []
    Object.keys(result.data).forEach((key) => {
      arr.push({
        requestState: result.data[key],
        name: key
      })
    })
    return { requestStates: arr }
  },
  data() {
    return {
      selected: null,
      requestStates: [],
      contentChannelRequestDefs: {
        vtable: {
          checkable: this.checkable,
          draggable: false,
          headers: [
            {
              text: this.$t('logoLabel'),
              value: 'logoPath',
              align: 'left',
              sortable: false,
              render: {
                type: ImageColumnComponent,
                props: { basePath: null }
              }
            },
            {
              text: this.$t('nameLabel'),
              value: 'name',
              align: 'left',
              sortable: true
            },
            {
              text: this.$t('descriptionLabel'),
              value: 'description',
              align: 'left',
              sortable: false,
              render: {
                type: LargeTextColumnComponent,
                props: {
                  showDisplayButton: true,
                  showCopyButton: false,
                  content: this.$t('nameLabel'),
                  locale: this.$i18n.locale,
                  textLenght: 30,
                  tooltipPosition: 'is-top'
                }
              }
            },
            {
              text: this.$t('stateLabel'),
              value: 'requestState',
              align: 'center',
              sortable: true,
              cellClass: 'state-column',
              render: {
                type: ContentSelectColumnComponent,
                props: {
                  optionItems: [],
                  optionId: 'requestState',
                  optionName: 'name',
                  locale: this.$i18n.locale
                },
                events: {
                  'selection-update': (state) => {
                    if (
                      this.selected !== null &&
                      this.selected.requestState !== state &&
                      state !== undefined
                    ) {
                      this.changeState(state)
                      this.selected.requestState = state
                    }
                  }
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
              cellClass: '',
              action: true
            }
          ]
        },
        vicon: {
          roundedButtons: true,
          size: 'is-small',
          class: 'table-buttons',
          edit: {
            show: !this.isReadonly,
            name: 'pencil',
            type: 'is-primary',
            tooltip: {
              label: this.$t('edit', { element: this.$t('requestSimp') }),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: !this.isReadonly,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('delete', { element: this.$t('requestSimp') }),
              type: 'is-primary',
              position: 'is-top'
            }
          }
        },
        title: this.$t('cardTitle'),
        modalTitle: this.$t('cardTitle'),
        headerIcon: 'movie-edit',
        findOneUrl: '/RequestContentChannel',
        deleteUrl: '/RequestContentChannel',
        createUrl: '/RequestContentChannel',
        updateUrl: '/RequestContentChannel',
        form: {}
      },
      filterForm: {},
      filters: '',
      filtersConstants: {
        Name: 'name',
        Description: 'description',
        OwnerId: 'ownerId',
        CreatedDate: 'createdDate',
        ModifiedDate: 'modifiedDate',
        Ranking: 'ranking',
        ChannelExclusiveBandwidth: 'channelExclusiveBandwidth'
      },
      reload: false,
      isAvailableShare: false,
      checkedRowsItems: [],
      stateField: {
        type: SelectComponent,
        default: '',
        'field-wrapper': { class: 'is-12' },
        'field-input': {
          isRequired: true,
          label: this.$t('stateLabel'),
          expanded: true,
          placeholder: this.$t('placeholderSelect', {
            key: this.$t('stateLabel').toLowerCase()
          }),
          optionId: 'requestState',
          optionName: 'name',
          optionItems: []
        }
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
        : this.filters !== '' || !this.isSystemAdmin
        ? `/RequestContentChannel?filters=ownerName==${this.$auth.$state.user.userName},${this.filters}`
        : `/RequestContentChannel`
    }
  },
  created() {
    this.filterForm = Object.assign({}, this.FilterFormCChannel)
    // Assign request states values
    this.assignRquestStates(this.requestStates)

    if (!this.isSystemAdmin) {
      // Delete untouchable fields
      delete this.filterForm.ContentChannelFilter.fields.OwnerId
      delete this.contentChannelRequestDefs.vtable.headers[3].render
      this.contentChannelRequestDefs.vtable.headers[3].rendervalue = (v) => {
        const arr = this.requestStates.filter((item) => item.requestState === v)
        return (arr[0] && arr[0].name) || v
      }
    }

    this.contentChannelRequestDefs.form = Object.assign(
      {},
      this.Form,
      this.isSystemAdmin
        ? {
            requestState: this.stateField
          }
        : {}
    )
  },
  methods: {
    showFilterForm() {
      this.$buefy.modal.open({
        parent: this,
        component: AdvancedFilterComponent,
        props: {
          form: this.filterForm,
          isInModal: true,
          filterType: 'channel',
          stickyInside: true,
          locale: this.$i18n.locale,
          cardTitle: this.$t('cardTitle'),
          cardSubtitle: this.$t('filter'),
          enableAdvancedSearch: false,
          modalWidth: 850
        },
        events: {
          'filters-updated': this.updateFilters,
          'count-results': (q) => this.countResults(q, this.getBasePath),
          'clear-filters': this.resetForm,
          'filters-count': (v) => (this.filtersCount = v)
        },
        hasModalCard: true,
        destroyOnHide: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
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
    emitChannelCheck() {
      this.$emit('channels-to-share', this.checkedRowsItems)
    },
    checkedRows(val) {
      this.checkedRowsItems = val
      if (this.checkedRowsItems.length !== 0) {
        this.isAvailableShare = true
      } else {
        this.isAvailableShare = false
      }
    },
    assignRquestStates(data) {
      if (data && data.length)
        data.forEach((key) => {
          key.name = this.$t(key.name)
          if (this.contentChannelRequestDefs.vtable.headers[3].render)
            this.contentChannelRequestDefs.vtable.headers[3].render.props.optionItems.push(
              key
            )
          this.stateField['field-input'].optionItems.push(key)
        })
    },
    changeState(state) {
      const record = {
        requestId: this.selected.id,
        requestState: state
      }
      this.$axios
        .put(
          `/RequestContentChannel/SetState?requestId=${record.requestId}&requestState=${record.requestState}`,
          record
        )
        .then((result) => {
          this.$buefy.toast.open({
            message: this.$t('changeStated'),
            type: 'is-success'
          })
          // this.reload = true
          // setTimeout(() => {
          //   this.reload = false
          // }, 100)
        })
        .catch((err) => {
          this.$buefy.toast.open({
            message: err && err.data ? err.data.message : 'Error',
            type: 'is-danger'
          })
        })
    },
    updateSelection(items) {
      this.selected = items
      this.$emit('selected-results', this.selected)
    },
    setRowStateStyle(row) {
      switch (row.requestState) {
        case 1:
          return 'state-is-info'
        case 2:
          return 'state-is-warning'
        case 3:
          return 'state-is-success'
        case 4:
          return 'state-is-danger'
      }
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Channel creation requests",
    "nameLabel": "Name",
    "descriptionLabel": "Description",
    "stateLabel": "State",
    "rankingLabel": "Ranking",
    "channelExclusiveBandwidthLabel": "Exclusive Bandwidth",
    "ownerIdLabel": "Owner",
    "subscribeNotify": "subscribe notification | subscribe notifications",
    "selectChannel": "Select Content Channel",
    "changeStated" : "Changed status",
    "approved" : "Approved",
    "rejected" : "Rejected",
    "requestSimp": "Request",
    "Created": "Created",
    "Pending": "Pending",
    "Approved": "Approved",
    "Denied": "Denied"
  },
  "es": {
    "cardTitle": "Solicitudes de creación de Canales",
    "nameLabel": "Nombre",
    "descriptionLabel": "Descripción",
    "stateLabel": "Estado",
    "rankingLabel": "Ranking",
    "channelExclusiveBandwidthLabel": "Ancho de Banda Exclusivo",
    "ownerIdLabel": "Propietario",
    "subscribeNotify": "notificacion de suscripción | notificaciones de suscripción",
    "selectChannel": "Seleccione un Canal de Contenido",
    "changeStated" : "Estado cambiado",
    "approved" : "Aprobado",
    "rejected" : "Rechazado",
    "requestSimp": "Solicitud",
    "Created": "Creada",
    "Pending": "Pendiente",
    "Approved": "Aprobada",
    "Denied": "Denegada"
  }
}
</i18n>
