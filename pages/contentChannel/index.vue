<template>
  <div>
    <section
      class="section"
      :class="{ 'p-0': isReadonly, 'is-main-section': !checkable }"
    >
      <server-table-component
        ref="table"
        :data-url="getBasePath"
        :locale="$i18n.locale"
        v-bind="contentChannelDefs"
        :show-filter="!isReadonly || checkable"
        :checked-rows-ids="checkedRows"
        :get-checked-rows="getCheckedRows"
        @checkedRows="checkRows"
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
              <b-button
                outlined
                :disabled="!isAvailableShare"
                icon-left="share"
                type="is-info is-light"
                @click="$emit('channels-to-share', checkedRowsItems)"
              >
                <span>{{
                  $t(checkedRowsItems.length ? 'share_some' : 'share', {
                    count: checkedRowsItems.length
                  })
                }}</span>
              </b-button>
              <b-button type="is-light is-primary" outlined @click="modalClose">
                <b-icon icon="close" size="is-small" />
                <span>{{ $t('closeButton') }}</span>
              </b-button>
            </div>
          </b-field>
        </template>
        <template #extra-header-buttons>
          <b-tooltip
            v-if="checkable"
            type="is-info"
            position="is-right"
            :label="isAvailableShare ? $t('share') : $t('selectChannel')"
            size="is-small"
          >
            <b-button
              class="table-buttons"
              :rounded="true"
              :outlined="true"
              :disabled="!isAvailableShare"
              icon-left="share"
              type="is-info is-light"
              @click="$emit('channels-to-share', checkedRowsItems)"
            />
          </b-tooltip>
        </template>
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
        <template #extra-row-buttons="record">
          <b-tooltip type="is-white" :label="$t('goTo')" size="is-small">
            <b-button
              class="table-buttons"
              :rounded="true"
              :outlined="false"
              icon-left="arrow-right-top"
              type="is-white"
              @click="goToCChannel(record.record.id)"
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
  DynamicForm
} from 'premium-tesh-ui-lib'
import contentChannelMixin from '~/mixins/contentChannelMixin'
import utilitiesMixin from '~/mixins/utilitiesMixin'

export default {
  name: 'ContentChannel',
  mixins: [contentChannelMixin, GenericFiltersMixin, utilitiesMixin],
  middleware: 'guest',
  props: {
    isReadonly: {
      type: Boolean,
      defaul: false
    },
    checkable: {
      type: Boolean,
      defaul: false
    },
    checkedRows: {
      type: Array,
      default: () => []
    },
    isInModal: {
      type: Boolean,
      defaul: false
    },
    isUserCchannels: {
      type: Boolean,
      defaul: false
    }
  },
  data() {
    return {
      contentChannelDefs: {
        vtable: {
          checkable: this.checkable,
          draggable: false,
          headers: []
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
              label: this.$t('edit', { element: this.$tc('cardTitle') }),
              type: 'is-primary',
              position: 'is-top'
            }
          },
          delete: {
            show: !this.isReadonly,
            name: 'delete',
            type: 'is-danger',
            tooltip: {
              label: this.$t('delete', { element: this.$tc('cardTitle') }),
              type: 'is-primary',
              position: 'is-top'
            }
          }
        },
        title: this.$tc('cardTitle', 2),
        modalTitle: this.$tc('cardTitle'),
        headerIcon: 'movie',
        showFilter: !this.isReadonly,
        form: {}
      },
      vrowButtons: {
        roundedButtons: true,
        outlinedButtons: false,
        size: 'is-small',
        class: 'table-buttons',
        buttons: [
          {
            show: true,
            type: 'is-white',
            icon: 'cog',
            tooltip: {
              label: this.$t('configuration'),
              type: 'is-white',
              position: 'is-top'
            },
            action: (record) => {
              this.showEditConfig(record.record)
            }
          }
        ]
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
      vbtn: {
        create: {
          show: false
        }
      },
      reload: false,
      isAvailableShare: false,
      checkedRowsItems: []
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
        ? `/ContentChannelroot${
            this.isUserCchannels ? '/usercontentchannels' : ''
          }?filters=${this.filters}`
        : `/ContentChannelroot${
            this.isUserCchannels ? '/usercontentchannels' : ''
          }`
    }
  },
  watch: {
    isReadonly(newVal) {
      this.toggleActions(newVal)
    },
    checkedRows(newVal) {
      this.contentChannelDefs.vtable.checkedRows = newVal
    }
  },
  created() {
    this.contentChannelDefs.form = Object.assign({}, this.Form)
    this.contentChannelDefs.vtable.headers = Object.assign(
      {},
      this.isReadonly || this.checkable
        ? this.HeadersCChannel.slice(0, 3).concat(
            this.HeadersCChannel.slice(8, -2).concat(
              this.HeadersCChannel.slice(-1)
            )
          )
        : this.HeadersCChannel
    )
    this.filterForm = Object.assign({}, this.FilterFormCChannel)
    this.toggleActions(this.isReadonly || this.isUserCchannels)
    if (this.isUserCchannels) {
      const buttonsCol = this.contentChannelDefs.vtable.headers[12]
      if (
        buttonsCol.render.props.buttons &&
        buttonsCol.render.props.buttons.length
      ) {
        buttonsCol.render.props.buttons.splice(1, 1)
      }
    }
  },
  methods: {
    toggleActions(isReadonly) {
      if (isReadonly) {
        this.contentChannelDefs.vbtn = this.vbtn
      } else delete this.contentChannelDefs.vbtn
    },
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
          cardTitle: this.$tc('cardTitle', 2),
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
    async showEditConfig(cChannel, administration = false) {
      const permsConfig = {}
      if (administration) {
        let config
        await this.$axios
          .get(`contentchannel/${cChannel.id}/ContentChannelConfig`)
          .then((response) => {
            config = response.data
            // this.itemsRecent = response.data.results
          })
          .catch((error) => {
            this.$buefy.toast.open({
              message: `Error: ${
                error.response.data ? error.response.data.message : 'Error'
              }`,
              type: 'is-danger'
            })
          })
        Object.assign(permsConfig, this.SystemConfigForm)
        this.loadFormData(permsConfig, config)
      } else {
        permsConfig.permissions = this.contentChannelConfig
        permsConfig.permissions.value = this.getCChannelPermsList(cChannel)
      }

      this.$buefy.modal.open({
        parent: this,
        component: DynamicForm,
        props: {
          form: permsConfig,
          isInModal: true,
          locale: this.$i18n.locale,
          cardTitle: this.$tc('cardTitle'),
          cardSubtitle: administration
            ? this.$t('configuration')
            : this.$tc('permission', 2),
          cardWidth: 700,
          preventSubmit: true,
          closeOnSubmit: false
        },
        events: {
          onSubmit: (data) => {
            const record = {
              contentChannelId: cChannel.id,
              ranking: data.ranking,
              channelExclusiveBandwidth: data.channelExclusiveBandwidth
            }
            Object.assign(record, data.permissions)
            if (administration) this.submitConfigUpdate(record)
            else {
              this.submitPermissionsUpdate(record)
            }
          }
        },
        hasModalCard: true,
        destroyOnHide: true,
        trapFocus: true,
        canCancel: ['escape', 'x']
      })
    },
    getCChannelPermsList(cChannel) {
      const resList = []
      if (cChannel.allowVisualizeComments)
        resList.push('allowVisualizeComments')
      if (cChannel.allowVisualizeLikes) resList.push('allowVisualizeLikes')
      if (cChannel.allowVisualizeSubscribe)
        resList.push('allowVisualizeSubscribe')
      if (cChannel.allowVisualizeSubscribeNotifications)
        resList.push('allowVisualizeSubscribeNotifications')

      return resList
    },
    submitPermissionsUpdate(record) {
      this.$axios
        .put('/ContentChannel/ConfigAllow', record)
        .then((result) => {
          this.$buefy.toast.open({
            message: this.$t('editSuccess'),
            type: 'is-success'
          })
          this.reload = true
          setTimeout(() => {
            this.reload = false
          }, 100)
        })
        .catch((err) => {
          this.$buefy.toast.open({
            message: err && err.data ? err.data.message : 'Error',
            type: 'is-danger'
          })
        })
    },
    submitConfigUpdate(record) {
      this.$axios
        .put(
          `/ContentChannel/${record.contentChannelId}/ContentChannelConfig`,
          record
        )
        .then((result) => {
          this.$buefy.toast.open({
            message: this.$t('editSuccess'),
            type: 'is-success'
          })
          this.reload = true
          setTimeout(() => {
            this.reload = false
          }, 100)
        })
        .catch((err) => {
          this.$buefy.toast.open({
            message: err && err.data ? err.data.message : 'Error',
            type: 'is-danger'
          })
        })
    },
    checkRows(val) {
      this.checkedRowsItems = val
      if (this.checkedRowsItems.length !== 0) {
        this.isAvailableShare = true
      } else {
        this.isAvailableShare = false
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
    },
    getCheckedRows(ids, records) {
      let data = []
      if (records && records.length) {
        data = data.concat(records.filter((item) => ids.includes(item.id)))
      }
      return data
    }
  }
}
</script>
<i18n>
{
  "en": {
    "cardTitle": "Content Channel | Content Channels",
    "nameLabel": "Name",
    "descriptionLabel": "Description",
    "rankingLabel": "Ranking",
    "channelExclusiveBandwidthLabel": "Exclusive Bandwidth",
    "ownerIdLabel": "Owner Id",
    "subscribeNotify": "subscribe notification | subscribe notifications",
    "selectChannel": "Select Content Channel"

  },
  "es": {
    "cardTitle": "Canal de Contenido | Canales de Contenido",
    "nameLabel": "Nombre",
    "descriptionLabel": "Descripción",
    "rankingLabel": "Ranking",
    "channelExclusiveBandwidthLabel": "Ancho de Banda Exclusivo",
    "ownerIdLabel": "Id del Propietario",
    "subscribeNotify": "notificacion de suscripción | notificaciones de suscripción",
    "selectChannel": "Seleccione un Canal de Contenido"
  }
}
</i18n>
