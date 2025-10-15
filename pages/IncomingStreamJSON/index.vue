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
        <template #extra-row-buttons="record">
          <b-tooltip
            type="is-white"
            :label="$t('visualizeIncomingStreamJson')"
            size="is-small"
            position="is-left"
          >
            <b-button
              class="table-buttons"
              :rounded="true"
              :outlined="false"
              icon-left="monitor"
              type="is-white"
              @click.stop="visualizeIncomingStreamJson(record.record.json)"
            />
          </b-tooltip>
        </template>
      </server-table-component>
    </section>
    <b-modal
      ref="modalcard"
      :active="showModal"
      has-modal-card
      trap-focus
      aria-role="dialog"
      aria-modal
      :destroy-on-hide="false"
      :can-cancel="['escape', 'x']"
    >
      <card-component
        ref="modalcard"
        :is-in-modal="true"
        :title="$t('cardTitle')"
        title-class="is-size-5"
        :modal-width="500"
        @modalClose="closeModal"
      >
        <div style="min-height: 280px !important">
          <TreeView
            root-object-key="Incoming Stream Json"
            :limit-render-depth="true"
            :data="json"
          />
        </div>
        <template #footer>
          <b-field
            class="column"
            grouped
            position="is-right"
            style="padding: 0"
          >
            <b-button type="is-primary is-light" outlined @click="closeModal">
              <b-icon icon="close" size="is-small" />
              <span>{{ $t('closeButton') }}</span>
            </b-button>
          </b-field>
        </template>
      </card-component>
      <!-- <div
        class="modal-card"
        style="width: 470px !important; min-height: 490px !important"
      >
        <header class="modal-card-head">
          <p class="modal-card-title is-size-4">
            {{ $t('cardTitle') }}
          </p>
          <button type="button" class="delete" @click="showModal = false" />
        </header>
        <section class="modal-card-body">
          <div class="columns is-multiline is-paddingless">
            <div class="column"></div>
          </div>
        </section>
        <footer class="modal-card-foot is-justify-content-end">
          <b-button
            type="is-primary is-light"
            outlined
            icon-left="close"
            :label="$t('closeButton')"
            @click="showModal = false"
          />
        </footer>
      </div> -->
    </b-modal>
  </div>
</template>

<script>
import {
  DateColumnComponent,
  AdvancedFilterComponent,
  TYPE_FULLDATETIME,
  TYPE_TEXT,
  TYPE_NUMBER,
  LargeTextColumnComponent,
  FileSizeColumnComponent
} from 'premium-tesh-ui-lib'
import { TreeView } from 'vue-json-tree-view'

export default {
  name: 'IncomingStreamJSON',
  components: {
    TreeView
  },
  data() {
    return {
      incomingStreamDefs: {
        vtable: {
          draggable: false,
          headers: [
            {
              text: this.$t('checksum'),
              value: 'checksum',
              align: 'left',
              sortable: true,
              render: {
                type: LargeTextColumnComponent,
                props: {
                  textLenght: 30,
                  content: 'Checksum'
                }
              }
            },
            {
              text: this.$t('fileSize'),
              value: 'fileSize',
              align: 'left',
              sortable: true,
              render: {
                type: FileSizeColumnComponent
              }
            },
            {
              text: this.$t('incomingCount'),
              value: 'incomingCount',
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
        headerIcon: 'layers-triple',
        form: {}
      },
      filterForm: {
        IncomingFilter: {
          title: this.$t('cardTitle'),
          icon: 'cast-audio-variant',
          form: {
            checksum: {
              fieldType: TYPE_TEXT,
              label: this.$t('checksum'),
              placeholder: this.$t('placeholder', {
                key: this.$t('checksum').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            fileSize: {
              fieldType: TYPE_NUMBER,
              label: this.$t('fileSize'),
              placeholder: this.$t('placeholder', {
                key: this.$t('fileSize').toLowerCase()
              }),
              activeOperator: '=='
            },
            incomingCount: {
              fieldType: TYPE_NUMBER,
              label: this.$t('incomingCount'),
              placeholder: this.$t('placeholder', {
                key: this.$t('incomingCount').toLowerCase()
              }),
              activeOperator: '=='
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
        Checksum: 'checksum',
        FileSize: 'fileSize',
        IncomingCount: 'incomingCount',
        CreatedBy: 'createdBy',
        CreatedDate: 'createdDate',
        ModifiedBy: 'modifiedBy',
        ModifiedDate: 'modifiedDate'
      },
      showModal: false,
      json: null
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
        ? `/IncomingStreamJson?filters=${this.filters}`
        : `/IncomingStreamJson`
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
    },
    visualizeIncomingStreamJson(jsonContent) {
      this.json = JSON.parse(jsonContent)
      this.showModal = true
    },
    closeModal() {
      this.showModal = false
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Incoming Stream JSON",
    "applicationInstanceLabel": "Application Instance",
    "sourceIpLabel": "Source Ip",
    "visualizeIncomingStreamJson": "Visualize Incoming Stream",
    "incomingStreamJson": "Incoming Stream Json",
    "checksum": "Check Sum",
    "fileSize": "File Size",
    "incomingCount": "Incoming Count",
    "editIncoming": "Edit Incoming",
    "deleteIncoming": "Delete Incoming",
    "propertiesLabel": "Properties"
  },
  "es": {
    "cardTitle": "JSON de Flujo de Entrada",
    "applicationInstanceLabel": "Instancia de la Aplicación",
    "sourceIpLabel": "IP Fuente",
    "visualizeIncomingStreamJson": "Visualizar Flujo de Entrada",
    "incomingStreamJson": "Json de flujo entrante",
    "checksum": "Suma de Comprobación",
    "fileSize": "Tamaño del Archivo",
    "incomingCount": "Flujos de Entrada",
    "editIncoming": "Editar Entrada",
    "deleteIncoming": "Eliminar Entrada",
    "propertiesLabel": "Propiedades"
  }
}
</i18n>
