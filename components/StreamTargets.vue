<template>
  <server-table-component
    ref="streamTarget"
    :data-url="reloadInner ? '' : url || getBasePath"
    :locale="$i18n.locale"
    v-bind="streamTargetDefs"
    @before-form-open="checkIfEditing"
  >
    <template v-if="isInModal" #header-extra-content>
      <b-button
        rounded
        outlined
        class="mx-3 my-2"
        type="is-light is-primary table-buttons"
        @click="modalClose"
      >
        <b-icon icon="close" size="is-small" />
      </b-button>
    </template>
    <template v-if="isInModal" #extra-content>
      <hr class="is-fullwidth my-3" />
      <b-field grouped position="is-right" style="padding: 0">
        <div class="control">
          <b-button type="is-light is-primary" outlined @click="modalClose">
            <b-icon icon="close" size="is-small" />
            <span>{{ $t('closeButton') }}</span>
          </b-button>
        </div>
      </b-field>
    </template>
    <template #extra-row-buttons="record">
      <template v-for="(button, key) in vrowButtons.buttons">
        <b-tooltip
          v-if="button.show"
          :key="key"
          :type="button.tooltip.type"
          :label="record.record.enabled ? $tc('stop') : $tc('play')"
          :position="button.tooltip.position"
        >
          <b-button
            v-bind="button.props"
            class="p-1"
            :class="vrowButtons.class"
            :rounded="vrowButtons.roundedButtons"
            :outlined="vrowButtons.outlinedButtons"
            :icon-left="record.record.enabled ? 'stop' : 'play'"
            :type="button.type"
            :size="vrowButtons.size"
            @click="button.action(record)"
          />
        </b-tooltip>
      </template>
    </template>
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
</template>

<script>
import {
  DateColumnComponent,
  AdvancedFilterComponent,
  TYPE_FULLDATETIME,
  RadioPicker,
  BoolToTextColumnComponent,
  TYPE_TEXT
  // ContentButtonColumnComponent
} from 'premium-tesh-ui-lib'
import streamedContentsMixin from '~/mixins/streamedContentsMixin'

export default {
  name: 'StreamTarget',
  mixins: [streamedContentsMixin],
  middleware: 'guest',
  props: {
    contentChannelId: {
      type: String,
      default: undefined
    },
    accountId: {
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
    },
    isInModal: {
      type: Boolean,
      default: false
    },
    isReadonly: {
      type: Boolean,
      default: false
    }
  },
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
              text: this.$tc('rtmpAccount'),
              value: 'socialMediaName',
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
            show: !this.isReadonly,
            name: 'pencil',
            type: 'is-primary',
            tooltip: {
              label: this.$t('editButton'),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: !this.isReadonly,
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
        title: this.$t('cardTitle'),
        modalTitle: this.$t('cardTitle'),
        editModalTitle: this.$t('cardTitle'),
        headerIcon: 'cast',
        form: {}
      },
      vrowButtons: {
        roundedButtons: true,
        outlinedButtons: false,
        size: 'is-small',
        class: 'table-buttons icon-only',
        buttons: [
          {
            show: !this.isReadonly,
            type: 'is-white',
            tooltip: {
              label: this.$t('activate'),
              type: 'is-white',
              position: 'is-top'
            },
            props: {
              loading: false
            },
            action: (record) => {
              this.playOrPause(record.record)
            }
          }
        ]
      },
      filterForm: {
        StreamTargetLocalFilter: {
          title: this.$t('cardTitle'),
          icon: 'cast',
          form: {
            StreamTargetName: {
              fieldType: TYPE_TEXT,
              label: this.$t('nameLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('nameLabel').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            SocialMediaName: {
              fieldType: TYPE_TEXT,
              label: this.$tc('rtmpAccount'),
              placeholder: this.$t('placeholder', {
                key: this.$tc('rtmpAccount').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
            },
            SourceStreamName: {
              fieldType: TYPE_TEXT,
              label: this.$t('sourceLabel'),
              placeholder: this.$t('placeholder', {
                key: this.$t('sourceLabel').toLowerCase()
              }),
              operators: ['==', '@=*'],
              activeOperator: '=='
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
        Enabled: 'enabled',
        CreatedDate: 'createdDate',
        ModifiedDate: 'modifiedDate'
      },
      reloadInner: false,
      vbtn: {
        create: {
          show: false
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
      return this.reload || this.reloadInner
        ? ''
        : this.filters !== '' || this.accountId
        ? `contentChannel/${this.contentChannelId}/StreamTargetLocal?filters=${
            this.filters ? this.filters + ',' : ''
          }socialMediaAccountRtmpId==${this.accountId}`
        : `contentChannel/${this.contentChannelId}/StreamTargetLocal`
    },
    streamTargetUrl() {
      return (
        this.url || `contentChannel/${this.contentChannelId}/StreamTargetLocal`
      )
    }
  },
  created() {
    this.streamTargetDefs.form = this.streamTargetsForm
    if (this.isReadonly) this.streamTargetDefs.vbtn = this.vbtn
  },
  methods: {
    successfullOperation(opKey) {
      this.$buefy.toast.open({
        message: this.$t(opKey + 'Sucess'),
        type: 'is-success'
      })
    },
    playOrPause(target) {
      this.vrowButtons.buttons[0].props.loading = true
      this.$axios
        .post(
          this.streamTargetUrl +
            '/' +
            target.id +
            `/${target.enabled ? 'disable' : 'enable'}`
        )
        .then((response) => {
          this.$buefy.toast.open({
            message: target.enabled
              ? this.$tc('pause', 2)
              : this.$tc('play', 2),
            type: 'is-success'
          })
          this.reloadInner = true
          setTimeout(() => {
            this.reloadInner = false
          }, 100)
        })
        .catch((error) => {
          this.$buefy.toast.open({
            message: this.$t('genericError', { error }),
            type: 'is-danger'
          })
        })
        .finally(() => (this.vrowButtons.buttons[0].props.loading = false))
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
        form.enabled['field-wrapper'].style = 'display: initial'
      } else if (form) {
        form.enabled['field-wrapper'].style = 'display: none'
      }
    },
    modalClose() {
      let parent = this.$parent
      let isClosed = false
      while (!isClosed) {
        try {
          parent.close()
          isClosed = true
        } catch (error) {
          parent = parent.$parent
        }
      }
      this.$emit('modalClose')
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Stream Target",
    "nameLabel": "Name",
    "sourceLabel": "Stream Source",
    "enabledLabel": "Enabled",
    "disabledLabel": "Disabled",
    "placeholderSelect": "Select a {key}...",
    "dates": "Dates",
    "userId": "User ID",
    "socialMediaLabel": "Account",
    "playOrPauseLabel": "Play or Pause",
    "activate": "Activate",
    "disable": "Disable"
  },
  "es": {
    "cardTitle": "Destinos de Transmisión",
    "nameLabel": "Nombre",
    "sourceLabel": "Flujo de Entrada",
    "enabledLabel": "Activo",
    "disabledLabel": "Desactivado",
    "placeholderSelect": "Seleccione una {key}...",
    "dates": "Fechas",
    "userId": "Usuario ID",
    "socialMediaLabel": "Cuenta",
    "playOrPauseLabel": "Play o Pausa",
    "activate": "Activar",
    "disable": "Desactivar"
  }
}
</i18n>
